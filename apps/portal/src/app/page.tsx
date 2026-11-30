import { redirect } from 'next/navigation';

/**
 * The portal has no landing page of its own; send visitors to the dashboard.
 */
export default function Home() {
  redirect('/dashboard');
}
