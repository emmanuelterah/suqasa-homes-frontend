'use client';

import { toUserMessage } from '@suqasa/api-client';
import { useCallback, useEffect, useState } from 'react';

/** State exposed by {@link useResource}. */
export interface ResourceState<T> {
  data: T | null;
  error: string | null;
  loading: boolean;
  reload: () => void;
}

interface Snapshot<T> {
  data: T | null;
  error: string | null;
  loading: boolean;
}

/**
 * Load data on mount and on demand, exposing loading and error states.
 * The loader must be stable (module-level or memoised) to avoid refetch loops.
 * @param loader Function that fetches the data.
 * @returns Data, error message, loading flag and a reload callback.
 */
export function useResource<T>(loader: () => Promise<T>): ResourceState<T> {
  const [snapshot, setSnapshot] = useState<Snapshot<T>>({
    data: null,
    error: null,
    loading: true,
  });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let active = true;
    loader().then(
      (data) => active && setSnapshot({ data, error: null, loading: false }),
      (error: unknown) =>
        active && setSnapshot({ data: null, error: toUserMessage(error), loading: false }),
    );
    return () => {
      active = false;
    };
  }, [loader, version]);

  const reload = useCallback(() => {
    setSnapshot((current) => ({ ...current, loading: true }));
    setVersion((current) => current + 1);
  }, []);

  return { ...snapshot, reload };
}
