'use client';

import { Alert, TextField } from '@suqasa/ui';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useState } from 'react';

import { useSubmit } from '@/hooks/useSubmit';
import { api } from '@/lib/api-client';
import { formValues, required } from '@/lib/form-values';

import { AuthForm } from '../AuthForm';

/**
 * Set a new password using the emailed reset code.
 * @returns The form, or a confirmation once the password is changed.
 */
export function ResetPasswordFlow() {
  const initialEmail = useSearchParams().get('email') ?? '';
  const [done, setDone] = useState(false);
  const { pending, error, run } = useSubmit();

  const submit = (form: HTMLFormElement) => {
    const values = formValues(form);
    void run(async () => {
      await api.auth.resetPassword({
        email: required(values, 'email'),
        code: required(values, 'code'),
        new_password: values.new_password ?? '',
        confirm_password: values.confirm_password ?? '',
      });
      setDone(true);
    });
  };

  if (done) {
    return (
      <div>
        <Alert tone="success">Your password has been reset and other sessions signed out.</Alert>
        <p style={{ marginTop: '1rem', textAlign: 'center' }}>
          <Link href="/login">Sign in</Link>
        </p>
      </div>
    );
  }

  return (
    <AuthForm
      title="Choose a new password"
      description="If an account exists for this email, a six digit code is on its way."
      submitLabel="Reset password"
      pending={pending}
      error={error}
      onSubmit={submit}
      footer={<Link href="/forgot-password">Send a new code</Link>}
    >
      <TextField
        label="Email"
        name="email"
        type="email"
        defaultValue={initialEmail}
        autoComplete="email"
        required
      />
      <TextField
        label="Reset code"
        name="code"
        inputMode="numeric"
        autoComplete="one-time-code"
        pattern="\d{6}"
        maxLength={6}
        required
      />
      <TextField
        label="New password"
        name="new_password"
        type="password"
        autoComplete="new-password"
        minLength={10}
        hint="At least 10 characters with a letter and a number"
        required
      />
      <TextField
        label="Confirm new password"
        name="confirm_password"
        type="password"
        autoComplete="new-password"
        minLength={10}
        required
      />
    </AuthForm>
  );
}
