'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import { BsHouseCheck } from 'react-icons/bs';
import { HiMenu, HiX } from 'react-icons/hi';

import type { NavLink } from '@/content/site';

import styles from './SiteHeader.module.css';

const SCROLL_THRESHOLD = 10;

/** Routes that open with a dark photographic hero the header can float over. */
const HERO_ROUTES = new Set(['/', '/about', '/properties', '/contact']);

/**
 * How the bar draws itself: ``clear`` floats over the top of a hero photo,
 * ``dark`` is a frosted dark bar while the photo is still behind it, and
 * ``light`` is a frosted light bar over the page's light content.
 */
type Tone = 'clear' | 'dark' | 'light';

/** Position of the sliding underline beneath the current section. */
interface IndicatorBox {
  x: number;
  width: number;
}

/** Props for {@link SiteHeader}. */
export interface SiteHeaderProps {
  links: NavLink[];
}

/**
 * Decide whether a nav link represents the current page. Nested routes such as
 * a listing page keep their parent section selected.
 * @param href Link target.
 * @param pathname Current path.
 * @returns Whether the link is the current section.
 */
function isCurrent(href: string, pathname: string): boolean {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Fixed site header. It stays quiet so the page leads: plain text links with a
 * sliding underline (Home is left to the logo on wide screens and listed only
 * in the narrow-screen menu), and the account actions
 * side by side at the trailing edge. The bar adapts to what is behind it,
 * clear over a hero photo, dark while the photo is still underneath and light
 * over the page's content, so its text always has strong contrast. On narrow
 * screens the links collapse into a light sheet.
 * @param props Navigation links.
 * @returns The header.
 */
export function SiteHeader({ links }: SiteHeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [tone, setTone] = useState<Tone>(HERO_ROUTES.has(pathname) ? 'clear' : 'light');
  const [indicator, setIndicator] = useState<IndicatorBox | null>(null);
  const [animateIndicator, setAnimateIndicator] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const updateTone = useCallback(() => {
    const hero = document.querySelector<HTMLElement>('[data-hero]');
    const barHeight = headerRef.current?.offsetHeight ?? 0;
    const overHero = hero ? hero.getBoundingClientRect().bottom > barHeight : false;
    if (!overHero) {
      setTone('light');
    } else {
      setTone(window.scrollY >= SCROLL_THRESHOLD ? 'dark' : 'clear');
    }
  }, []);

  useEffect(() => {
    updateTone();
    window.addEventListener('scroll', updateTone, { passive: true });
    window.addEventListener('resize', updateTone);
    return () => {
      window.removeEventListener('scroll', updateTone);
      window.removeEventListener('resize', updateTone);
    };
  }, [updateTone, pathname]);

  const measure = useCallback(() => {
    const active = listRef.current?.querySelector<HTMLElement>(
      '[aria-current="page"] [data-link-text]',
    );
    setIndicator(
      active && active.offsetWidth > 0 ? { x: active.offsetLeft, width: active.offsetWidth } : null,
    );
  }, []);

  useLayoutEffect(() => {
    measure();
  }, [measure, pathname]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setAnimateIndicator(true));
    const list = listRef.current;
    const observer = new ResizeObserver(measure);
    if (list) {
      observer.observe(list);
    }
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [measure]);

  useEffect(() => {
    if (!menuOpen) {
      return undefined;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header ref={headerRef} className={styles.header} data-tone={menuOpen ? 'light' : tone}>
      <div className={styles.bar}>
        <Link href="/" className={styles.logo} onClick={closeMenu}>
          <BsHouseCheck className={styles.logoIcon} aria-hidden="true" />
          Suqasa
        </Link>

        <button
          ref={toggleRef}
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
          <ul
            ref={listRef}
            className={styles.links}
            data-ready={indicator ? '' : undefined}
            data-animate={animateIndicator ? '' : undefined}
            style={
              indicator
                ? ({
                    '--indicator-x': `${indicator.x}px`,
                    '--indicator-width': `${indicator.width}px`,
                  } as CSSProperties)
                : undefined
            }
          >
            <li className={styles.indicator} aria-hidden="true" role="presentation" />
            {links.map((link) => (
              <li key={link.href} className={link.href === '/' ? styles.homeItem : undefined}>
                <Link
                  href={link.href}
                  className={styles.link}
                  aria-current={isCurrent(link.href, pathname) ? 'page' : undefined}
                  onClick={closeMenu}
                >
                  <span data-link-text="">{link.label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className={styles.actions}>
            <a href="/login" className={styles.login}>
              Log in
            </a>
            <a href="/register" className={styles.signup}>
              Sign up
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
