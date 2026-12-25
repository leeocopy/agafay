export type BlogLang = 'fr' | 'en' | 'es' | 'de' | 'it';

interface Article {
  slug: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  title: string;
  excerpt: string;
  ctaHref: string;
  ctaLabel: string;
}

const BLOG_COPY: Record<
  BlogLang,
  {
    nav: { lodges: string; experiences: string; restaurant: string; faq: string; book: string };
    kicker: string;
    heading: string;
    subtitle: string;
    articles: Article[];
  }
> = {
  fr: {
    nav: { lodges: 'Lodges', experiences: 'Expériences', restaurant: 'Restaurant', faq: 'FAQ', book: 'Réserver' },
    kicker: 'Journal de l’oasis',
    heading: 'Carnet d’inspirations dans le désert d’Agafay',
    subtitle: 'Guides pratiques, portraits culinaires et idées d’escapades pour préparer votre séjour éco-luxe à 20 minutes de Marrakech.',
    articles: [
      {
        slug: 'desert-agafay-guide-complet',
        category: 'Destination',
        date: 'Décembre 2026',
        readTime: '4 min',
        image: '/PHOTO/799870323.webp',
        title: 'Désert d’Agafay : pourquoi cette oasis minérale à 20 minutes de Marrakech fascine les voyageurs',
        excerpt: 'Contrairement aux dunes de sable du Sahara, le désert d’Agafay dévoile des reliefs rocailleux lunaires face aux sommets enneigés de l’Atlas. Voici tout ce qu’il faut savoir pour profiter pleinement de la lumière dorée, du silence et de notre oasis verdoyante.',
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
        excerpt: 'Au restaurant Culinarium, chaque moment de la journée a son rythme : petit-déjeuner de 7h30 à 11h00 face au désert, déjeuner frais de 12h00 à 15h30 au bord de la piscine, et dîner aux chandelles de 19h00 à 22h30 autour de produits locaux de saison.',
        ctaHref: '/restaurant/',
        ctaLabel: 'Explorer le restaurant Culinarium',
      },
      {
        slug: 'pass-journee-ou-pass-soiree-agafay',
        category: 'Expériences',
        date: 'Octobre 2026',
        readTime: '3 min',
        image: '/PHOTO/799870468.webp',
        title: 'Pass Journée (45 €) ou Pass Soirée (55 €) : quelle formule choisir ?',
        excerpt: 'Que vous souhaitiez passer une journée détente au bord de notre piscine panoramique avec déjeuner, ou vivre la magie du coucher du soleil suivi d’un dîner traditionnel dès 19h, nos formules à la journée s’adaptent à votre programme à Marrakech.',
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
        excerpt: 'Vol en montgolfière au lever du jour, balade à dos de chameau ou d’âne, randonnée VTT, quad et buggy sur les pistes minérales, ou encore yoga, Pilates et cours de cuisine marocaine : composez un séjour sur mesure entre adrénaline et sérénité.',
        ctaHref: '/experiences/',
        ctaLabel: 'Parcourir les 10 expériences',
      },
    ],
  },
  en: {
    nav: { lodges: 'Lodges', experiences: 'Experiences', restaurant: 'Restaurant', faq: 'FAQ', book: 'Book' },
    kicker: 'Oasis Journal',
    heading: 'Stories & Inspiration from the Agafay Desert',
    subtitle: 'Practical guides, culinary portraits, and curated desert escapes to plan your eco-luxury stay 20 minutes from Marrakech.',
    articles: [
      {
        slug: 'desert-agafay-guide-complet',
        category: 'Destination',
        date: 'December 2026',
        readTime: '4 min',
        image: '/PHOTO/799870323.webp',
        title: 'Agafay Desert: Why This Mineral Oasis 20 Minutes from Marrakech Captivates Travelers',
        excerpt: 'Unlike the sandy dunes of the Sahara, the Agafay Desert reveals lunar rocky hills facing the snow-capped peaks of the High Atlas. Here is everything you need to enjoy its golden light, serenity, and green oasis.',
        ctaHref: '/en/lodges/',
        ctaLabel: 'Explore our 5 accommodations',
      },
      {
        slug: 'culinarium-gastronomie-marocaine',
        category: 'Gastronomy',
        date: 'November 2026',
        readTime: '3 min',
        image: '/PHOTO/799870495.webp',
        title: 'Culinarium: Three Culinary Moments from Breakfast to Dinner Under the Stars',
        excerpt: 'At Culinarium restaurant, every moment follows the rhythm of the desert: breakfast from 7:30 AM to 11:00 AM, fresh poolside lunch from 12:00 PM to 3:30 PM, and candlelit dinner from 7:00 PM to 10:30 PM featuring local seasonal produce.',
        ctaHref: '/en/restaurant/',
        ctaLabel: 'Explore Culinarium Restaurant',
      },
      {
        slug: 'pass-journee-ou-pass-soiree-agafay',
        category: 'Experiences',
        date: 'October 2026',
        readTime: '3 min',
        image: '/PHOTO/799870468.webp',
        title: 'Day Pass (45 €) or Evening Pass (55 €): Which Experience Should You Choose?',
        excerpt: 'Whether you wish to unwind all day by our panoramic swimming pool with lunch included, or witness a desert sunset followed by a traditional dinner from 7:00 PM, our day passes fit seamlessly into your Marrakech itinerary.',
        ctaHref: '/en/pass-soiree/',
        ctaLabel: 'View the Evening Pass',
      },
      {
        slug: 'top-activites-desert-agafay',
        category: 'Adventure & Wellness',
        date: 'October 2026',
        readTime: '5 min',
        image: '/PHOTO/799870451.webp',
        title: '10 Authentic Experiences to Enjoy at Agafay Ecolodge',
        excerpt: 'Sunrise hot air balloon flights, camel or donkey rides, mountain biking, quad and buggy trails across rocky hills, plus outdoor yoga, Pilates, and Moroccan cooking classes: craft a bespoke stay balancing thrill and tranquility.',
        ctaHref: '/en/experiences/',
        ctaLabel: 'Browse all 10 experiences',
      },
    ],
  },
  es: {
    nav: { lodges: 'Alojamientos', experiences: 'Experiencias', restaurant: 'Restaurante', faq: 'FAQ', book: 'Reservar' },
    kicker: 'Diario del oasis',
    heading: 'Cuaderno de inspiración en el desierto de Agafay',
    subtitle: 'Guías prácticas, gastronomía local e ideas de escapadas para preparar su estancia eco-lujo a 20 minutos de Marrakech.',
    articles: [
      {
        slug: 'desert-agafay-guide-complet',
        category: 'Destino',
        date: 'Diciembre 2026',
        readTime: '4 min',
        image: '/PHOTO/799870323.webp',
        title: 'Desierto de Agafay: por qué este oasis mineral a 20 minutos de Marrakech cautiva a los viajeros',
        excerpt: 'A diferencia de las dunas de arena del Sáhara, el desierto de Agafay ofrece colinas rocosas lunares frente a las cumbres nevadas del Atlas. Descubra cómo disfrutar plenamente de la luz dorada, el silencio y nuestro oasis verde.',
        ctaHref: '/es/lodges/',
        ctaLabel: 'Descubrir nuestros 5 alojamientos',
      },
      {
        slug: 'culinarium-gastronomie-marocaine',
        category: 'Gastronomía',
        date: 'Noviembre 2026',
        readTime: '3 min',
        image: '/PHOTO/799870495.webp',
        title: 'Culinarium: tres citas gastronómicas del desayuno a la cena bajo las estrellas',
        excerpt: 'En el restaurante Culinarium, cada momento sigue su propio ritmo: desayuno de 7:30 a 11:00 frente al desierto, almuerzo fresco de 12:00 a 15:30 junto a la piscina y cena a la luz de las velas de 19:00 a 22:30 con productos locales de temporada.',
        ctaHref: '/es/restaurant/',
        ctaLabel: 'Explorar el restaurante Culinarium',
      },
      {
        slug: 'pass-journee-ou-pass-soiree-agafay',
        category: 'Experiencias',
        date: 'Octubre 2026',
        readTime: '3 min',
        image: '/PHOTO/799870468.webp',
        title: 'Day Pass (45 €) o Pase de Noche (55 €): ¿qué fórmula elegir?',
        excerpt: 'Ya sea para pasar un día relajado junto a nuestra piscina panorámica con almuerzo incluido, o disfrutar de la magia del atardecer seguido de una cena tradicional desde las 19:00, nuestros pases se adaptan a su viaje a Marrakech.',
        ctaHref: '/es/pass-soiree/',
        ctaLabel: 'Ver el Pase de Noche',
      },
      {
        slug: 'top-activites-desert-agafay',
        category: 'Aventura & Bienestar',
        date: 'Octubre 2026',
        readTime: '5 min',
        image: '/PHOTO/799870451.webp',
        title: '10 experiencias auténticas para vivir en Agafay Ecolodge',
        excerpt: 'Vuelo en globo aerostático al amanecer, paseo en camello o en burro, rutas en BTT, quad y buggy por senderos minerales, o yoga, pilates y clases de cocina marroquí: diseñe una estancia a medida entre adrenalina y serenidad.',
        ctaHref: '/es/experiences/',
        ctaLabel: 'Ver las 10 experiencias',
      },
    ],
  },
  de: {
    nav: { lodges: 'Unterkünfte', experiences: 'Erlebnisse', restaurant: 'Restaurant', faq: 'FAQ', book: 'Reservieren' },
    kicker: 'Oasen-Journal',
    heading: 'Inspirationen & Geschichten aus der Agafay-Wüste',
    subtitle: 'Praktische Tipps, kulinarische Einblicke und Ausflugsideen für Ihren Öko-Luxus-Aufenthalt nur 20 Minuten von Marrakesch entfernt.',
    articles: [
      {
        slug: 'desert-agafay-guide-complet',
        category: 'Reiseziel',
        date: 'Dezember 2026',
        readTime: '4 Min.',
        image: '/PHOTO/799870323.webp',
        title: 'Agafay-Wüste: Warum diese steinige Oase 20 Minuten vor Marrakesch Reisende fasziniert',
        excerpt: 'Anders als die Sanddünen der Sahara entfaltet die Agafay-Wüste eine mondähnliche Hügellandschaft vor den schneebedeckten Gipfeln des Atlasgebirges. Erfahren Sie, wie Sie das goldene Licht, die Stille und unsere grüne Oase genießen.',
        ctaHref: '/de/lodges/',
        ctaLabel: 'Unsere 5 Unterkünfte entdecken',
      },
      {
        slug: 'culinarium-gastronomie-marocaine',
        category: 'Gastronomie',
        date: 'November 2026',
        readTime: '3 Min.',
        image: '/PHOTO/799870495.webp',
        title: 'Culinarium: Drei kulinarische Momente vom Frühstück bis zum Dinner unter Sternen',
        excerpt: 'Im Restaurant Culinarium hat jede Tageszeit ihren eigenen Rhythmus: Frühstück von 7:30 bis 11:00 Uhr mit Wüstenblick, frisches Mittagessen von 12:00 bis 15:30 Uhr am Pool und Kerzenschein-Dinner von 19:00 bis 22:30 Uhr mit saisonalen Zutaten.',
        ctaHref: '/de/restaurant/',
        ctaLabel: 'Restaurant Culinarium entdecken',
      },
      {
        slug: 'pass-journee-ou-pass-soiree-agafay',
        category: 'Erlebnisse',
        date: 'Oktober 2026',
        readTime: '3 Min.',
        image: '/PHOTO/799870468.webp',
        title: 'Tagespass (45 €) oder Abendpass (55 €): Welches Paket passt zu Ihnen?',
        excerpt: 'Ob ein entspannter Tag an unserem Panoramapool inklusive Mittagessen oder ein magischer Sonnenuntergang mit traditionellem Dinner ab 19:00 Uhr – unsere Tagesangebote passen ideal in Ihren Marrakesch-Aufenthalt.',
        ctaHref: '/de/pass-soiree/',
        ctaLabel: 'Zum Abendpass',
      },
      {
        slug: 'top-activites-desert-agafay',
        category: 'Abenteuer & Wellness',
        date: 'Oktober 2026',
        readTime: '5 Min.',
        image: '/PHOTO/799870451.webp',
        title: '10 authentische Erlebnisse in der Agafay Ecolodge',
        excerpt: 'Heißluftballonfahrt bei Sonnenaufgang, Kamel- oder Eselritt, Mountainbike-, Quad- und Buggy-Touren sowie Yoga, Pilates und marokkanische Kochkurse: Gestalten Sie Ihren Aufenthalt zwischen Abenteuer und Entspannung.',
        ctaHref: '/de/experiences/',
        ctaLabel: 'Alle 10 Erlebnisse entdecken',
      },
    ],
  },
  it: {
    nav: { lodges: 'Lodge', experiences: 'Esperienze', restaurant: 'Ristorante', faq: 'FAQ', book: 'Prenota' },
    kicker: 'Diario dell’oasi',
    heading: 'Ispirazioni dal deserto di Agafay',
    subtitle: 'Guide pratiche, storie culinarie e consigli per preparare il tuo soggiorno eco-lusso a 20 minuti da Marrakech.',
    articles: [
      {
        slug: 'desert-agafay-guide-complet',
        category: 'Destinazione',
        date: 'Dicembre 2026',
        readTime: '4 min',
        image: '/PHOTO/799870323.webp',
        title: 'Deserto di Agafay: perché questa oasi minerale a 20 minuti da Marrakech affascina i viaggiatori',
        excerpt: 'A differenza delle dune di sabbia del Sahara, il deserto di Agafay rivela rilievi rocciosi lunari di fronte alle cime innevate dell’Atlante. Tutto ciò che serve per vivere la luce dorata, il silenzio e la nostra oasi verde.',
        ctaHref: '/it/lodges/',
        ctaLabel: 'Scopri i nostri 5 alloggi',
      },
      {
        slug: 'culinarium-gastronomie-marocaine',
        category: 'Gastronomia',
        date: 'Novembre 2026',
        readTime: '3 min',
        image: '/PHOTO/799870495.webp',
        title: 'Culinarium: tre appuntamenti gourmet dalla colazione alla cena sotto le stelle',
        excerpt: 'Al ristorante Culinarium ogni momento ha il suo ritmo: colazione dalle 7:30 alle 11:00 di fronte al deserto, pranzo fresco dalle 12:00 alle 15:30 a bordo piscina e cena a lume di candela dalle 19:00 alle 22:30.',
        ctaHref: '/it/restaurant/',
        ctaLabel: 'Scopri il ristorante Culinarium',
      },
      {
        slug: 'pass-journee-ou-pass-soiree-agafay',
        category: 'Esperienze',
        date: 'Ottobre 2026',
        readTime: '3 min',
        image: '/PHOTO/799870546.webp',
        title: 'Pass Giornaliero o Pass Serale: come vivere Agafay anche senza pernottare',
        excerpt: 'Che tu voglia trascorrere una giornata rilassante in piscina con pranzo (45 €) o una serata magica con cena sotto le stelle e falò dalle 19:00 (55 €), le nostre formule aprono le porte dell’oasi.',
        ctaHref: '/it/pass-journee/',
        ctaLabel: 'Scopri i nostri Pass',
      },
    ],
  },
};

