'use client';

import { ChangePasswordForm } from '../components/ChangePasswordForm';
import { AuthConfig } from '../types/auth';

interface ChangePasswordPageProps {
  config: AuthConfig;
  onSubmit?: (values: any) => Promise<{ success: boolean; error?: string; message?: string }>;
  onSuccess?: () => void;
  onError?: (error: string) => void;
  translations?: any;
}

export const ChangePasswordPage: React.FC<ChangePasswordPageProps> = ({
  config,
  onSubmit,
  onSuccess,
  onError,
  translations,
}) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <ChangePasswordForm
          onSubmit={onSubmit}
          onSuccess={onSuccess}
          onError={onError}
          translations={translations}
        />
      </div>
    </div>
  );
};
