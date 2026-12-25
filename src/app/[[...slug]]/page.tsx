import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SitePageRenderer from '@/components/SitePageRenderer';
import { getAllRoutes, getPageData } from '@/lib/content';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.agafayecolodge.com').replace(/\/$/, '');

export function generateStaticParams() {
  return getAllRoutes().map((route) => ({
    slug: route === '/' ? [] : route.replace(/^\/|\/$/g, '').split('/'),
  }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug?: string[] }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const page = getPageData(slug);
  if (!page) return {};

  const canonicalPath = page.route === '/' ? '/' : `${page.route}/`;
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;
  const baseRoute = page.route.replace(/^\/(?:en|es|de|it)(?:\/|$)/, '/') || '/';
  const baseSlash = baseRoute === '/' ? '/' : `${baseRoute}/`;
  const langPath = (l: string) => (baseRoute === '/' ? `/${l}/` : `/${l}${baseSlash}`);

  return {
    title: page.title,
    description: page.description,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        fr: `${SITE_URL}${baseSlash}`,
        en: `${SITE_URL}${langPath('en')}`,
        es: `${SITE_URL}${langPath('es')}`,
        de: `${SITE_URL}${langPath('de')}`,
        it: `${SITE_URL}${langPath('it')}`,
        'x-default': `${SITE_URL}${baseSlash}`,
      },
    },
    openGraph: {
      title: page.title,
      description: page.description,
      url: canonicalUrl,
      siteName: 'Agafay Ecolodge',
      locale: page.ogLocale || 'fr_FR',
      type: 'website',
      images: page.ogImage ? [{ url: page.ogImage }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: page.title,
      description: page.description,
      images: page.ogImage ? [page.ogImage] : undefined,
    },
  };
}

export default async function DynamicSitePage(props: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await props.params;
  const page = getPageData(slug);
  if (!page) {
    notFound();
  }

  return (
    <SitePageRenderer
      lang={page.lang}
      bodyClass={page.bodyClass}
      headStyles={page.headStyles}
      jsonLd={page.jsonLd}
      bodyHtml={page.bodyHtml}
      hasReserveWidget={page.hasReserveWidget}
    />
  );
}

