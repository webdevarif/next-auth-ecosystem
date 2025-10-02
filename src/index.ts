// Core authentication
export { createAuth, AuthCore } from './core/auth';

// Services
export { AuthService } from './services/auth';

// Components
export { LoginForm } from './components/LoginForm';
export { RegisterForm } from './components/RegisterForm';
export { ForgotPasswordForm } from './components/ForgotPasswordForm';
export { ResetPasswordForm } from './components/ResetPasswordForm';
export { ChangePasswordForm } from './components/ChangePasswordForm';
export { VerifyEmailForm } from './components/VerifyEmailForm';
export { UpdateProfileForm } from './components/UpdateProfileForm';

// Pages
export { LoginPage } from './pages/LoginPage';
export { RegisterPage } from './pages/RegisterPage';
export { ForgotPasswordPage } from './pages/ForgotPasswordPage';
export { ResetPasswordPage } from './pages/ResetPasswordPage';
export { ChangePasswordPage } from './pages/ChangePasswordPage';
export { VerifyEmailPage } from './pages/VerifyEmailPage';
export { UpdateProfilePage } from './pages/UpdateProfilePage';

// Hooks
export { useAuth, useRole, useIsSuperuser, usePlan, useIsActive } from './hooks/useAuth';

// Types
export type {
  AuthUser,
  AuthSession,
  AuthConfig,
  LoginFormSchemaType,
  RegisterFormSchemaType,
  ForgotPasswordFormSchemaType,
  ResetPasswordFormSchemaType,
  ChangePasswordFormSchemaType,
  VerifyEmailFormSchemaType,
  UpdateProfileFormSchemaType,
  AuthApiResponse,
  AuthResult,
  StoreAuthResult,
} from './types/auth';

// Schemas
export { 
  loginFormSchema, 
  registerFormSchema,
  forgotPasswordFormSchema,
  resetPasswordFormSchema,
  changePasswordFormSchema,
  verifyEmailFormSchema,
  updateProfileFormSchema,
} from './types/auth';

// Utils
export { PasswordUtils } from './utils/password';
export {
  handleUsernameInput,
  handlePhoneInput,
  handleNoSpacesInput,
  normalizePhoneNumber,
  validateEmail,
  validatePhone,
  validateUrl,
  sanitizeInput,
} from './utils/validation';

// UI Components
export { Button } from './components/ui/button';
export { Input } from './components/ui/input';
export { Label } from './components/ui/label';
export { RadioGroup, RadioGroupItem } from './components/ui/radio-group';
export {
  Form,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
  FormField,
} from './components/ui/form';
