/**
 * Input validation utilities for forms
 */

export const handleUsernameInput = (field: any) => (e: React.FormEvent<HTMLInputElement>) => {
  const target = e.target as HTMLInputElement;
  const value = target.value.replace(/[^a-zA-Z0-9_]/g, '');
  field.onChange(value);
};

export const handlePhoneInput = (field: any) => (e: React.FormEvent<HTMLInputElement>) => {
  const target = e.target as HTMLInputElement;
  let value = target.value.replace(/[^\d+]/g, '');
  
  // Ensure it starts with + if it contains digits
  if (value && !value.startsWith('+')) {
    value = '+' + value;
  }
  
  field.onChange(value);
};

export const handleNoSpacesInput = (field: any) => (e: React.FormEvent<HTMLInputElement>) => {
  const target = e.target as HTMLInputElement;
  const value = target.value.replace(/\s/g, '');
  field.onChange(value);
};

export const normalizePhoneNumber = (phone: string): string => {
  if (!phone) return '';
  
  // Remove all non-digit characters except +
  let cleaned = phone.replace(/[^\d+]/g, '');
  
  // If it doesn't start with +, add it
  if (cleaned && !cleaned.startsWith('+')) {
    cleaned = '+' + cleaned;
  }
  
  // Ensure it's a valid format (e.g., +8801xxxxxxxxx for Bangladesh)
  if (cleaned.startsWith('+880')) {
    // Bangladesh format: +8801xxxxxxxxx
    if (cleaned.length === 14) {
      return cleaned;
    }
  }
  
  return cleaned;
};

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^\+[1-9]\d{1,14}$/;
  return phoneRegex.test(phone);
};

export const validateUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

export const sanitizeInput = (input: string): string => {
  return input.trim().replace(/[<>]/g, '');
};
