'use client';

import React, { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';

const SECTION_HEIGHT = 1500;

export interface ParallaxPhotoItem {
  src: string;
  alt: string;
  start: number;
  end: number;
  variant: 'left-sm' | 'center-lg' | 'right-sm' | 'offset-md';
}

export interface SmoothScrollHeroProps {
  centerImage?: string;
  photos?: ParallaxPhotoItem[];
  backgroundColor?: string;
  lang?: 'fr' | 'en' | 'es' | 'de' | 'it';
}

const DEFAULT_CENTER_IMAGE = '/PHOTO/new/camp-aerial.jpg';

const LOCALIZED_ALTS: Record<'fr' | 'en' | 'es' | 'de' | 'it', string[]> = {
  fr: [
    'Piscine panoramique et oasis d’Agafay Ecolodge',
    'Vue panoramique sur le désert d’Agafay et les tentes',
    'Chambre Royale et art de vivre marocain',
    'Détente et luxe discret au cœur du désert',
  ],
  en: [
    'Panoramic swimming pool and Agafay Ecolodge oasis',
    'Panoramic view over the Agafay Desert and lodges',
    'Royal Suite and authentic Moroccan hospitality',
    'Relaxation and understated luxury in the heart of the desert',
  ],
  es: [
    'Piscina panorámica y oasis de Agafay Ecolodge',
    'Vista panorámica del desierto de Agafay y las tiendas',
    'Habitación Real y arte de vivir marroquí',
    'Descanso y lujo discreto en el corazón del desierto',
  ],
  de: [
    'Panoramapool und Oase der Agafay Ecolodge',
    'Panoramablick auf die Agafay-Wüste und die Zelte',
    'Königliche Suite und marokkanische Lebenskunst',
    'Entspannung und dezenter Luxus im Herzen der Wüste',
  ],
  it: [
    'Piscina panoramica e oasi di Agafay Ecolodge',
    'Vista panoramica sul deserto di Agafay e le tende',
    'Suite Reale e autentica ospitalità marocchina',
    'Relax e lusso discreto nel cuore del deserto',
  ],
};

const DEFAULT_PHOTOS: ParallaxPhotoItem[] = [
  {
    src: '/PHOTO/new/exp-quad-camel-sunset.jpg',
    alt: 'Aventure quad et caravane au coucher du soleil à Agafay',
    start: -200,
    end: 200,
    variant: 'left-sm',
  },
  {
    src: '/PHOTO/new/exp-balloon-edit.jpg',
    alt: 'Vol en montgolfière au-dessus du désert d’Agafay',
    start: 200,
    end: -250,
    variant: 'center-lg',
  },
  {
    src: '/PHOTO/new/exp-camel-riders.jpg',
    alt: 'Balade à dos de chameau au coucher du soleil',
    start: -200,
    end: 200,
    variant: 'right-sm',
  },
  {
    src: '/PHOTO/new/exp-yoga-edit.jpg',
    alt: 'Yoga et bien-être au cœur du désert d’Agafay',
    start: 0,
    end: -500,
    variant: 'offset-md',
  },
];

export const SmoothScrollHero = ({
  centerImage = DEFAULT_CENTER_IMAGE,
  photos,
  backgroundColor = 'var(--hotels, #5f6754)',
  lang = 'fr',
}: SmoothScrollHeroProps) => {
  const alts = LOCALIZED_ALTS[lang] || LOCALIZED_ALTS.fr;
  const resolvedPhotos =
    photos ||
    DEFAULT_PHOTOS.map((item, idx) => ({
      ...item,
      alt: alts[idx] || item.alt,
    }));
  return (
    <div
      id="agafay-modern-hero"
      style={{
        backgroundColor,
        position: 'relative',
        width: '100%',
        overflowX: 'clip',
      }}
    >
      <style>{`
        #agafay-modern-hero .agf-mh-runway {
          position: relative;
          width: 100%;
          min-height: calc(${SECTION_HEIGHT}px + 100vh);
        }
        #agafay-modern-hero .agf-mh-center {
          position: sticky;
          top: 0;
          height: 100vh;
          width: 100%;
          background-position: center;
          background-repeat: no-repeat;
          will-change: clip-path, background-size, opacity;
        }
        #agafay-modern-hero .agf-mh-parallax-wrap {
          position: relative;
          z-index: 2;
          max-width: 1024px;
          margin: 0 auto;
          padding: 200px 16px 0;
          box-sizing: border-box;
        }
        #agafay-modern-hero .agf-mh-img {
          display: block;
          height: auto;
          object-fit: cover;
          will-change: transform, opacity;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.45);
        }
        #agafay-modern-hero .agf-mh-img--left-sm {
          width: 33.3333%;
        }
        #agafay-modern-hero .agf-mh-img--center-lg {
          width: 66.6667%;
          margin-left: auto;
          margin-right: auto;
        }
        #agafay-modern-hero .agf-mh-img--right-sm {
          width: 33.3333%;
          margin-left: auto;
        }
        #agafay-modern-hero .agf-mh-img--offset-md {
          width: 41.6667%;
          margin-left: 96px;
        }
        #agafay-modern-hero .agf-mh-fade {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 384px;
          pointer-events: none;
          z-index: 3;
        }
        @media (max-width: 767px) {
          #agafay-modern-hero .agf-mh-runway {
            min-height: calc(1100px + 100vh);
          }
          #agafay-modern-hero .agf-mh-parallax-wrap {
            padding: 120px 16px 0;
          }
          #agafay-modern-hero .agf-mh-img--left-sm,
          #agafay-modern-hero .agf-mh-img--right-sm {
            width: 58%;
          }
          #agafay-modern-hero .agf-mh-img--center-lg {
            width: 88%;
          }
          #agafay-modern-hero .agf-mh-img--offset-md {
            width: 68%;
            margin-left: 24px;
          }
        }
      `}</style>
      <Hero
        centerImage={centerImage}
        photos={resolvedPhotos}
        backgroundColor={backgroundColor}
      />
    </div>
  );
};

const Hero = ({
  centerImage,
  photos,
  backgroundColor,
}: {
  centerImage: string;
  photos: ParallaxPhotoItem[];
  backgroundColor: string;
}) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end end'],
  });

  return (
    <div ref={heroRef} className="agf-mh-runway">
      <CenterImage image={centerImage} scrollYProgress={scrollYProgress} />
      <ParallaxImages photos={photos} />
      <div
        className="agf-mh-fade"
        style={{
          background: `linear-gradient(to bottom, rgba(95, 103, 84, 0), ${backgroundColor})`,
        }}
      />
    </div>
  );
};

