'use client';

import React, { useTransition, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle } from 'lucide-react';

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
import { registerFormSchema, RegisterFormSchemaType } from '../types/auth';
import { handleUsernameInput, handleNoSpacesInput } from '../utils/validation';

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
  uniquenessCheck?: (value: string) => Promise<{ exists: boolean }>;
}

interface RegisterFormProps {
  onSubmit?: (values: RegisterFormSchemaType) => Promise<{ success: boolean; error?: string; message?: string }>;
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
    username?: (value: string) => Promise<{ exists: boolean }>;
    email?: (value: string) => Promise<{ exists: boolean }>;
  };
}

export const RegisterForm: React.FC<RegisterFormProps> = ({
  onSubmit,
  onSuccess,
  onError,
  redirectTo = '/login',
  className = '',
  fields,
  translations = {},
  onCheckUniqueness,
}) => {
  const [error, setError] = useState<string | undefined>("");
  const [success, setSuccess] = useState<string | undefined>("");
  const [isPending, startTransition] = useTransition();

  // Default fields if none provided
  const defaultFields: RegisterFormField[] = [
    {
      name: 'name',
      label: translations.fields?.name || 'Full Name',
      placeholder: 'John Doe',
      type: 'text',
      required: true,
    },
    {
      name: 'username',
      label: translations.fields?.username || 'Username',
      placeholder: 'johndoe',
      type: 'text',
      required: true,
      validation: {
        minLength: 3,
        maxLength: 20,
        pattern: /^[a-zA-Z0-9_]+$/,
        message: 'Username can only contain letters, numbers, and underscores',
      },
      uniquenessCheck: onCheckUniqueness?.username,
    },
    {
      name: 'email',
      label: translations.fields?.email || 'Email',
      placeholder: 'john.doe@example.com',
      type: 'email',
      required: true,
      uniquenessCheck: onCheckUniqueness?.email,
    },
    {
      name: 'password',
      label: translations.fields?.password || 'Password',
      placeholder: 'Enter your password',
      type: 'password',
      required: true,
      validation: {
        minLength: 8,
        message: 'Password must be at least 8 characters',
      },
    },
    {
      name: 'confirmPassword',
      label: translations.fields?.confirm_password || 'Confirm Password',
      placeholder: 'Confirm your password',
      type: 'password',
      required: true,
    },
  ];

  const formFields = fields || defaultFields;

  const form = useForm<RegisterFormSchemaType>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: {
      name: "",
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    }
  });

  const handleSubmit = async (values: RegisterFormSchemaType) => {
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
          const errorMessage = (result as any).error || 'Registration failed';
          setError(errorMessage);
          onError?.(errorMessage);
          return;
        }

        // Show success message and instructions to check email
        setSuccess(translations.success_message || "Registration successful! Please check your inbox for a verification email.");
        onSuccess?.();
      } catch (error: any) {
        console.error('Registration error:', error);
        const errorMessage = 'Registration failed. Please try again.';
        setError(errorMessage);
        onError?.(errorMessage);
      }
    });
  };

  const renderField = (field: RegisterFormField) => {
    const fieldConfig = formFields.find(f => f.name === field.name);
    if (!fieldConfig) return null;

    return (
      <FormField
        key={field.name}
        control={form.control}
        name={field.name}
        render={({ field: formField }) => (
          <FormItem>
            <FormLabel>
              {fieldConfig.label}
              {fieldConfig.required && <span className="text-red-500 ml-1">*</span>}
            </FormLabel>
            <FormControl>
              <div className="relative">
                <Input
                  {...formField}
                  disabled={isPending}
                  placeholder={fieldConfig.placeholder}
                  type={fieldConfig.type || 'text'}
                  autoComplete={fieldConfig.type === 'password' ? 'new-password' : undefined}
                  className={form.formState.errors[field.name] ? 'border-red-500 pr-10' : ''}
                  onInput={
                    field.name === 'username' 
                      ? handleUsernameInput(formField)
                      : field.name === 'email' || field.name === 'name'
                      ? handleNoSpacesInput(formField)
                      : undefined
                  }
                  onBlur={async (e: React.FocusEvent<HTMLInputElement>) => {
                    formField.onBlur?.();
                    await form.trigger(field.name);
                    
                    // Check uniqueness if configured
                    if (fieldConfig.uniquenessCheck && !form.formState.errors[field.name]) {
                      const res = await fieldConfig.uniquenessCheck(e.target.value);
                      if (res.exists) {
                        const errorMessage = field.name === 'username' 
                          ? translations.fields?.username_already_taken || 'Username already taken'
                          : field.name === 'email'
                          ? translations.fields?.email_already_taken || 'Email already taken'
                          : 'Value already exists';
                        form.setError(field.name, { type: 'manual', message: errorMessage });
                      } else {
                        form.clearErrors(field.name);
                      }
                    }
                  }}
                />
                {form.formState.errors[field.name] && (
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-red-500 cursor-pointer" title={form.formState.errors[field.name]?.message}>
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
    );
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900">
          {translations.title || 'Create Account'}
        </h2>
        <p className="text-gray-600 mt-2">
          {translations.description || 'Enter your information to get started.'}
        </p>
      </div>

      {/* Success State */}
      {success ? (
        <>
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center">
              <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
              <div>
                <h3 className="text-sm font-medium text-green-800">
                  {translations.success_title || 'Registration Successful'}
                </h3>
                <p className="text-sm text-green-700 mt-1">{success}</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
            <Button asChild className='px-8 rounded-full' variant="default">
              <a href="/login">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Login
              </a>
            </Button>
            <Button asChild className='px-8 rounded-full' variant="outline">
              <a href="/">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                Home
              </a>
            </Button>
          </div>
        </>
      ) : (
        <>
          {/* Loading State */}
          {isPending && (
            <div className="flex items-center justify-center p-4 bg-blue-50 rounded-lg">
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-2"></div>
              <span className="text-sm text-blue-600">
                {translations.submitting || 'Creating account...'}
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
                    {translations.error_title || 'Registration Failed'}
                  </h3>
                  <p className="text-sm text-red-700 mt-1">{error}</p>
                </div>
              </div>
            </div>
          )}

          {/* Form */}
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
              {formFields.map(renderField)}

              <Button
                type="submit"
                variant='default'
                disabled={isPending}
                className="w-full"
              >
                {isPending ? (translations.submitting || 'Creating Account...') : (translations.submit || 'Create Account')}
              </Button>
            </form>
          </Form>

          {/* Login Link */}
          <div className='text-center text-gray-600'>
            {translations.already_have_account || 'Already have an account?'}{' '}
            <a className='text-blue-600 hover:text-blue-800' href="/login">
              {translations.login || 'Login'}
            </a>
          </div>
        </>
      )}
    </div>
  );
};
