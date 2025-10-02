'use client';

import React from 'react';
import { RegisterForm } from '../components/RegisterForm';
import { AuthConfig } from '../types/auth';

interface RegisterPageProps {
  config: AuthConfig;
  onSubmit?: (values: any) => Promise<{ success: boolean; error?: string; message?: string }>;
  onSuccess?: () => void;
  onError?: (error: string) => void;
  fields?: any[];
  translations?: {
    title?: string;
    description?: string;
    [key: string]: any;
  };
  onCheckUniqueness?: {
    username?: (value: string) => Promise<{ exists: boolean }>;
    email?: (value: string) => Promise<{ exists: boolean }>;
  };
  className?: string;
}

export const RegisterPage: React.FC<RegisterPageProps> = ({
  config,
  onSubmit,
  onSuccess,
  onError,
  fields,
  translations = {},
  onCheckUniqueness,
  className = '',
}) => {
  return (
    <div className={`min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 ${className}`}>
      <div className="max-w-md w-full space-y-8">
        <RegisterForm
          onSubmit={onSubmit}
          onSuccess={onSuccess}
          onError={onError}
          fields={fields}
          translations={translations}
          onCheckUniqueness={onCheckUniqueness}
        />
      </div>
    </div>
  );
};
