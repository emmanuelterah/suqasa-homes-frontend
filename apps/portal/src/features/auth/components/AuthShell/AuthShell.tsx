import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { BsHouseCheck } from 'react-icons/bs';

import styles from './AuthShell.module.css';

/** Props for {@link AuthShell}. */
export interface AuthShellProps {
  image: string;
  children: ReactNode;
}

/**
 * Split layout for authentication pages: imagery on one side, the form on the other.
 * @param props Background image path and the form.
 * @returns The layout.
 */
export function AuthShell({ image, children }: AuthShellProps) {
  return (
    <div className={styles.shell}>
      <div className={styles.visual}>
        <Image src={image} alt="" fill priority sizes="50vw" className={styles.image} />
        <div className={styles.brand}>
          <BsHouseCheck aria-hidden="true" className={styles.brandIcon} />
          <span>Suqasa Operations</span>
        </div>
      </div>
      <div className={styles.panel}>
        <Link href="/login" className={styles.mobileBrand}>
          <BsHouseCheck aria-hidden="true" className={styles.brandIcon} /> Suqasa
        </Link>
        {children}
      </div>
    </div>
  );
}
