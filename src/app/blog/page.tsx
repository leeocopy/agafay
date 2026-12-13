import type { Metadata } from 'next';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://agafayecolodge.com').replace(/\/$/, '');

export const metadata: Metadata = {
  title: 'Journal & Blog - Agafay Ecolodge | Désert d’Agafay, Marrakech',
  description:
    'Récits, guides et conseils pour préparer votre séjour dans le désert d’Agafay à Marrakech : glamping éco-luxe, gastronomie au Culinarium et expériences inoubliables.',
  alternates: {
    canonical: `${SITE_URL}/blog/`,
    languages: {
      fr: `${SITE_URL}/blog/`,
      en: `${SITE_URL}/en/`,
      es: `${SITE_URL}/es/`,
      de: `${SITE_URL}/de/`,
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

const ARTICLES = [
  {
    slug: 'desert-agafay-guide-complet',
    category: 'Destination',
    date: 'Décembre 2026',
    readTime: '4 min',
    image: '/PHOTO/799870323.webp',
    title: 'Désert d’Agafay : pourquoi cette oasis minérale à 30 minutes de Marrakech fascine les voyageurs',
    excerpt:
      'Contrairement aux dunes de sable du Sahara, le désert d’Agafay dévoile des reliefs rocailleux lunaires face aux sommets enneigés de l’Atlas. Voici tout ce qu’il faut savoir pour profiter pleinement de la lumière dorée, du silence et de notre oasis verdoyante.',
    ctaHref: '/lodges/',
    ctaLabel: 'Découvrir nos 5 hébergements',
  },
  {
    slug: 'culinarium-gastronomie-marocaine',
    category: 'Gastronomie',
    date: 'Novembre 2026',
    readTime: '3 min',
    image: '/PHOTO/799870495.webp',
    title: 'Culinarium : trois rendez-vous gourmands du petit-déjeuner au dîner sous les étoiles',
    excerpt:
      'Au restaurant Culinarium, chaque moment de la journée a son rythme : petit-déjeuner de 7h30 à 11h00 face au désert, déjeuner frais de 12h00 à 15h30 au bord de la piscine, et dîner aux chandelles de 19h00 à 22h30 autour de produits locaux de saison.',
    ctaHref: '/restaurant/',
    ctaLabel: 'Explorer le restaurant Culinarium',
  },
  {
    slug: 'pass-journee-ou-pass-soiree-agafay',
    category: 'Expériences',
    date: 'Octobre 2026',
    readTime: '3 min',
    image: '/PHOTO/799870468.webp',
    title: 'Pass Journée (400 MAD) ou Pass Soirée (550 MAD) : quelle formule choisir ?',
    excerpt:
      'Que vous souhaitiez passer une journée détente au bord de notre piscine panoramique avec déjeuner, ou vivre la magie du coucher du soleil suivi d’un dîner traditionnel dès 19h, nos formules à la journée s’adaptent à votre programme à Marrakech.',
    ctaHref: '/pass-soiree/',
    ctaLabel: 'Voir le Pass Soirée',
  },
  {
    slug: 'top-activites-desert-agafay',
    category: 'Aventure & Bien-être',
    date: 'Octobre 2026',
    readTime: '5 min',
    image: '/PHOTO/799870451.webp',
    title: '10 expériences authentiques à vivre à Agafay Ecolodge',
    excerpt:
      'Vol en montgolfière au lever du jour, balade à dos de chameau ou d’âne, randonnée VTT, quad et buggy sur les pistes minérales, ou encore yoga, Pilates et cours de cuisine marocaine : composez un séjour sur mesure entre adrénaline et sérénité.',
    ctaHref: '/experiences/',
    ctaLabel: 'Parcourir les 10 expériences',
  },
];

export default function BlogPage() {
  return (
    <main
      style={{
        minHeight: '100vh',
        background: '#f7f5f0',
        color: '#1f2421',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      <header
        style={{
          background: '#1f2421',
          color: '#f7f5f0',
          padding: '28px 24px 72px',
        }}
      >
        <div style={{ maxWidth: 1120, margin: '0 auto' }}>
          <nav style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16, marginBottom: 48 }}>
            <a href="/" style={{ color: '#f7f5f0', textDecoration: 'none', letterSpacing: '0.16em', fontSize: 13, fontWeight: 600 }}>
              AGAFAY ECOLODGE
            </a>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, fontSize: 14 }}>
              <a href="/lodges/" style={{ color: '#e6dfd3', textDecoration: 'none' }}>Lodges</a>
              <a href="/experiences/" style={{ color: '#e6dfd3', textDecoration: 'none' }}>Expériences</a>
              <a href="/restaurant/" style={{ color: '#e6dfd3', textDecoration: 'none' }}>Restaurant</a>
              <a href="/faq/" style={{ color: '#e6dfd3', textDecoration: 'none' }}>FAQ</a>
              <a href="/contact/#agf-booking" style={{ color: '#c6a87c', textDecoration: 'none', fontWeight: 600 }}>Réserver</a>
            </div>
          </nav>

          <p style={{ color: '#c6a87c', letterSpacing: '0.2em', fontSize: 12, textTransform: 'uppercase', margin: '0 0 12px' }}>
            Journal de l’oasis
          </p>
          <h1 style={{ fontFamily: '"PP Fragment Serif", Georgia, serif', fontWeight: 400, fontSize: 'clamp(34px, 5vw, 56px)', margin: '0 0 16px', maxWidth: 780, lineHeight: 1.12 }}>
            Carnet d’inspirations dans le désert d’Agafay
          </h1>
          <p style={{ color: '#d8d2c7', maxWidth: 640, fontSize: 16, lineHeight: 1.6, margin: 0 }}>
            Guides pratiques, portraits culinaires et idées d’escapades pour préparer votre séjour éco-luxe à 30 minutes de Marrakech.
          </p>
        </div>
      </header>

      <section style={{ maxWidth: 1120, margin: '-36px auto 0', padding: '0 24px 80px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
          {ARTICLES.map((a) => (
            <article
              key={a.slug}
              style={{
                background: '#ffffff',
                border: '1px solid #e6dfd3',
                borderRadius: 14,
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <img
                src={a.image}
                alt={a.title}
                style={{ width: '100%', height: 220, objectFit: 'cover', display: 'block' }}
              />
              <div style={{ padding: 24, display: 'flex', flexDirection: 'column', flex: 1 }}>
                <div style={{ fontSize: 12, color: '#8c7355', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>
                  {a.category} · {a.date} · {a.readTime}
                </div>
                <h2 style={{ fontFamily: '"PP Fragment Serif", Georgia, serif', fontWeight: 400, fontSize: 22, lineHeight: 1.3, margin: '0 0 12px' }}>
                  {a.title}
                </h2>
                <p style={{ fontSize: 14, color: '#5c5850', lineHeight: 1.65, margin: '0 0 20px', flex: 1 }}>
                  {a.excerpt}
                </p>
                <a
                  href={a.ctaHref}
                  style={{
                    color: '#1f2421',
                    fontWeight: 600,
                    fontSize: 14,
                    textDecoration: 'none',
                    borderBottom: '1px solid #c6a87c',
                    alignSelf: 'flex-start',
                    paddingBottom: 2,
                  }}
                >
                  {a.ctaLabel} →
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

