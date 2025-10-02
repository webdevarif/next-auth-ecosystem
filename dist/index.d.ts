import { z } from 'zod';
import * as React$1 from 'react';
import React__default from 'react';
import * as class_variance_authority_types from 'class-variance-authority/types';
import * as class_variance_authority from 'class-variance-authority';
import { VariantProps } from 'class-variance-authority';
import * as _radix_ui_react_label from '@radix-ui/react-label';
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';
import * as _radix_ui_react_slot from '@radix-ui/react-slot';
import * as react_hook_form from 'react-hook-form';
import { FieldValues, FieldPath, ControllerProps } from 'react-hook-form';

interface AuthUser {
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
interface AuthSession {
    user: AuthUser;
}
interface AuthConfig {
    databaseUrl: string;
    nextAuthSecret: string;
    nextAuthUrl: string;
    google?: {
        clientId: string;
        clientSecret: string;
    };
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
    pages?: {
        signIn?: string;
        error?: string;
        verifyRequest?: string;
    };
    callbacks?: {
        signIn?: (params: {
            user: AuthUser;
            account: any;
        }) => boolean | Promise<boolean>;
        jwt?: (params: {
            token: any;
            user: AuthUser;
            account: any;
        }) => any;
        session?: (params: {
            session: AuthSession;
            token: any;
        }) => AuthSession;
    };
    events?: {
        linkAccount?: (params: {
            user: AuthUser;
            account: any;
        }) => void | Promise<void>;
    };
}
declare const loginFormSchema: z.ZodObject<{
    username: z.ZodString;
    password: z.ZodString;
}, "strip", z.ZodTypeAny, {
    username: string;
    password: string;
}, {
    username: string;
    password: string;
}>;
declare const registerFormSchema: z.ZodEffects<z.ZodObject<{
    name: z.ZodString;
    username: z.ZodString;
    email: z.ZodString;
    password: z.ZodString;
    confirmPassword: z.ZodString;
}, "strip", z.ZodTypeAny, {
    username: string;
    password: string;
    name: string;
    email: string;
    confirmPassword: string;
}, {
    username: string;
    password: string;
    name: string;
    email: string;
    confirmPassword: string;
}>, {
    username: string;
    password: string;
    name: string;
    email: string;
    confirmPassword: string;
}, {
    username: string;
    password: string;
    name: string;
    email: string;
    confirmPassword: string;
}>;
declare const forgotPasswordFormSchema: z.ZodObject<{
    email: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
}, {
    email: string;
}>;
declare const resetPasswordFormSchema: z.ZodEffects<z.ZodObject<{
    password: z.ZodString;
    confirmPassword: z.ZodString;
    token: z.ZodString;
}, "strip", z.ZodTypeAny, {
    password: string;
    confirmPassword: string;
    token: string;
}, {
    password: string;
    confirmPassword: string;
    token: string;
}>, {
    password: string;
    confirmPassword: string;
    token: string;
}, {
    password: string;
    confirmPassword: string;
    token: string;
}>;
declare const changePasswordFormSchema: z.ZodEffects<z.ZodObject<{
    currentPassword: z.ZodString;
    newPassword: z.ZodString;
    confirmPassword: z.ZodString;
}, "strip", z.ZodTypeAny, {
    confirmPassword: string;
    currentPassword: string;
    newPassword: string;
}, {
    confirmPassword: string;
    currentPassword: string;
    newPassword: string;
}>, {
    confirmPassword: string;
    currentPassword: string;
    newPassword: string;
}, {
    confirmPassword: string;
    currentPassword: string;
    newPassword: string;
}>;
declare const verifyEmailFormSchema: z.ZodObject<{
    token: z.ZodString;
}, "strip", z.ZodTypeAny, {
    token: string;
}, {
    token: string;
}>;
declare const updateProfileFormSchema: z.ZodObject<{
    name: z.ZodString;
    username: z.ZodString;
    email: z.ZodString;
    phone: z.ZodString;
    website_url: z.ZodString;
}, "strip", z.ZodTypeAny, {
    username: string;
    name: string;
    email: string;
    phone: string;
    website_url: string;
}, {
    username: string;
    name: string;
    email: string;
    phone: string;
    website_url: string;
}>;
type LoginFormSchemaType = z.infer<typeof loginFormSchema>;
type RegisterFormSchemaType = z.infer<typeof registerFormSchema>;
type ForgotPasswordFormSchemaType = z.infer<typeof forgotPasswordFormSchema>;
type ResetPasswordFormSchemaType = z.infer<typeof resetPasswordFormSchema>;
type ChangePasswordFormSchemaType = z.infer<typeof changePasswordFormSchema>;
type VerifyEmailFormSchemaType = z.infer<typeof verifyEmailFormSchema>;
type UpdateProfileFormSchemaType = z.infer<typeof updateProfileFormSchema>;
interface AuthApiResponse<T = any> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
    code?: string;
}
interface AuthResult {
    success: boolean;
    user?: AuthUser;
    error?: string;
    status?: number;
    code?: string;
}
interface StoreAuthResult {
    success: boolean;
    store?: any;
    userId?: number;
    error?: string;
    status?: number;
    code?: string;
}

