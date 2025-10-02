'use client';

import { VerifyEmailForm } from '../components/VerifyEmailForm';
import { AuthConfig } from '../types/auth';

interface VerifyEmailPageProps {
  config: AuthConfig;
  onSubmit?: (values: any) => Promise<{ success: boolean; error?: string; message?: string }>;
  onSuccess?: () => void;
  onError?: (error: string) => void;
  onResendVerification?: () => Promise<{ success: boolean; error?: string; message?: string }>;
  token?: string;
  email?: string;
  translations?: any;
}

export const VerifyEmailPage: React.FC<VerifyEmailPageProps> = ({
  config,
  onSubmit,
  onSuccess,
  onError,
  onResendVerification,
  token,
  email,
  translations,
}) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <VerifyEmailForm
          onSubmit={onSubmit}
          onSuccess={onSuccess}
          onError={onError}
          onResendVerification={onResendVerification}
          token={token}
          email={email}
          translations={translations}
        />
      </div>
    </div>
  );
};
