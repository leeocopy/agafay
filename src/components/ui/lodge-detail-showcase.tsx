'use client';

import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Bath,
  BedDouble,
  CalendarCheck,
  Car,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Coffee,
  Eye,
  Images,
  Leaf,
  Maximize2,
  ShieldCheck,
  Sparkles,
  Sun,
  Tv,
  Users,
  Utensils,
  Waves,
  Wifi,
  Wind,
  X,
} from 'lucide-react';
import type { BookingLang } from './hero-booking-bar';

export type LodgeDetailSlug =
  | 'tente-vue-piscine'
  | 'tente-vue-jardin'
  | 'tente-triple-vue-jardin'
  | 'suite-deluxe-baignoire'
  | 'chambre-royale-familiale';

interface LodgeLocalizedCopy {
  title: string;
  tagline: string;
  paragraphs: string[];
  capacity: string;
  bedding: string;
  view: string;
  board: string;
  extraAmenities: Array<{ icon: 'bath' | 'waves' | 'tv' | 'sparkles'; label: string }>;
}

interface LodgeDefinition {
  slug: LodgeDetailSlug;
  defaultRateEur: number;
  surfaceM2: number;
  photos: string[];
  copy: Record<BookingLang, LodgeLocalizedCopy>;
}

const LODGES: Record<LodgeDetailSlug, LodgeDefinition> = {
  'tente-vue-piscine': {
    slug: 'tente-vue-piscine',
    defaultRateEur: 200,
    surfaceM2: 36,
    photos: [
      '/PHOTO/new/piscine-tent-1.jpg',
      '/PHOTO/new/piscine-tent-bath-1.jpg',
      '/PHOTO/new/piscine-tent-view-1.jpg',
      '/PHOTO/new/piscine-tent-2.jpg',
      '/PHOTO/new/piscine-tent-bath-2.jpg',
      '/PHOTO/new/piscine-tent-view-2.jpg',
      '/PHOTO/new/pass-journee-rugs.jpg',
      '/PHOTO/new/pass-journee-loungers.jpg',
      '/PHOTO/new/camp-aerial.jpg',
    ],
    copy: {
      fr: {
        title: 'Tente Vue Piscine – Salle de bain privée',
        tagline: 'Évasion nomade et confort raffiné face à la piscine panoramique et au désert d’Agafay.',
        paragraphs: [
          'Nichée au cœur de notre oasis solaire à 20 minutes de Marrakech, la Tente Vue Piscine marie l’authenticité d’une architecture nomade marocaine aux prestations d’un écolodge haut de gamme. Dès le réveil, votre terrasse privative aménagée s’ouvre directement sur les reflets de la piscine principale et les dunes rocailleuses d’Agafay.',
          'Pensée pour les couples et voyageurs en quête de sérénité, elle dispose d’une literie King Size d’exception, d’une climatisation réversible, d’une connexion Wi-Fi haut débit gratuite et d’une salle de bain privée complète aux finitions artisanales en tadelakt.',
        ],
        capacity: 'Jusqu’à 3 personnes',
        bedding: '1 Lit King Size (180×200)',
        view: 'Vue directe piscine & désert',
        board: 'Demi-pension incluse',
        extraAmenities: [
          { icon: 'bath', label: 'Salle de bain privée en tadelakt' },
          { icon: 'waves', label: 'Accès direct piscine panoramique' },
        ],
      },
      en: {
        title: 'Pool View Tent – Private Bathroom',
        tagline: 'Nomadic elegance and refined comfort facing our panoramic pool and the Agafay Desert.',
        paragraphs: [
          'Nestled in the heart of our solar-powered oasis just 20 minutes from Marrakech, the Pool View Tent blends authentic Moroccan nomadic architecture with upscale eco-luxury comfort. Step onto your private furnished terrace overlooking the sparkling main pool and the sculptural ridges of Agafay.',
          'Designed for couples and travelers seeking serenity, it features a plush King-size bed, reversible air conditioning & heating, complimentary high-speed Wi-Fi, and a full private en-suite bathroom finished in traditional handcrafted tadelakt.',
        ],
        capacity: 'Up to 3 guests',
        bedding: '1 King Bed (180×200)',
        view: 'Direct pool & desert view',
        board: 'Half-board included',
        extraAmenities: [
          { icon: 'bath', label: 'Private tadelakt en-suite bathroom' },
          { icon: 'waves', label: 'Direct panoramic pool access' },
        ],
      },
      es: {
        title: 'Tienda Vista Piscina – Baño privado',
        tagline: 'Elegancia nómada y confort refinado frente a nuestra piscina panorámica y el desierto de Agafay.',
        paragraphs: [
          'Ubicada en el corazón de nuestro oasis solar a 20 minutos de Marrakech, la Tienda Vista Piscina combina la autenticidad de la arquitectura nómada marroquí con el confort eco-lujo. Su terraza privada amueblada se abre directamente a la piscina principal y a las dunas minerales de Agafay.',
          'Ideal para parejas y viajeros que buscan calma, cuenta con cama King Size, aire acondicionado y calefacción, Wi-Fi gratuito de alta velocidad y baño privado completo acabado en tadelakt artesanal.',
        ],
        capacity: 'Hasta 3 personas',
        bedding: '1 Cama King Size (180×200)',
        view: 'Vista directa a la piscina y desierto',
        board: 'Media pensión incluida',
        extraAmenities: [
          { icon: 'bath', label: 'Baño privado artesanal en tadelakt' },
          { icon: 'waves', label: 'Acceso directo a la piscina panorámica' },
        ],
      },
      de: {
        title: 'Zelt mit Poolblick – Privates Bad',
        tagline: 'Nomadische Eleganz und gehobener Komfort mit Blick auf den Panoramapool und die Agafay-Wüste.',
        paragraphs: [
          'Eingebettet im Herzen unserer solarbetriebenen Oase nur 20 Minuten von Marrakesch entfernt, verbindet das Zelt mit Poolblick authentische marokkanische Zelteleganz mit modernem Öko-Luxus. Ihre private möblierte Terrasse bietet direkten Blick auf den Hauptpool und die Agafay-Hügel.',
          'Ausgestattet mit einem hochwertigen Kingsize-Bett, Klimaanlage & Heizung, kostenlosem Highspeed-WLAN und einem privaten Badezimmer aus handgefertigtem Tadelakt für pure Entspannung.',
        ],
        capacity: 'Bis zu 3 Personen',
        bedding: '1 Kingsize-Bett (180×200)',
        view: 'Direkter Pool- & Wüstenblick',
        board: 'Halbpension inklusive',
        extraAmenities: [
          { icon: 'bath', label: 'Privates Tadelakt-Badezimmer' },
          { icon: 'waves', label: 'Direkter Zugang zum Hauptpool' },
        ],
      },
      it: {
        title: 'Tenda Vista Piscina – Bagno privato',
        tagline: 'Eleganza nomade e comfort raffinato davanti alla piscina panoramica e al deserto di Agafay.',
        paragraphs: [
          'Immersa nel cuore della nostra oasi solare a soli 20 minuti da Marrakech, la Tenda Vista Piscina unisce l’autenticità dell’architettura nomade marocchina al comfort eco-luxury. La terrazza privata arredata si apre direttamente sulla piscina principale e sulle dune minerali di Agafay.',
          'Pensata per coppie e viaggiatori in cerca di serenità, offre un letto King Size, aria condizionata e riscaldamento, Wi-Fi gratuito ad alta velocità e un bagno privato completo rifinito artigianalmente in tadelakt.',
        ],
        capacity: 'Fino a 3 ospiti',
        bedding: '1 Letto King Size (180×200)',
        view: 'Vista diretta piscina e deserto',
        board: 'Mezza pensione inclusa',
        extraAmenities: [
          { icon: 'bath', label: 'Bagno privato in tadelakt artigianale' },
          { icon: 'waves', label: 'Accesso diretto alla piscina panoramica' },
        ],
      },
    },
  },
  'tente-vue-jardin': {
    slug: 'tente-vue-jardin',
    defaultRateEur: 200,
    surfaceM2: 36,
    photos: [
      '/PHOTO/new/jardin-tent-1.jpg',
      '/PHOTO/new/jardin-terrace-1.jpg',
      '/PHOTO/new/jardin-tent-doors.jpg',
      '/PHOTO/new/jardin-tent-2.jpg',
      '/PHOTO/new/jardin-terrace-2.jpg',
      '/PHOTO/new/jardin-walkway.jpg',
      '/PHOTO/new/oasis-courtyard.jpg',
      '/PHOTO/new/oasis-fountain.jpg',
      '/PHOTO/new/suite-bath-vanity.jpg',
    ],
    copy: {
      fr: {
        title: 'Tente Vue Jardin – Salle de bain privée',
        tagline: 'Un cocon de fraîcheur et d’intimité au cœur de nos jardins écologiques d’oliviers et d’agrumes.',
        paragraphs: [
          'Entourée par la végétation apaisante de l’oasis, la Tente Vue Jardin offre une atmosphère intime et silencieuse. Sa terrasse ombragée invite à savourer un thé à la menthe au chant des oiseaux, loin de l’agitation urbaine.',
          'À l’intérieur, profitez de matériaux naturels marocains, d’un lit King Size grand confort, de la climatisation réversible, du Wi-Fi gratuit et d’une salle de bain privée équipée d’articles de toilette bio.',
        ],
        capacity: 'Jusqu’à 3 personnes',
        bedding: '1 Lit King Size (180×200)',
        view: 'Jardins écologiques & oasis',
        board: 'Demi-pension incluse',
        extraAmenities: [
          { icon: 'bath', label: 'Salle de bain privée & douche à l’italienne' },
          { icon: 'waves', label: 'Accès libre piscine principale' },
        ],
      },
      en: {
        title: 'Garden View Tent – Private Bathroom',
        tagline: 'An intimate cocoon of calm nestled among our organic olive and citrus oasis gardens.',
        paragraphs: [
          'Surrounded by the peaceful greenery of our desert oasis, the Garden View Tent offers complete privacy and tranquility. Relax on your shaded private terrace with Moroccan mint tea and fresh desert breezes.',
          'Inside, natural handcrafted materials pair with a comfortable King-size bed, climate control, complimentary high-speed Wi-Fi, and a private en-suite bathroom stocked with organic toiletries.',
        ],
        capacity: 'Up to 3 guests',
        bedding: '1 King Bed (180×200)',
        view: 'Organic oasis gardens',
        board: 'Half-board included',
        extraAmenities: [
          { icon: 'bath', label: 'Private bathroom & walk-in shower' },
          { icon: 'waves', label: 'Full access to main swimming pool' },
        ],
      },
      es: {
        title: 'Tienda Vista Jardín – Baño privado',
        tagline: 'Un refugio íntimo de serenidad rodeado de nuestros jardines ecológicos de olivos y cítricos.',
        paragraphs: [
          'Rodeada de la vegetación serena del oasis, la Tienda Vista Jardín ofrece privacidad absoluta y calma. Su terraza sombreada invita a descansar con un té a la menta lejos del ruido de la ciudad.',
          'En su interior combina artesanía marroquí, cama King Size, aire acondicionado y calefacción, Wi-Fi gratuito y baño privado completo con amenities ecológicos.',
        ],
        capacity: 'Hasta 3 personas',
        bedding: '1 Cama King Size (180×200)',
        view: 'Jardines ecológicos del oasis',
        board: 'Media pensión incluida',
        extraAmenities: [
          { icon: 'bath', label: 'Baño privado con ducha amplia' },
          { icon: 'waves', label: 'Acceso libre a la piscina principal' },
        ],
      },
      de: {
        title: 'Zelt mit Gartenblick – Privates Bad',
        tagline: 'Ein ruhiger Rückzugsort inmitten unserer grünen Oliven- und Zitrusgärten.',
        paragraphs: [
          'Umgeben von der ruhigen Vegetation unserer Oase bietet das Zelt mit Gartenblick absolute Privatsphäre und Entspannung. Genießen Sie auf der schattigen Terrasse einen marokkanischen Minztee.',
          'Innen erwarten Sie natürliche Materialien, ein bequemes Kingsize-Bett, Klimaanlage & Heizung, kostenloses WLAN und ein privates Badezimmer mit Bio-Pflegeprodukten.',
        ],
        capacity: 'Bis zu 3 Personen',
        bedding: '1 Kingsize-Bett (180×200)',
        view: 'Ökologische Oasengärten',
        board: 'Halbpension inklusive',
        extraAmenities: [
          { icon: 'bath', label: 'Privates Bad mit Regendusche' },
          { icon: 'waves', label: 'Zugang zum Hauptpool' },
        ],
      },
      it: {
        title: 'Tenda Vista Giardino – Bagno privato',
        tagline: 'Un rifugio di quiete circondato dai nostri rigogliosi giardini di ulivi e agrumi.',
        paragraphs: [
          'Immersa nel verde della nostra oasi ecologica, la Tenda Vista Giardino offre privacy assoluta e un’atmosfera rilassante. Sulla terrazza ombreggiata potrai gustare un tè marocchino alla menta in totale tranquillità.',
          'All’interno, materiali naturali si uniscono a un morbido letto King Size, aria condizionata e riscaldamento, Wi-Fi gratuito e un bagno privato con set di cortesia biologico.',
        ],
        capacity: 'Fino a 3 ospiti',
        bedding: '1 Letto King Size (180×200)',
        view: 'Giardini ecologici dell’oasi',
        board: 'Mezza pensione inclusa',
        extraAmenities: [
          { icon: 'bath', label: 'Bagno privato con doccia a pioggia' },
          { icon: 'waves', label: 'Accesso alla piscina principale' },
        ],
      },
    },
  },
  'tente-triple-vue-jardin': {
    slug: 'tente-triple-vue-jardin',
    defaultRateEur: 280,
    surfaceM2: 44,
    photos: [
      '/PHOTO/new/triple-tent-1.jpg',
      '/PHOTO/new/triple-tent-2.jpg',
      '/PHOTO/new/triple-family-2.jpg',
      '/PHOTO/new/triple-tent-3.jpg',
      '/PHOTO/new/triple-tent-4.jpg',
      '/PHOTO/new/triple-family-1.jpg',
      '/PHOTO/new/jardin-walkway.jpg',
      '/PHOTO/new/suite-bath-vanity.jpg',
      '/PHOTO/new/atlas-dome.jpg',
    ],
    copy: {
      fr: {
        title: 'Tente Triple – Vue jardin & salle de bain privée',
        tagline: 'Volume généreux et confort partagé pour les familles ou amis face à nos jardins verdoyants.',
        paragraphs: [
          'Spécialement conçue pour accueillir jusqu’à 4 voyageurs avec aisance, la Tente Triple Vue Jardin offre un espace intérieur spacieux, un coin salon convivial et une grande terrasse donnant sur les jardins écologiques.',
          'Elle réunit tout le confort moderne : literie modulable (lit double + lits simples), climatisation réversible, Wi-Fi haut débit gratuit, salle de bain privée et accès complet à la piscine panoramique.',
        ],
        capacity: 'Jusqu’à 4 personnes',
        bedding: '1 Lit Double + 1 à 2 Lits Simples',
        view: 'Vue panoramique jardins',
        board: 'Demi-pension incluse',
        extraAmenities: [
          { icon: 'bath', label: 'Grande salle de bain privée' },
          { icon: 'waves', label: 'Accès libre piscine panoramique' },
        ],
      },
      en: {
        title: 'Triple Tent – Garden View & Private Bathroom',
        tagline: 'Generous space and shared comfort for families or friends overlooking our lush desert gardens.',
        paragraphs: [
          'Thoughtfully designed to host up to 4 guests comfortably, the Triple Garden View Tent offers generous living space, a cozy lounge corner, and a wide terrace facing our organic gardens.',
          'Enjoy flexible bedding (double bed + single beds), air conditioning & heating, complimentary high-speed Wi-Fi, a spacious private bathroom, and full access to our panoramic swimming pool.',
        ],
        capacity: 'Up to 4 guests',
        bedding: '1 Double Bed + 1–2 Single Beds',
        view: 'Organic garden view',
        board: 'Half-board included',
        extraAmenities: [
          { icon: 'bath', label: 'Spacious private en-suite bathroom' },
          { icon: 'waves', label: 'Full panoramic pool access' },
        ],
      },
      es: {
        title: 'Tienda Triple – Vista jardín y baño privado',
        tagline: 'Amplitud y confort compartido para familias o amigos frente a nuestros jardines ecológicos.',
        paragraphs: [
          'Diseñada para alojar cómodamente hasta 4 personas, la Tienda Triple Vista Jardín ofrece un amplio espacio interior, zona de estar y terraza privada hacia los jardines del oasis.',
          'Incluye camas flexibles (cama doble + camas individuales), climatización, Wi-Fi gratuito de alta velocidad, baño privado amplio y acceso total a la piscina panorámica.',
        ],
        capacity: 'Hasta 4 personas',
        bedding: '1 Cama Doble + 1–2 Individuales',
        view: 'Vista a los jardines del oasis',
        board: 'Media pensión incluida',
        extraAmenities: [
          { icon: 'bath', label: 'Amplio baño privado' },
          { icon: 'waves', label: 'Acceso completo a la piscina' },
        ],
      },
      de: {
        title: 'Dreibett-Zelt – Gartenblick & privates Bad',
        tagline: 'Großzügiger Raum für Familien oder Freunde mit Blick auf unsere grünen Oasengärten.',
        paragraphs: [
          'Mit Platz für bis zu 4 Gäste bietet das Dreibett-Zelt viel Bewegungsfreiheit, eine gemütliche Sitzecke und eine Terrasse mit ruhigem Blick auf unsere Gärten.',
          'Ausgestattet mit flexibler Bettenaufteilung, Klimaanlage & Heizung, kostenlosem Highspeed-WLAN, großem Privatbad und vollem Zugang zum Hauptpool.',
        ],
        capacity: 'Bis zu 4 Personen',
        bedding: '1 Doppelbett + 1–2 Einzelbetten',
        view: 'Blick auf die Oasengärten',
        board: 'Halbpension inklusive',
        extraAmenities: [
          { icon: 'bath', label: 'Geräumiges privates Bad' },
          { icon: 'waves', label: 'Voller Zugang zum Panoramapool' },
        ],
      },
      it: {
        title: 'Tenda Tripla – Vista giardino e bagno privato',
        tagline: 'Spazio generoso per famiglie o amici con vista sui nostri giardini dell’oasi.',
        paragraphs: [
          'Progettata per accogliere fino a 4 ospiti, la Tenda Tripla offre ampi volumi, una zona relax accogliente e una terrazza affacciata sui nostri giardini ecologici.',
          'Dispone di letti flessibili, aria condizionata e riscaldamento, Wi-Fi gratuito ad alta velocità, un ampio bagno privato e accesso completo alla piscina panoramica.',
        ],
        capacity: 'Fino a 4 ospiti',
        bedding: '1 Letto matrimoniale + 1–2 singoli',
        view: 'Vista sui giardini dell’oasi',
        board: 'Mezza pensione inclusa',
        extraAmenities: [
          { icon: 'bath', label: 'Ampio bagno privato' },
          { icon: 'waves', label: 'Accesso completo alla piscina panoramica' },
        ],
      },
    },
  },
  'suite-deluxe-baignoire': {
    slug: 'suite-deluxe-baignoire',
    defaultRateEur: 300,
    surfaceM2: 52,
    photos: [
      '/PHOTO/new/suite-bathtub.jpg',
      '/PHOTO/new/suite-sink.jpg',
      '/PHOTO/new/suite-bath-vanity.jpg',
      '/PHOTO/new/royale-lounge-bed.jpg',
      '/PHOTO/new/piscine-tent-1.jpg',
      '/PHOTO/new/royale-bed-2.jpg',
      '/PHOTO/new/atlas-dome.jpg',
      '/PHOTO/new/camp-aerial.jpg',
    ],
    copy: {
      fr: {
        title: 'Suite Deluxe avec baignoire',
        tagline: 'Raffinement absolu, baignoire privative et vue dégagée sur les dunes minérales d’Agafay.',
        paragraphs: [
          'La Suite Deluxe avec baignoire incarne l’art du bien-être dans le désert. Son architecture chaleureuse en terre et bois naturel s’ouvre sur une terrasse panoramique et une salle de bain spa dotée d’une baignoire privative idéale après une journée d’excursion.',
          'Dotée d’une Smart TV, du Wi-Fi haut débit gratuit, de la climatisation réversible et d’une option communicante sur demande, elle offre un refuge romantique inoubliable à 20 minutes de Marrakech.',
        ],
        capacity: '2 personnes',
        bedding: '1 Lit Queen / King Size',
        view: 'Vue panoramique désert d’Agafay',
        board: 'Demi-pension incluse',
        extraAmenities: [
          { icon: 'bath', label: 'Baignoire privative façon spa' },
          { icon: 'tv', label: 'Smart TV écran plat' },
          { icon: 'sparkles', label: 'Option suites communicantes' },
        ],
      },
      en: {
        title: 'Deluxe Suite with Spa Bathtub',
        tagline: 'Refined desert luxury featuring a private spa bathtub and sweeping views of the Agafay dunes.',
        paragraphs: [
          'Our Deluxe Suite with Spa Bathtub elevates desert hospitality to an art form. Warm earthen textures and handcrafted Moroccan woodwork open onto a panoramic terrace and a tranquil en-suite bathroom complete with a deep soaking tub.',
          'Featuring a flat-screen Smart TV, complimentary high-speed Wi-Fi, reversible air conditioning, and an optional interconnecting configuration on request, it is our premier romantic hideaway.',
        ],
        capacity: '2 guests',
        bedding: '1 Queen / King Bed',
        view: 'Panoramic Agafay desert view',
        board: 'Half-board included',
        extraAmenities: [
          { icon: 'bath', label: 'Private deep spa bathtub' },
          { icon: 'tv', label: 'Flat-screen Smart TV' },
          { icon: 'sparkles', label: 'Interconnecting suites option' },
        ],
      },
      es: {
        title: 'Suite Deluxe con bañera spa',
        tagline: 'Lujo sereno en el desierto con bañera privada y vistas panorámicas a las dunas de Agafay.',
        paragraphs: [
          'La Suite Deluxe con bañera encarna el bienestar en el desierto. Sus texturas cálidas y artesanía marroquí se abren a una terraza panorámica y un baño privado con bañera spa ideal para relajarse al atardecer.',
          'Equipada con Smart TV, Wi-Fi gratuito de alta velocidad, climatización y opción de habitaciones comunicadas bajo petición.',
        ],
        capacity: '2 personas',
        bedding: '1 Cama Queen / King Size',
        view: 'Vista panorámica del desierto',
        board: 'Media pensión incluida',
        extraAmenities: [
          { icon: 'bath', label: 'Bañera privada estilo spa' },
          { icon: 'tv', label: 'Smart TV pantalla plana' },
          { icon: 'sparkles', label: 'Opción de suites comunicadas' },
        ],
      },
      de: {
        title: 'Deluxe-Suite mit Spa-Badewanne',
        tagline: 'Gehobener Wüstenluxus mit privater Badewanne und Panoramablick auf die Agafay-Dünen.',
        paragraphs: [
          'Die Deluxe-Suite mit Badewanne steht für pure Entspannung in der Wüste. Warme Naturmaterialien öffnen sich zu einer Panoramaterrasse und einem privaten Spa-Bad mit tiefer Badewanne.',
          'Ausgestattet mit Smart-TV, kostenlosem Highspeed-WLAN, Klimaanlage & Heizung sowie optionaler Zimmerverbindung auf Anfrage.',
        ],
        capacity: '2 Personen',
        bedding: '1 Queen- / Kingsize-Bett',
        view: 'Panoramablick Agafay-Wüste',
        board: 'Halbpension inklusive',
        extraAmenities: [
          { icon: 'bath', label: 'Private Spa-Badewanne' },
          { icon: 'tv', label: 'Flachbild-Smart-TV' },
          { icon: 'sparkles', label: 'Verbindungsoption auf Anfrage' },
        ],
      },
      it: {
        title: 'Suite Deluxe con Vasca Spa',
        tagline: 'Lusso raffinato nel deserto con vasca privata e vista panoramica sulle dune di Agafay.',
        paragraphs: [
          'La Suite Deluxe con Vasca è pensata per il puro relax nel deserto. Toni caldi e materiali naturali si aprono su una terrazza panoramica e un bagno spa privato con vasca profonda.',
          'Dotata di Smart TV, Wi-Fi gratuito ad alta velocità, aria condizionata e riscaldamento, e opzione camere comunicanti su richiesta.',
        ],
        capacity: '2 ospiti',
        bedding: '1 Letto Queen / King Size',
        view: 'Vista panoramica sul deserto di Agafay',
        board: 'Mezza pensione inclusa',
        extraAmenities: [
          { icon: 'bath', label: 'Vasca spa privata' },
          { icon: 'tv', label: 'Smart TV a schermo piatto' },
          { icon: 'sparkles', label: 'Opzione camere comunicanti su richiesta' },
        ],
      },
    },
  },
  'chambre-royale-familiale': {
    slug: 'chambre-royale-familiale',
    defaultRateEur: 500,
    surfaceM2: 75,
    photos: [
      '/PHOTO/new/royale-night-pool.jpg',
      '/PHOTO/new/royale-lounge-bed.jpg',
      '/PHOTO/new/royale-dusk-table.jpg',
      '/PHOTO/new/royale-bed-pool-2.jpg',
      '/PHOTO/new/royale-bed-1.jpg',
      '/PHOTO/new/royale-pool-1.jpg',
      '/PHOTO/new/royale-pool-2.jpg',
      '/PHOTO/new/royale-terrace-pool.jpg',
      '/PHOTO/new/royale-exterior.jpg',
    ],
    copy: {
      fr: {
        title: 'Chambre Royale Familiale – Piscine privée',
        tagline: 'Notre suite signature avec piscine privée, terrasse face à l’Atlas et service sur mesure.',
        paragraphs: [
          'Joyau d’Agafay Ecolodge, la Chambre Royale Familiale vous offre un domaine privé exclusif au cœur du désert. Profitez de votre propre piscine privée à l’abri des regards et d’une vaste terrasse panoramique faisant face aux sommets enneigés de l’Atlas.',
          'Conçue pour les séjours d’exception en couple ou en famille, cette suite de 75 m² associe salon raffiné, literie royale, Smart TV, Wi-Fi haut débit gratuit, climatisation réversible et attention personnalisée tout au long de votre séjour.',
        ],
        capacity: 'Jusqu’à 3 personnes',
        bedding: 'Suite Royale · Lit King + Salon',
        view: 'Piscine privée & Montagnes de l’Atlas',
        board: 'Demi-pension incluse',
        extraAmenities: [
          { icon: 'waves', label: 'Piscine privée exclusive' },
          { icon: 'tv', label: 'Smart TV & grand salon privé' },
          { icon: 'sparkles', label: 'Service attentionné signature' },
        ],
      },
      en: {
        title: 'Royal Family Suite – Private Pool',
        tagline: 'Our signature 75 m² sanctuary featuring an exclusive private pool and Atlas Mountain terrace.',
        paragraphs: [
          'The crown jewel of Agafay Ecolodge, our Royal Family Suite offers a secluded private sanctuary in the heart of the desert. Unwind in your own private swimming pool and relax on an expansive terrace facing the Atlas Mountain peaks.',
          'Crafted for unforgettable stays, this 75 m² signature suite combines an elegant private lounge, royal King bedding, flat-screen Smart TV, complimentary high-speed Wi-Fi, climate control, and dedicated hospitality.',
        ],
        capacity: 'Up to 3 guests',
        bedding: 'Royal Suite · King Bed + Lounge',
        view: 'Private pool & Atlas Mountains',
        board: 'Half-board included',
        extraAmenities: [
          { icon: 'waves', label: 'Exclusive private swimming pool' },
          { icon: 'tv', label: 'Smart TV & private lounge' },
          { icon: 'sparkles', label: 'Signature personalized service' },
        ],
      },
      es: {
        title: 'Habitación Real Familiar – Piscina privada',
        tagline: 'Nuestra suite insignia de 75 m² con piscina privada exclusiva y terraza frente al Atlas.',
        paragraphs: [
          'La joya de Agafay Ecolodge: la Habitación Real Familiar ofrece un refugio privado exclusivo en el desierto con piscina propia y una amplia terraza frente a las cumbres del Atlas.',
          'Esta suite de 75 m² combina salón privado elegante, cama King Size, Smart TV, Wi-Fi gratuito de alta velocidad, climatización y atención personalizada.',
        ],
        capacity: 'Hasta 3 personas',
        bedding: 'Suite Real · Cama King + Salón',
        view: 'Piscina privada y Atlas',
        board: 'Media pensión incluida',
        extraAmenities: [
          { icon: 'waves', label: 'Piscina privada exclusiva' },
          { icon: 'tv', label: 'Smart TV y salón privado' },
          { icon: 'sparkles', label: 'Servicio personalizado insignia' },
        ],
      },
      de: {
        title: 'Königliches Familienzimmer – Privatpool',
        tagline: 'Unsere 75 m² Signatur-Suite mit eigenem Privatpool und Terrasse mit Blick auf das Atlasgebirge.',
        paragraphs: [
          'Das Juwel von Agafay Ecolodge: das Königliche Familienzimmer bietet ein exklusives Refugium mit eigenem Privatpool und großzügiger Terrasse mit Panoramablick auf den Hohen Atlas.',
          'Auf 75 m² vereint diese Suite einen stilvollen privaten Wohnbereich, Kingsize-Komfort, Smart-TV, kostenloses Highspeed-WLAN, Klimaanlage und persönlichen Service.',
        ],
        capacity: 'Bis zu 3 Personen',
        bedding: 'Royal Suite · Kingsize + Lounge',
        view: 'Privatpool & Atlasgebirge',
        board: 'Halbpension inklusive',
        extraAmenities: [
          { icon: 'waves', label: 'Exklusiver privater Swimmingpool' },
          { icon: 'tv', label: 'Smart-TV & private Lounge' },
          { icon: 'sparkles', label: 'Persönlicher Signatur-Service' },
        ],
      },
      it: {
        title: 'Camera Reale Familiare – Piscina privata',
        tagline: 'La nostra suite signature di 75 m² con piscina privata e terrazza rivolta verso l’Atlante.',
        paragraphs: [
          'Il gioiello di Agafay Ecolodge: la Camera Reale Familiare offre un rifugio esclusivo con piscina privata e ampia terrazza con vista panoramica sulle vette dell’Alto Atlante.',
          'Su 75 m², unisce un elegante salotto privato, comfort King Size, Smart TV, Wi-Fi gratuito ad alta velocità, aria condizionata e servizio personalizzato.',
        ],
        capacity: 'Fino a 3 ospiti',
        bedding: 'Royal Suite · King Size + Salotto',
        view: 'Piscina privata e Monti dell’Atlante',
        board: 'Mezza pensione inclusa',
        extraAmenities: [
          { icon: 'waves', label: 'Piscina privata esclusiva' },
          { icon: 'tv', label: 'Smart TV e salotto privato' },
          { icon: 'sparkles', label: 'Servizio signature personalizzato' },
        ],
      },
    },
  },
};

