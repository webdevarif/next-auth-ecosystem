'use client';

import { UpdateProfileForm } from '../components/UpdateProfileForm';
import { AuthConfig } from '../types/auth';

interface UpdateProfilePageProps {
  config: AuthConfig;
  onSubmit?: (values: any) => Promise<{ success: boolean; error?: string; message?: string }>;
  onSuccess?: () => void;
  onError?: (error: string) => void;
  initialValues?: any;
  translations?: any;
  onCheckUniqueness?: any;
}

export const UpdateProfilePage: React.FC<UpdateProfilePageProps> = ({
  config,
  onSubmit,
  onSuccess,
  onError,
  initialValues,
  translations,
  onCheckUniqueness,
}) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <UpdateProfileForm
          onSubmit={onSubmit}
          onSuccess={onSuccess}
          onError={onError}
          initialValues={initialValues}
          translations={translations}
          onCheckUniqueness={onCheckUniqueness}
        />
      </div>
    </div>
  );
};
