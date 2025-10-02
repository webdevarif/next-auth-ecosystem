// PrismaClient will be provided by the consuming application
declare const PrismaClient: any;
import { AuthUser, AuthResult } from '../types/auth';
import { PasswordUtils } from '../utils/password';

export class AuthService {
  private static db: any;

  /**
   * Initialize the database connection
   */
  static initialize(databaseUrl: string) {
    this.db = new PrismaClient({
      datasources: {
        db: {
          url: databaseUrl,
        },
      },
    });
  }

  /**
   * Get database instance
   */
  static getDb(): any {
    if (!this.db) {
      throw new Error('AuthService not initialized. Call AuthService.initialize() first.');
    }
    return this.db;
  }

  /**
   * Get user by identifier (email or username)
   */
  static async getUserByIdentifier(identifier: string): Promise<AuthUser | null> {
    try {
      const db = this.getDb();
      
      const user = await db.user.findFirst({
        where: {
          OR: [
            { email: identifier },
            { username: identifier },
          ],
        },
      });

      if (!user) {
        return null;
      }

      return {
        id: user.id.toString(),
        name: user.name || '',
        username: user.username,
        email: user.email || '',
        phone: user.phone || undefined,
        image: user.image || undefined,
        role: user.role || 'USER',
        is_active: user.is_active ?? true,
        is_superuser: user.is_superuser ?? false,
        plan: user.plan || 'FREE',
        emailVerified: user.emailVerified,
      } as AuthUser;
    } catch (error) {
      console.error('[AuthService] Error getting user by identifier:', error);
      return null;
    }
  }

  /**
   * Get user by ID
   */
  static async getUserById(id: string): Promise<AuthUser | null> {
    try {
      const db = this.getDb();
      
      const user = await db.user.findUnique({
        where: { id: parseInt(id) },
      });

      if (!user) {
        return null;
      }

      return {
        id: user.id.toString(),
        name: user.name || '',
        username: user.username,
        email: user.email || '',
        phone: user.phone || undefined,
        image: user.image || undefined,
        role: user.role || 'USER',
        is_active: user.is_active ?? true,
        is_superuser: user.is_superuser ?? false,
        plan: user.plan || 'FREE',
        emailVerified: user.emailVerified,
      } as AuthUser;
    } catch (error) {
      console.error('[AuthService] Error getting user by ID:', error);
      return null;
    }
  }

  /**
   * Create a new user
   */
  static async createUser(userData: {
    name: string;
    username: string;
    email: string;
    password: string;
    phone: string;
    plan?: string;
    website_url?: string;
  }): Promise<AuthResult> {
    try {
      const db = this.getDb();

      // Check if user already exists
      const existingUser = await this.getUserByIdentifier(userData.email);
      if (existingUser) {
        return {
          success: false,
          error: 'User with this email already exists',
          code: 'USER_EXISTS',
        };
      }

      const existingUsername = await this.getUserByIdentifier(userData.username);
      if (existingUsername) {
        return {
          success: false,
          error: 'Username already taken',
          code: 'USERNAME_EXISTS',
        };
      }

      // Hash password
      const hashedPassword = await PasswordUtils.hashPassword(userData.password);

      // Create user
      const user = await db.user.create({
        data: {
          name: userData.name,
          username: userData.username,
          email: userData.email,
          password: hashedPassword,
          phone: userData.phone,
          plan: userData.plan || 'FREE',
          website_url: userData.website_url,
          is_active: true,
          emailVerified: null, // Will be verified via email
        },
      });

      return {
        success: true,
        user: {
          id: user.id.toString(),
          name: user.name || '',
          username: user.username,
          email: user.email || '',
          phone: user.phone || undefined,
          image: user.image || undefined,
          role: user.role || 'USER',
          is_active: user.is_active ?? true,
          is_superuser: user.is_superuser ?? false,
          plan: user.plan || 'FREE',
          emailVerified: user.emailVerified,
        } as AuthUser,
      };
    } catch (error) {
      console.error('[AuthService] Error creating user:', error);
      return {
        success: false,
        error: 'Failed to create user',
        code: 'CREATE_ERROR',
      };
    }
  }

  /**
   * Verify user credentials
   */
  static async verifyCredentials(username: string, password: string): Promise<AuthResult> {
    try {
      const user = await this.getUserByIdentifier(username);
      
      if (!user) {
        return {
          success: false,
          error: 'Invalid credentials',
          code: 'INVALID_CREDENTIALS',
        };
      }

      // Get user with password from database
      const db = this.getDb();
      const userWithPassword = await db.user.findUnique({
        where: { id: parseInt(user.id) },
        select: { password: true },
      });

      if (!userWithPassword?.password) {
        return {
          success: false,
          error: 'Invalid credentials',
          code: 'INVALID_CREDENTIALS',
        };
      }

      // Verify password
      const isValidPassword = await PasswordUtils.comparePassword(password, userWithPassword.password);
      
      if (!isValidPassword) {
        return {
          success: false,
          error: 'Invalid credentials',
          code: 'INVALID_CREDENTIALS',
        };
      }

      // Check if user is active
      if (!user.is_active) {
        return {
          success: false,
          error: 'Account is inactive',
          code: 'ACCOUNT_INACTIVE',
        };
      }

      // Check if email is verified
      if (!user.emailVerified) {
        return {
          success: false,
          error: 'Please verify your email address',
          code: 'EMAIL_NOT_VERIFIED',
        };
      }

      return {
        success: true,
        user,
      };
    } catch (error) {
      console.error('[AuthService] Error verifying credentials:', error);
      return {
        success: false,
        error: 'Authentication failed',
        code: 'AUTH_ERROR',
      };
    }
  }

  /**
   * Check if username is unique
   */
  static async isUsernameUnique(username: string): Promise<boolean> {
    try {
      const user = await this.getUserByIdentifier(username);
      return !user;
    } catch (error) {
      console.error('[AuthService] Error checking username uniqueness:', error);
      return false;
    }
  }

  /**
   * Check if email is unique
   */
  static async isEmailUnique(email: string): Promise<boolean> {
    try {
      const user = await this.getUserByIdentifier(email);
      return !user;
    } catch (error) {
      console.error('[AuthService] Error checking email uniqueness:', error);
      return false;
    }
  }

  /**
   * Check if phone is unique
   */
  static async isPhoneUnique(phone: string): Promise<boolean> {
    try {
      const db = this.getDb();
      const user = await db.user.findFirst({
        where: { phone },
      });
      return !user;
    } catch (error) {
      console.error('[AuthService] Error checking phone uniqueness:', error);
      return false;
    }
  }

  /**
   * Check if website URL is unique
   */
  static async isWebsiteUnique(website_url: string): Promise<boolean> {
    try {
      const db = this.getDb();
      const user = await db.user.findFirst({
        where: { website_url },
      });
      return !user;
    } catch (error) {
      console.error('[AuthService] Error checking website uniqueness:', error);
      return false;
    }
  }

  /**
   * Update user email verification status
   */
  static async verifyEmail(userId: string): Promise<AuthResult> {
    try {
      const db = this.getDb();
      
      await db.user.update({
        where: { id: parseInt(userId) },
        data: { emailVerified: new Date() },
      });

      return {
        success: true,
      };
    } catch (error) {
      console.error('[AuthService] Error verifying email:', error);
      return {
        success: false,
        error: 'Failed to verify email',
        code: 'VERIFY_ERROR',
      };
    }
  }
}
