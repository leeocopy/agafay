import type { Metadata } from 'next';
import { BlogView } from '@/components/BlogView';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.agafayecolodge.com').replace(/\/$/, '');

export const metadata: Metadata = {
  title: 'Journal & Blog - Agafay Ecolodge | Désert d’Agafay, Marrakech',
  description:
    'Récits, guides et conseils pour préparer votre séjour dans le désert d’Agafay à Marrakech : glamping éco-luxe, gastronomie au Culinarium et expériences inoubliables.',
  alternates: {
    canonical: `${SITE_URL}/blog/`,
    languages: {
      fr: `${SITE_URL}/blog/`,
      en: `${SITE_URL}/en/blog/`,
      es: `${SITE_URL}/es/blog/`,
      de: `${SITE_URL}/de/blog/`,
      it: `${SITE_URL}/it/blog/`,
      'x-default': `${SITE_URL}/blog/`,
    },
  },
  openGraph: {
    title: 'Journal & Blog - Agafay Ecolodge',
    description:
      'Découvrez nos articles sur le désert d’Agafay, nos lodges éco-responsables, la cuisine marocaine du Culinarium et les meilleures activités près de Marrakech.',
    url: `${SITE_URL}/blog/`,
    siteName: 'Agafay Ecolodge',
    locale: 'fr_FR',
    type: 'website',
    images: [{ url: '/PHOTO/799870323.jpg' }],
  },
};

export default function BlogPage() {
  return <BlogView lang="fr" />;
}
