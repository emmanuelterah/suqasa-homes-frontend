import type { SelfServiceRole } from './user';

/** Self-service signup form. */
export interface RegisterRequest {
  username: string;
  email: string;
  phone: string;
  password: string;
  confirm_password: string;
  role: SelfServiceRole;
}

/** Email plus a six digit one-time code. */
export interface CodeVerificationRequest {
  email: string;
  code: string;
}

/** First sign-in step. */
export interface LoginRequest {
  email: string;
  password: string;
}

/** Request a password reset code. */
export interface ForgotPasswordRequest {
  email: string;
}

/** Complete a password reset. */
export interface ResetPasswordRequest {
  email: string;
  code: string;
  new_password: string;
  confirm_password: string;
}
