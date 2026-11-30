'use client';

import { TextField } from '@suqasa/ui';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

import { useSubmit } from '@/hooks/useSubmit';
import { api } from '@/lib/api-client';
import { formValues, required } from '@/lib/form-values';
import { safeRedirectPath } from '@/lib/safe-redirect';

import { AuthForm } from '../AuthForm';
import { CodeForm } from '../CodeForm';

/**
 * Two-step sign-in: password, then the emailed code. If a refresh cookie is
 * still valid the user is sent straight back to where they were going.
 * @returns The current step of the flow.
 */
export function LoginFlow() {
  const router = useRouter();
  const destination = safeRedirectPath(useSearchParams().get('next'));
  const [email, setEmail] = useState<string | null>(null);
  const { pending, error, run } = useSubmit();

  useEffect(() => {
    api.auth.refresh().then(
      () => router.replace(destination),
      () => undefined,
    );
  }, [router, destination]);

  const submitPassword = (form: HTMLFormElement) => {
    const values = formValues(form);
    const credentials = { email: required(values, 'email'), password: values.password ?? '' };
    void run(async () => {
      await api.auth.login(credentials);
      setEmail(credentials.email);
    });
  };

  if (email) {
    return (
      <CodeForm
        email={email}
        title="Check your email"
        submitLabel="Sign in"
        onVerify={async (code) => {
          await api.auth.verifyLogin({ email, code });
          router.replace(destination);
        }}
        footer={
          <button type="button" onClick={() => setEmail(null)}>
            Use a different account
          </button>
        }
      />
    );
  }

  return (
    <AuthForm
      title="Welcome back"
      description="Sign in to manage your homes, leases and payments."
      submitLabel="Continue"
      pending={pending}
      error={error}
      onSubmit={submitPassword}
      footer={
        <>
          <Link href="/forgot-password">Forgot your password?</Link>
          <span>
            New to Suqasa? <Link href="/register">Create an account</Link>
          </span>
        </>
      }
    >
      <TextField label="Email" name="email" type="email" autoComplete="email" required />
      <TextField
        label="Password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
      />
    </AuthForm>
  );
}
