import NextAuth from "next-auth";
import { PrismaAdapter } from '@auth/prisma-adapter';
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import { AuthConfig, AuthUser, AuthSession } from '../types/auth';
import { AuthService } from '../services/auth';
import { PasswordUtils } from '../utils/password';
import { loginFormSchema } from '../types/auth';

export class AuthCore {
  private config: AuthConfig;

  constructor(config: AuthConfig) {
    this.config = config;
    
    // Initialize AuthService with database URL
    AuthService.initialize(config.databaseUrl);
  }

  /**
   * Create NextAuth configuration
   */
  createAuthConfig(): any {
    const providers: any[] = [];

    // Add Google provider if configured
    if (this.config.google) {
      providers.push(
        Google({
          clientId: this.config.google.clientId,
          clientSecret: this.config.google.clientSecret,
          async profile(profile: any) {
            const username = profile.email?.split('@')[0];
            
            return {
              id: profile.sub,
              name: profile.name,
              email: profile.email,
              image: profile.picture,
              username,
            };
          },
        })
      );
    }

    // Add Credentials provider
    providers.push(
      Credentials({
        credentials: {
          username: { label: "Username", type: "text" },
          password: { label: "Password", type: "password" }
        },
        async authorize(credentials: any) {
          const validatedFields = loginFormSchema.safeParse(credentials);

          if (!validatedFields.success) {
            return null;
          }

          const { username, password } = validatedFields.data;
          
          try {
            // Get user from database
            let user = await AuthService.getUserByIdentifier(username);

            if (!user) {
              return null;
            }

            if (!(user as any).password) {
              return null;
            }

            // Verify password using PasswordUtils
            const passwordsMatch = await PasswordUtils.comparePassword(password, (user as any).password);

            if (passwordsMatch) {
              // Check if user is active
              if (!user.is_active) {
                return null;
              }
              
              // Check if email is verified
              if (!user.emailVerified) {
                return null;
              }
              
              const userData = {
                id: user.id?.toString() || "",
                name: user.name || "",
                username: user.username,
                email: user.email || undefined,
                phone: user.phone,
                image: user.image || undefined,
                role: user.role,
                is_active: user.is_active,
                is_superuser: user.is_superuser ?? undefined,
                plan: user.plan,
                emailVerified: user.emailVerified,
              };
              
              return userData;
            }

            return null;
          } catch (error) {
            console.error("[NEXTAUTH] Error during authorization:", error);
            return null;
          }
        },
      })
    );

    const self = this;

    return {
      providers,
      pages: {
        error: this.config.pages?.error || '/auth/error',
        signIn: this.config.pages?.signIn || '/auth/login',
        verifyRequest: this.config.pages?.verifyRequest || '/auth/verify-email',
      },
      events: {
        async linkAccount({ user, account }: { user: any; account: any }) {
          try {
            if (!user.id) return;
            console.log("Account linked for user:", user.id);
            
            // Call custom event handler if provided
            if (self.config.events?.linkAccount) {
              await self.config.events.linkAccount({ user: user as AuthUser, account });
            }
          } catch (error) {
            console.error("Error linking account:", error);
          }
        }
      },
      callbacks: {
        async signIn({ user, account }: { user: any; account: any }) {
          if (account?.provider !== "credentials") {
            return true;
          }
          
          if (!user?.id) {
            return false;
          }

          // Call custom signIn callback if provided
          if (self.config.callbacks?.signIn) {
            return await self.config.callbacks.signIn({ user: user as AuthUser, account });
          }

          return true;
        },
        async jwt({ token, user, account }: { token: any; user: any; account: any }) {
          // On initial sign in, populate the token with user data
          if (account && user) {
            token.name = user.name;
            token.username = user.username;
            token.email = user.email;
            token.phone = user.phone;
            token.image = user.image;
            token.role = user.role;
            token.isOauth = account.provider !== 'credentials';
            token.is_active = user.is_active;
            token.is_superuser = user.is_superuser;
            token.plan = user.plan;
            token.emailVerified = user.emailVerified;
          }
          
          // Call custom jwt callback if provided
          if (self.config.callbacks?.jwt) {
            return await self.config.callbacks.jwt({ token, user: user as AuthUser, account });
          }
          
          return token;
        },
        async session({ session, token }: { session: any; token: any }) {
          // Set basic user data from token
          if (token && session.user) {
            session.user.id = String(token.sub ?? '');
            session.user.name = String(token.name ?? '');
            session.user.username = String(token.username ?? '');
            session.user.email = String(token.email ?? '');
            session.user.phone = (token.phone as string) || undefined;
            session.user.image = (token.image as string) || undefined;
            session.user.role = String(token.role ?? '');
            session.user.isOauth = Boolean(token.isOauth);
            session.user.is_active = Boolean(token.is_active);
            session.user.is_superuser = Boolean(token.is_superuser);
            session.user.plan = String(token.plan ?? 'FREE');
            session.user.emailVerified = (token.emailVerified as Date) || null;
          }
          
          // Call custom session callback if provided
          if (self.config.callbacks?.session) {
            return await self.config.callbacks.session({ session: session as AuthSession, token });
          }
          
          return session;
        },
      },
      adapter: PrismaAdapter(AuthService.getDb()),
      session: { strategy: "jwt" },
      secret: this.config.nextAuthSecret,
    };
  }

  /**
   * Create NextAuth instance
   */
  createAuth() {
    const authConfig = this.createAuthConfig();
    return NextAuth(authConfig);
  }
}

/**
 * Factory function to create auth instance
 */
export function createAuth(config: AuthConfig) {
  const authCore = new AuthCore(config);
  return authCore.createAuth();
}