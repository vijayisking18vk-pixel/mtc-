import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'MTC N. Thaniga | Makkal Sevagar, Kolathur',
    short_name: 'MTC Thaniga',
    description: 'Official narrative website of MTC N. Thaniga - Tamilaga Vettri Kazhagam (TVK) leader and servant of the people.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FBF1DC',
    theme_color: '#C0462B',
    icons: [
      {
        src: '/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