const UI_COPY: Record<
  BookingLang,
  {
    home: string;
    lodges: string;
    fromNight: (p: number) => string;
    viewAllPhotos: (n: number) => string;
    specsTitle: string;
    capacityLabel: string;
    surfaceLabel: string;
    beddingLabel: string;
    viewLabel: string;
    checkInOutLabel: string;
    boardLabel: string;
    aboutTitle: string;
    amenitiesTitle: string;
    commonAmenities: {
      wifi: string;
      ac: string;
      terrace: string;
      dining: string;
      tea: string;
      toiletries: string;
      solar: string;
      security: string;
      transfer: string;
      laundry: string;
    };
    practicalTitle: string;
    practicalItems: string[];
    bookCardKicker: string;
    bookCardPerks: string[];
    bookCta: string;
    whatsappCta: string;
    otherLodgesTitle: string;
    discoverLink: string;
  }
> = {
  fr: {
    home: 'Accueil',
    lodges: 'Lodges',
    fromNight: (p) => `À partir de ${p} € / nuit`,
    viewAllPhotos: (n) => `Voir les ${n} photos`,
    specsTitle: 'Caractéristiques',
    capacityLabel: 'Capacité',
    surfaceLabel: 'Surface',
    beddingLabel: 'Literie',
    viewLabel: 'Vue',
    checkInOutLabel: 'Arrivée / Départ',
    boardLabel: 'Formule',
    aboutTitle: 'L’esprit du lieu',
    amenitiesTitle: 'Équipements & services inclus',
    commonAmenities: {
      wifi: 'Wi-Fi haut débit gratuit',
      ac: 'Climatisation & chauffage réversible',
      terrace: 'Terrasse privative aménagée',
      dining: 'Petit-déjeuner & dîner au Culinarium',
      tea: 'Plateau thé à la menthe & café',
      toiletries: 'Articles de toilette bio & linge fin',
      solar: 'Écolodge 100 % solaire & durable',
      security: 'Domaine sécurisé 24h/24 & parking',
      transfer: 'Transfert aéroport / Marrakech (sur demande)',
      laundry: 'Ménage quotidien & blanchisserie',
    },
    practicalTitle: 'Informations pratiques',
    practicalItems: [
      'Arrivée à partir de 15h00 · Départ jusqu’à 11h00',
      'À 20 minutes du centre de Marrakech et de l’aéroport Menara',
      'Familles et enfants bienvenus (lits bébé disponibles sur demande)',
      'Confirmation instantanée en temps réel via notre calendrier direct',
    ],
    bookCardKicker: 'Tarif direct · En temps réel',
    bookCardPerks: [
      'Disponibilité & prix live garantis',
      'Confirmation immédiate sans commission',
      'Demi-pension au restaurant Culinarium',
    ],
    bookCta: 'Vérifier les disponibilités & Réserver',
    whatsappCta: 'Contacter sur WhatsApp',
    otherLodgesTitle: 'Découvrir nos autres hébergements',
    discoverLink: 'Voir les détails',
  },
  en: {
    home: 'Home',
    lodges: 'Lodges',
    fromNight: (p) => `From €${p} / night`,
    viewAllPhotos: (n) => `View all ${n} photos`,
    specsTitle: 'Room Specifications',
    capacityLabel: 'Capacity',
    surfaceLabel: 'Size',
    beddingLabel: 'Bedding',
    viewLabel: 'View',
    checkInOutLabel: 'Check-in / Out',
    boardLabel: 'Meal Plan',
    aboutTitle: 'The Sanctuary',
    amenitiesTitle: 'Amenities & Included Services',
    commonAmenities: {
      wifi: 'Complimentary High-Speed Wi-Fi',
      ac: 'Reversible Air Conditioning & Heating',
      terrace: 'Private Furnished Terrace',
      dining: 'Breakfast & Dinner at Culinarium',
      tea: 'Moroccan Mint Tea & Coffee Tray',
      toiletries: 'Organic Toiletries & Fine Linens',
      solar: 'Solar-Powered Eco-Lodge',
      security: '24/7 Secured Estate & Free Parking',
      transfer: 'Marrakech / Airport Transfer (on request)',
      laundry: 'Daily Housekeeping & Laundry Service',
    },
    practicalTitle: 'Good to Know',
    practicalItems: [
      'Check-in from 3:00 PM · Check-out until 11:00 AM',
      '20 minutes from central Marrakech & Menara Airport',
      'Families and children warmly welcome (baby cots on request)',
      'Instant real-time confirmation directly on our live calendar',
    ],
    bookCardKicker: 'Direct Live Rate',
    bookCardPerks: [
      'Real-time availability & best direct rate',
      'Instant confirmation with zero booking fees',
      'Half-board dining at Culinarium Restaurant',
    ],
    bookCta: 'Check Availability & Book',
    whatsappCta: 'Ask via WhatsApp',
    otherLodgesTitle: 'Explore Our Other Lodges',
    discoverLink: 'View details',
  },
  es: {
    home: 'Inicio',
    lodges: 'Lodges',
    fromNight: (p) => `Desde ${p} € / noche`,
    viewAllPhotos: (n) => `Ver las ${n} fotos`,
    specsTitle: 'Características',
    capacityLabel: 'Capacidad',
    surfaceLabel: 'Superficie',
    beddingLabel: 'Camas',
    viewLabel: 'Vista',
    checkInOutLabel: 'Entrada / Salida',
    boardLabel: 'Régimen',
    aboutTitle: 'El alojamiento',
    amenitiesTitle: 'Servicios y equipamiento incluidos',
    commonAmenities: {
      wifi: 'Wi-Fi gratuito de alta velocidad',
      ac: 'Aire acondicionado y calefacción',
      terrace: 'Terraza privada amueblada',
      dining: 'Desayuno y cena en Culinarium',
      tea: 'Bandeja de té a la menta y café',
      toiletries: 'Amenities ecológicos y ropa de cama fina',
      solar: 'Ecolodge sostenible con energía solar',
      security: 'Recinto seguro 24/7 y parking gratuito',
      transfer: 'Traslado Marrakech / Aeropuerto (bajo petición)',
      laundry: 'Limpieza diaria y lavandería',
    },
    practicalTitle: 'Información práctica',
    practicalItems: [
      'Check-in a partir de las 15:00 · Check-out hasta las 11:00',
      'A 20 minutos del centro de Marrakech y del aeropuerto Menara',
      'Familias y niños bienvenidos (cunas disponibles bajo petición)',
      'Confirmación inmediata en tiempo real en nuestro calendario',
    ],
    bookCardKicker: 'Tarifa directa en vivo',
    bookCardPerks: [
      'Disponibilidad y precio real garantizados',
      'Confirmación instantánea sin comisiones',
      'Media pensión en el restaurante Culinarium',
    ],
    bookCta: 'Ver disponibilidad y Reservar',
    whatsappCta: 'Consultar por WhatsApp',
    otherLodgesTitle: 'Descubra nuestros otros alojamientos',
    discoverLink: 'Ver detalles',
  },
  de: {
    home: 'Startseite',
    lodges: 'Lodges',
    fromNight: (p) => `Ab ${p} € / Nacht`,
    viewAllPhotos: (n) => `Alle ${n} Fotos ansehen`,
    specsTitle: 'Ausstattung & Daten',
    capacityLabel: 'Kapazität',
    surfaceLabel: 'Größe',
    beddingLabel: 'Betten',
    viewLabel: 'Ausblick',
    checkInOutLabel: 'Check-in / Out',
    boardLabel: 'Verpflegung',
    aboutTitle: 'Über diese Unterkunft',
    amenitiesTitle: 'Ausstattung & Inklusivleistungen',
    commonAmenities: {
      wifi: 'Kostenloses Highspeed-WLAN',
      ac: 'Klimaanlage & Heizung',
      terrace: 'Private möblierte Terrasse',
      dining: 'Frühstück & Abendessen im Culinarium',
      tea: 'Marokkanischer Minztee & Kaffee',
      toiletries: 'Bio-Pflegeprodukte & feine Bettwäsche',
      solar: 'Nachhaltige Solar-Ecolodge',
      security: '24/7 gesicherte Anlage & Parkplatz',
      transfer: 'Marrakesch / Flughafentransfer (auf Anfrage)',
      laundry: 'Tägliche Reinigung & Wäscheservice',
    },
    practicalTitle: 'Gut zu wissen',
    practicalItems: [
      'Check-in ab 15:00 Uhr · Check-out bis 11:00 Uhr',
      '20 Minuten vom Zentrum Marrakeschs und dem Flughafen Menara',
      'Familien und Kinder herzlich willkommen (Babybetten auf Anfrage)',
      'Sofortige Echtzeit-Bestätigung über unseren Live-Kalender',
    ],
    bookCardKicker: 'Direktpreis in Echtzeit',
    bookCardPerks: [
      'Live-Verfügbarkeit & Bestpreisgarantie',
      'Sofortige Bestätigung ohne Gebühren',
      'Halbpension im Restaurant Culinarium',
    ],
    bookCta: 'Verfügbarkeit prüfen & Buchen',
    whatsappCta: 'Per WhatsApp anfragen',
    otherLodgesTitle: 'Weitere Unterkünfte entdecken',
    discoverLink: 'Details ansehen',
  },
  it: {
    home: 'Home',
    lodges: 'Lodges',
    fromNight: (p) => `Da ${p} € / notte`,
    viewAllPhotos: (n) => `Vedi tutte le ${n} foto`,
    specsTitle: 'Dettagli e caratteristiche',
    capacityLabel: 'Capacità',
    surfaceLabel: 'Superficie',
    beddingLabel: 'Letti',
    viewLabel: 'Vista',
    checkInOutLabel: 'Check-in / Out',
    boardLabel: 'Trattamento',
    aboutTitle: 'A proposito di questo alloggio',
    amenitiesTitle: 'Dotazioni e servizi inclusi',
    commonAmenities: {
      wifi: 'Wi-Fi gratuito ad alta velocità',
      ac: 'Aria condizionata e riscaldamento',
      terrace: 'Terrazza privata arredata',
      dining: 'Colazione e cena al Culinarium',
      tea: 'Tè marocchino alla menta e caffè',
      toiletries: 'Set cortesia bio e biancheria pregiata',
      solar: 'Ecolodge sostenibile ad energia solare',
      security: 'Tenuta custodita 24/7 e parcheggio',
      transfer: 'Transfer Marrakech / aeroporto (su richiesta)',
      laundry: 'Pulizia giornaliera e lavanderia',
    },
    practicalTitle: 'Informazioni utili',
    practicalItems: [
      'Check-in dalle 15:00 · Check-out fino alle 11:00',
      'A 20 minuti dal centro di Marrakech e dall’aeroporto Menara',
      'Famiglie e bambini benvenuti (culla disponibile su richiesta)',
      'Conferma immediata in tempo reale tramite il nostro calendario live',
    ],
    bookCardKicker: 'Tariffa diretta in tempo reale',
    bookCardPerks: [
      'Disponibilità live e miglior prezzo garantito',
      'Conferma immediata senza commissioni',
      'Mezza pensione al ristorante Culinarium',
    ],
    bookCta: 'Verifica disponibilità e prenota',
    whatsappCta: 'Chiedi su WhatsApp',
    otherLodgesTitle: 'Scopri gli altri alloggi',
    discoverLink: 'Vedi dettagli',
  },
};