declare class AuthCore {
    private config;
    constructor(config: AuthConfig);
    /**
     * Create NextAuth configuration
     */
    createAuthConfig(): any;
    /**
     * Create NextAuth instance
     */
    createAuth(): any;
}
/**
 * Factory function to create auth instance
 */
declare function createAuth(config: AuthConfig): any;

declare class AuthService {
    private static db;
    /**
     * Initialize the database connection
     */
    static initialize(databaseUrl: string): void;
    /**
     * Get database instance
     */
    static getDb(): any;
    /**
     * Get user by identifier (email or username)
     */
    static getUserByIdentifier(identifier: string): Promise<AuthUser | null>;
    /**
     * Get user by ID
     */
    static getUserById(id: string): Promise<AuthUser | null>;
    /**
     * Create a new user
     */
    static createUser(userData: {
        name: string;
        username: string;
        email: string;
        password: string;
        phone: string;
        plan?: string;
        website_url?: string;
    }): Promise<AuthResult>;
    /**
     * Verify user credentials
     */
    static verifyCredentials(username: string, password: string): Promise<AuthResult>;
    /**
     * Check if username is unique
     */
    static isUsernameUnique(username: string): Promise<boolean>;
    /**
     * Check if email is unique
     */
    static isEmailUnique(email: string): Promise<boolean>;
    /**
     * Check if phone is unique
     */
    static isPhoneUnique(phone: string): Promise<boolean>;
    /**
     * Check if website URL is unique
     */
    static isWebsiteUnique(website_url: string): Promise<boolean>;
    /**
     * Update user email verification status
     */
    static verifyEmail(userId: string): Promise<AuthResult>;
}

interface LoginFormProps {
    onSubmit?: (values: LoginFormSchemaType) => Promise<{
        success: boolean;
        error?: string;
        message?: string;
    }>;
    onSuccess?: () => void;
    onError?: (error: string) => void;
    redirectTo?: string;
    showResendVerification?: boolean;
    onResendVerification?: (identifier: string) => Promise<{
        success: boolean;
        error?: string;
    }>;
    forgotPasswordLink?: string;
    showRememberMe?: boolean;
    className?: string;
    translations?: {
        title?: string;
        submitting?: string;
        loading_message?: string;
        error_title?: string;
        url_error?: string;
        resending?: string;
        resend_verification?: string;
        fields?: {
            username?: string;
            password?: string;
        };
        submit?: string;
        dont_have_account?: string;
        register?: string;
        forgot_password?: string;
        remember_me?: string;
    };
}
declare const LoginForm: React__default.FC<LoginFormProps>;

interface RegisterFormField {
    name: keyof RegisterFormSchemaType;
    label: string;
    placeholder: string;
    type?: 'text' | 'email' | 'password';
    required?: boolean;
    validation?: {
        minLength?: number;
        maxLength?: number;
        pattern?: RegExp;
        message?: string;
    };
    uniquenessCheck?: (value: string) => Promise<{
        exists: boolean;
    }>;
}
interface RegisterFormProps {
    onSubmit?: (values: RegisterFormSchemaType) => Promise<{
        success: boolean;
        error?: string;
        message?: string;
    }>;
    onSuccess?: () => void;
    onError?: (error: string) => void;
    redirectTo?: string;
    className?: string;
    fields?: RegisterFormField[];
    translations?: {
        title?: string;
        description?: string;
        submit?: string;
        submitting?: string;
        success_title?: string;
        success_message?: string;
        error_title?: string;
        already_have_account?: string;
        login?: string;
        fields?: {
            name?: string;
            username?: string;
            email?: string;
            password?: string;
            confirm_password?: string;
            username_already_taken?: string;
            email_already_taken?: string;
        };
    };
    onCheckUniqueness?: {
        username?: (value: string) => Promise<{
            exists: boolean;
        }>;
        email?: (value: string) => Promise<{
            exists: boolean;
        }>;
    };
}
declare const RegisterForm: React__default.FC<RegisterFormProps>;

