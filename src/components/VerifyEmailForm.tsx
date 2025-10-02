'use client';

import React, { useTransition, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, CheckCircle, RefreshCw } from 'lucide-react';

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
import { verifyEmailFormSchema, VerifyEmailFormSchemaType } from '../types/auth';

interface VerifyEmailFormProps {
  onSubmit?: (values: VerifyEmailFormSchemaType) => Promise<{ success: boolean; error?: string; message?: string }>;
  onSuccess?: () => void;
  onError?: (error: string) => void;
  onResendVerification?: () => Promise<{ success: boolean; error?: string; message?: string }>;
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

export const VerifyEmailForm: React.FC<VerifyEmailFormProps> = ({
  onSubmit,
  onSuccess,
  onError,
  onResendVerification,
  token,
  email,
  className = '',
  translations = {},
}) => {
  const [error, setError] = useState<string | undefined>("");
  const [success, setSuccess] = useState<string | undefined>("");
  const [resendSuccess, setResendSuccess] = useState<string | undefined>("");
  const [resendError, setResendError] = useState<string | undefined>("");
  const [isPending, startTransition] = useTransition();
  const [isResending, setIsResending] = useState(false);

  const form = useForm<VerifyEmailFormSchemaType>({
    resolver: zodResolver(verifyEmailFormSchema),
    defaultValues: {
      token: token || "",
    }
  });

  const handleSubmit = async (values: VerifyEmailFormSchemaType) => {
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
          const errorMessage = (result as any).error || 'Failed to verify email';
          setError(errorMessage);
          onError?.(errorMessage);
          return;
        }

        // Show success message
        setSuccess(translations.success_message || "Email verified successfully! You can now log in.");
        onSuccess?.();
      } catch (error: any) {
        console.error('Verify email error:', error);
        const errorMessage = 'Failed to verify email. Please try again.';
        setError(errorMessage);
        onError?.(errorMessage);
      }
    });
  };

  const handleResendVerification = async () => {
    setResendError("");
    setResendSuccess("");
    setIsResending(true);

    try {
      if (onResendVerification) {
        const result = await onResendVerification();
        if (result.success) {
          setResendSuccess(translations.resend_success || "Verification email sent! Please check your inbox.");
        } else {
          setResendError(result.error || translations.resend_error || "Failed to resend verification email.");
        }
      }
    } catch (error: any) {
      console.error('Resend verification error:', error);
      setResendError(translations.resend_error || "Failed to resend verification email.");
    } finally {
      setIsResending(false);
    }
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
          {translations.title || 'Verify Your Email'}
        </h2>
        <p className="text-gray-600 mt-2">
          {translations.description || 'Please enter the verification code sent to your email address.'}
        </p>
        {email && (
          <p className="text-sm text-gray-500 mt-1">
            Sent to: <span className="font-medium">{email}</span>
          </p>
        )}
      </div>

      {/* Success State */}
      {success ? (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center">
            <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
            <div>
              <h3 className="text-sm font-medium text-green-800">
                {translations.success_title || 'Email Verified!'}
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
                {translations.submitting || 'Verifying email...'}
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

          {/* Resend Success/Error */}
          {resendSuccess && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center">
                <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                <p className="text-sm text-green-700">{resendSuccess}</p>
              </div>
            </div>
          )}

          {resendError && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-red-600 mr-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <p className="text-sm text-red-700">{resendError}</p>
              </div>
            </div>
          )}

          {/* Form */}
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="token"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{translations.token_label || 'Verification Code'}</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        disabled={isPending}
                        placeholder={translations.token_placeholder || 'Enter verification code'}
                        className={form.formState.errors.token ? 'border-red-500' : ''}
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
                {isPending ? (translations.submitting || 'Verifying...') : (translations.submit || 'Verify Email')}
              </Button>
            </form>
          </Form>

          {/* Resend Verification */}
          {onResendVerification && (
            <div className="text-center">
              <Button
                type="button"
                variant="outline"
                onClick={handleResendVerification}
                disabled={isResending}
                className="w-full"
              >
                {isResending ? (
                  <>
                    <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                    {translations.resending || 'Resending...'}
                  </>
                ) : (
                  <>
                    <RefreshCw className="mr-2 h-4 w-4" />
                    {translations.resend || 'Resend Verification Code'}
                  </>
                )}
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
};
