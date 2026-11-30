'use client';

import { Spinner } from '@suqasa/ui';
import dynamic from 'next/dynamic';

import type { MapPin } from './map-pin';
import styles from './PropertyMap.module.css';

const LeafletMap = dynamic(() => import('./LeafletMap'), {
  ssr: false,
  loading: () => <Spinner label="Loading map" />,
});

/** Props for {@link PropertyMap}. */
export interface PropertyMapProps {
  pins: MapPin[];
}

/**
 * Map of search results. Leaflet needs the browser, so it loads client-side only.
 * @param props Pins to plot.
 * @returns The map container.
 */
export function PropertyMap({ pins }: PropertyMapProps) {
  return (
    <div className={styles.container} aria-label="Map of matching properties">
      <LeafletMap pins={pins} />
    </div>
  );
}