interface ForgotPasswordFormProps {
    onSubmit?: (values: ForgotPasswordFormSchemaType) => Promise<{
        success: boolean;
        error?: string;
        message?: string;
    }>;
    onSuccess?: () => void;
    onError?: (error: string) => void;
    onBackToLogin?: () => void;
    className?: string;
    translations?: {
        title?: string;
        description?: string;
        email_label?: string;
        email_placeholder?: string;
        submit?: string;
        submitting?: string;
        back_to_login?: string;
        success_title?: string;
        success_message?: string;
        error_title?: string;
    };
}
declare const ForgotPasswordForm: React__default.FC<ForgotPasswordFormProps>;

interface ResetPasswordFormProps {
    onSubmit?: (values: ResetPasswordFormSchemaType) => Promise<{
        success: boolean;
        error?: string;
        message?: string;
    }>;
    onSuccess?: () => void;
    onError?: (error: string) => void;
    token?: string;
    className?: string;
    translations?: {
        title?: string;
        description?: string;
        password_label?: string;
        password_placeholder?: string;
        confirm_password_label?: string;
        confirm_password_placeholder?: string;
        submit?: string;
        submitting?: string;
        success_title?: string;
        success_message?: string;
        error_title?: string;
    };
}
declare const ResetPasswordForm: React__default.FC<ResetPasswordFormProps>;

interface ChangePasswordFormProps {
    onSubmit?: (values: ChangePasswordFormSchemaType) => Promise<{
        success: boolean;
        error?: string;
        message?: string;
    }>;
    onSuccess?: () => void;
    onError?: (error: string) => void;
    className?: string;
    translations?: {
        title?: string;
        description?: string;
        current_password_label?: string;
        current_password_placeholder?: string;
        new_password_label?: string;
        new_password_placeholder?: string;
        confirm_password_label?: string;
        confirm_password_placeholder?: string;
        submit?: string;
        submitting?: string;
        success_title?: string;
        success_message?: string;
        error_title?: string;
    };
}
declare const ChangePasswordForm: React__default.FC<ChangePasswordFormProps>;

interface VerifyEmailFormProps {
    onSubmit?: (values: VerifyEmailFormSchemaType) => Promise<{
        success: boolean;
        error?: string;
        message?: string;
    }>;
    onSuccess?: () => void;
    onError?: (error: string) => void;
    onResendVerification?: () => Promise<{
        success: boolean;
        error?: string;
        message?: string;
    }>;
    token?: string;
    email?: string;
    className?: string;
    translations?: {
        title?: string;
        description?: string;
        token_label?: string;
        token_placeholder?: string;
        submit?: string;
        submitting?: string;
        resend?: string;
        resending?: string;
        success_title?: string;
        success_message?: string;
        error_title?: string;
        resend_success?: string;
        resend_error?: string;
    };
}
declare const VerifyEmailForm: React__default.FC<VerifyEmailFormProps>;

interface UpdateProfileFormProps {
    onSubmit?: (values: UpdateProfileFormSchemaType) => Promise<{
        success: boolean;
        error?: string;
        message?: string;
    }>;
    onSuccess?: () => void;
    onError?: (error: string) => void;
    initialValues?: Partial<UpdateProfileFormSchemaType>;
    className?: string;
    translations?: {
        title?: string;
        description?: string;
        name_label?: string;
        name_placeholder?: string;
        username_label?: string;
        username_placeholder?: string;
        email_label?: string;
        email_placeholder?: string;
        phone_label?: string;
        phone_placeholder?: string;
        website_url_label?: string;
        website_url_placeholder?: string;
        submit?: string;
        submitting?: string;
        success_title?: string;
        success_message?: string;
        error_title?: string;
        username_already_taken?: string;
        email_already_taken?: string;
        phone_already_taken?: string;
        website_url_already_taken?: string;
    };
    onCheckUniqueness?: {
        username?: (value: string) => Promise<{
            exists: boolean;
        }>;
        email?: (value: string) => Promise<{
            exists: boolean;
        }>;
        phone?: (value: string) => Promise<{
            exists: boolean;
        }>;
        website?: (value: string) => Promise<{
            exists: boolean;
        }>;
    };
}
declare const UpdateProfileForm: React__default.FC<UpdateProfileFormProps>;

