'use client';

import { useSession } from 'next-auth/react';
import { AuthUser, AuthSession } from '../types/auth';

export interface UseAuthReturn {
  user: AuthUser | null;
  session: AuthSession | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
}

/**
 * Custom hook for authentication state
 */
export function useAuth(): UseAuthReturn {
  const { data: session, status } = useSession();

  const isAuthenticated = status === 'authenticated' && !!session?.user;
  const isLoading = status === 'loading';
  const isError = false; // NextAuth v4 doesn't have error status

  return {
    user: session?.user as AuthUser || null,
    session: session as any || null,
    isAuthenticated,
    isLoading,
    isError,
    error: null,
  };
}

/**
 * Hook for checking if user has specific role
 */
export function useRole(requiredRole: string): boolean {
  const { user } = useAuth();
  return user?.role === requiredRole;
}

/**
 * Hook for checking if user is superuser
 */
export function useIsSuperuser(): boolean {
  const { user } = useAuth();
  return user?.is_superuser || false;
}

/**
 * Hook for checking if user has specific plan
 */
export function usePlan(requiredPlan: string): boolean {
  const { user } = useAuth();
  return user?.plan === requiredPlan;
}

/**
 * Hook for checking if user is active
 */
export function useIsActive(): boolean {
  const { user } = useAuth();
  return user?.is_active || false;
}
