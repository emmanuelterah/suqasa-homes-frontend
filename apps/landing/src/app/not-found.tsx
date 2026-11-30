import Link from 'next/link';

/**
 * Page shown for unknown routes and missing listings.
 * @returns The page.
 */
export default function NotFound() {
  return (
    <div className="page" style={{ paddingTop: '8rem', textAlign: 'center' }}>
      <h1>We could not find that page</h1>
      <p style={{ margin: '1rem 0' }}>It may have been removed or the link may be wrong.</p>
      <Link href="/properties" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
        Browse properties
      </Link>
    </div>
  );
}