export function BlogView({ lang = 'fr' }: { lang?: BlogLang }) {
  const t = BLOG_COPY[lang] || BLOG_COPY.fr;
  const prefix = lang === 'fr' ? '' : `/${lang}`;
  const homeHref = lang === 'fr' ? '/' : `/${lang}/`;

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
            <a href={homeHref} style={{ color: '#f7f5f0', textDecoration: 'none', letterSpacing: '0.16em', fontSize: 13, fontWeight: 600 }}>
              AGAFAY ECOLODGE
            </a>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20, fontSize: 14, alignItems: 'center' }}>
              <a href={`${prefix}/lodges/`} style={{ color: '#e6dfd3', textDecoration: 'none' }}>{t.nav.lodges}</a>
              <a href={`${prefix}/experiences/`} style={{ color: '#e6dfd3', textDecoration: 'none' }}>{t.nav.experiences}</a>
              <a href={`${prefix}/restaurant/`} style={{ color: '#e6dfd3', textDecoration: 'none' }}>{t.nav.restaurant}</a>
              <a href={`${prefix}/faq/`} style={{ color: '#e6dfd3', textDecoration: 'none' }}>{t.nav.faq}</a>
              <a href={`${prefix}/contact/#agf-booking`} style={{ color: '#c6a87c', textDecoration: 'none', fontWeight: 600 }}>{t.nav.book}</a>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 12, marginLeft: 8, fontSize: 12, letterSpacing: '0.08em' }}>
                <a href="/blog/" style={{ color: lang === 'fr' ? '#fff' : '#aaa398', textDecoration: 'none', fontWeight: lang === 'fr' ? 700 : 400, padding: '2px 4px' }}>FR</a>
                <a href="/en/blog/" style={{ color: lang === 'en' ? '#fff' : '#aaa398', textDecoration: 'none', fontWeight: lang === 'en' ? 700 : 400, padding: '2px 4px' }}>EN</a>
                <a href="/es/blog/" style={{ color: lang === 'es' ? '#fff' : '#aaa398', textDecoration: 'none', fontWeight: lang === 'es' ? 700 : 400, padding: '2px 4px' }}>ES</a>
                <a href="/de/blog/" style={{ color: lang === 'de' ? '#fff' : '#aaa398', textDecoration: 'none', fontWeight: lang === 'de' ? 700 : 400, padding: '2px 4px' }}>DE</a>
                <a href="/it/blog/" style={{ color: lang === 'it' ? '#fff' : '#aaa398', textDecoration: 'none', fontWeight: lang === 'it' ? 700 : 400, padding: '2px 4px' }}>IT</a>
              </span>
            </div>
          </nav>

          <p style={{ color: '#c6a87c', letterSpacing: '0.2em', fontSize: 12, textTransform: 'uppercase', margin: '0 0 12px' }}>
            {t.kicker}
          </p>
          <h1 style={{ fontFamily: '"PP Fragment Serif", Georgia, serif', fontWeight: 400, fontSize: 'clamp(34px, 5vw, 56px)', margin: '0 0 16px', maxWidth: 780, lineHeight: 1.12 }}>
            {t.heading}
          </h1>
          <p style={{ color: '#d8d2c7', maxWidth: 640, fontSize: 16, lineHeight: 1.6, margin: 0 }}>
            {t.subtitle}
          </p>
        </div>
      </header>

      <section style={{ maxWidth: 1120, margin: '-36px auto 0', padding: '0 24px 80px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
          {t.articles.map((a) => (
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

