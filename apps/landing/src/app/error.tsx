'use client';

import { Button } from '@suqasa/ui';

/** Props passed to the route error boundary. */
interface ErrorPageProps {
  reset: () => void;
}

/**
 * Error boundary for the public site. Details stay in server logs.
 * @param props Callback that retries rendering.
 * @returns The fallback page.
 */
export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <div className="page" style={{ paddingTop: '8rem', textAlign: 'center' }}>
      <h1>Something went wrong</h1>
      <p style={{ margin: '1rem 0' }}>Please try again in a moment.</p>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
