'use client';

import React, { useTransition, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSearchParams, useRouter } from "next/navigation";
import { signIn } from 'next-auth/react';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from './ui/form';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';
import { loginFormSchema, LoginFormSchemaType } from '../types/auth';

interface LoginFormProps {
  onSubmit?: (values: LoginFormSchemaType) => Promise<{ success: boolean; error?: string; message?: string }>;
  onSuccess?: () => void;
  onError?: (error: string) => void;
  redirectTo?: string;
  showResendVerification?: boolean;
  onResendVerification?: (identifier: string) => Promise<{ success: boolean; error?: string }>;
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

export const LoginForm: React.FC<LoginFormProps> = ({
  onSubmit,
  onSuccess,
  onError,
  redirectTo = '/dashboard',
  showResendVerification = true,
  onResendVerification,
  forgotPasswordLink = '/forgot-password',
  showRememberMe = true,
  className = '',
  translations = {},
}) => {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState<string | undefined>("");
  const [resendLoading, setResendLoading] = useState(false);

  const callbackUrl = searchParams.get("callbackUrl") as string;

  const urlError =
    searchParams.get("error") === "OAuthAccountNotLinked"
      ? "Email not linked to account"
      : "";

  const form = useForm<LoginFormSchemaType>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const handleSubmit = async (values: LoginFormSchemaType) => {
    setError("");

    startTransition(async () => {
      try {
        let result = { success: true };

        // Use custom onSubmit if provided, otherwise use default
        if (onSubmit) {
          result = await onSubmit(values);
        }

        if (!result.success) {
          const errorMessage = (result as any).error || 'Login failed';
          setError(errorMessage);
          onError?.(errorMessage);
          return;
        }

        // If login successful, sign in with NextAuth
        const signInResult = await signIn('credentials', {
          username: values.username,
          password: values.password,
          redirect: false,
        });

        if (signInResult?.error) {
          setError('Session creation failed. Please try again.');
          onError?.('Session creation failed. Please try again.');
          return;
        }

        toast.success((result as any).message || "Login successful!");
        
        setTimeout(() => {
          if (callbackUrl) {
            router.push(callbackUrl);
          } else {
            router.push(redirectTo);
          }
          onSuccess?.();
        }, 1000);

      } catch (error) {
        console.error('[LOGIN FORM] Error:', error);
        const errorMessage = 'An unexpected error occurred during login.';
        setError(errorMessage);
        onError?.(errorMessage);
      }
    });
  };

  // Helper to check if error is for unverified email
  const isNotVerifiedError = error && error.toLowerCase().includes('verify your email');

  // Handler for resend verification
  const handleResendVerification = async () => {
    if (!onResendVerification) return;
    
    setResendLoading(true);
    try {
      const identifier = form.getValues('username');
      const result = await onResendVerification(identifier);
      if (result.success) {
        toast.success('Verification email sent!');
      } else {
        toast.error(result.error || 'Failed to send verification email.');
      }
    } catch (err) {
      toast.error('Failed to send verification email.');
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Loading State */}
      {isPending && (
        <div className="flex items-center justify-center p-4 bg-blue-50 rounded-lg">
          <Loader2 className="w-4 h-4 animate-spin mr-2" />
          <span className="text-sm text-blue-600">
            {translations.loading_message || 'Signing you in...'}
          </span>
        </div>
      )}

      {/* Error State */}
      {(error || urlError) && (
        <>
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-center">
              <div className="text-red-600">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-red-800">
                  {translations.error_title || 'Login Error'}
                </h3>
                <p className="text-sm text-red-700 mt-1">
                  {error || translations.url_error || urlError}
                </p>
              </div>
            </div>
          </div>
          
          {/* Resend verification button for unverified email error */}
          {isNotVerifiedError && showResendVerification && onResendVerification && (
            <div className="flex justify-center mt-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={resendLoading}
                onClick={handleResendVerification}
              >
                {resendLoading ? (translations.resending || 'Sending...') : (translations.resend_verification || 'Resend Verification')}
              </Button>
            </div>
          )}
        </>
      )}

      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
          <div className="space-y-4">
            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{translations.fields?.username || 'Username or Email'}</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      disabled={isPending}
                      placeholder='johndoe@example.com'
                      className={form.formState.errors.username ? 'border-red-500' : ''}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{translations.fields?.password || 'Password'}</FormLabel>
                  <FormControl>
                    <Input
                      {...field}
                      disabled={isPending}
                      placeholder={translations.fields?.password || 'Password'}
                      type='password'
                      autoComplete='current-password'
                      className={form.formState.errors.password ? 'border-red-500' : ''}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            {/* Forgot Password Link */}
            <div className="text-right">
              <a 
                href={forgotPasswordLink}
                className="text-sm text-blue-600 hover:text-blue-800 hover:underline"
              >
                {translations.forgot_password || 'Forgot your password?'}
              </a>
            </div>
            
            {/* Remember Me Checkbox */}
            {showRememberMe && (
              <div className="flex items-center space-x-2">
                <Checkbox id="remember-me" />
                <label 
                  htmlFor="remember-me" 
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  {translations.remember_me || 'Remember me'}
                </label>
              </div>
            )}
            <div>
              <Button 
                variant='default'
                className='w-full' 
                disabled={isPending}
              >
                {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isPending ? (translations.submitting || 'Signing in...') : (translations.submit || 'Sign In')}
              </Button>
            </div>
          </div>
        </form>
      </Form>

      {/* Register Link */}
      <div className='text-center text-gray-600'>
        {translations.dont_have_account || "Don't have an account?"}{' '}
        <a className='text-blue-600 hover:text-blue-800' href="/register">
          {translations.register || 'Register'}
        </a>
      </div>
    </div>
  );
};
