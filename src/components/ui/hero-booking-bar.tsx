'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Calendar, ChevronDown, ChevronLeft, ChevronRight, Minus, Plus, Search } from 'lucide-react';

export type BookingLang = 'fr' | 'en' | 'es' | 'de';

interface HeroBookingBarProps {
  lang?: BookingLang;
}

type OpenPanel = 'arrival' | 'departure' | 'guests' | null;

const COPY: Record<
  BookingLang,
  {
    arrival: string;
    departure: string;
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

export function HeroBookingBar({ lang = 'fr' }: HeroBookingBarProps) {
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
  const [adults, setAdults] = useState<number>(2);
  const [childrenCount, setChildrenCount] = useState<number>(0);
  const [rooms, setRooms] = useState<number>(1);
  const [openPanel, setOpenPanel] = useState<OpenPanel>(null);
  const [viewMonth, setViewMonth] = useState<Date>(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [isHiddenOnScroll, setIsHiddenOnScroll] = useState<boolean>(false);

  // Hide bar cleanly as soon as the user scrolls past the hero header/title area
  useEffect(() => {
    let raf = 0;
    const updateScrollState = () => {
      raf = 0;
      const shouldHide = window.scrollY > 140;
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
  }, []);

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

  const guestsSummary = `${adults} ${adults > 1 ? t.adultMany : t.adultOne} · ${childrenCount} ${
    childrenCount > 1 ? t.childMany : t.childOne
  } · ${rooms} ${rooms > 1 ? t.roomMany : t.roomOne}`;

  const handleDaySelect = (isoVal: string) => {
    if (isoVal < todayIso) return;

    if (openPanel === 'arrival' || !arrival || (arrival && departure)) {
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
      if (isoVal <= arrival) {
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

  const calendarCells = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const offset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const items: Array<{ day: number; iso: string; disabled: boolean } | null> = [];
    for (let i = 0; i < offset; i++) {
      items.push(null);
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const isoVal = toIsoDate(new Date(year, month, d));
      const disabled =
        isoVal < todayIso || (openPanel === 'departure' && Boolean(arrival) && isoVal < arrival);
      items.push({ day: d, iso: isoVal, disabled });
    }
    return items;
  }, [viewMonth, todayIso, openPanel, arrival]);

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
                  className={`agf-hb-day${isStart || isEnd ? ' is-selected' : ''}${
                    inRange ? ' is-in-range' : ''
                  }`}
                >
                  {cell.day}
                </button>
              );
            })}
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

      {openPanel === 'guests' && (
        <div className="agf-hb-popover agf-hb-popover--guests" role="dialog" aria-label={t.guests}>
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