const CenterImage = ({
  image,
  scrollYProgress,
}: {
  image: string;
  scrollYProgress: MotionValue<number>;
}) => {
  const clip1 = useTransform(scrollYProgress, [0, 0.72], [25, 0]);
  const clip2 = useTransform(scrollYProgress, [0, 0.72], [75, 100]);

  const clipPath = useMotionTemplate`polygon(${clip1}% ${clip1}%, ${clip2}% ${clip1}%, ${clip2}% ${clip2}%, ${clip1}% ${clip2}%)`;

  const backgroundSize = useTransform(
    scrollYProgress,
    [0, 0.85],
    ['170%', '100%']
  );
  const opacity = useTransform(scrollYProgress, [0.75, 1], [1, 0]);

  return (
    <motion.div
      className="agf-mh-center"
      style={{
        clipPath,
        backgroundSize,
        opacity,
        backgroundImage: `url(${image})`,
      }}
    />
  );
};

const ParallaxImages = ({ photos }: { photos: ParallaxPhotoItem[] }) => {
  return (
    <div className="agf-mh-parallax-wrap">
      {photos.map((photo, idx) => (
        <ParallaxImg
          key={idx}
          src={photo.src}
          alt={photo.alt}
          start={photo.start}
          end={photo.end}
          className={`agf-mh-img agf-mh-img--${photo.variant}`}
        />
      ))}
    </div>
  );
};

const ParallaxImg = ({
  className,
  alt,
  src,
  start,
  end,
}: {
  className: string;
  alt: string;
  src: string;
  start: number;
  end: number;
}) => {
  const ref = useRef<HTMLImageElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [`${start}px end`, `end ${end * -1}px`],
  });

  const opacity = useTransform(scrollYProgress, [0.75, 1], [1, 0]);
  const scale = useTransform(scrollYProgress, [0.75, 1], [1, 0.85]);

  const y = useTransform(scrollYProgress, [0, 1], [start, end]);
  const transform = useMotionTemplate`translateY(${y}px) scale(${scale})`;

  return (
    <motion.img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={className}
      ref={ref}
      style={{ transform, opacity }}
    />
  );
};

export default SmoothScrollHero;