function renderExtraIcon(kind: 'bath' | 'waves' | 'tv' | 'sparkles') {
  if (kind === 'bath') return <Bath size={18} strokeWidth={1.7} aria-hidden="true" />;
  if (kind === 'waves') return <Waves size={18} strokeWidth={1.7} aria-hidden="true" />;
  if (kind === 'tv') return <Tv size={18} strokeWidth={1.7} aria-hidden="true" />;
  return <Sparkles size={18} strokeWidth={1.7} aria-hidden="true" />;
}

interface LodgeDetailShowcaseProps {
  slug: LodgeDetailSlug;
  lang?: BookingLang;
}

export function LodgeDetailShowcase({ slug, lang = 'fr' }: LodgeDetailShowcaseProps) {
  const lodge = LODGES[slug] || LODGES['tente-vue-piscine'];
  const ui = UI_COPY[lang] || UI_COPY.fr;
  const copy = lodge.copy[lang] || lodge.copy.fr;
  const prefix = lang === 'fr' ? '' : `/${lang}`;

  const [liveRates, setLiveRates] = useState<Record<string, number>>({});
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/availability/?rooms=1&adults=2&children=0', { cache: 'no-store' })
      .then((r) => r.json())
      .then((data) => {
        if (!active || !data?.rooms) return;
        const next: Record<string, number> = {};
        Object.keys(data.rooms).forEach((k) => {
          const rate = Number(data.rooms[k]?.nightlyRateEur);
          if (Number.isFinite(rate) && rate > 0) next[k] = rate;
        });
        setLiveRates(next);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i === null ? 0 : (i + 1) % lodge.photos.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((i) => (i === null ? 0 : (i - 1 + lodge.photos.length) % lodge.photos.length));
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [lightboxIdx, lodge.photos.length]);

  const currentRate = liveRates[lodge.slug] ?? lodge.defaultRateEur;
  const otherLodges = (Object.values(LODGES) as LodgeDefinition[]).filter((item) => item.slug !== lodge.slug);
  const contactUrl = `${prefix}/contact/?room=${encodeURIComponent(lodge.slug)}#agf-booking`;
  const waUrl = `https://wa.me/212661616836?text=${encodeURIComponent(
    `${copy.title} — Agafay Ecolodge`
  )}`;

  const amenities = [
    ...copy.extraAmenities.map((item) => ({
      icon: renderExtraIcon(item.icon),
      label: item.label,
    })),
    { icon: <Wifi size={18} strokeWidth={1.7} aria-hidden="true" />, label: ui.commonAmenities.wifi },
    { icon: <Wind size={18} strokeWidth={1.7} aria-hidden="true" />, label: ui.commonAmenities.ac },
    { icon: <Sun size={18} strokeWidth={1.7} aria-hidden="true" />, label: ui.commonAmenities.terrace },
    { icon: <Utensils size={18} strokeWidth={1.7} aria-hidden="true" />, label: ui.commonAmenities.dining },
    { icon: <Coffee size={18} strokeWidth={1.7} aria-hidden="true" />, label: ui.commonAmenities.tea },
    { icon: <Sparkles size={18} strokeWidth={1.7} aria-hidden="true" />, label: ui.commonAmenities.toiletries },
    { icon: <Leaf size={18} strokeWidth={1.7} aria-hidden="true" />, label: ui.commonAmenities.solar },
    { icon: <ShieldCheck size={18} strokeWidth={1.7} aria-hidden="true" />, label: ui.commonAmenities.security },
    { icon: <Car size={18} strokeWidth={1.7} aria-hidden="true" />, label: ui.commonAmenities.transfer },
    { icon: <Check size={18} strokeWidth={1.7} aria-hidden="true" />, label: ui.commonAmenities.laundry },
  ];

  return (
    <div className="agf-lodge-detail">
      <div className="agf-ld-container">
        {/* Breadcrumb */}
        <nav className="agf-ld-crumb" aria-label="Breadcrumb">
          <a href={`${prefix}/`}>{ui.home}</a>
          <span>/</span>
          <a href={`${prefix}/lodges/`}>{ui.lodges}</a>
          <span>/</span>
          <span>{copy.title}</span>
        </nav>

        {/* Header */}
        <header className="agf-ld-head">
          <div className="agf-ld-head-copy">
            <h1>{copy.title}</h1>
            <p className="agf-ld-tagline">{copy.tagline}</p>
          </div>
          <div className="agf-ld-head-price">
            <span className="agf-ld-rate">{ui.fromNight(currentRate)}</span>
            <a href={contactUrl} className="agf-ld-btn agf-ld-btn--primary">
              <CalendarCheck size={17} strokeWidth={1.8} aria-hidden="true" />
              <span>{ui.bookCta}</span>
            </a>
          </div>
        </header>

        {/* Multi-Photo Editorial Gallery */}
        <section className="agf-ld-gallery" aria-label="Gallery">
          <button
            type="button"
            className="agf-ld-photo agf-ld-photo--main"
            onClick={() => setLightboxIdx(0)}
          >
            <img src={lodge.photos[0]} alt={copy.title} />
          </button>
          <div className="agf-ld-photo-grid">
            {lodge.photos.slice(1, 5).map((src, idx) => (
              <button
                key={src}
                type="button"
                className="agf-ld-photo"
                onClick={() => setLightboxIdx(idx + 1)}
              >
                <img src={src} alt={`${copy.title} ${idx + 2}`} loading="lazy" />
                {idx === 3 && (
                  <span className="agf-ld-more-badge">
                    <Images size={15} aria-hidden="true" />
                    <span>{ui.viewAllPhotos(lodge.photos.length)}</span>
                  </span>
                )}
              </button>
            ))}
          </div>
        </section>

        {/* Key Specs Strip */}
        <section className="agf-ld-specs" aria-label={ui.specsTitle}>
          <div className="agf-ld-spec">
            <Users size={19} strokeWidth={1.6} aria-hidden="true" />
            <div>
              <span className="agf-ld-spec-lbl">{ui.capacityLabel}</span>
              <strong>{copy.capacity}</strong>
            </div>
          </div>
          <div className="agf-ld-spec">
            <Maximize2 size={19} strokeWidth={1.6} aria-hidden="true" />
            <div>
              <span className="agf-ld-spec-lbl">{ui.surfaceLabel}</span>
              <strong>{lodge.surfaceM2} m²</strong>
            </div>
          </div>
          <div className="agf-ld-spec">
            <BedDouble size={19} strokeWidth={1.6} aria-hidden="true" />
            <div>
              <span className="agf-ld-spec-lbl">{ui.beddingLabel}</span>
              <strong>{copy.bedding}</strong>
            </div>
          </div>
          <div className="agf-ld-spec">
            <Eye size={19} strokeWidth={1.6} aria-hidden="true" />
            <div>
              <span className="agf-ld-spec-lbl">{ui.viewLabel}</span>
              <strong>{copy.view}</strong>
            </div>
          </div>
          <div className="agf-ld-spec">
            <Clock size={19} strokeWidth={1.6} aria-hidden="true" />
            <div>
              <span className="agf-ld-spec-lbl">{ui.checkInOutLabel}</span>
              <strong>15:00 · 11:00</strong>
            </div>
          </div>
          <div className="agf-ld-spec">
            <Utensils size={19} strokeWidth={1.6} aria-hidden="true" />
            <div>
              <span className="agf-ld-spec-lbl">{ui.boardLabel}</span>
              <strong>{copy.board}</strong>
            </div>
          </div>
        </section>

        {/* Main 2-column content + Sticky Booking Card */}
        <div className="agf-ld-body">
          <div className="agf-ld-main">
            <section className="agf-ld-block">
              <h2>{ui.aboutTitle}</h2>
              {copy.paragraphs.map((p, i) => (
                <p key={i} className="agf-ld-para">
                  {p}
                </p>
              ))}
            </section>

            <section className="agf-ld-block">
              <h2>{ui.amenitiesTitle}</h2>
              <div className="agf-ld-amenities">
                {amenities.map((a, idx) => (
                  <div key={idx} className="agf-ld-amenity">
                    <span className="agf-ld-amenity-ico">{a.icon}</span>
                    <span>{a.label}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="agf-ld-block">
              <h2>{ui.practicalTitle}</h2>
              <ul className="agf-ld-practical">
                {ui.practicalItems.map((item, idx) => (
                  <li key={idx}>
                    <Check size={16} strokeWidth={2} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="agf-ld-aside">
            <div className="agf-ld-book-card">
              <span className="agf-ld-book-kicker">{ui.bookCardKicker}</span>
              <div className="agf-ld-book-rate">{ui.fromNight(currentRate)}</div>
              <ul className="agf-ld-book-perks">
                {ui.bookCardPerks.map((perk, idx) => (
                  <li key={idx}>
                    <Check size={15} strokeWidth={2.2} aria-hidden="true" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
              <a href={contactUrl} className="agf-ld-btn agf-ld-btn--primary agf-ld-btn--full">
                <CalendarCheck size={17} strokeWidth={1.8} aria-hidden="true" />
                <span>{ui.bookCta}</span>
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="agf-ld-btn agf-ld-btn--ghost agf-ld-btn--full"
              >
                <span>{ui.whatsappCta}</span>
              </a>
            </div>
          </aside>
        </div>

        {/* Other Lodges */}
        <section className="agf-ld-others">
          <h2>{ui.otherLodgesTitle}</h2>
          <div className="agf-ld-others-grid">
            {otherLodges.map((item) => {
              const itemCopy = item.copy[lang] || item.copy.fr;
              const itemRate = liveRates[item.slug] ?? item.defaultRateEur;
              return (
                <a
                  key={item.slug}
                  href={`${prefix}/lodges/${item.slug}/`}
                  className="agf-ld-other-card"
                >
                  <div className="agf-ld-other-img">
                    <img src={item.photos[0]} alt={itemCopy.title} loading="lazy" />
                  </div>
                  <div className="agf-ld-other-body">
                    <h3>{itemCopy.title}</h3>
                    <div className="agf-ld-other-meta">
                      <span>{ui.fromNight(itemRate)}</span>
                      <span className="agf-ld-other-link">
                        {ui.discoverLink} <ArrowRight size={14} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </section>
      </div>

      {/* Lightbox */}
      {lightboxIdx !== null && (
        <div
          className="agf-ld-lightbox"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIdx(null);
          }}
        >
          <button
            type="button"
            className="agf-ld-lb-close"
            aria-label="Close"
            onClick={() => setLightboxIdx(null)}
          >
            <X size={24} />
          </button>
          <button
            type="button"
            className="agf-ld-lb-nav agf-ld-lb-prev"
            aria-label="Previous"
            onClick={() =>
              setLightboxIdx((i) => (i === null ? 0 : (i - 1 + lodge.photos.length) % lodge.photos.length))
            }
          >
            <ChevronLeft size={26} />
          </button>
          <img
            src={lodge.photos[lightboxIdx]}
            alt={`${copy.title} ${lightboxIdx + 1}`}
            className="agf-ld-lb-img"
          />
          <button
            type="button"
            className="agf-ld-lb-nav agf-ld-lb-next"
            aria-label="Next"
            onClick={() => setLightboxIdx((i) => (i === null ? 0 : (i + 1) % lodge.photos.length))}
          >
            <ChevronRight size={26} />
          </button>
          <div className="agf-ld-lb-count">
            {lightboxIdx + 1} / {lodge.photos.length}
          </div>
        </div>
      )}
    </div>
  );
}

