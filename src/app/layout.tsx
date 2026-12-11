import type { Metadata } from 'next';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://agafayecolodge.com';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Agafay Ecolodge — L’oasis verte du désert à Marrakech',
    template: '%s',
  },
  description:
    'Écolodge de charme au cœur du désert d’Agafay à 30 minutes de Marrakech. Lodges & tentes de luxe, piscine panoramique, restaurant Culinarium, Pass Journée & Soirée et 10 expériences désertiques.',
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,400&family=Inter:wght@300;400;500;600&family=Oranienbaum&display=swap"
        />
        <link rel="stylesheet" href="/assets/css/theme.css" />
        <link rel="stylesheet" href="/assets/css/mobile-responsive.css" />
      </head>
      <body data-site="agafay" className="agafay-theme" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

