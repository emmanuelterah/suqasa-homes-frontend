'use server';

import { toUserMessage } from '@suqasa/api-client';
import { headers } from 'next/headers';

import { serverApi } from '@/lib/api';

/** Result of a contact form submission, rendered by the form. */
export interface ContactFormState {
  status: 'idle' | 'success' | 'error';
  message: string;
}

const MAX_NAME = 120;
const MAX_MESSAGE = 4000;

/**
 * Read a trimmed string field from submitted form data.
 * @param form Submitted form.
 * @param name Field name.
 * @returns The trimmed value, or an empty string.
 */
function field(form: FormData, name: string): string {
  const value = form.get(name);
  return typeof value === 'string' ? value.trim() : '';
}

/**
 * Forward the visitor's IP so the API can rate limit per visitor, not per server.
 * @returns Headers to attach to the API request.
 */
async function forwardingHeaders(): Promise<Record<string, string>> {
  const incoming = await headers();
  const clientIp = incoming.get('x-forwarded-for')?.split(',')[0]?.trim();
  return clientIp ? { 'X-Forwarded-For': clientIp } : {};
}

/**
 * Validate and submit the public contact form through the API.
 * @param _previous Previous form state (unused).
 * @param form Submitted form data.
 * @returns The new form state.
 */
export async function submitContact(
  _previous: ContactFormState,
  form: FormData,
): Promise<ContactFormState> {
  const fullName = field(form, 'full_name');
  const email = field(form, 'email');
  const message = field(form, 'message');
  if (fullName.length < 2 || fullName.length > MAX_NAME) {
    return { status: 'error', message: 'Please enter your name.' };
  }
  if (message.length < 10 || message.length > MAX_MESSAGE) {
    return { status: 'error', message: 'Your message should be 10 to 4000 characters long.' };
  }
  try {
    const result = await serverApi().contact.submit(
      { full_name: fullName, email, message },
      await forwardingHeaders(),
    );
    return { status: 'success', message: result.message };
  } catch (error) {
    return { status: 'error', message: toUserMessage(error) };
  }
}
