'use client';

import React, { useTransition, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { User, CheckCircle } from 'lucide-react';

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
import { updateProfileFormSchema, UpdateProfileFormSchemaType } from '../types/auth';
import { handleUsernameInput, handlePhoneInput, handleNoSpacesInput, normalizePhoneNumber } from '../utils/validation';

interface UpdateProfileFormProps {
  onSubmit?: (values: UpdateProfileFormSchemaType) => Promise<{ success: boolean; error?: string; message?: string }>;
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
    username?: (value: string) => Promise<{ exists: boolean }>;
    email?: (value: string) => Promise<{ exists: boolean }>;
    phone?: (value: string) => Promise<{ exists: boolean }>;
    website?: (value: string) => Promise<{ exists: boolean }>;
  };
}

export const UpdateProfileForm: React.FC<UpdateProfileFormProps> = ({
  onSubmit,
  onSuccess,
  onError,
  initialValues,
  className = '',
  translations = {},
  onCheckUniqueness,
}) => {
  const [error, setError] = useState<string | undefined>("");
  const [success, setSuccess] = useState<string | undefined>("");
  const [isPending, startTransition] = useTransition();

  const form = useForm<UpdateProfileFormSchemaType>({
    resolver: zodResolver(updateProfileFormSchema),
    defaultValues: {
      name: initialValues?.name || "",
      username: initialValues?.username || "",
      email: initialValues?.email || "",
      phone: initialValues?.phone || "",
      website_url: initialValues?.website_url || "",
    }
  });

  const handleSubmit = async (values: UpdateProfileFormSchemaType) => {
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
          const errorMessage = (result as any).error || 'Failed to update profile';
          setError(errorMessage);
          onError?.(errorMessage);
          return;
        }

        // Show success message
        setSuccess(translations.success_message || "Profile updated successfully!");
        onSuccess?.();
      } catch (error: any) {
        console.error('Update profile error:', error);
        const errorMessage = 'Failed to update profile. Please try again.';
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
            <User className="w-6 h-6 text-blue-600" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-gray-900">
          {translations.title || 'Update Profile'}
        </h2>
        <p className="text-gray-600 mt-2">
          {translations.description || 'Update your personal information below.'}
        </p>
      </div>

      {/* Success State */}
      {success ? (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center">
            <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
            <div>
              <h3 className="text-sm font-medium text-green-800">
                {translations.success_title || 'Profile Updated!'}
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
                {translations.submitting || 'Updating profile...'}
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
              <div className="grid grid-cols-2 gap-x-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{translations.name_label || 'Full Name'}</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          disabled={isPending}
                          placeholder={translations.name_placeholder || 'John Doe'}
                          className={form.formState.errors.name ? 'border-red-500' : ''}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{translations.username_label || 'Username'}</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            {...field}
                            disabled={isPending}
                            placeholder={translations.username_placeholder || 'johndoe'}
                            className={form.formState.errors.username ? 'border-red-500 pr-10' : ''}
                            onInput={handleUsernameInput(field)}
                            onBlur={async (e: React.FocusEvent<HTMLInputElement>) => {
                              field.onBlur?.();
                              await form.trigger('username');
                              if (!form.formState.errors.username && onCheckUniqueness?.username) {
                                const res = await onCheckUniqueness.username(e.target.value);
                                if (res.exists) {
                                  form.setError('username', { type: 'manual', message: translations.username_already_taken || 'Username already taken' });
                                } else {
                                  form.clearErrors('username');
                                }
                              }
                            }}
                          />
                          {form.formState.errors.username && (
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-red-500 cursor-pointer" title={form.formState.errors.username.message}>
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                              </svg>
                            </span>
                          )}
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="grid grid-cols-2 gap-x-4">
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{translations.phone_label || 'Phone'}</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            {...field}
                            disabled={isPending}
                            placeholder={translations.phone_placeholder || '+8801xxxxxxxx'}
                            className={form.formState.errors.phone ? 'border-red-500 pr-10' : ''}
                            onInput={handlePhoneInput(field)}
                            onBlur={async (e: React.FocusEvent<HTMLInputElement>) => {
                              field.onBlur?.();
                              const raw = e.target.value;
                              const normalized = normalizePhoneNumber(raw);
                              let exists = false;
                              if (raw && normalized && raw !== normalized && onCheckUniqueness?.phone) {
                                const resRaw = await onCheckUniqueness.phone(raw);
                                const resNorm = await onCheckUniqueness.phone(normalized);
                                exists = resRaw.exists || resNorm.exists;
                              } else if (onCheckUniqueness?.phone) {
                                const res = await onCheckUniqueness.phone(raw);
                                exists = res.exists;
                              }
                              if (exists) {
                                form.setError('phone', { type: 'manual', message: translations.phone_already_taken || 'Phone already taken' });
                              } else {
                                form.clearErrors('phone');
                              }
                            }}
                          />
                          {form.formState.errors.phone && (
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-red-500 cursor-pointer" title={form.formState.errors.phone.message}>
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                              </svg>
                            </span>
                          )}
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{translations.email_label || 'Email'}</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Input
                            {...field}
                            disabled={isPending}
                            placeholder={translations.email_placeholder || 'john.doe@example.com'}
                            type='email'
                            className={form.formState.errors.email ? 'border-red-500 pr-10' : ''}
                            onInput={handleNoSpacesInput(field)}
                            onBlur={async (e: React.FocusEvent<HTMLInputElement>) => {
                              field.onBlur?.();
                              if (onCheckUniqueness?.email) {
                                const res = await onCheckUniqueness.email(e.target.value);
                                if (res.exists) {
                                  form.setError('email', { type: 'manual', message: translations.email_already_taken || 'Email already taken' });
                                } else {
                                  form.clearErrors('email');
                                }
                              }
                            }}
                          />
                          {form.formState.errors.email && (
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-red-500 cursor-pointer" title={form.formState.errors.email.message}>
                              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                              </svg>
                            </span>
                          )}
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="website_url"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{translations.website_url_label || 'Website URL'}</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          {...field}
                          disabled={isPending}
                          placeholder={translations.website_url_placeholder || 'https://example.com'}
                          type='url'
                          className={form.formState.errors.website_url ? 'border-red-500 pr-10' : ''}
                          onInput={handleNoSpacesInput(field)}
                          onBlur={async (e: React.FocusEvent<HTMLInputElement>) => {
                            field.onBlur?.();
                            const valid = await form.trigger('website_url');
                            if (!valid) return;

                            if (onCheckUniqueness?.website) {
                              const res = await onCheckUniqueness.website(e.target.value);
                              if (res.exists) {
                                form.setError('website_url', { type: 'manual', message: translations.website_url_already_taken || 'Website URL already taken' });
                              } else {
                                form.clearErrors('website_url');
                              }
                            }
                          }}
                        />
                        {form.formState.errors.website_url && (
                          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-red-500 cursor-pointer" title={form.formState.errors.website_url.message}>
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                            </svg>
                          </span>
                        )}
                      </div>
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
                {isPending ? (translations.submitting || 'Updating...') : (translations.submit || 'Update Profile')}
              </Button>
            </form>
          </Form>
        </>
      )}
    </div>
  );
};
