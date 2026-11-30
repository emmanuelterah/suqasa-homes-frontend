'use client';

import { toUserMessage } from '@suqasa/api-client';
import { useCallback, useState } from 'react';

/** State exposed by {@link useSubmit}. */
export interface SubmitState {
  pending: boolean;
  error: string | null;
  success: string | null;
  run: (action: () => Promise<string | void>) => Promise<boolean>;
  reset: () => void;
}

/**
 * Track the pending, error and success state of a user-triggered action.
 * @returns Submission state and a ``run`` wrapper.
 */
export function useSubmit(): SubmitState {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const run = useCallback(async (action: () => Promise<string | void>) => {
    setPending(true);
    setError(null);
    setSuccess(null);
    try {
      const message = await action();
      setSuccess(message ?? null);
      return true;
    } catch (caught) {
      setError(toUserMessage(caught));
      return false;
    } finally {
      setPending(false);
    }
  }, []);

  const reset = useCallback(() => {
    setError(null);
    setSuccess(null);
  }, []);

  return { pending, error, success, run, reset };
}
