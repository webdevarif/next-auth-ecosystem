'use client';

import React, { useTransition, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { KeyRound, CheckCircle } from 'lucide-react';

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
import { changePasswordFormSchema, ChangePasswordFormSchemaType } from '../types/auth';

interface ChangePasswordFormProps {
  onSubmit?: (values: ChangePasswordFormSchemaType) => Promise<{ success: boolean; error?: string; message?: string }>;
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

export const ChangePasswordForm: React.FC<ChangePasswordFormProps> = ({
  onSubmit,
  onSuccess,
  onError,
  className = '',
  translations = {},
}) => {
  const [error, setError] = useState<string | undefined>("");
  const [success, setSuccess] = useState<string | undefined>("");
  const [isPending, startTransition] = useTransition();

  const form = useForm<ChangePasswordFormSchemaType>({
    resolver: zodResolver(changePasswordFormSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    }
  });

  const handleSubmit = async (values: ChangePasswordFormSchemaType) => {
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
          const errorMessage = (result as any).error || 'Failed to change password';
          setError(errorMessage);
          onError?.(errorMessage);
          return;
        }

        // Show success message and reset form
        setSuccess(translations.success_message || "Password changed successfully!");
        form.reset();
        onSuccess?.();
      } catch (error: any) {
        console.error('Change password error:', error);
        const errorMessage = 'Failed to change password. Please try again.';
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
            <KeyRound className="w-6 h-6 text-blue-600" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-gray-900">
          {translations.title || 'Change Password'}
        </h2>
        <p className="text-gray-600 mt-2">
          {translations.description || 'Update your password to keep your account secure.'}
        </p>
      </div>

      {/* Success State */}
      {success ? (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center">
            <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
            <div>
              <h3 className="text-sm font-medium text-green-800">
                {translations.success_title || 'Password Changed!'}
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
                {translations.submitting || 'Changing password...'}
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
                name="currentPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{translations.current_password_label || 'Current Password'}</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        disabled={isPending}
                        placeholder={translations.current_password_placeholder || 'Enter your current password'}
                        type='password'
                        autoComplete='current-password'
                        className={form.formState.errors.currentPassword ? 'border-red-500' : ''}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="newPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{translations.new_password_label || 'New Password'}</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        disabled={isPending}
                        placeholder={translations.new_password_placeholder || 'Enter your new password'}
                        type='password'
                        autoComplete='new-password'
                        className={form.formState.errors.newPassword ? 'border-red-500' : ''}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="confirmPassword"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{translations.confirm_password_label || 'Confirm New Password'}</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        disabled={isPending}
                        placeholder={translations.confirm_password_placeholder || 'Confirm your new password'}
                        type='password'
                        autoComplete='new-password'
                        className={form.formState.errors.confirmPassword ? 'border-red-500' : ''}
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
                {isPending ? (translations.submitting || 'Changing...') : (translations.submit || 'Change Password')}
              </Button>
            </form>
          </Form>
        </>
      )}
    </div>
  );
};
