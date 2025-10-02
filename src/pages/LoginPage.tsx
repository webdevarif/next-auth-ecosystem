'use client';

import React from 'react';
import { LoginForm } from '../components/LoginForm';
import { AuthConfig } from '../types/auth';

interface LoginPageProps {
  config: AuthConfig;
  onSubmit?: (values: any) => Promise<{ success: boolean; error?: string; message?: string }>;
  onSuccess?: () => void;
  onError?: (error: string) => void;
  onResendVerification?: (identifier: string) => Promise<{ success: boolean; error?: string }>;
  translations?: {
    title?: string;
    description?: string;
    [key: string]: any;
  };
  className?: string;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  config,
  onSubmit,
  onSuccess,
  onError,
  onResendVerification,
  translations = {},
  className = '',
}) => {
  return (
    <div className={`min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 ${className}`}>
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            {translations.title || 'Sign in to your account'}
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            {translations.description || 'Welcome back! Please sign in to continue.'}
          </p>
        </div>
        
        <LoginForm
          onSubmit={onSubmit}
          onSuccess={onSuccess}
          onError={onError}
          onResendVerification={onResendVerification}
          translations={translations}
        />
      </div>
    </div>
  );
};
