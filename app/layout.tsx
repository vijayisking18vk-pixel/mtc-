import type { Metadata, Viewport } from 'next';
import {
  Noto_Serif_Tamil,
  Hind_Madurai,
  Fraunces,
  DM_Sans,
  DotGothic16,
  Doto,
  Instrument_Serif,
  Kavivanar,
} from 'next/font/google';
import '@/styles/globals.css';
import { siteConfig } from '@/config/site';
import { LanguageProvider } from '@/lib/LanguageContext';
import { ScrollProvider } from '@/lib/ScrollContext';
import { Header } from '@/components/ui/Header';
import { ScrollRouteProgress } from '@/components/ui/ScrollRouteProgress';
import { Footer } from '@/components/ui/Footer';

const notoSerifTamil = Noto_Serif_Tamil({
  weight: ['400', '500', '600', '700', '800'],
  subsets: ['tamil'],
  variable: '--font-display-ta',
  display: 'swap',
  preload: false,
});

const hindMadurai = Hind_Madurai({
  weight: ['400', '500', '600', '700'],
  subsets: ['tamil'],
  variable: '--font-body-ta',
  display: 'swap',
  preload: false,
});

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-display-en',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  weight: '400',
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

const dmSans = DM_Sans({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-body-en',
  display: 'swap',
});

const dotGothic16 = DotGothic16({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-dots',
  display: 'swap',
});

const doto = Doto({
  weight: '700',
  subsets: ['latin'],
  variable: '--font-doto',
  display: 'swap',
});

const kavivanar = Kavivanar({
  weight: '400',
  subsets: ['tamil', 'latin'],
  variable: '--font-kavivanar',
  display: 'swap',
  preload: false,
});

export const viewport: Viewport = {
  themeColor: '#800000',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: 'MTC N. Thaniga (MTC N. தணிகா) | Chennai North West District Secretary, TVK | Kolathur Constituency',
  description:
    'Official website of MTC N. Thaniga (MTC N. தணிகா) — Chennai North West District Secretary, Tamilaga Vettri Kazhagam (TVK), Kolathur Constituency, Chennai. Makkal Sevagar dedicated to grassroots public service.',
  keywords: [
    'MTC N. Thaniga',
    'MTC N. தணிகா',
    'Chennai North West District Secretary',
    'சென்னை வடமேற்கு மாவட்டச் செயலாளர்',
    'Tamilaga Vettri Kazhagam',
    'TVK',
    'த.வெ.க',
    'Kolathur',
    'Kolathur Constituency',
    'கொளத்தூர் தொகுதி',
    'Makkal Sevagar',
    'மக்கள் சேவகர்',
    'Chennai',
  ],
  authors: [{ name: 'MTC N. Thaniga (MTC N. தணிகா)', url: siteConfig.domain }],
  creator: 'MTC N. Thaniga',
  publisher: 'Office of MTC N. Thaniga, Chennai North West',
  alternates: {
    canonical: siteConfig.domain,
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '32x32' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'ta_IN',
    url: siteConfig.domain,
    title: 'MTC N. Thaniga (MTC N. தணிகா) | TVK District Secretary | Kolathur Constituency',
    description:
      'Official website of MTC N. Thaniga (MTC N. தணிகா) — Chennai North West District Secretary, TVK. Makkal Sevagar serving Kolathur Constituency, Chennai.',
    siteName: 'MTC N. Thaniga',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'MTC N. Thaniga - Chennai North West District Secretary, TVK - Kolathur Constituency',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MTC N. Thaniga (MTC N. தணிகா) | TVK District Secretary | Kolathur Constituency',
    description:
      'Official website of MTC N. Thaniga (MTC N. தணிகா) — Chennai North West District Secretary, TVK. Makkal Sevagar serving Kolathur Constituency, Chennai.',
    images: ['/og-image.jpg'],
  },
  other: {
    name: 'MTC N. Thaniga (MTC N. தணிகா)',
    designation: 'Chennai North West District Secretary, TVK & Makkal Sevagar',
    constituency: 'Kolathur Constituency, Chennai, Tamil Nadu (கொளத்தூர் தொகுதி)',
    party: 'Tamilaga Vettri Kazhagam (TVK)',
    'geo.region': 'IN-TN',
    'geo.placename': 'Kolathur, Chennai, Tamil Nadu, India',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // JSON-LD Person Schema with verified facts only
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'MTC N. Thaniga',
    alternateName: 'MTC N. தணிகா',
    birthDate: '1983-05-28',
    birthPlace: {
      '@type': 'Place',
      name: 'Egmore, Chennai, Tamil Nadu, India',
    },
    jobTitle: 'Chennai North West District Secretary, TVK & Makkal Sevagar',
    affiliation: {
      '@type': 'Organization',
      name: 'Tamilaga Vettri Kazhagam (TVK)',
    },
    workLocation: {
      '@type': 'Place',
      name: 'Kolathur Constituency, Chennai, Tamil Nadu, India',
    },
    description:
      'MTC N. Thaniga (MTC N. தணிகா) is the Chennai North West District Secretary of TVK and Makkal Sevagar serving Kolathur Constituency, Chennai.',
    url: siteConfig.domain,
    sameAs: [
      siteConfig.socialLinks.twitter,
      siteConfig.socialLinks.facebook,
      siteConfig.socialLinks.instagram,
      siteConfig.socialLinks.youtube,
    ],
  };

  return (
    <html
      lang="en"
      className={`${notoSerifTamil.variable} ${hindMadurai.variable} ${fraunces.variable} ${instrumentSerif.variable} ${dmSans.variable} ${dotGothic16.variable} ${doto.variable} ${kavivanar.variable}`}
    >
      <head>
        <meta name="name" content="MTC N. Thaniga (MTC N. தணிகா)" />
        <meta name="designation" content="Chennai North West District Secretary, TVK & Makkal Sevagar" />
        <meta name="constituency" content="Kolathur Constituency, Chennai, Tamil Nadu (கொளத்தூர் தொகுதி)" />
        <link rel="preload" href="/fonts/TAU-Neythal.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/TAU-Neythal-Bold.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
        <link rel="preload" href="/hero-thaniga.png" as="image" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-cream dark:bg-teak-dark text-teak dark:text-cream selection:bg-turmeric selection:text-teak">
        <LanguageProvider>
          <ScrollProvider>
            <Header />
            <ScrollRouteProgress />
            <main id="main-content" className="relative w-full">
              {children}
            </main>
            <Footer />
          </ScrollProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
