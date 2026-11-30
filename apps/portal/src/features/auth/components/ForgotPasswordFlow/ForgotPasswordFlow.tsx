'use client';

import { TextField } from '@suqasa/ui';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { useSubmit } from '@/hooks/useSubmit';
import { api } from '@/lib/api-client';
import { formValues, required } from '@/lib/form-values';

import { AuthForm } from '../AuthForm';

/**
 * Request a password reset code, then continue to the reset form.
 * @returns The form.
 */
export function ForgotPasswordFlow() {
  const router = useRouter();
  const { pending, error, run } = useSubmit();

  const submit = (form: HTMLFormElement) => {
    const email = required(formValues(form), 'email');
    void run(async () => {
      await api.auth.forgotPassword({ email });
      router.push(`/reset-password?email=${encodeURIComponent(email)}`);
    });
  };

  return (
    <AuthForm
      title="Reset your password"
      description="Enter your account email and we will send you a reset code."
      submitLabel="Send reset code"
      pending={pending}
      error={error}
      onSubmit={submit}
      footer={<Link href="/login">Back to sign in</Link>}
    >
      <TextField label="Email" name="email" type="email" autoComplete="email" required />
    </AuthForm>
  );
}
