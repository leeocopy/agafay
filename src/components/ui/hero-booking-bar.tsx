'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Calendar, ChevronDown, ChevronLeft, ChevronRight, Minus, Plus, Search } from 'lucide-react';

export type BookingLang = 'fr' | 'en' | 'es' | 'de' | 'it';

interface HeroBookingBarProps {
  lang?: BookingLang;
  inOverlay?: boolean;
}

type OpenPanel = 'arrival' | 'departure' | 'room' | 'guests' | null;

type HeroRoomSlug =
  | 'tente-vue-piscine'
  | 'tente-vue-jardin'
  | 'tente-triple-vue-jardin'
  | 'suite-deluxe-baignoire'
  | 'chambre-royale-familiale';

interface HeroRoomInfo {
  id: HeroRoomSlug;
  defaultRateEur: number;
  maxPeople: number;
  names: Record<BookingLang, string>;
}

const HERO_ROOMS: HeroRoomInfo[] = [
  {
    id: 'tente-vue-piscine',
    defaultRateEur: 200,
    maxPeople: 3,
    names: {
      fr: 'Tente vue piscine',
      en: 'Pool View Tent',
      es: 'Tienda Vista Piscina',
      de: 'Zelt mit Poolblick',
      it: 'Tenda Vista Piscina',
    },
  },
  {
    id: 'tente-vue-jardin',
    defaultRateEur: 200,
    maxPeople: 3,
    names: {
      fr: 'Tente vue jardin',
      en: 'Garden View Tent',
      es: 'Tienda Vista Jardín',
      de: 'Zelt mit Gartenblick',
      it: 'Tenda Vista Giardino',
    },
  },
  {
    id: 'tente-triple-vue-jardin',
    defaultRateEur: 280,
    maxPeople: 4,
    names: {
      fr: 'Tente triple vue jardin',
      en: 'Triple Tent – Garden View',
      es: 'Tienda Triple Jardín',
      de: 'Dreibett-Zelt Gartenblick',
      it: 'Tenda Tripla Giardino',
    },
  },
  {
    id: 'suite-deluxe-baignoire',
    defaultRateEur: 300,
    maxPeople: 2,
    names: {
      fr: 'Suite Deluxe baignoire',
      en: 'Deluxe Suite Bathtub',
      es: 'Suite Deluxe Bañera',
      de: 'Deluxe-Suite Badewanne',
      it: 'Suite Deluxe Vasca Spa',
    },
  },
  {
    id: 'chambre-royale-familiale',
    defaultRateEur: 500,
    maxPeople: 3,
    names: {
      fr: 'Chambre Royale Familiale',
      en: 'Royal Family Suite',
      es: 'Habitación Real Familiar',
      de: 'Königliches Familienzimmer',
      it: 'Suite Reale Familiare',
    },
  },
];

interface LiveRoomAvail {
  available: boolean;
  nightlyRateEur: number;
  totalPriceEur: number | null;
  minStay: number;
  maxPeople: number;
  reason: 'sold_out' | 'insufficient_units' | 'min_stay' | 'max_guests' | null;
}

const COPY: Record<
  BookingLang,
  {
    arrival: string;
    departure: string;
    roomLabel: string;
    allRooms: string;
    fromPrice: (price: number) => string;
    perNight: (price: number) => string;
    totalStay: (price: number) => string;
    availableTag: string;
    soldOutTag: string;
    minStayTag: (n: number) => string;
    maxGuestsTag: (n: number) => string;
    guests: string;
    chooseDate: string;
    cta: string;
    adultOne: string;
    adultMany: string;
    childOne: string;
    childMany: string;
    roomOne: string;
    roomMany: string;
    adultsLabel: string;
    adultsHint: string;
    childrenLabel: string;
    childrenHint: string;
    roomsLabel: string;
    roomsHint: string;
    clearDates: string;
    done: string;
    prevMonth: string;
    nextMonth: string;
    weekdays: string[];
    locale: string;
  }
