import type { Metadata } from 'next';
import DeferredFonts from '@/components/DeferredFonts';
import AmbientAudioPlayer from '@/components/AmbientAudioPlayer';
import FloatingWhatsAppButton from '@/components/FloatingWhatsAppButton';
import CookieConsentAndGA from '@/components/CookieConsentAndGA';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.agafayecolodge.com';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Agafay Ecolodge — L’oasis verte du désert à Marrakech',
    template: '%s',
  },
  description:
    'Écolodge de charme au cœur du désert d’Agafay à 20 minutes de Marrakech. Lodges & tentes de luxe, piscine panoramique, restaurant Culinarium, Pass Journée & Soirée et 10 expériences désertiques.',
  icons: {
    icon: '/assets/favicon.svg?v=2',
    shortcut: '/assets/favicon.svg?v=2',
    apple: '/assets/favicon.svg?v=2',
  },
  openGraph: {
    siteName: 'Agafay Ecolodge',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          href="/assets/fonts/PPFragment-SerifLight.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/assets/fonts/PPFragment-SerifLightItalic.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/assets/fonts/PPFragment-SansLight.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href="/assets/css/theme.css" />
        <link rel="stylesheet" href="/assets/css/mobile-responsive.css?v=20270101" />
      </head>
      <body data-site="agafay" className="agafay-theme" suppressHydrationWarning>
        <DeferredFonts />
        {children}
        <AmbientAudioPlayer />
        <FloatingWhatsAppButton />
        <CookieConsentAndGA />
      </body>
    </html>
  );
}
