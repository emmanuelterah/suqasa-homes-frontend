'use client';

import { TextField } from '@suqasa/ui';
import type { ReactNode } from 'react';

import { useSubmit } from '@/hooks/useSubmit';
import { formValues, required } from '@/lib/form-values';

import { AuthForm } from '../AuthForm';

/** Props for {@link CodeForm}. */
export interface CodeFormProps {
  email: string;
  title: string;
  submitLabel: string;
  onVerify: (code: string) => Promise<void>;
  footer?: ReactNode;
}

/**
 * Second step of sign-in and signup: enter the six digit emailed code.
 * @param props Email the code was sent to, labels and the verify callback.
 * @returns The form.
 */
export function CodeForm({ email, title, submitLabel, onVerify, footer }: CodeFormProps) {
  const { pending, error, run } = useSubmit();
  const submit = (form: HTMLFormElement) => {
    const code = required(formValues(form), 'code');
    void run(() => onVerify(code));
  };
  return (
    <AuthForm
      title={title}
      description={`We sent a six digit code to ${email}. It expires in 10 minutes.`}
      submitLabel={submitLabel}
      pending={pending}
      error={error}
      onSubmit={submit}
      footer={footer}
    >
      <TextField
        label="Verification code"
        name="code"
        inputMode="numeric"
        autoComplete="one-time-code"
        pattern="\d{6}"
        maxLength={6}
        required
        autoFocus
      />
    </AuthForm>
  );
}
