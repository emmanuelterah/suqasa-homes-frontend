'use client';

import type { Page } from '@suqasa/types';
import { Alert, EmptyState, Spinner } from '@suqasa/ui';
import type { ReactNode } from 'react';

import type { ResourceState } from '@/hooks/useResource';

/** Props for {@link ResourceView}. */
export interface ResourceViewProps<T> {
  resource: ResourceState<Page<T>>;
  emptyTitle: string;
  emptyHint?: string;
  children: (items: T[]) => ReactNode;
}

/**
 * Render the loading, error, empty and loaded states of a paged resource.
 * @param props The resource, empty-state copy and a renderer for loaded items.
 * @returns The appropriate view.
 */
export function ResourceView<T>({
  resource,
  emptyTitle,
  emptyHint,
  children,
}: ResourceViewProps<T>) {
  if (resource.loading && !resource.data) {
    return <Spinner />;
  }
  if (resource.error) {
    return <Alert tone="error">{resource.error}</Alert>;
  }
  const items = resource.data?.items ?? [];
  if (items.length === 0) {
    return <EmptyState title={emptyTitle}>{emptyHint}</EmptyState>;
  }
  return <>{children(items)}</>;
}
