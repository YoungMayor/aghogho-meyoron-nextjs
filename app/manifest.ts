import type { MetadataRoute } from 'next';
import { profile } from '@/lib/data/profile';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: profile.name,
    short_name: 'Aghogho',
    description: profile.notes.tagline,
    start_url: '/',
    display: 'browser',
    background_color: '#ffffff',
    theme_color: '#0e5a42',
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }],
  };
}
