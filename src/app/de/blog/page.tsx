import type { Metadata } from 'next';
import { BlogView } from '@/components/BlogView';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.agafayecolodge.com').replace(/\/$/, '');

export const metadata: Metadata = {
  title: 'Journal & Blog - Agafay Ecolodge | Agafay-Wüste, Marrakesch',
  description:
    'Berichte, Tipps und Empfehlungen für Ihren Aufenthalt in der Agafay-Wüste bei Marrakesch: Öko-Luxus-Glamping, Kulinarik im Culinarium und unvergessliche Erlebnisse.',
  alternates: {
    canonical: `${SITE_URL}/de/blog/`,
    languages: {
      fr: `${SITE_URL}/blog/`,
      en: `${SITE_URL}/en/blog/`,
      es: `${SITE_URL}/es/blog/`,
      de: `${SITE_URL}/de/blog/`,
      it: `${SITE_URL}/it/blog/`,
      'x-default': `${SITE_URL}/blog/`,
    },
  },
};

export default function DeBlogPage() {
  return <BlogView lang="de" />;
}

