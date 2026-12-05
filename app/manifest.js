export default function manifest() {
  return {
    name: 'MTC N. Thanika | Chennai North West District Secretary, TVK',
    short_name: 'MTC Thanika',
    description: 'Official website of MTC N. Thanika (MTC N. தணிகா) — Chennai North West District Secretary, Tamilaga Vettri Kazhagam (TVK), Kolathur Constituency.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FFFDF9',
    theme_color: '#800000',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
