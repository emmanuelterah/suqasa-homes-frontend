import type {
  CodeVerificationRequest,
  ForgotPasswordRequest,
  LoginRequest,
  MessageResponse,
  RegisterRequest,
  ResetPasswordRequest,
  UserProfile,
} from '@suqasa/types';

import type { HttpClient } from '../http-client';

/** Registration, sign-in, session and password recovery endpoints. */
export class AuthApi {
  /**
   * @param http Shared transport.
   */
  constructor(private readonly http: HttpClient) {}

  /**
   * Start registration; a code is emailed.
   * @param body Signup form.
   * @returns Acknowledgement.
   */
  register(body: RegisterRequest): Promise<MessageResponse> {
    return this.http.request('POST', '/auth/register', { body });
  }

  /**
   * Confirm the account email.
   * @param body Email and code.
   * @returns Acknowledgement.
   */
  verifyRegistration(body: CodeVerificationRequest): Promise<MessageResponse> {
    return this.http.request('POST', '/auth/register/verify', { body });
  }

  /**
   * Check the password; a sign-in code is emailed.
   * @param body Email and password.
   * @returns Acknowledgement.
   */
  login(body: LoginRequest): Promise<MessageResponse> {
    return this.http.request('POST', '/auth/login', { body });
  }

  /**
   * Exchange the sign-in code for session cookies.
   * @param body Email and code.
   * @returns Acknowledgement.
   */
  verifyLogin(body: CodeVerificationRequest): Promise<MessageResponse> {
    return this.http.request('POST', '/auth/login/verify', { body });
  }

  /**
   * Rotate the refresh cookie and obtain a new access cookie.
   * @returns Acknowledgement.
   */
  refresh(): Promise<MessageResponse> {
    return this.http.request('POST', '/auth/refresh');
  }

  /**
   * End the session.
   * @returns Acknowledgement.
   */
  logout(): Promise<MessageResponse> {
    return this.http.request('POST', '/auth/logout');
  }

  /**
   * Request a password reset code.
   * @param body Account email.
   * @returns Acknowledgement.
   */
  forgotPassword(body: ForgotPasswordRequest): Promise<MessageResponse> {
    return this.http.request('POST', '/auth/password/forgot', { body });
  }

  /**
   * Set a new password with the emailed code.
   * @param body Email, code and new password.
   * @returns Acknowledgement.
   */
  resetPassword(body: ResetPasswordRequest): Promise<MessageResponse> {
    return this.http.request('POST', '/auth/password/reset', { body });
  }

  /**
   * Read the signed-in user's profile.
   * @returns The profile.
   */
  session(): Promise<UserProfile> {
    return this.http.request('GET', '/auth/session');
  }
}
