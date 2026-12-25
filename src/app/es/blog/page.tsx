import type { Metadata } from 'next';
import { BlogView } from '@/components/BlogView';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.agafayecolodge.com').replace(/\/$/, '');

export const metadata: Metadata = {
  title: 'Diario & Blog - Agafay Ecolodge | Desierto de Agafay, Marrakech',
  description:
    'Relatos, guías y consejos para preparar su estancia en el desierto de Agafay en Marrakech: glamping eco-lujo, gastronomía en Culinarium y experiencias inolvidables.',
  alternates: {
    canonical: `${SITE_URL}/es/blog/`,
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

export default function EsBlogPage() {
  return <BlogView lang="es" />;
}

