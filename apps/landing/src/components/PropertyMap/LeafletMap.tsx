'use client';

import 'leaflet/dist/leaflet.css';

import { formatKsh } from '@suqasa/utils';
import L from 'leaflet';
import Link from 'next/link';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';

import type { MapPin } from './map-pin';
import styles from './PropertyMap.module.css';

const NAIROBI: [number, number] = [-1.28639, 36.81722];
const DEFAULT_ZOOM = 11;

const markerIconConfig = L.icon({
  iconUrl: '/images/map/marker-icon.png',
  iconRetinaUrl: '/images/map/marker-icon-2x.png',
  shadowUrl: '/images/map/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

/** Props for {@link LeafletMap}. */
export interface LeafletMapProps {
  pins: MapPin[];
}

/**
 * Leaflet map with one marker per listing. Browser-only.
 * @param props Pins to plot.
 * @returns The map.
 */
export default function LeafletMap({ pins }: LeafletMapProps) {
  const first = pins[0];
  const center: [number, number] = first ? [first.latitude, first.longitude] : NAIROBI;
  return (
    <MapContainer
      center={center}
      zoom={DEFAULT_ZOOM}
      scrollWheelZoom={false}
      className={styles.map}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {pins.map((pin) => (
        <Marker key={pin.id} position={[pin.latitude, pin.longitude]} icon={markerIconConfig}>
          <Popup>
            <strong>{pin.title}</strong>
            <br />
            {formatKsh(pin.rent)} / month
            <br />
            <Link href={`/properties/${pin.id}`}>View details</Link>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
