'use client';

import type { SelfServiceRole } from '@suqasa/types';
import { Alert, SelectField, TextField } from '@suqasa/ui';
import Link from 'next/link';
import { useState } from 'react';

import { useSubmit } from '@/hooks/useSubmit';
import { api } from '@/lib/api-client';
import { formValues, required } from '@/lib/form-values';

import { AuthForm } from '../AuthForm';
import { CodeForm } from '../CodeForm';

const ROLE_OPTIONS = [
  { value: 'tenant', label: 'I am looking for a home (tenant)' },
  { value: 'landlord', label: 'I own or manage property (landlord)' },
];

type Step = { name: 'details' } | { name: 'code'; email: string } | { name: 'done' };

/**
 * Signup: account details, then email verification.
 * @returns The current step of the flow.
 */
export function RegisterFlow() {
  const [step, setStep] = useState<Step>({ name: 'details' });
  const { pending, error, run } = useSubmit();

  const submitDetails = (form: HTMLFormElement) => {
    const values = formValues(form);
    const email = required(values, 'email');
    void run(async () => {
      await api.auth.register({
        username: required(values, 'username'),
        email,
        phone: required(values, 'phone'),
        password: values.password ?? '',
        confirm_password: values.confirm_password ?? '',
        role: required(values, 'role') as SelfServiceRole,
      });
      setStep({ name: 'code', email });
    });
  };

  if (step.name === 'done') {
    return (
      <div>
        <Alert tone="success">Your email is verified. You can now sign in.</Alert>
        <p style={{ marginTop: '1rem', textAlign: 'center' }}>
          <Link href="/login">Go to sign in</Link>
        </p>
      </div>
    );
  }

  if (step.name === 'code') {
    return (
      <CodeForm
        email={step.email}
        title="Verify your email"
        submitLabel="Verify"
        onVerify={async (code) => {
          await api.auth.verifyRegistration({ email: step.email, code });
          setStep({ name: 'done' });
        }}
      />
    );
  }

  return (
    <AuthForm
      title="Create your account"
      submitLabel="Create account"
      pending={pending}
      error={error}
      onSubmit={submitDetails}
      footer={
        <span>
          Already registered? <Link href="/login">Sign in</Link>
        </span>
      }
    >
      <TextField
        label="Username"
        name="username"
        autoComplete="username"
        pattern="[A-Za-z0-9_.\-]{3,50}"
        hint="3–50 letters, numbers, dots, dashes or underscores"
        required
      />
      <TextField label="Email" name="email" type="email" autoComplete="email" required />
      <TextField
        label="Phone"
        name="phone"
        type="tel"
        autoComplete="tel"
        pattern="\+[1-9][0-9]{7,14}"
        placeholder="+254712345678"
        hint="International format, starting with +"
        required
      />
      <SelectField label="Account type" name="role" options={ROLE_OPTIONS} required />
      <TextField
        label="Password"
        name="password"
        type="password"
        autoComplete="new-password"
        minLength={10}
        hint="At least 10 characters with a letter and a number"
        required
      />
      <TextField
        label="Confirm password"
        name="confirm_password"
        type="password"
        autoComplete="new-password"
        minLength={10}
        required
      />
    </AuthForm>
  );
}
