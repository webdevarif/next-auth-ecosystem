'use client';

import { ResetPasswordForm } from '../components/ResetPasswordForm';
import { AuthConfig } from '../types/auth';

interface ResetPasswordPageProps {
  config: AuthConfig;
  onSubmit?: (values: any) => Promise<{ success: boolean; error?: string; message?: string }>;
  onSuccess?: () => void;
  onError?: (error: string) => void;
  token?: string;
  translations?: any;
}

export const ResetPasswordPage: React.FC<ResetPasswordPageProps> = ({
  config,
  onSubmit,
  onSuccess,
  onError,
  token,
  translations,
}) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <ResetPasswordForm
          onSubmit={onSubmit}
          onSuccess={onSuccess}
          onError={onError}
          token={token}
          translations={translations}
        />
      </div>
    </div>
  );
};
