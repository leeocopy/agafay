import type { Metadata } from 'next';
import { BlogView } from '@/components/BlogView';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.agafayecolodge.com').replace(/\/$/, '');

export const metadata: Metadata = {
  title: 'Journal & Blog - Agafay Ecolodge | Deserto di Agafay, Marrakech',
  description:
    'Racconti, consigli e ispirazioni per il tuo soggiorno nel deserto di Agafay vicino a Marrakech: glamping eco-lusso, ristorante Culinarium ed esperienze uniche.',
  alternates: {
    canonical: `${SITE_URL}/it/blog/`,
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

export default function ItBlogPage() {
  return <BlogView lang="it" />;
}

