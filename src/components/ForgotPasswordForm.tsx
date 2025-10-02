'use client';

import React, { useTransition, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, ArrowLeft } from 'lucide-react';

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from './ui/form';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { forgotPasswordFormSchema, ForgotPasswordFormSchemaType } from '../types/auth';

interface ForgotPasswordFormProps {
  onSubmit?: (values: ForgotPasswordFormSchemaType) => Promise<{ success: boolean; error?: string; message?: string }>;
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

export const ForgotPasswordForm: React.FC<ForgotPasswordFormProps> = ({
  onSubmit,
  onSuccess,
  onError,
  onBackToLogin,
  className = '',
  translations = {},
}) => {
  const [error, setError] = useState<string | undefined>("");
  const [success, setSuccess] = useState<string | undefined>("");
  const [isPending, startTransition] = useTransition();

  const form = useForm<ForgotPasswordFormSchemaType>({
    resolver: zodResolver(forgotPasswordFormSchema),
    defaultValues: {
      email: "",
    }
  });

  const handleSubmit = async (values: ForgotPasswordFormSchemaType) => {
    setError("");
    setSuccess("");
    
    startTransition(async () => {
      try {
        let result = { success: true };

        // Use custom onSubmit if provided, otherwise use default
        if (onSubmit) {
          result = await onSubmit(values);
        }

        if (!result.success) {
          const errorMessage = (result as any).error || 'Failed to send reset email';
          setError(errorMessage);
          onError?.(errorMessage);
          return;
        }

        // Show success message
        setSuccess(translations.success_message || "Password reset email sent! Please check your inbox and follow the instructions.");
        onSuccess?.();
      } catch (error: any) {
        console.error('Forgot password error:', error);
        const errorMessage = 'Failed to send reset email. Please try again.';
        setError(errorMessage);
        onError?.(errorMessage);
      }
    });
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <div className="text-center">
        <div className="flex justify-center mb-4">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
            <Mail className="w-6 h-6 text-blue-600" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-gray-900">
          {translations.title || 'Forgot Password?'}
        </h2>
        <p className="text-gray-600 mt-2">
          {translations.description || 'Enter your email address and we\'ll send you a link to reset your password.'}
        </p>
      </div>

      {/* Success State */}
      {success ? (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center">
            <div className="w-5 h-5 bg-green-600 rounded-full flex items-center justify-center mr-3">
              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <h3 className="text-sm font-medium text-green-800">
                {translations.success_title || 'Email Sent!'}
              </h3>
              <p className="text-sm text-green-700 mt-1">{success}</p>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Loading State */}
          {isPending && (
            <div className="flex items-center justify-center p-4 bg-blue-50 rounded-lg">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-2"></div>
              <span className="text-sm text-blue-600">
                {translations.submitting || 'Sending reset email...'}
              </span>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-red-600 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <div>
                  <h3 className="text-sm font-medium text-red-800">
                    {translations.error_title || 'Error'}
                  </h3>
                  <p className="text-sm text-red-700 mt-1">{error}</p>
                </div>
              </div>
            </div>
          )}

          {/* Form */}
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{translations.email_label || 'Email Address'}</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        disabled={isPending}
                        placeholder={translations.email_placeholder || 'Enter your email address'}
                        type='email'
                        className={form.formState.errors.email ? 'border-red-500' : ''}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                variant='default'
                disabled={isPending}
                className="w-full"
              >
                {isPending ? (translations.submitting || 'Sending...') : (translations.submit || 'Send Reset Link')}
              </Button>
            </form>
          </Form>
        </>
      )}

      {/* Back to Login */}
      <div className="text-center">
        <Button
          type="button"
          variant="outline"
          onClick={onBackToLogin}
          className="w-full"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          {translations.back_to_login || 'Back to Login'}
        </Button>
      </div>
    </div>
  );
};
