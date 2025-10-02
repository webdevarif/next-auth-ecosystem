'use client';

import { ForgotPasswordForm } from '../components/ForgotPasswordForm';
import { AuthConfig } from '../types/auth';

interface ForgotPasswordPageProps {
  config: AuthConfig;
  onSubmit?: (values: any) => Promise<{ success: boolean; error?: string; message?: string }>;
  onSuccess?: () => void;
  onError?: (error: string) => void;
  onBackToLogin?: () => void;
  translations?: any;
}

export const ForgotPasswordPage: React.FC<ForgotPasswordPageProps> = ({
  config,
  onSubmit,
  onSuccess,
  onError,
  onBackToLogin,
  translations,
}) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <ForgotPasswordForm
          onSubmit={onSubmit}
          onSuccess={onSuccess}
          onError={onError}
          onBackToLogin={onBackToLogin}
          translations={translations}
        />
      </div>
    </div>
  );
};