interface LoginPageProps {
    config: AuthConfig;
    onSubmit?: (values: any) => Promise<{
        success: boolean;
        error?: string;
        message?: string;
    }>;
    onSuccess?: () => void;
    onError?: (error: string) => void;
    onResendVerification?: (identifier: string) => Promise<{
        success: boolean;
        error?: string;
    }>;
    translations?: {
        title?: string;
        description?: string;
        [key: string]: any;
    };
    className?: string;
}
declare const LoginPage: React__default.FC<LoginPageProps>;

interface RegisterPageProps {
    config: AuthConfig;
    onSubmit?: (values: any) => Promise<{
        success: boolean;
        error?: string;
        message?: string;
    }>;
    onSuccess?: () => void;
    onError?: (error: string) => void;
    fields?: any[];
    translations?: {
        title?: string;
        description?: string;
        [key: string]: any;
    };
    onCheckUniqueness?: {
        username?: (value: string) => Promise<{
            exists: boolean;
        }>;
        email?: (value: string) => Promise<{
            exists: boolean;
        }>;
    };
    className?: string;
}
declare const RegisterPage: React__default.FC<RegisterPageProps>;

interface ForgotPasswordPageProps {
    config: AuthConfig;
    onSubmit?: (values: any) => Promise<{
        success: boolean;
        error?: string;
        message?: string;
    }>;
    onSuccess?: () => void;
    onError?: (error: string) => void;
    onBackToLogin?: () => void;
    translations?: any;
}
declare const ForgotPasswordPage: React.FC<ForgotPasswordPageProps>;

interface ResetPasswordPageProps {
    config: AuthConfig;
    onSubmit?: (values: any) => Promise<{
        success: boolean;
        error?: string;
        message?: string;
    }>;
    onSuccess?: () => void;
    onError?: (error: string) => void;
    token?: string;
    translations?: any;
}
declare const ResetPasswordPage: React.FC<ResetPasswordPageProps>;

interface ChangePasswordPageProps {
    config: AuthConfig;
    onSubmit?: (values: any) => Promise<{
        success: boolean;
        error?: string;
        message?: string;
    }>;
    onSuccess?: () => void;
    onError?: (error: string) => void;
    translations?: any;
}
declare const ChangePasswordPage: React.FC<ChangePasswordPageProps>;

interface VerifyEmailPageProps {
    config: AuthConfig;
    onSubmit?: (values: any) => Promise<{
        success: boolean;
        error?: string;
        message?: string;
    }>;
    onSuccess?: () => void;
    onError?: (error: string) => void;
    onResendVerification?: () => Promise<{
        success: boolean;
        error?: string;
        message?: string;
    }>;
    token?: string;
    email?: string;
    translations?: any;
}
declare const VerifyEmailPage: React.FC<VerifyEmailPageProps>;

interface UpdateProfilePageProps {
    config: AuthConfig;
    onSubmit?: (values: any) => Promise<{
        success: boolean;
        error?: string;
        message?: string;
    }>;
    onSuccess?: () => void;
    onError?: (error: string) => void;
    initialValues?: any;
    translations?: any;
    onCheckUniqueness?: any;
}
declare const UpdateProfilePage: React.FC<UpdateProfilePageProps>;

interface UseAuthReturn {
    user: AuthUser | null;
    session: AuthSession | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    isError: boolean;
    error: Error | null;
}
/**
 * Custom hook for authentication state
 */
declare function useAuth(): UseAuthReturn;
/**
 * Hook for checking if user has specific role
 */
declare function useRole(requiredRole: string): boolean;
/**
 * Hook for checking if user is superuser
 */
declare function useIsSuperuser(): boolean;
/**
 * Hook for checking if user has specific plan
 */
declare function usePlan(requiredPlan: string): boolean;
/**
 * Hook for checking if user is active
 */
declare function useIsActive(): boolean;

declare class PasswordUtils {
    /**
     * Hash a password using bcrypt
     */
    static hashPassword(password: string): Promise<string>;
    /**
     * Compare a password with its hash
     */
    static comparePassword(password: string, hash: string): Promise<boolean>;
    /**
     * Validate password strength
     */
    static validatePasswordStrength(password: string): {
        isValid: boolean;
        errors: string[];
    };
    /**
     * Generate a random password
     */
    static generateRandomPassword(length?: number): string;
}

/**
 * Input validation utilities for forms
 */
