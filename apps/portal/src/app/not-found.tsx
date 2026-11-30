import Link from 'next/link';

/**
 * Page shown for unknown portal routes.
 * @returns The page.
 */
export default function NotFound() {
  return (
    <div style={{ padding: '6rem 1.5rem', textAlign: 'center' }}>
      <h1>Page not found</h1>
      <p style={{ margin: '1rem 0' }}>The page you are looking for does not exist.</p>
      <Link href="/dashboard" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
        Go to the dashboard
      </Link>
    </div>
  );
}
