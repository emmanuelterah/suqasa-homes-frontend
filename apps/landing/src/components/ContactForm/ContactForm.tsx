'use client';

import { Alert, Button, TextAreaField, TextField } from '@suqasa/ui';
import { useActionState } from 'react';

import { submitContact, type ContactFormState } from '@/actions/submit-contact';

import styles from './ContactForm.module.css';

const INITIAL_STATE: ContactFormState = { status: 'idle', message: '' };

/**
 * Enquiry form posted through a server action; works without JavaScript.
 * @returns The form.
 */
export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, INITIAL_STATE);
  if (state.status === 'success') {
    return <Alert tone="success">{state.message}</Alert>;
  }
  return (
    <form action={formAction} className={styles.form}>
      <h2 className={styles.title}>Send us a message</h2>
      <TextField label="Your name" name="full_name" required minLength={2} maxLength={120} />
      <TextField label="Email" name="email" type="email" required maxLength={254} />
      <TextAreaField label="Message" name="message" required minLength={10} maxLength={4000} />
      {state.status === 'error' ? <Alert tone="error">{state.message}</Alert> : null}
      <Button type="submit" loading={pending}>
        Send message
      </Button>
    </form>
  );
}
