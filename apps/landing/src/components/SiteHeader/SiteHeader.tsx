'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { BsHouseCheck } from 'react-icons/bs';
import { HiMenu, HiX } from 'react-icons/hi';

import type { NavLink } from '@/content/site';

import styles from './SiteHeader.module.css';

const SCROLL_THRESHOLD = 10;

/** Props for {@link SiteHeader}. */
export interface SiteHeaderProps {
  links: NavLink[];
  portalUrl: string;
}

/**
 * Fixed site header that gains a background on scroll and collapses on mobile.
 * @param props Navigation links and the portal URL for sign-in buttons.
 * @returns The header.
 */
export function SiteHeader({ links, portalUrl }: SiteHeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled || menuOpen ? styles.solid : ''}`}>
      <Link href="/" className={styles.logo} onClick={() => setMenuOpen(false)}>
        <BsHouseCheck className={styles.logoIcon} aria-hidden="true" />
        Suqasa
      </Link>

      <button
        type="button"
        className={styles.toggle}
        aria-expanded={menuOpen}
        aria-controls="site-navigation"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <HiX aria-hidden="true" /> : <HiMenu aria-hidden="true" />}
      </button>

      <nav
        id="site-navigation"
        className={`${styles.nav} ${menuOpen ? styles.open : ''}`}
        aria-label="Main"
      >
        <ul className={styles.links}>
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={styles.link}
                aria-current={pathname === link.href ? 'page' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className={styles.actions}>
          <a href={`${portalUrl}/register`} className={styles.primaryAction}>
            Sign up
          </a>
          <a href={`${portalUrl}/login`} className={styles.secondaryAction}>
            Log in
          </a>
        </div>
      </nav>
    </header>
  );
}
