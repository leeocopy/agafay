import type { Metadata } from 'next';
import { BlogView } from '@/components/BlogView';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.agafayecolodge.com').replace(/\/$/, '');

export const metadata: Metadata = {
  title: 'Journal & Blog - Agafay Ecolodge | Agafay Desert, Marrakech',
  description:
    'Stories, guides, and travel tips for your stay in the Agafay Desert near Marrakech: eco-luxury glamping, Culinarium dining, and unforgettable experiences.',
  alternates: {
    canonical: `${SITE_URL}/en/blog/`,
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

export default function EnBlogPage() {
  return <BlogView lang="en" />;
}