> = {
  fr: {
    arrival: 'ARRIVÉE',
    departure: 'DÉPART',
    roomLabel: 'HÉBERGEMENT',
    allRooms: 'Tous les hébergements',
    fromPrice: (p) => `Dès ${p} € / nuit`,
    perNight: (p) => `${p} € / nuit`,
    totalStay: (p) => `${p} €`,
    availableTag: 'Disponible',
    soldOutTag: 'Complet',
    minStayTag: (n) => `Min. ${n} nuits`,
    maxGuestsTag: (n) => `Max. ${n} pers.`,
    guests: 'VOYAGEURS',
    chooseDate: 'Choisir une date',
    cta: 'Vérifier les disponibilités',
    adultOne: 'adulte',
    adultMany: 'adultes',
    childOne: 'enfant',
    childMany: 'enfants',
    roomOne: 'chambre',
    roomMany: 'chambres',
    adultsLabel: 'Adultes',
    adultsHint: '13 ans et plus',
    childrenLabel: 'Enfants',
    childrenHint: '3 à 12 ans',
    roomsLabel: 'Chambres / Lodges',
    roomsHint: 'Max. 4 hébergements',
    clearDates: 'Effacer',
    done: 'Appliquer',
    prevMonth: 'Mois précédent',
    nextMonth: 'Mois suivant',
    weekdays: ['L', 'M', 'M', 'J', 'V', 'S', 'D'],
    locale: 'fr-FR',
  },
  en: {
    arrival: 'CHECK-IN',
    departure: 'CHECK-OUT',
    roomLabel: 'ACCOMMODATION',
    allRooms: 'All accommodations',
    fromPrice: (p) => `From €${p} / night`,
    perNight: (p) => `€${p} / night`,
    totalStay: (p) => `€${p}`,
    availableTag: 'Available',
    soldOutTag: 'Sold out',
    minStayTag: (n) => `Min. ${n} nights`,
    maxGuestsTag: (n) => `Max. ${n} guests`,
    guests: 'GUESTS',
    chooseDate: 'Select a date',
    cta: 'Check availability',
    adultOne: 'adult',
    adultMany: 'adults',
    childOne: 'child',
    childMany: 'children',
    roomOne: 'room',
    roomMany: 'rooms',
    adultsLabel: 'Adults',
    adultsHint: 'Ages 13+',
    childrenLabel: 'Children',
    childrenHint: 'Ages 3–12',
    roomsLabel: 'Rooms / Lodges',
    roomsHint: 'Max. 4 lodges',
    clearDates: 'Clear',
    done: 'Done',
    prevMonth: 'Previous month',
    nextMonth: 'Next month',
    weekdays: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
    locale: 'en-US',
  },
  es: {
    arrival: 'LLEGADA',
    departure: 'SALIDA',
    roomLabel: 'ALOJAMIENTO',
    allRooms: 'Todos los alojamientos',
    fromPrice: (p) => `Desde ${p} € / noche`,
    perNight: (p) => `${p} € / noche`,
    totalStay: (p) => `${p} €`,
    availableTag: 'Disponible',
    soldOutTag: 'Completo',
    minStayTag: (n) => `Mín. ${n} noches`,
    maxGuestsTag: (n) => `Máx. ${n} pers.`,
    guests: 'HUÉSPEDES',
    chooseDate: 'Elegir fecha',
    cta: 'Ver disponibilidad',
    adultOne: 'adulto',
    adultMany: 'adultos',
    childOne: 'niño',
    childMany: 'niños',
    roomOne: 'habitación',
    roomMany: 'habitaciones',
    adultsLabel: 'Adultos',
    adultsHint: 'Desde 13 años',
    childrenLabel: 'Niños',
    childrenHint: '3 a 12 años',
    roomsLabel: 'Habitaciones / Lodges',
    roomsHint: 'Máx. 4 alojamientos',
    clearDates: 'Borrar',
    done: 'Listo',
    prevMonth: 'Mes anterior',
    nextMonth: 'Mes siguiente',
    weekdays: ['L', 'M', 'X', 'J', 'V', 'S', 'D'],
    locale: 'es-ES',
  },
  de: {
    arrival: 'ANREISE',
    departure: 'ABREISE',
    roomLabel: 'UNTERKUNFT',
    allRooms: 'Alle Unterkünfte',
    fromPrice: (p) => `Ab ${p} € / Nacht`,
    perNight: (p) => `${p} € / Nacht`,
    totalStay: (p) => `${p} €`,
    availableTag: 'Verfügbar',
    soldOutTag: 'Ausgebucht',
    minStayTag: (n) => `Mind. ${n} Nächte`,
    maxGuestsTag: (n) => `Max. ${n} Pers.`,
    guests: 'GÄSTE',
    chooseDate: 'Datum wählen',
    cta: 'Verfügbarkeit prüfen',
    adultOne: 'Erwachsener',
    adultMany: 'Erwachsene',
    childOne: 'Kind',
    childMany: 'Kinder',
    roomOne: 'Zimmer',
    roomMany: 'Zimmer',
    adultsLabel: 'Erwachsene',
    adultsHint: 'Ab 13 Jahren',
    childrenLabel: 'Kinder',
    childrenHint: '3–12 Jahre',
    roomsLabel: 'Zimmer / Lodges',
    roomsHint: 'Max. 4 Unterkünfte',
    clearDates: 'Zurücksetzen',
    done: 'Übernehmen',
    prevMonth: 'Vorheriger Monat',
    nextMonth: 'Nächster Monat',
    weekdays: ['M', 'D', 'M', 'D', 'F', 'S', 'S'],
    locale: 'de-DE',
  },
  it: {
    arrival: 'ARRIVO',
    departure: 'PARTENZA',
    roomLabel: 'ALLOGGIO',
    allRooms: 'Tutti gli alloggi',
    fromPrice: (p) => `Da ${p} € / notte`,
    perNight: (p) => `${p} € / notte`,
    totalStay: (p) => `${p} €`,
    availableTag: 'Disponibile',
    soldOutTag: 'Al completo',
    minStayTag: (n) => `Min. ${n} notti`,
    maxGuestsTag: (n) => `Max. ${n} ospiti`,
    guests: 'OSPITI',
    chooseDate: 'Scegli data',
    cta: 'Verifica disponibilità',
    adultOne: 'adulto',
    adultMany: 'adulti',
    childOne: 'bambino',
    childMany: 'bambini',
    roomOne: 'camera',
    roomMany: 'camere',
    adultsLabel: 'Adulti',
    adultsHint: 'Da 13 anni',
    childrenLabel: 'Bambini',
    childrenHint: '3–12 anni',
    roomsLabel: 'Camere / Lodge',
    roomsHint: 'Max. 4 alloggi',
    clearDates: 'Cancella',
    done: 'Applica',
    prevMonth: 'Mese precedente',
    nextMonth: 'Mese successivo',
    weekdays: ['L', 'M', 'M', 'G', 'V', 'S', 'D'],
    locale: 'it-IT',
  },
};