declare const handleUsernameInput: (field: any) => (e: React.FormEvent<HTMLInputElement>) => void;
declare const handlePhoneInput: (field: any) => (e: React.FormEvent<HTMLInputElement>) => void;
declare const handleNoSpacesInput: (field: any) => (e: React.FormEvent<HTMLInputElement>) => void;
declare const normalizePhoneNumber: (phone: string) => string;
declare const validateEmail: (email: string) => boolean;
declare const validatePhone: (phone: string) => boolean;
declare const validateUrl: (url: string) => boolean;
declare const sanitizeInput: (input: string) => string;

declare const buttonVariants: (props?: ({
    variant?: "link" | "default" | "destructive" | "outline" | "secondary" | "ghost" | null | undefined;
    size?: "default" | "sm" | "lg" | "icon" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface ButtonProps extends React$1.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
    asChild?: boolean;
}
declare const Button: React$1.ForwardRefExoticComponent<ButtonProps & React$1.RefAttributes<HTMLButtonElement>>;

interface InputProps extends React$1.InputHTMLAttributes<HTMLInputElement> {
}
declare const Input: React$1.ForwardRefExoticComponent<InputProps & React$1.RefAttributes<HTMLInputElement>>;

declare const Label: React$1.ForwardRefExoticComponent<Omit<_radix_ui_react_label.LabelProps & React$1.RefAttributes<HTMLLabelElement>, "ref"> & VariantProps<(props?: class_variance_authority_types.ClassProp | undefined) => string> & React$1.RefAttributes<HTMLLabelElement>>;

declare const RadioGroup: React$1.ForwardRefExoticComponent<Omit<RadioGroupPrimitive.RadioGroupProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const RadioGroupItem: React$1.ForwardRefExoticComponent<Omit<RadioGroupPrimitive.RadioGroupItemProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;

declare const Form: <TFieldValues extends FieldValues, TContext = any, TTransformedValues = TFieldValues>(props: react_hook_form.FormProviderProps<TFieldValues, TContext, TTransformedValues>) => React$1.JSX.Element;
declare const FormField: <TFieldValues extends FieldValues = FieldValues, TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>>({ ...props }: ControllerProps<TFieldValues, TName>) => React$1.JSX.Element;
declare const FormItem: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLDivElement> & React$1.RefAttributes<HTMLDivElement>>;
declare const FormLabel: React$1.ForwardRefExoticComponent<Omit<Omit<_radix_ui_react_label.LabelProps & React$1.RefAttributes<HTMLLabelElement>, "ref"> & class_variance_authority.VariantProps<(props?: class_variance_authority_types.ClassProp | undefined) => string> & React$1.RefAttributes<HTMLLabelElement>, "ref"> & React$1.RefAttributes<HTMLLabelElement>>;
declare const FormControl: React$1.ForwardRefExoticComponent<Omit<_radix_ui_react_slot.SlotProps & React$1.RefAttributes<HTMLElement>, "ref"> & React$1.RefAttributes<HTMLElement>>;
declare const FormDescription: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLParagraphElement> & React$1.RefAttributes<HTMLParagraphElement>>;
declare const FormMessage: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLParagraphElement> & React$1.RefAttributes<HTMLParagraphElement>>;

export { type AuthApiResponse, type AuthConfig, AuthCore, type AuthResult, AuthService, type AuthSession, type AuthUser, Button, ChangePasswordForm, type ChangePasswordFormSchemaType, ChangePasswordPage, ForgotPasswordForm, type ForgotPasswordFormSchemaType, ForgotPasswordPage, Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage, Input, Label, LoginForm, type LoginFormSchemaType, LoginPage, PasswordUtils, RadioGroup, RadioGroupItem, RegisterForm, type RegisterFormSchemaType, RegisterPage, ResetPasswordForm, type ResetPasswordFormSchemaType, ResetPasswordPage, type StoreAuthResult, UpdateProfileForm, type UpdateProfileFormSchemaType, UpdateProfilePage, VerifyEmailForm, type VerifyEmailFormSchemaType, VerifyEmailPage, changePasswordFormSchema, createAuth, forgotPasswordFormSchema, handleNoSpacesInput, handlePhoneInput, handleUsernameInput, loginFormSchema, normalizePhoneNumber, registerFormSchema, resetPasswordFormSchema, sanitizeInput, updateProfileFormSchema, useAuth, useIsActive, useIsSuperuser, usePlan, useRole, validateEmail, validatePhone, validateUrl, verifyEmailFormSchema };
