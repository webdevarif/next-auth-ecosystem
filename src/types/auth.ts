import { z } from 'zod';

// User interface extending NextAuth's default user
export interface AuthUser {
  id: string;
  name: string;
  username: string;
  email: string;
  phone?: string;
  image?: string;
  role: string;
  isOauth?: boolean;
  is_active: boolean;
  is_superuser?: boolean;
  plan: string;
  emailVerified?: Date | null;
}

// Session interface extending NextAuth's default session
export interface AuthSession {
  user: AuthUser;
}

// Authentication configuration interface
export interface AuthConfig {
  // Database
  databaseUrl: string;
  
  // NextAuth configuration
  nextAuthSecret: string;
  nextAuthUrl: string;
  
  // OAuth providers
  google?: {
    clientId: string;
    clientSecret: string;
  };
  
  // Email configuration
  email?: {
    from: string;
    server: {
      host: string;
      port: number;
      auth: {
        user: string;
        pass: string;
      };
    };
  };
  
  // Custom pages
  pages?: {
    signIn?: string;
    error?: string;
    verifyRequest?: string;
  };
  
  // Custom callbacks
  callbacks?: {
    signIn?: (params: { user: AuthUser; account: any }) => boolean | Promise<boolean>;
    jwt?: (params: { token: any; user: AuthUser; account: any }) => any;
    session?: (params: { session: AuthSession; token: any }) => AuthSession;
  };
  
  // Custom events
  events?: {
    linkAccount?: (params: { user: AuthUser; account: any }) => void | Promise<void>;
  };
}

// Form schemas
export const loginFormSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
});

export const registerFormSchema = z.object({
  name: z.string().min(1, 'Full name is required'),
  username: z.string()
    .min(3, 'Username must be at least 3 characters')
    .max(20, 'Username must be less than 20 characters')
    .regex(/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores'),
  email: z.string().email('Invalid email address'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password must contain at least one lowercase letter, one uppercase letter, and one number'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

// Additional form schemas
export const forgotPasswordFormSchema = z.object({
  email: z.string().email('Invalid email address'),
});

export const resetPasswordFormSchema = z.object({
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password must contain at least one lowercase letter, one uppercase letter, and one number'),
  confirmPassword: z.string(),
  token: z.string().min(1, 'Reset token is required'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export const changePasswordFormSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password must contain at least one lowercase letter, one uppercase letter, and one number'),
  confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export const verifyEmailFormSchema = z.object({
  token: z.string().min(1, 'Verification token is required'),
});

export const updateProfileFormSchema = z.object({
  name: z.string().min(1, 'Full name is required'),
  username: z.string()
    .min(3, 'Username must be at least 3 characters')
    .max(20, 'Username must be less than 20 characters')
    .regex(/^[a-zA-Z0-9_]+$/, 'Username can only contain letters, numbers, and underscores'),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(1, 'Phone number is required'),
  website_url: z.string().url('Invalid website URL'),
});

export type LoginFormSchemaType = z.infer<typeof loginFormSchema>;
export type RegisterFormSchemaType = z.infer<typeof registerFormSchema>;
export type ForgotPasswordFormSchemaType = z.infer<typeof forgotPasswordFormSchema>;
export type ResetPasswordFormSchemaType = z.infer<typeof resetPasswordFormSchema>;
export type ChangePasswordFormSchemaType = z.infer<typeof changePasswordFormSchema>;
export type VerifyEmailFormSchemaType = z.infer<typeof verifyEmailFormSchema>;
export type UpdateProfileFormSchemaType = z.infer<typeof updateProfileFormSchema>;

// API Response types
export interface AuthApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  code?: string;
}

// Authentication result types
export interface AuthResult {
  success: boolean;
  user?: AuthUser;
  error?: string;
  status?: number;
  code?: string;
}

// Store authentication types (for multi-tenant apps)
export interface StoreAuthResult {
  success: boolean;
  store?: any;
  userId?: number;
  error?: string;
  status?: number;
  code?: string;
}