function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseIsoDate(value: string): Date {
  const [y, m, d] = value.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function addDays(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

export function HeroBookingBar({ lang = 'fr', inOverlay = false }: HeroBookingBarProps) {
  const t = COPY[lang] || COPY.fr;
  const rootRef = useRef<HTMLDivElement>(null);

  const today = useMemo(() => {
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    return now;
  }, []);
  const todayIso = useMemo(() => toIsoDate(today), [today]);

  const [arrival, setArrival] = useState<string>('');
  const [departure, setDeparture] = useState<string>('');
  const [selectedRoom, setSelectedRoom] = useState<'all' | HeroRoomSlug>('all');
  const [adults, setAdults] = useState<number>(2);
  const [childrenCount, setChildrenCount] = useState<number>(0);
  const [rooms, setRooms] = useState<number>(1);
  const [openPanel, setOpenPanel] = useState<OpenPanel>(null);
  const [viewMonth, setViewMonth] = useState<Date>(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [isHiddenOnScroll, setIsHiddenOnScroll] = useState<boolean>(false);
  const [liveRooms, setLiveRooms] = useState<Record<string, LiveRoomAvail>>({});
  const [soldOutDates, setSoldOutDates] = useState<Record<string, boolean>>({});
  const openPanelRef = useRef<OpenPanel>(null);
  openPanelRef.current = openPanel;

  // Fetch live calendar red/sold-out dates for visible month (and selected room if picked)
  useEffect(() => {
    let active = true;
    const monthStartIso = toIsoDate(new Date(viewMonth.getFullYear(), viewMonth.getMonth(), 1));
    const monthEndIso = toIsoDate(new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 0));
    const startDate = monthStartIso < todayIso ? todayIso : monthStartIso;
    if (monthEndIso < startDate) {
      setSoldOutDates({});
      return;
    }

    const qs = new URLSearchParams({
      mode: 'calendar',
      startDate,
      endDate: monthEndIso,
      rooms: String(rooms),
    });
    if (selectedRoom !== 'all') {
      qs.set('room', selectedRoom);
    }

    fetch(`/api/availability/?${qs.toString()}`, { cache: 'no-store' })
      .then((r) => r.json())
      .then((data) => {
        if (!active || !data || !Array.isArray(data.soldOutDates)) return;
        const map: Record<string, boolean> = {};
        data.soldOutDates.forEach((d: string) => {
          map[d] = true;
        });
        setSoldOutDates(map);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [viewMonth, todayIso, rooms, selectedRoom]);

  // Fetch live Beds24 rates & room availability whenever dates or guest count changes
  useEffect(() => {
    let active = true;
    const qs = new URLSearchParams({
      rooms: String(rooms),
      adults: String(adults),
      children: String(childrenCount),
    });
    if (arrival && departure && departure > arrival) {
      qs.set('checkin', arrival);
      qs.set('checkout', departure);
    }

    fetch(`/api/availability/?${qs.toString()}`, { cache: 'no-store' })
      .then((r) => r.json())
      .then((data) => {
        if (!active || !data || !data.rooms) return;
        setLiveRooms(data.rooms);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [arrival, departure, adults, childrenCount, rooms]);

  // Keep bar visible while any popover is open (or when mounted in overlay modal)
  useEffect(() => {
    if (inOverlay) {
      setIsHiddenOnScroll(false);
      return;
    }
    let raf = 0;
    const updateScrollState = () => {
      raf = 0;
      const isPopoverOpen = Boolean(openPanelRef.current);
      const shouldHide = isPopoverOpen ? window.scrollY > 900 : window.scrollY > 220;
      setIsHiddenOnScroll((prev) => {
        if (shouldHide && !prev) {
          setOpenPanel(null);
        }
        return prev === shouldHide ? prev : shouldHide;
      });
    };

    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(updateScrollState);
    };

    updateScrollState();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [openPanel, inOverlay]);

  // Close popovers when clicking outside or pressing Escape
  useEffect(() => {
    if (!openPanel) return;

    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpenPanel(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenPanel(null);
      }
    };

    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [openPanel]);

  const formatDisplayDate = (isoVal: string): string => {
    if (!isoVal) return t.chooseDate;
    try {
      const dt = parseIsoDate(isoVal);
      return new Intl.DateTimeFormat(t.locale, {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }).format(dt);
    } catch {
      return isoVal;
    }
  };

  const guestsSummary =
    childrenCount > 0
      ? `${adults} ${adults > 1 ? t.adultMany : t.adultOne} · ${childrenCount} ${
          childrenCount > 1 ? t.childMany : t.childOne
        } · ${rooms} ${rooms > 1 ? t.roomMany : t.roomOne}`
      : `${adults} ${adults > 1 ? t.adultMany : t.adultOne} · ${rooms} ${
          rooms > 1 ? t.roomMany : t.roomOne
        }`;

  const hasSoldOutGap = (arrIso: string, depIso: string): boolean => {
    const keys = Object.keys(soldOutDates);
    for (let i = 0; i < keys.length; i++) {
      const d = keys[i];
      if (soldOutDates[d] && d >= arrIso && d < depIso) return true;
    }
    return false;
  };

  const handleDaySelect = (isoVal: string) => {
    if (isoVal < todayIso) return;
    const isSoldOut = Boolean(soldOutDates[isoVal]);

    if (openPanel === 'arrival' || !arrival || (arrival && departure)) {
      if (isSoldOut) return;
      setArrival(isoVal);
      if (departure && departure <= isoVal) {
        setDeparture('');
      } else if (arrival && departure) {
        setDeparture('');
      }
      setOpenPanel('departure');
      return;
    }

    if (openPanel === 'departure') {
      if (isoVal <= arrival || hasSoldOutGap(arrival, isoVal)) {
        if (isSoldOut) return;
        setArrival(isoVal);
        setDeparture('');
        setOpenPanel('departure');
      } else {
        setDeparture(isoVal);
        setOpenPanel(null);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOpenPanel(null);

    const effectiveArrival = arrival || toIsoDate(addDays(today, 1));
    const effectiveDeparture =
      departure && departure > effectiveArrival
        ? departure
        : toIsoDate(addDays(parseIsoDate(effectiveArrival), 2));

    const params = new URLSearchParams({
      checkin: effectiveArrival,
      checkout: effectiveDeparture,
      adults: String(adults),
      children: String(childrenCount),
      rooms: String(rooms),
    });
    if (selectedRoom !== 'all') {
      params.set('room', selectedRoom);
    }

    const prefix = lang === 'fr' ? '' : `/${lang}`;
    window.location.assign(`${prefix}/contact/?${params.toString()}#agf-booking`);
  };

  const monthTitle = useMemo(() => {
    try {
      return new Intl.DateTimeFormat(t.locale, { month: 'long', year: 'numeric' }).format(viewMonth);
    } catch {
      return `${viewMonth.getMonth() + 1}/${viewMonth.getFullYear()}`;
    }
  }, [t.locale, viewMonth]);

  const canGoPrev =
    viewMonth.getFullYear() > today.getFullYear() ||
    (viewMonth.getFullYear() === today.getFullYear() && viewMonth.getMonth() > today.getMonth());

  const hasStayRange = Boolean(arrival && departure && departure > arrival);

  const minLiveRateEur = useMemo(() => {
    const vals = HERO_ROOMS.map((r) => liveRooms[r.id]?.nightlyRateEur ?? r.defaultRateEur);
    return Math.min(...vals);
  }, [liveRooms]);

  const roomFieldSummary = useMemo(() => {
    if (selectedRoom === 'all') {
      return `${t.allRooms} · ${t.fromPrice(minLiveRateEur)}`;
    }
    const info = HERO_ROOMS.find((r) => r.id === selectedRoom);
    if (!info) return t.allRooms;
    const live = liveRooms[selectedRoom];
    const priceStr =
      hasStayRange && live?.totalPriceEur != null
        ? t.totalStay(live.totalPriceEur)
        : t.perNight(live?.nightlyRateEur ?? info.defaultRateEur);
    const statusSuffix = hasStayRange && live && !live.available ? ` (${t.soldOutTag})` : '';
    return `${info.names[lang] || info.names.fr} · ${priceStr}${statusSuffix}`;
  }, [selectedRoom, minLiveRateEur, liveRooms, hasStayRange, lang, t]);

  const calendarCells = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const offset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const items: Array<{ day: number; iso: string; disabled: boolean; soldOut: boolean; checkoutOk: boolean } | null> = [];
    for (let i = 0; i < offset; i++) {
      items.push(null);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const isoVal = toIsoDate(new Date(year, month, d));
      const past = isoVal < todayIso;
      const isSoldOut = !past && Boolean(soldOutDates[isoVal]);
      const isDepMode = openPanel === 'departure' && Boolean(arrival);
      let disabled = past;
      let checkoutOk = false;

      if (!past) {
        if (isSoldOut) {
          const canCheckoutHere = isDepMode && isoVal > arrival! && !hasSoldOutGap(arrival!, isoVal);
          disabled = !canCheckoutHere;
          checkoutOk = canCheckoutHere;
        }
      }

      items.push({ day: d, iso: isoVal, disabled, soldOut: isSoldOut, checkoutOk });
    }
    return items;
  }, [viewMonth, todayIso, openPanel, arrival, soldOutDates]);

  return (
    <div
      ref={rootRef}
      className={`agf-hero-booking${isHiddenOnScroll ? ' is-hidden-scroll' : ''}`}
      data-no-smooth="1"
    >
      <form className="agf-hb-pill" onSubmit={handleSubmit} role="search" aria-label={t.cta}>
        <button
          type="button"
          className={`agf-hb-field${openPanel === 'arrival' ? ' is-open' : ''}`}
          aria-expanded={openPanel === 'arrival'}
          aria-label={`${t.arrival}: ${formatDisplayDate(arrival)}`}
          onClick={() => setOpenPanel((prev) => (prev === 'arrival' ? null : 'arrival'))}
        >
          <span className="agf-hb-copy">
            <span className="agf-hb-label">{t.arrival}</span>
            <span className={`agf-hb-value${arrival ? ' has-value' : ''}`}>
              {formatDisplayDate(arrival)}
            </span>
          </span>
          <Calendar className="agf-hb-icon" size={17} strokeWidth={1.7} aria-hidden="true" />
        </button>

        <span className="agf-hb-divider" aria-hidden="true" />

        <button
          type="button"
          className={`agf-hb-field${openPanel === 'departure' ? ' is-open' : ''}`}
          aria-expanded={openPanel === 'departure'}
          aria-label={`${t.departure}: ${formatDisplayDate(departure)}`}
          onClick={() => setOpenPanel((prev) => (prev === 'departure' ? null : 'departure'))}
        >
          <span className="agf-hb-copy">
            <span className="agf-hb-label">{t.departure}</span>
            <span className={`agf-hb-value${departure ? ' has-value' : ''}`}>
              {formatDisplayDate(departure)}
            </span>
          </span>
          <Calendar className="agf-hb-icon" size={17} strokeWidth={1.7} aria-hidden="true" />
        </button>

        <span className="agf-hb-divider" aria-hidden="true" />

        <button
          type="button"
          className={`agf-hb-field agf-hb-field--room${openPanel === 'room' ? ' is-open' : ''}`}
          aria-expanded={openPanel === 'room'}
          aria-label={`${t.roomLabel}: ${roomFieldSummary}`}
          onClick={() => setOpenPanel((prev) => (prev === 'room' ? null : 'room'))}
        >
          <span className="agf-hb-copy">
            <span className="agf-hb-label">{t.roomLabel}</span>
            <span className="agf-hb-value has-value">{roomFieldSummary}</span>
          </span>
          <ChevronDown
            className={`agf-hb-chev${openPanel === 'room' ? ' is-rotated' : ''}`}
            size={16}
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </button>

        <span className="agf-hb-divider" aria-hidden="true" />

        <button
          type="button"
          className={`agf-hb-field agf-hb-field--guests${openPanel === 'guests' ? ' is-open' : ''}`}
          aria-expanded={openPanel === 'guests'}
          aria-label={`${t.guests}: ${guestsSummary}`}
          onClick={() => setOpenPanel((prev) => (prev === 'guests' ? null : 'guests'))}
        >
          <span className="agf-hb-copy">
            <span className="agf-hb-label">{t.guests}</span>
            <span className="agf-hb-value has-value">{guestsSummary}</span>
          </span>
          <ChevronDown
            className={`agf-hb-chev${openPanel === 'guests' ? ' is-rotated' : ''}`}
            size={16}
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </button>

        <button type="submit" className="agf-hb-submit">
          <Search size={17} strokeWidth={2} aria-hidden="true" />
          <span>{t.cta}</span>
        </button>
      </form>

      {(openPanel === 'arrival' || openPanel === 'departure') && (
        <div
          className={`agf-hb-popover agf-hb-popover--calendar${
            openPanel === 'departure' ? ' is-departure' : ''
          }`}
          role="dialog"
          aria-label={openPanel === 'arrival' ? t.arrival : t.departure}
        >
          <div className="agf-hb-cal-head">
            <button
              type="button"
              className="agf-hb-nav"
              aria-label={t.prevMonth}
              disabled={!canGoPrev}
              onClick={() =>
                setViewMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1))
              }
            >
              <ChevronLeft size={16} aria-hidden="true" />
            </button>
            <span className="agf-hb-month-title">{monthTitle}</span>
            <button
              type="button"
              className="agf-hb-nav"
              aria-label={t.nextMonth}
              onClick={() =>
                setViewMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1))
              }
            >
              <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="agf-hb-weekdays" aria-hidden="true">
            {t.weekdays.map((wd, idx) => (
              <span key={idx}>{wd}</span>
            ))}
          </div>

          <div className="agf-hb-days">
            {calendarCells.map((cell, idx) => {
              if (!cell) return <span key={`empty-${idx}`} className="agf-hb-day-empty" />;
              const isStart = cell.iso === arrival;
              const isEnd = cell.iso === departure;
              const inRange =
                Boolean(arrival && departure) && cell.iso > arrival && cell.iso < departure;
              return (
                <button
                  key={cell.iso}
                  type="button"
                  disabled={cell.disabled}
                  onClick={() => handleDaySelect(cell.iso)}
                  aria-label={formatDisplayDate(cell.iso)}
                  aria-pressed={isStart || isEnd}
                  className={`agf-hb-day${cell.soldOut ? ' is-soldout' : ''}${
                    cell.checkoutOk ? ' is-checkout-ok' : ''
                  }${isStart || isEnd ? ' is-selected' : ''}${inRange ? ' is-in-range' : ''}`}
                >
                  {cell.day}
                </button>
              );
            })}
          </div>

          <div className="agf-hb-cal-legend" aria-hidden="true">
            <span>
              <i className="agf-hb-dot agf-hb-dot--avail" />
              {t.availableTag}
            </span>
            <span>
              <i className="agf-hb-dot agf-hb-dot--sold" />
              {t.soldOutTag}
            </span>
          </div>

          <div className="agf-hb-popover-foot">
            <button
              type="button"
              className="agf-hb-link-btn"
              onClick={() => {
                setArrival('');
                setDeparture('');
                setOpenPanel('arrival');
              }}
            >
              {t.clearDates}
            </button>
            <button type="button" className="agf-hb-done-btn" onClick={() => setOpenPanel(null)}>
              {t.done}
            </button>
          </div>
        </div>
      )}

      {openPanel === 'room' && (
        <div
          className="agf-hb-popover agf-hb-popover--rooms"
          role="dialog"
          aria-label={t.roomLabel}
        >
          <button
            type="button"
            className={`agf-hb-room-opt${selectedRoom === 'all' ? ' is-active' : ''}`}
            onClick={() => {
              setSelectedRoom('all');
              setOpenPanel(null);
            }}
          >
            <div className="agf-hb-room-info">
              <span className="agf-hb-room-name">{t.allRooms}</span>
              <span className="agf-hb-room-meta">{t.availableTag}</span>
            </div>
            <span className="agf-hb-room-price">{t.fromPrice(minLiveRateEur)}</span>
          </button>

          {HERO_ROOMS.map((room) => {
            const live = liveRooms[room.id];
            const nightly = live?.nightlyRateEur ?? room.defaultRateEur;
            const totalEur = hasStayRange && live?.totalPriceEur != null ? live.totalPriceEur : null;
            const isUnavail = Boolean(hasStayRange && live && !live.available);
            const statusText = !hasStayRange || !live
              ? `max. ${room.maxPeople}`
              : live.available
                ? t.availableTag
                : live.reason === 'min_stay'
                  ? t.minStayTag(live.minStay)
                  : live.reason === 'max_guests'
                    ? t.maxGuestsTag(live.maxPeople)
                    : t.soldOutTag;
            return (
              <button
                key={room.id}
                type="button"
                className={`agf-hb-room-opt${selectedRoom === room.id ? ' is-active' : ''}${
                  isUnavail ? ' is-unavailable' : ''
                }`}
                onClick={() => {
                  setSelectedRoom(room.id);
                  setOpenPanel(null);
                }}
              >
                <div className="agf-hb-room-info">
                  <span className="agf-hb-room-name">{room.names[lang] || room.names.fr}</span>
                  <span className="agf-hb-room-meta">
                    <span className={`agf-hb-room-badge${isUnavail ? ' is-red' : ' is-green'}`}>
                      {statusText}
                    </span>
                    {hasStayRange && live ? <span>· {t.perNight(nightly)}</span> : null}
                  </span>
                </div>
                <span className="agf-hb-room-price">
                  {totalEur != null ? t.totalStay(totalEur) : t.perNight(nightly)}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {openPanel === 'guests' && (
        <div
          className="agf-hb-popover agf-hb-popover--guests"
          role="dialog"
          aria-label={t.guests}
        >
          <div className="agf-hb-guest-row">
            <div>
              <div className="agf-hb-guest-title">{t.adultsLabel}</div>
              <div className="agf-hb-guest-hint">{t.adultsHint}</div>
            </div>
            <div className="agf-hb-stepper">
              <button
                type="button"
                aria-label={`${t.adultsLabel} -`}
                disabled={adults <= 1}
                onClick={() => setAdults((n) => Math.max(1, n - 1))}
              >
                <Minus size={14} aria-hidden="true" />
              </button>
              <span>{adults}</span>
              <button
                type="button"
                aria-label={`${t.adultsLabel} +`}
                disabled={adults >= 12}
                onClick={() => setAdults((n) => Math.min(12, n + 1))}
              >
                <Plus size={14} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="agf-hb-guest-row">
            <div>
              <div className="agf-hb-guest-title">{t.childrenLabel}</div>
              <div className="agf-hb-guest-hint">{t.childrenHint}</div>
            </div>
            <div className="agf-hb-stepper">
              <button
                type="button"
                aria-label={`${t.childrenLabel} -`}
                disabled={childrenCount <= 0}
                onClick={() => setChildrenCount((n) => Math.max(0, n - 1))}
              >
                <Minus size={14} aria-hidden="true" />
              </button>
              <span>{childrenCount}</span>
              <button
                type="button"
                aria-label={`${t.childrenLabel} +`}
                disabled={childrenCount >= 8}
                onClick={() => setChildrenCount((n) => Math.min(8, n + 1))}
              >
                <Plus size={14} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="agf-hb-guest-row">
            <div>
              <div className="agf-hb-guest-title">{t.roomsLabel}</div>
              <div className="agf-hb-guest-hint">{t.roomsHint}</div>
            </div>
            <div className="agf-hb-stepper">
              <button
                type="button"
                aria-label={`${t.roomsLabel} -`}
                disabled={rooms <= 1}
                onClick={() => setRooms((n) => Math.max(1, n - 1))}
              >
                <Minus size={14} aria-hidden="true" />
              </button>
              <span>{rooms}</span>
              <button
                type="button"
                aria-label={`${t.roomsLabel} +`}
                disabled={rooms >= 3}
                onClick={() => setRooms((n) => Math.min(3, n + 1))}
              >
                <Plus size={14} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="agf-hb-popover-foot agf-hb-popover-foot--end">
            <button type="button" className="agf-hb-done-btn" onClick={() => setOpenPanel(null)}>
              {t.done}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

