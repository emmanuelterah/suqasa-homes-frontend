import styles from './RemoteImage.module.css';

const SAFE_PROTOCOL = 'https:';

/** Props for {@link RemoteImage}. */
export interface RemoteImageProps {
  src: string | null | undefined;
  alt: string;
  fallbackSrc: string;
  className?: string;
}

/**
 * Display a user-supplied image URL safely.
 *
 * Only https URLs are rendered; anything else falls back to a local image.
 * The request carries no referrer, and the image is lazy loaded. A plain
 * ``img`` is used deliberately so the Next.js optimiser is never pointed at
 * arbitrary third-party hosts.
 * @param props Source, alt text, local fallback and an optional class.
 * @returns The image.
 */
export function RemoteImage({ src, alt, fallbackSrc, className }: RemoteImageProps) {
  const safeSrc = isSafeUrl(src) ? src : fallbackSrc;
  return (
    <img
      src={safeSrc}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      className={[styles.image, className].filter(Boolean).join(' ')}
    />
  );
}

/**
 * Check that a URL parses and uses https.
 * @param value Candidate URL.
 * @returns Whether the URL is safe to render.
 */
function isSafeUrl(value: string | null | undefined): value is string {
  if (!value) {
    return false;
  }
  try {
    return new URL(value).protocol === SAFE_PROTOCOL;
  } catch {
    return false;
  }
}
