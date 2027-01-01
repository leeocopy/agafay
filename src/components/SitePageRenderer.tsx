'use client';

import { memo, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import dynamic from 'next/dynamic';
import InkHeadline from './ui/ink-headline';
import { HeroBookingBar, type BookingLang } from './ui/hero-booking-bar';
import { LodgeDetailShowcase, type LodgeDetailSlug } from './ui/lodge-detail-showcase';

const LODGE_DETAIL_SLUGS: LodgeDetailSlug[] = [
  'tente-vue-piscine',
  'tente-vue-jardin',
  'tente-triple-vue-jardin',
  'suite-deluxe-baignoire',
  'chambre-royale-familiale',
];

const SmoothScrollHero = dynamic(
  () => import('./ui/modern-hero').then((m) => m.SmoothScrollHero),
  { ssr: false }
);

const StaticHtmlBody = memo(function StaticHtmlBody({ html }: { html: string }) {
  const markup = useMemo(() => ({ __html: html }), [html]);
  return <div suppressHydrationWarning dangerouslySetInnerHTML={markup} />;
});

interface Props {
  lang: string;
  bodyClass: string;
  headStyles: string;
  jsonLd: string[];
  bodyHtml: string;
  hasReserveWidget: boolean;
}

export default function SitePageRenderer({
  lang,
  bodyClass,
  headStyles,
  jsonLd,
  bodyHtml,
  hasReserveWidget,
}: Props) {
  const [heroInkSlot, setHeroInkSlot] = useState<{
    el: HTMLElement;
    text: string;
    className: string;
    italicAfterFirstLine: boolean;
    key: number;
  } | null>(null);
  const [modernHeroSlot, setModernHeroSlot] = useState<HTMLElement | null>(null);
  const [heroBookingSlot, setHeroBookingSlot] = useState<{
    el: HTMLElement;
    lang: BookingLang;
  } | null>(null);
  const [lodgeDetailSlot, setLodgeDetailSlot] = useState<{
    el: HTMLElement;
    slug: LodgeDetailSlug;
  } | null>(null);
  const [bookingOverlayOpen, setBookingOverlayOpen] = useState(false);

  const normalizedLang = useMemo<BookingLang>(() => {
    const raw = (lang || 'fr').slice(0, 2).toLowerCase();
    return raw === 'en' || raw === 'es' || raw === 'de' || raw === 'it' ? raw : 'fr';
  }, [lang]);

  useEffect(() => {
    const handleGlobalBookingTrigger = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const mobileTrigger = target?.closest?.('#trigger-mobile');
      if (mobileTrigger) {
        e.preventDefault();
        e.stopImmediatePropagation();
        const mobileMenu = document.getElementById('menu-mobile');
        if (mobileMenu) {
          if (mobileMenu.parentElement !== document.body) {
            document.body.appendChild(mobileMenu);
          }
          if (!mobileMenu.querySelector('#agf-mobile-menu-close')) {
            const closeBtn = document.createElement('button');
            closeBtn.type = 'button';
            closeBtn.id = 'agf-mobile-menu-close';
            closeBtn.setAttribute('aria-label', 'Fermer le menu');
            closeBtn.innerHTML = '&times;';
            mobileMenu.appendChild(closeBtn);
          }
          const isOpen = mobileMenu.classList.toggle('agf-mobile-open');
          mobileTrigger.classList.toggle('--active', isOpen);
          mobileTrigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
          document.body.classList.toggle('menu-mobile-open', isOpen);
        }
        return;
      }
      const mobileClose = target?.closest?.('#agf-mobile-menu-close, #menu-mobile .mask, #menu-mobile a');
      if (mobileClose) {
        const mobileMenu = document.getElementById('menu-mobile');
        const trig = document.getElementById('trigger-mobile');
        if (mobileMenu?.classList.contains('agf-mobile-open')) {
          mobileMenu.classList.remove('agf-mobile-open');
          trig?.classList.remove('--active');
          trig?.setAttribute('aria-expanded', 'false');
          document.body.classList.remove('menu-mobile-open');
        }
        if (mobileClose.id === 'agf-mobile-menu-close') {
          e.preventDefault();
          e.stopImmediatePropagation();
          return;
        }
      }
      const trigger = target?.closest?.('[data-booking]');
      if (!trigger) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      setBookingOverlayOpen(true);
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setBookingOverlayOpen(false);
    };
    document.addEventListener('click', handleGlobalBookingTrigger, true);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('click', handleGlobalBookingTrigger, true);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  // Sync live Beds24 nightly rates into mega-menu, lodge cards, and static price labels across all 5 languages
  useEffect(() => {
    let cancelled = false;
    const CACHE_KEY = 'agafay_beds24_rates_v1';
    const CACHE_TTL_MS = 10 * 60 * 1000;

    type RatesMap = Record<string, { nightlyRateEur: number; maxPeople: number }>;

    const replaceEurAmount = (text: string, price: number): string => {
      if (!Number.isFinite(price) || price <= 0) return text;
      const rounded = Math.round(price);
      if (/\d+\s*€/.test(text)) {
        return text.replace(/\d+(\s*€)/, `${rounded}$1`);
      }
      if (/€\s*\d+/.test(text)) {
        return text.replace(/(€\s*)\d+/, `$1${rounded}`);
      }
      return text;
    };

    const applyRates = (rates: RatesMap) => {
      if (cancelled || !rates) return;
      const slugs = Object.keys(rates);

      // 1) Mega-menu & mobile menu items linking to /lodges/<slug>/
      for (const slug of slugs) {
        const rate = rates[slug]?.nightlyRateEur;
        if (!rate) continue;
        const menuLinks = document.querySelectorAll<HTMLAnchorElement>(`a[href*="/lodges/${slug}/"]`);
        menuLinks.forEach((link) => {
          const label = link.querySelector('.label');
          if (label && label.textContent && /€/.test(label.textContent)) {
            label.textContent = replaceEurAmount(label.textContent, rate);
          }
          // 2) Lodge card price spans inside the same card/article/container
          const card = link.closest('article, .card, .room-card, .ts-card, .slider__item, .grid__item, .columns__item, li');
          if (card) {
            card.querySelectorAll<HTMLElement>('span, .price, .label, .tag__text').forEach((el) => {
              if (el.children.length > 0) return;
              const txt = el.textContent || '';
              if (/€\s*\/\s*(?:nuit|night|noche|Nacht|notte)|€\s*\/\s*(?:nuit|night|noche|Nacht|notte)/i.test(txt) || (/(?:€|\bEUR\b)/.test(txt) && /nuit|night|noche|Nacht|notte/i.test(txt))) {
                el.textContent = replaceEurAmount(txt, rate);
              }
            });
          }
        });
      }

      // 3) Legacy hero tags / select options
      const slugMatchPatterns: Array<[string, RegExp]> = [
        ['tente-vue-piscine', /piscine|pool view|vista piscina|poolblick/i],
        ['tente-triple-vue-jardin', /triple|dreibett|tripla/i],
        ['tente-vue-jardin', /jardin|garden|jardín|garten|giardino/i],
        ['suite-deluxe-baignoire', /suite\s*deluxe/i],
        ['chambre-royale-familiale', /royale|royal|real|könig|reale/i],
      ];

      const tagNodes = document.querySelectorAll<HTMLElement>('.tag__text, select#tags option');
      tagNodes.forEach((node) => {
        const txt = node.textContent || '';
        if (!/€/.test(txt)) return;
        for (const [slug, re] of slugMatchPatterns) {
          if (re.test(txt) && rates[slug]?.nightlyRateEur) {
            node.textContent = replaceEurAmount(txt, rates[slug].nightlyRateEur);
            break;
          }
        }
      });

      // 4) Update hero pills minimum tent price ("Tentes dès X € / nuit")
      const tentRates = [
        rates['tente-vue-piscine']?.nightlyRateEur,
        rates['tente-vue-jardin']?.nightlyRateEur,
        rates['tente-triple-vue-jardin']?.nightlyRateEur,
      ].filter((v): v is number => typeof v === 'number' && v > 0);
      if (tentRates.length > 0) {
        const minTent = Math.min(...tentRates);
        document.querySelectorAll<HTMLElement>('.ts-hero-pill').forEach((pill) => {
          const txt = pill.textContent || '';
          if (/tente|tent|tienda|zelt|tenda/i.test(txt) && /€/.test(txt)) {
            pill.textContent = replaceEurAmount(txt, minTent);
          }
        });
      }
      if (rates['suite-deluxe-baignoire']?.nightlyRateEur) {
        document.querySelectorAll<HTMLElement>('.ts-hero-pill').forEach((pill) => {
          const txt = pill.textContent || '';
          if (/suite/i.test(txt) && /€/.test(txt)) {
            pill.textContent = replaceEurAmount(txt, rates['suite-deluxe-baignoire'].nightlyRateEur);
          }
        });
      }
    };

    try {
      const raw = sessionStorage.getItem(CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { ts: number; rooms: RatesMap };
        if (parsed && Date.now() - parsed.ts < CACHE_TTL_MS && parsed.rooms) {
          applyRates(parsed.rooms);
          return () => {
            cancelled = true;
          };
        }
      }
    } catch {
      // Ignore storage errors
    }

    fetch('/api/availability', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data || !data.rooms || cancelled) return;
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), rooms: data.rooms }));
        } catch {
          // Ignore storage errors
        }
        applyRates(data.rooms);
      })
      .catch(() => {
        // Keep static Beds24-aligned fallback rates on error
      });

    return () => {
      cancelled = true;
    };
  }, [bodyHtml]);

  // Clean, zero-conflict mobile carousel for "UN HAVRE DE PAIX À AGAFAY" (desktop stays 100% native app.min.js)
  useEffect(() => {
    const section = document.querySelector<HTMLElement>('.slider-v5-variant-1');
    if (!section) return;
    const slidersWrap = section.querySelector<HTMLElement>('.sliders');
    const audioEl = section.querySelector<HTMLElement>('.slider__audio');
    if (audioEl) audioEl.style.display = 'none';
    if (!slidersWrap) return;

    const STORY_PHOTOS = [
      { src: '/PHOTO/new/pass-soiree-pool-night.jpg', alt: 'Agafay Ecolodge — Soirée magique au bord de la piscine' },
      { src: '/PHOTO/new/atlas-peaks-1.jpg', alt: 'Agafay Ecolodge — Désert d’Agafay et montagnes de l’Atlas' },
      { src: '/PHOTO/new/exp-balloon-sunrise.jpg', alt: 'Agafay Ecolodge — Vol en montgolfière au lever du soleil' },
      { src: '/PHOTO/new/diner-sous-les-etoiles.jpg', alt: 'Agafay Ecolodge — Dîner sous les étoiles' },
      { src: '/PHOTO/new/royale-terrace-pool.jpg', alt: 'Agafay Ecolodge — Détente et piscine panoramique' },
    ];

    const hostEl = slidersWrap.parentElement || slidersWrap;
    hostEl.style.position = 'relative';

    let mobWrap: HTMLDivElement | null = null;
    let mobImg: HTMLImageElement | null = null;
    let mobBars: HTMLDivElement[] = [];
    let mobTimer: number | null = null;
    let currentIdx = 0;
    let inView = false;

    const stopTimer = () => {
      if (mobTimer !== null) {
        window.clearInterval(mobTimer);
        mobTimer = null;
      }
    };

    const showSlide = (idx: number) => {
      const safe = ((idx % STORY_PHOTOS.length) + STORY_PHOTOS.length) % STORY_PHOTOS.length;
      currentIdx = safe;
      if (mobImg) {
        mobImg.style.opacity = '0.25';
        mobImg.src = STORY_PHOTOS[safe].src;
        mobImg.alt = STORY_PHOTOS[safe].alt;
        requestAnimationFrame(() => {
          if (mobImg) mobImg.style.opacity = '1';
        });
      }
      mobBars.forEach((bar, i) => {
        bar.style.transition = 'none';
        bar.style.transformOrigin = '0% 50%';
        bar.style.transform = i < safe ? 'scaleX(1)' : 'scaleX(0)';
        if (i === safe) {
          void bar.offsetWidth;
          bar.style.transition = 'transform 4.5s linear';
          bar.style.transform = 'scaleX(1)';
        }
      });
    };

    const startTimer = () => {
      stopTimer();
      if (!inView || !mobWrap) return;
      mobTimer = window.setInterval(() => {
        if (!inView || !mobWrap) return;
        showSlide(currentIdx + 1);
      }, 4500);
    };

    const setLegacyDisplay = (hide: boolean) => {
      slidersWrap.style.display = hide ? 'none' : '';
    };

    const mountMobile = () => {
      if (mobWrap) return;
      setLegacyDisplay(true);

      mobWrap = document.createElement('div');
      mobWrap.className = 'agf-mob-story';
      mobWrap.style.cssText = 'position:relative;width:100%;padding:0 58px;box-sizing:border-box;margin:0 auto;';

      const frame = document.createElement('div');
      frame.style.cssText =
        'position:relative;width:100%;aspect-ratio:9/15;border-radius:4px;overflow:hidden;background:#1a1e22;';

      mobImg = document.createElement('img');
      mobImg.src = STORY_PHOTOS[0].src;
      mobImg.alt = STORY_PHOTOS[0].alt;
      mobImg.decoding = 'async';
      mobImg.style.cssText =
        'width:100%;height:100%;object-fit:cover;display:block;transition:opacity 0.35s ease;';
      frame.appendChild(mobImg);
      mobWrap.appendChild(frame);

      const makeBtn = (side: 'left' | 'right', char: string, label: string, dir: 1 | -1) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.setAttribute('aria-label', label);
        btn.innerHTML = char;
        btn.style.cssText = [
          'position:absolute',
          'top:46%',
          'transform:translateY(-50%)',
          `${side}:10px`,
          'z-index:60',
          'width:38px',
          'height:38px',
          'border-radius:9999px',
          'background:rgba(24,24,24,0.68)',
          'border:1.5px solid rgba(255,255,255,0.85)',
          'color:#ffffff',
          'font-size:24px',
          'line-height:1',
          'padding:0 0 2px',
          'display:inline-flex',
          'align-items:center',
          'justify-content:center',
          'cursor:pointer',
          'box-shadow:0 4px 14px rgba(0,0,0,0.3)',
        ].join(';');
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          showSlide(currentIdx + dir);
          startTimer();
        });
        return btn;
      };

      mobWrap.appendChild(makeBtn('left', '&#8249;', 'Photo précédente', -1));
      mobWrap.appendChild(makeBtn('right', '&#8250;', 'Photo suivante', 1));

      const dotsRow = document.createElement('div');
      dotsRow.style.cssText = 'display:flex;gap:6px;margin-top:14px;';
      mobBars = STORY_PHOTOS.map((_, i) => {
        const track = document.createElement('div');
        track.style.cssText =
          'flex:1;height:2px;background:rgba(255,255,255,0.28);border-radius:2px;overflow:hidden;cursor:pointer;';
        const fill = document.createElement('div');
        fill.style.cssText = 'width:100%;height:100%;background:#ffffff;transform:scaleX(0);transform-origin:0% 50%;';
        track.appendChild(fill);
        track.addEventListener('click', () => {
          showSlide(i);
          startTimer();
        });
        dotsRow.appendChild(track);
        return fill;
      });
      mobWrap.appendChild(dotsRow);

      slidersWrap.insertAdjacentElement('afterend', mobWrap);
      showSlide(currentIdx);
    };

    const unmountMobile = () => {
      stopTimer();
      if (mobWrap) {
        mobWrap.remove();
        mobWrap = null;
        mobImg = null;
        mobBars = [];
      }
      setLegacyDisplay(false);
    };

    const syncMode = () => {
      if (window.innerWidth <= 767) mountMobile();
      else unmountMobile();
    };

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
        if (inView && mobWrap) {
          showSlide(currentIdx);
          startTimer();
        } else {
          stopTimer();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(section);

    syncMode();
    window.addEventListener('resize', syncMode);

    return () => {
      io.disconnect();
      window.removeEventListener('resize', syncMode);
      unmountMobile();
    };
  }, [bodyHtml]);

  useEffect(() => {
    // Suppress benign HTMLMediaElement play()/pause() AbortError rejections from legacy autoplay-onscroll
    const handleUnhandledRejection = (e: PromiseRejectionEvent) => {
      const reason = e.reason;
      if (
        reason &&
        (reason.name === 'AbortError' ||
          String(reason.message || reason).includes('play() request was interrupted'))
      ) {
        e.preventDefault();
      }
    };
    window.addEventListener('unhandledrejection', handleUnhandledRejection);

    // Always restart at top of page on browser refresh (unless deep-linked with a #hash like #agf-booking)
    try {
      if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
      }
      if (!window.location.hash) {
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      }
    } catch {
      // ignore
    }

    // Sync html lang & body classes for exact theme behavior (preserve gallery lock classes)
    document.documentElement.lang = lang || 'fr-FR';
    document.body.dataset.site = 'agafay';
    const hasGalleryRoot = Boolean(document.getElementById('sb-gallery-root'));
    const keepBooting = document.body.classList.contains('sb-booting');
    document.body.className = bodyClass || 'agafay-theme';
    if (hasGalleryRoot) {
      document.body.classList.add('sb-gallery-lock');
      if (keepBooting) document.body.classList.add('sb-booting');
    }

    const loadedScripts: HTMLScriptElement[] = [];

    function loadScript(src: string): Promise<void> {
      return new Promise((resolve) => {
        const existing = document.querySelector(`script[src="${src}"]`);
        if (existing) {
          resolve();
          return;
        }
        const s = document.createElement('script');
        s.src = src;
        s.async = false;
        s.onload = () => resolve();
        s.onerror = () => resolve();
        document.body.appendChild(s);
        loadedScripts.push(s);
      });
    }

    (async () => {
      // Load booking modal handler in parallel with theme bundle
      const bookingPromise = loadScript('/assets/js/agafay-booking.js');
      await loadScript('/assets/js/vendor.min.js');
      await loadScript('/assets/js/app.min.js?v=agafay3');
      await bookingPromise;
      if (hasReserveWidget) {
        await loadScript('/assets/js/reserve-agafay.js');
      }
    })();

    // Wire contact form (on /contact) to /api/contact/
    const handleContactSubmit = async (e: Event) => {
      const form = e.target as HTMLFormElement | null;
      if (!form || form.id === 'abm-form' || form.id === 'guestForm') return;
      if (
        form.id === 'agafay-contact-form' ||
        form.classList.contains('agf-contact-form') ||
        (/^\/(?:(?:en|es|de|it)\/)?contact\b/.test(window.location.pathname) && form.querySelector('textarea'))
      ) {
        e.preventDefault();
        const fd = new FormData(form);
        const curLang = (document.documentElement.lang || 'fr').slice(0, 2).toLowerCase();
        const feedbackCopy: Record<string, { ok: string; err: string }> = {
          fr: { ok: 'Merci ! Votre message a bien été envoyé à notre équipe.', err: 'Erreur lors de l’envoi du message. Veuillez réessayer.' },
          en: { ok: 'Thank you! Your message has been sent to our team.', err: 'An error occurred while sending your message. Please try again.' },
          es: { ok: '¡Gracias! Su mensaje ha sido enviado a nuestro equipo.', err: 'Error al enviar el mensaje. Por favor inténtelo de nuevo.' },
          de: { ok: 'Vielen Dank! Ihre Nachricht wurde an unser Team gesendet.', err: 'Fehler beim Senden der Nachricht. Bitte versuchen Sie es erneut.' },
        };
        const fb = feedbackCopy[curLang] || feedbackCopy.fr;
        const payload = {
          name: String(fd.get('name') || fd.get('nom') || fd.get('your-name') || '').trim(),
          email: String(fd.get('email') || fd.get('your-email') || '').trim(),
          phone: String(fd.get('phone') || fd.get('tel') || fd.get('telephone') || '').trim(),
          subject: String(fd.get('subject') || fd.get('sujet') || 'Contact site web').trim(),
          message: String(fd.get('message') || fd.get('your-message') || '').trim(),
          lang: curLang,
        };
        if (!payload.name || !payload.email || !payload.message) return;
        const btn = form.querySelector('button[type="submit"]') as HTMLButtonElement | null;
        if (btn) btn.disabled = true;
        try {
          const resp = await fetch('/api/contact/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
          const data = await resp.json();
          if (!resp.ok) throw new Error(data.error || 'Error');
          let msgEl = form.querySelector('.agf-contact-feedback') as HTMLElement | null;
          if (!msgEl) {
            msgEl = document.createElement('p');
            msgEl.className = 'agf-contact-feedback';
            msgEl.style.cssText =
              'margin-top:12px;padding:12px 16px;background:#eef5ee;color:#1f4d2e;border-radius:8px;font-size:14px;';
            form.appendChild(msgEl);
          }
          msgEl.textContent = fb.ok;
          form.reset();
        } catch {
          alert(fb.err);
        } finally {
          if (btn) btn.disabled = false;
        }
      }
    };

    document.addEventListener('submit', handleContactSubmit, true);

    // Delegated filter handlers (work reliably across direct load, Next.js & Taxi.js navigation)
    const handleFilterClick = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const lodgeBtn = target.closest('#lodge-filters button[data-filter]') as HTMLButtonElement | null;
      if (lodgeBtn) {
        const filter = lodgeBtn.getAttribute('data-filter') || 'all';
        const btns = document.querySelectorAll<HTMLButtonElement>('#lodge-filters button[data-filter]');
        const cards = document.querySelectorAll<HTMLElement>('#lodge-grid article');
        btns.forEach((x) => {
          x.classList.remove('is-active');
          x.style.background = '';
          x.style.color = '';
        });
        lodgeBtn.classList.add('is-active');
        cards.forEach((c) => {
          c.style.display = filter === 'all' || c.getAttribute('data-cat') === filter ? '' : 'none';
        });
        return;
      }

      const faqBtn = target.closest('#agfFaqTabs button[data-f]') as HTMLButtonElement | null;
      if (faqBtn) {
        const filter = faqBtn.getAttribute('data-f') || 'all';
        const btns = document.querySelectorAll<HTMLButtonElement>('#agfFaqTabs button[data-f]');
        const items = document.querySelectorAll<HTMLElement>('#agfFaqList .agf-faq-item');
        btns.forEach((x) => x.classList.remove('is-on'));
        faqBtn.classList.add('is-on');
        items.forEach((it) => {
          it.style.display = filter === 'all' || it.getAttribute('data-fcat') === filter ? 'block' : 'none';
        });
      }
    };

    document.addEventListener('click', handleFilterClick);

    const cleanups: Array<() => void> = [];

    // Tidescape exact scroll-linked sticky stack + image zoom-out + H2 reveal on /lodges/
    let activeTsCleanup: (() => void) | null = null;
    const initTidescapeLodges = () => {
      if (activeTsCleanup) {
        activeTsCleanup();
        activeTsCleanup = null;
      }
      const tsRoot = document.querySelector<HTMLElement>('.ts-lodges');
      if (!tsRoot) return;

      const localCleanups: Array<() => void> = [];
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // Unlock position:sticky (theme.css sets html { overflow-x: hidden } which breaks sticky in Chrome!)
      const prevHtmlOverflowX = document.documentElement.style.overflowX;
      const prevBodyOverflowX = document.body.style.overflowX;
      document.documentElement.style.overflowX = 'clip';
      document.body.style.overflowX = 'clip';
      localCleanups.push(() => {
        document.documentElement.style.overflowX = prevHtmlOverflowX;
        document.body.style.overflowX = prevBodyOverflowX;
      });

      // 1. Hero appear animation (exact Tidescape: opacity 0, x: 1px -> opacity 1, x: 0, 0.4s)
      const heroHead = tsRoot.querySelector<HTMLElement>('.ts-hero-head');
      if (heroHead) {
        requestAnimationFrame(() => heroHead.classList.add('is-appeared'));
      }

      // 2. Section H2 Title ("Où chaque détail est pensé pour vous") exact Tidescape onInView (threshold 0.5, opacity 0 -> 1, 0.4s)
      const statementH2 = tsRoot.querySelector<HTMLElement>('.ts-statement-h2');
      if (statementH2) {
        if (reducedMotion) {
          statementH2.classList.add('is-inview');
        } else {
          const h2Observer = new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  entry.target.classList.add('is-inview');
                  h2Observer.unobserve(entry.target);
                }
              });
            },
            { threshold: 0.5 }
          );
          h2Observer.observe(statementH2);
          localCleanups.push(() => h2Observer.disconnect());
        }
      }

      // 3. Service Image onInView zoom-out (exact Tidescape: scale 1.4 -> scale 1.0)
      const mediaEls = Array.from(tsRoot.querySelectorAll<HTMLElement>('.ts-card-media'));
      if (reducedMotion) {
        mediaEls.forEach((el) => el.classList.add('is-inview'));
      } else {
        const imgObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-inview');
                imgObserver.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.15 }
        );
        mediaEls.forEach((el) => imgObserver.observe(el));
        localCleanups.push(() => imgObserver.disconnect());
      }

      // 4. Sticky Service Card stack scroll-driven spring (exact Tidescape:
      //    each card stays sticky at top and scales 1 -> 0.5 & opacity 1 -> 0 as the NEXT card scrolls over it;
      //    spring stiffness: 500, damping: 60, mass: 1; disabled on mobile <= 767px)
      if (!reducedMotion) {
        const allCards = Array.from(tsRoot.querySelectorAll<HTMLElement>('#lodge-grid .ts-card'));
        const springState = allCards.map(() => ({ p: 0, v: 0 }));

        // 5. Tidescape "Ready to experience" 4-corner photo spread + center title bloom
        const ctaWrap = tsRoot.querySelector<HTMLElement>('.ts-cta-scroll-wrap');
        const ctaCenter = tsRoot.querySelector<HTMLElement>('.ts-cta-center');
        const ctaImgs = [
          tsRoot.querySelector<HTMLElement>('.ts-cta-img-tl'),
          tsRoot.querySelector<HTMLElement>('.ts-cta-img-tr'),
          tsRoot.querySelector<HTMLElement>('.ts-cta-img-bl'),
          tsRoot.querySelector<HTMLElement>('.ts-cta-img-br'),
        ];
        const ctaSpring = { p: 0, v: 0 };

        const STIFFNESS = 500;
        const DAMPING = 60;
        let rafId = 0;
        let lastTime = performance.now();

        const tick = (now: number) => {
          const dt = Math.min(0.032, Math.max(0.001, (now - lastTime) / 1000));
          lastTime = now;

          const vw = window.innerWidth || 1200;
          const isMobile = vw <= 767;
          const isTablet = vw > 767 && vw <= 1199;
          const vh = window.innerHeight || 800;
          const stickyTop = 84;
          const visibleCards = allCards.filter((c) => c.style.display !== 'none');
          let needsMoreFrames = false;

          allCards.forEach((card, idx) => {
            if (isMobile || card.style.display === 'none') {
              card.style.transform = '';
              card.style.opacity = '';
              card.style.zIndex = '';
              springState[idx].p = 0;
              springState[idx].v = 0;
              return;
            }

            const visIdx = visibleCards.indexOf(card);
            const nextCard = visibleCards[visIdx + 1];
            card.style.zIndex = String(visIdx + 1);

            let targetP = 0;
            if (nextCard) {
              const nextTop = nextCard.getBoundingClientRect().top;
              const span = Math.max(1, vh - stickyTop);
              targetP = Math.max(0, Math.min(1, (vh - nextTop) / span));
            }

            const st = springState[idx];
            const force = -STIFFNESS * (st.p - targetP) - DAMPING * st.v;
            st.v += force * dt;
            st.p += st.v * dt;
            if (Math.abs(st.p - targetP) < 0.0005 && Math.abs(st.v) < 0.0005) {
              st.p = targetP;
              st.v = 0;
            } else {
              needsMoreFrames = true;
            }

            const clampedP = Math.max(0, Math.min(1, st.p));
            const scale = 1 - 0.5 * clampedP;
            const opacity = 1 - clampedP;
            card.style.transform = clampedP > 0.0005 ? `scale(${scale.toFixed(4)})` : 'none';
            card.style.opacity = clampedP > 0.0005 ? opacity.toFixed(4) : '1';
          });

          if (ctaWrap && ctaCenter) {
            if (isMobile) {
              ctaCenter.style.transform = '';
              ctaCenter.style.opacity = '';
              ctaImgs.forEach((im) => {
                if (im) im.style.transform = '';
              });
              ctaSpring.p = 1;
              ctaSpring.v = 0;
            } else {
              const rect = ctaWrap.getBoundingClientRect();
              const scrollable = Math.max(1, rect.height - vh);
              const rawP = (-rect.top) / (scrollable * 0.65);
              const targetCtaP = Math.max(0, Math.min(1, rawP));

              const force = -STIFFNESS * (ctaSpring.p - targetCtaP) - DAMPING * ctaSpring.v;
              ctaSpring.v += force * dt;
              ctaSpring.p += ctaSpring.v * dt;
              if (Math.abs(ctaSpring.p - targetCtaP) < 0.0005 && Math.abs(ctaSpring.v) < 0.0005) {
                ctaSpring.p = targetCtaP;
                ctaSpring.v = 0;
              } else {
                needsMoreFrames = true;
              }

              const p = Math.max(0, Math.min(1, ctaSpring.p));
              const inv = 1 - p;

              const offsets: Array<[number, number]> = isTablet
                ? [
                    [200, 130],
                    [-185, 180],
                    [160, -170],
                    [-160, -170],
                  ]
                : [
                    [480, 130],
                    [-485, 190],
                    [430, -340],
                    [-430, -340],
                  ];

              ctaImgs.forEach((im, i) => {
                if (!im) return;
                const [ox, oy] = offsets[i];
                im.style.transform = `translate3d(${(ox * inv).toFixed(2)}px, ${(oy * inv).toFixed(2)}px, 0)`;
              });

              ctaCenter.style.opacity = p.toFixed(4);
              ctaCenter.style.transform = `translate3d(0, ${(140 * inv).toFixed(2)}px, 0) scale(${p.toFixed(4)})`;
            }
          }

          if (needsMoreFrames) {
            rafId = window.requestAnimationFrame(tick);
          } else {
            rafId = 0;
          }
        };

        const wakeTick = () => {
          if (!rafId) {
            lastTime = performance.now();
            rafId = window.requestAnimationFrame(tick);
          }
        };

        wakeTick();
        window.addEventListener('scroll', wakeTick, { passive: true });
        window.addEventListener('resize', wakeTick, { passive: true });
        document.addEventListener('click', wakeTick);
        localCleanups.push(() => {
          if (rafId) window.cancelAnimationFrame(rafId);
          window.removeEventListener('scroll', wakeTick);
          window.removeEventListener('resize', wakeTick);
          document.removeEventListener('click', wakeTick);
        });
      }

      activeTsCleanup = () => localCleanups.forEach((fn) => fn());
    };

    initTidescapeLodges();
    let lastTsRoot = document.querySelector('.ts-lodges');
    cleanups.push(() => {
      if (activeTsCleanup) activeTsCleanup();
    });

    // Hotel Garden Open Kitchen exact dual-curtain wipe + line-reveal animations on /restaurant/
    let activeHgCleanup: (() => void) | null = null;
    const initHotelGardenDine = () => {
      if (activeHgCleanup) {
        activeHgCleanup();
        activeHgCleanup = null;
      }
      const hgRoot = document.querySelector<HTMLElement>('.hg-dine');
      if (!hgRoot) return;

      const localCleanups: Array<() => void> = [];
      const timers: number[] = [];
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const hero = hgRoot.querySelector<HTMLElement>('.hg-main');
      const curtains = Array.from(hgRoot.querySelectorAll<HTMLElement>('.hg-curtain'));
      const reveals = Array.from(
        hgRoot.querySelectorAll<HTMLElement>('.hg-title, .hg-feature, .hg-info, .hg-menu-text')
      );

      if (reducedMotion) {
        if (hero) hero.classList.add('hg-is-shown');
        curtains.forEach((el) => el.classList.add('visible', 'show'));
        reveals.forEach((el) => el.classList.add('hg-is-shown'));
      } else {
        // 1. Hero immediate staggered line reveal + watermark fade
        if (hero) {
          requestAnimationFrame(() => hero.classList.add('hg-is-shown'));
        }

        // 2. Two-stage horizontal curtain wipe (.visible -> +520ms .show)
        const curtainObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              const el = entry.target as HTMLElement;
              el.classList.add('visible');
              const t = window.setTimeout(() => {
                el.classList.add('show');
              }, 520);
              timers.push(t);
              curtainObserver.unobserve(el);
            });
          },
          { threshold: 0.16 }
        );
        curtains.forEach((el) => curtainObserver.observe(el));
        localCleanups.push(() => curtainObserver.disconnect());

        // 3. Editorial line-by-line & feature box scroll reveals
        const revealObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              entry.target.classList.add('hg-is-shown');
              revealObserver.unobserve(entry.target);
            });
          },
          { threshold: 0.18 }
        );
        reveals.forEach((el) => revealObserver.observe(el));
        localCleanups.push(() => revealObserver.disconnect());
      }

      localCleanups.push(() => timers.forEach((t) => window.clearTimeout(t)));
      activeHgCleanup = () => localCleanups.forEach((fn) => fn());
    };

    initHotelGardenDine();
    let lastHgRoot = document.querySelector('.hg-dine');
    cleanups.push(() => {
      if (activeHgCleanup) activeHgCleanup();
    });

    // React Bits <ScrollReveal /> exact scrub word-blur-fade-rotation reveal on [data-scroll-reveal]
    let activeSrCleanup: (() => void) | null = null;
    const initScrollReveal = () => {
      if (activeSrCleanup) {
        activeSrCleanup();
        activeSrCleanup = null;
      }
      const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-scroll-reveal]'));
      if (!targets.length) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const SCRUB_SPAN = 0.5;
      const STAGGER = 0.05;
      const BASE_OPACITY = 0.1;
      const BASE_ROTATION = 3;
      const BLUR_STRENGTH = 4;
      const clamp01 = (v: number) => Math.min(Math.max(v, 0), 1);

      const instances = targets.map((el) => {
        if (!el.dataset.srSplit) {
          el.dataset.srSplit = '1';
          const paragraphs = Array.from(el.querySelectorAll('p'));
          const containers = paragraphs.length ? paragraphs : [el];
          containers.forEach((p) => {
            const rawText = p.textContent || '';
            p.textContent = '';
            const frag = document.createDocumentFragment();
            rawText.split(/(\s+)/).forEach((tok) => {
              if (!tok) return;
              if (tok.trim() === '') {
                frag.appendChild(document.createTextNode(tok));
              } else {
                const w = document.createElement('span');
                w.className = 'scroll-reveal-word';
                const piece = document.createElement('span');
                piece.className = 'scroll-reveal-piece';
                piece.textContent = tok;
                w.appendChild(piece);
                frag.appendChild(w);
              }
            });
            p.appendChild(frag);
          });
        }

        const pieces = Array.from(el.querySelectorAll<HTMLElement>('.scroll-reveal-piece'));
        pieces.forEach((piece) => {
          piece.style.willChange = pieces.length > 80 ? '' : 'opacity, filter';
        });
        el.style.transformOrigin = '0% 50%';
        const last = pieces.map(() => -1);
        const total = SCRUB_SPAN + Math.max(0, pieces.length - 1) * STAGGER;
        return { el, pieces, last, total };
      });

      let rafId = 0;
      const renderAll = () => {
        rafId = 0;
        const vh = window.innerHeight || document.documentElement.clientHeight;
        // Batch all layout reads before any style writes to avoid forced reflow
        const measurements = instances.map((inst) => ({
          inst,
          rect: inst.el.getBoundingClientRect(),
          elH: Math.max(1, inst.el.offsetHeight),
        }));
        measurements.forEach(({ inst: { el, pieces, last, total }, rect, elH }) => {
          // Rotation scrub: start='top bottom' (rect.top = vh) -> end='bottom bottom' (rect.bottom = vh)
          const rotDenom = Math.max(1, elH);
          const rotP = clamp01((vh - rect.top) / rotDenom);
          const rot = BASE_ROTATION * (1 - rotP);
          el.style.transform = rot > 0.005 ? `rotate(${rot.toFixed(3)}deg)` : '';

          // Word reveal scrub: start='top bottom-=20%' -> end='bottom bottom'
          const startTop = vh - 0.2 * Math.min(elH, vh);
          const endTop = vh - elH;
          const wordDenom = Math.max(1, startTop - endTop);
          const wordP = clamp01((startTop - rect.top) / wordDenom);

          const at = wordP * total;
          pieces.forEach((piece, idx) => {
            const t = clamp01((at - idx * STAGGER) / SCRUB_SPAN);
            if (Math.abs(t - last[idx]) < 0.002) return;
            last[idx] = t;
            piece.style.opacity = t >= 1 ? '' : (BASE_OPACITY + (1 - BASE_OPACITY) * t).toFixed(3);
            piece.style.filter = t < 1 ? `blur(${(BLUR_STRENGTH * (1 - t)).toFixed(2)}px)` : '';
          });
        });
      };

      const scheduleRender = () => {
        if (!rafId) rafId = window.requestAnimationFrame(renderAll);
      };

      renderAll();
      window.addEventListener('scroll', scheduleRender, { passive: true });
      window.addEventListener('resize', scheduleRender, { passive: true });

      activeSrCleanup = () => {
        if (rafId) window.cancelAnimationFrame(rafId);
        window.removeEventListener('scroll', scheduleRender);
        window.removeEventListener('resize', scheduleRender);
      };
    };

    let lastSrEl = document.querySelector('[data-scroll-reveal]');
    let lastRrEl = document.querySelector('[data-reading-reveal]');
    let lastAnim1Sec = document.getElementById('agafay-anim1-showcase');
    let lastProcessRoot = document.querySelector('#process .process__map');
    const deferredInitTimer = window.setTimeout(() => {
      initScrollReveal();
      lastSrEl = document.querySelector('[data-scroll-reveal]');
      initReadingReveal();
      lastRrEl = document.querySelector('[data-reading-reveal]');
      initAnim1Showcase();
      lastAnim1Sec = document.getElementById('agafay-anim1-showcase');
      initProcessMap();
      lastProcessRoot = document.querySelector('#process .process__map');
    }, 0);
    cleanups.push(() => {
      window.clearTimeout(deferredInitTimer);
      if (activeSrCleanup) activeSrCleanup();
      if (activeRrCleanup) activeRrCleanup();
      if (activeAnim1Cleanup) activeAnim1Cleanup();
      if (activeProcessCleanup) activeProcessCleanup();
    });

    // ReadingTextReveal smooth word-by-word eye-level illumination on [data-reading-reveal]
    let activeRrCleanup: (() => void) | null = null;
    const initReadingReveal = () => {
      if (activeRrCleanup) {
        activeRrCleanup();
        activeRrCleanup = null;
      }
      const containers = Array.from(document.querySelectorAll<HTMLElement>('[data-reading-reveal]'));
      if (!containers.length) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const splitTextNodes = (root: HTMLElement): HTMLElement[] => {
        if (!root.dataset.rrSplit) {
          root.dataset.rrSplit = '1';
          const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
          const textNodes: Text[] = [];
          let n = walker.nextNode();
          while (n) {
            if (n.nodeValue && n.nodeValue.trim().length > 0) {
              textNodes.push(n as Text);
            }
            n = walker.nextNode();
          }
          textNodes.forEach((tn) => {
            const raw = tn.nodeValue || '';
            const frag = document.createDocumentFragment();
            raw.split(/(\s+)/).forEach((tok) => {
              if (!tok) return;
              if (tok.trim() === '') {
                frag.appendChild(document.createTextNode(tok));
              } else {
                const span = document.createElement('span');
                span.className = 'reading-reveal-word';
                span.style.transition = 'opacity 0.3s ease-out';
                span.style.opacity = '0.22';
                span.textContent = tok;
                frag.appendChild(span);
              }
            });
            tn.parentNode?.replaceChild(frag, tn);
          });
        }
        return Array.from(root.querySelectorAll<HTMLElement>('.reading-reveal-word'));
      };

      const blocks = containers.map((container) => {
        // If container has separate desktop/mobile wysiwyg children, track each independently
        const desktopMobile = Array.from(
          container.querySelectorAll<HTMLElement>(':scope > [data-desktop], :scope > [data-mobile]')
        );
        const wordGroups: HTMLElement[][] = desktopMobile.length
          ? desktopMobile.map((el) => splitTextNodes(el))
          : [splitTextNodes(container)];
        return { container, wordGroups, currentP: 0, targetP: 0 };
      });

      let rafId = 0;
      const tick = () => {
        let keepRunning = false;
        blocks.forEach((b) => {
          const diff = b.targetP - b.currentP;
          if (Math.abs(diff) > 0.001) {
            b.currentP += diff * 0.12;
            keepRunning = true;
          } else {
            b.currentP = b.targetP;
          }

          b.wordGroups.forEach((words) => {
            const count = Math.round(b.currentP * words.length);
            words.forEach((w, idx) => {
              const targetOp = idx < count ? '1' : '0.22';
              if (w.style.opacity !== targetOp) {
                w.style.opacity = targetOp;
              }
            });
          });
        });

        if (keepRunning) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          rafId = 0;
        }
      };

      const onScroll = () => {
        const vh = window.innerHeight || document.documentElement.clientHeight;
        const startY = vh * 0.86;
        const endY = vh * 0.34;
        blocks.forEach((b) => {
          const rect = b.container.getBoundingClientRect();
          const span = Math.max(1, startY - endY + rect.height);
          const progress = (startY - rect.top) / span;
          b.targetP = Math.max(0, Math.min(1, progress));
        });
        if (!rafId) rafId = window.requestAnimationFrame(tick);
      };

      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      onScroll();

      activeRrCleanup = () => {
        if (rafId) window.cancelAnimationFrame(rafId);
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      };
    };

    // ReadingTextReveal initialized in deferredInitTimer above

    // Mount WebGL2 <InkHeadline /> into hero titles (Home, Lodges, Restaurant, Expériences, À propos, Contact)
    let lastHeroTarget: HTMLElement | null = null;
    const mountHeroInk = () => {
      const homeHeadline = document.querySelector<HTMLElement>('section.hero-v1 .element.headline');
      const hgH1 = document.querySelector<HTMLElement>('.hg-main h1');
      const tsH1 = document.querySelector<HTMLElement>('.ts-hero-title');
      const target = homeHeadline || hgH1 || tsH1;

      if (target === lastHeroTarget) return;
      lastHeroTarget = target;
      if (!target) {
        setHeroInkSlot(null);
        return;
      }

      if (homeHeadline) {
        const h1 = homeHeadline.querySelector('h1');
        if (!h1) return;
        const text = h1.innerHTML
          .replace(/<br\s*\/?>/gi, '\n')
          .replace(/<[^>]+>/g, '')
          .replace(/[ \t]+\n/g, '\n')
          .replace(/\n[ \t]+/g, '\n')
          .trim();
        homeHeadline.style.position = 'relative';
        Array.from(homeHeadline.children).forEach((child) => {
          if (!(child as HTMLElement).classList.contains('ink-portal-host')) {
            (child as HTMLElement).style.visibility = 'hidden';
            (child as HTMLElement).style.pointerEvents = 'none';
            (child as HTMLElement).setAttribute('aria-hidden', 'true');
          }
        });
        let host = homeHeadline.querySelector<HTMLElement>('.ink-portal-host');
        if (!host) {
          host = document.createElement('div');
          host.className = 'ink-portal-host';
          homeHeadline.appendChild(host);
        }
        setHeroInkSlot({
          el: host,
          text,
          className: 'title --xlarge --text-center --na',
          italicAfterFirstLine: true,
          key: Date.now(),
        });
        return;
      }

      if (hgH1) {
        const lines = Array.from(hgH1.querySelectorAll('.hg-line'))
          .map((n) => (n.textContent || '').trim())
          .filter(Boolean);
        const text = lines.length ? lines.join('\n') : (hgH1.textContent || '').trim();
        const parent = hgH1.parentElement;
        if (!parent) return;
        parent.style.position = 'relative';
        hgH1.style.visibility = 'hidden';
        hgH1.style.pointerEvents = 'none';
        hgH1.setAttribute('aria-hidden', 'true');
        let host = parent.querySelector<HTMLElement>('.ink-portal-host');
        if (!host) {
          host = document.createElement('div');
          host.className = 'ink-portal-host';
          hgH1.insertAdjacentElement('afterend', host);
        }
        setHeroInkSlot({
          el: host,
          text,
          className: '--na',
          italicAfterFirstLine: false,
          key: Date.now(),
        });
        return;
      }

      if (tsH1) {
        const text = (tsH1.textContent || '').trim();
        const parent = tsH1.parentElement;
        if (!parent) return;
        parent.style.position = 'relative';
        tsH1.style.visibility = 'hidden';
        tsH1.style.pointerEvents = 'none';
        tsH1.setAttribute('aria-hidden', 'true');
        let host = parent.querySelector<HTMLElement>('.ink-portal-host');
        if (!host) {
          host = document.createElement('div');
          host.className = 'ink-portal-host';
          tsH1.insertAdjacentElement('afterend', host);
        }
        setHeroInkSlot({
          el: host,
          text,
          className: 'ts-hero-title --na',
          italicAfterFirstLine: false,
          key: Date.now(),
        });
      }
    };

    mountHeroInk();

    // Unified native-scroll sticky controller for #agafay-anim1-showcase (Option 1: zero lock, 100% smooth with Lenis)
    let activeAnim1Cleanup: (() => void) | null = null;
    const initAnim1Showcase = () => {
      if (activeAnim1Cleanup) {
        activeAnim1Cleanup();
        activeAnim1Cleanup = null;
      }
      const sec = document.getElementById('agafay-anim1-showcase');
      const frame = document.getElementById('agafay-anim1-frame') as HTMLIFrameElement | null;
      if (!sec || !frame) return;

      const localCleanups: Array<() => void> = [];
      let frameReady = false;
      let played = false;
      let inView = false;
      let lastProgress = -1;
      let rafId = 0;

      // Ensure html/body allow position:sticky to work natively
      const prevHtmlOx = document.documentElement.style.overflowX;
      const prevBodyOx = document.body.style.overflowX;
      document.documentElement.style.overflowX = 'clip';
      document.body.style.overflowX = 'clip';
      localCleanups.push(() => {
        document.documentElement.style.overflowX = prevHtmlOx;
        document.body.style.overflowX = prevBodyOx;
      });

      const loadIframeIfNeeded = () => {
        const targetSrc = frame.getAttribute('data-src');
        if (targetSrc && (!frame.getAttribute('src') || frame.getAttribute('src') === 'about:blank')) {
          frame.setAttribute('src', targetSrc);
        }
      };

      // On mobile (<= 767px), show native HTML text-only block with lightweight scroll-reveal
      if (window.innerWidth <= 767) {
        sec.style.height = 'auto';
        const items = Array.from(sec.querySelectorAll<HTMLElement>('.agf-m-reveal'));
        if (items.length) {
          const io = new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  entry.target.classList.add('is-in');
                  io.unobserve(entry.target);
                }
              });
            },
            { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
          );
          items.forEach((el) => io.observe(el));
          localCleanups.push(() => io.disconnect());
        }
        return;
      }

      // Defer iframe load until user scrolls near the showcase section (desktop)
      const preloadObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            loadIframeIfNeeded();
            preloadObserver.disconnect();
          }
        },
        { rootMargin: '600px 0px' }
      );
      preloadObserver.observe(sec);
      localCleanups.push(() => preloadObserver.disconnect());

      const tryPlay = () => {
        if (played || !frameReady || !inView || !frame.contentWindow) return;
        played = true;
        frame.contentWindow.postMessage({ type: 'anim1-play' }, '*');
      };

      // Start intro as soon as the top of the section enters view so the title is immediately visible
      const playObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            inView = true;
            loadIframeIfNeeded();
            tryPlay();
            playObserver.disconnect();
          }
        },
        { threshold: 0.02 }
      );
      playObserver.observe(sec);
      localCleanups.push(() => playObserver.disconnect());

      const isMobileViewport = () => window.innerWidth <= 820;

      const syncScrub = () => {
        rafId = 0;
        if (!frameReady || !frame.contentWindow) return;
        const rect = sec.getBoundingClientRect();
        const vh = document.documentElement.clientHeight || window.innerHeight;
        const scrollable = Math.max(1, rect.height - vh);
        const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
        const eps = isMobileViewport() ? 0.0018 : 0.0004;
        if (Math.abs(progress - lastProgress) < eps) return;
        lastProgress = progress;
        frame.contentWindow.postMessage({ type: 'anim1-scrub', progress }, '*');
      };

      const scheduleScrub = () => {
        if (!rafId) rafId = window.requestAnimationFrame(syncScrub);
      };

      const onFrameLoad = () => {
        if (frame.getAttribute('src') === 'about:blank') return;
        try {
          frame.contentWindow?.postMessage({ type: 'anim1-ping' }, '*');
        } catch {}
      };
      frame.addEventListener('load', onFrameLoad);
      localCleanups.push(() => frame.removeEventListener('load', onFrameLoad));

      const onMessage = (e: MessageEvent) => {
        if (!e.data || typeof e.data !== 'object') return;
        if (e.data.type === 'anim1-ready') {
          frameReady = true;
          const vh = document.documentElement.clientHeight || window.innerHeight;
          if (typeof e.data.scrollHeight === 'number' && e.data.scrollHeight > vh) {
            if (!isMobileViewport()) {
              sec.style.height = `${Math.round(e.data.scrollHeight)}px`;
            }
          }
          tryPlay();
          lastProgress = -1;
          scheduleScrub();
        } else if (e.data.type === 'anim1-mobile-height' && isMobileViewport()) {
          if (typeof e.data.height === 'number' && e.data.height > 200) {
            frame.style.height = `${Math.round(e.data.height)}px`;
            sec.style.height = 'auto';
          }
        }
      };

      window.addEventListener('message', onMessage);
      window.addEventListener('scroll', scheduleScrub, { passive: true });
      window.addEventListener('resize', scheduleScrub, { passive: true });

      localCleanups.push(() => {
        if (rafId) window.cancelAnimationFrame(rafId);
        window.removeEventListener('message', onMessage);
        window.removeEventListener('scroll', scheduleScrub);
        window.removeEventListener('resize', scheduleScrub);
      });

      activeAnim1Cleanup = () => localCleanups.forEach((fn) => fn());
    };

    // Anim1Showcase initialized in deferredInitTimer above

    // Winding SVG Process Map (#process) exact Catmull-Rom + scroll-scrubbed rider & trail
    let activeProcessCleanup: (() => void) | null = null;
    const initProcessMap = () => {
      if (activeProcessCleanup) {
        activeProcessCleanup();
        activeProcessCleanup = null;
      }
      const mapEl = document.querySelector<HTMLElement>('#process .process__map');
      const svgEl = mapEl?.querySelector<SVGSVGElement>('.process__line');
      const routeEl = svgEl?.querySelector<SVGPathElement>('.process__route');
      const trailEl = svgEl?.querySelector<SVGPathElement>('.process__trail');
      const riderEl = svgEl?.querySelector<SVGGElement>('.process__rider');
      if (!mapEl || !svgEl || !routeEl || !trailEl || !riderEl) return;

      const stepEls = Array.from(mapEl.querySelectorAll<HTMLElement>('.step'));
      const rawControlPoints: Array<[number, number] | number> = [
        [205,0],[228,66],[292,118],[372,162],[445,182],[520,172],[554,135],[530,98],[470,79],[412,92],[380,132],[372,190],[386,245],[406,290],
        0,
        [410,318],[394,352],[345,388],[298,428],[275,478],[292,528],[336,552],[430,552],[560,535],[680,536],[752,556],[838,548],[853,515],[834,482],[796,482],[777,515],[796,548],[884,562],[930,578],[960,600],
        1,
        [963,640],[952,684],[902,722],[800,755],[690,776],[590,798],[512,816],[462,846],[430,886],
        2,
        [421,940],[442,990],[500,1024],[570,1032],[642,1014],[705,992],[770,966],
        3,
        [796,930],[772,897],[730,888],[698,910],[688,958],[686,1012],[683,1062],[668,1092],[652,1118],[650,1170],
        4,
        [655,1235],[660,1330],
      ];
      const defaultSides: Array<'right' | 'left'> = ['right', 'right', 'left', 'right', 'left'];
      const points: Array<{ x: number; y: number }> = [];
      const milestonePointIdx: number[] = [];
      for (const entry of rawControlPoints) {
        if (typeof entry === 'number') {
          milestonePointIdx[entry] = points.length;
        } else {
          points.push({ x: entry[0], y: entry[1] });
        }
      }
      const maxY = Math.max(...points.map((p) => p.y));

      const buildCubicSegments = (pts: Array<{ x: number; y: number }>) => {
        const fmt = (p: { x: number; y: number }) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
        const segs: string[] = [];
        for (let i = 0; i < pts.length - 1; i++) {
          const p0 = pts[i - 1] ?? pts[i];
          const p1 = pts[i];
          const p2 = pts[i + 1];
          const p3 = pts[i + 2] ?? p2;
          const cp1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
          const cp2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
          segs.push(` C ${fmt(cp1)} ${fmt(cp2)} ${fmt(p2)}`);
        }
        return segs;
      };

      let totalLen = 1;
      let milestoneLens: number[] = [];
      let reachedIdx = -2;

      const layoutMap = () => {
        const width = mapEl.clientWidth;
        if (!width) return;
        const scale = width / 1400;
        const scaledPts = points.map((p) => ({ x: p.x * scale, y: p.y * scale }));
        const height = maxY * scale;
        mapEl.style.height = `${height}px`;
        svgEl.setAttribute('width', String(width));
        svgEl.setAttribute('height', String(height));

        const segs = buildCubicSegments(scaledPts);
        let dStr = `M ${scaledPts[0].x} ${scaledPts[0].y}`;
        milestoneLens = [];
        segs.forEach((seg, idx) => {
          dStr += seg;
          if (milestonePointIdx.includes(idx + 1)) {
            trailEl.setAttribute('d', dStr);
            milestoneLens.push(trailEl.getTotalLength());
          }
        });
        routeEl.setAttribute('d', dStr);
        trailEl.setAttribute('d', dStr);
        totalLen = Math.max(1, trailEl.getTotalLength());
        trailEl.style.strokeDasharray = `${totalLen}`;

        const samples: Array<{ x: number; y: number }> = [];
        for (let len = 0; len < totalLen; len += 5) {
          const pt = routeEl.getPointAtLength(len);
          samples.push({ x: pt.x, y: pt.y });
        }

        stepEls.forEach((stepEl, idx) => {
          const anchor = scaledPts[milestonePointIdx[idx]];
          if (!anchor) return;
          const applyPos = (side: 'right' | 'left', shift: number) => {
            stepEl.dataset.side = side;
            stepEl.style.top = `${anchor.y + shift}px`;
            stepEl.style.left = side === 'right' ? `${anchor.x}px` : '';
            stepEl.style.right = side === 'left' ? `${width - anchor.x}px` : '';
            stepEl.style.setProperty('--shift', `${shift}px`);
          };
          const measureBoxes = (side: 'right' | 'left') => {
            applyPos(side, 0);
            const stepRect = stepEl.getBoundingClientRect();
            const edgeX = side === 'right' ? stepRect.left : stepRect.right;
            const rects: DOMRect[] = [];
            for (const child of Array.from(stepEl.querySelectorAll(':scope > :not(.step__dot)'))) {
              const range = document.createRange();
              range.selectNodeContents(child);
              rects.push(...Array.from(range.getClientRects()));
            }
            rects.sort((a, b) => a.top - b.top);
            return rects.map((rc, ri) => ({
              left: rc.left - edgeX - 8,
              right: rc.right - edgeX + 8,
              top: (ri ? Math.min(rc.top, rects[ri - 1].bottom) : rc.top) - stepRect.top - 6,
              bottom: rc.bottom - stepRect.top + 6,
            }));
          };

          const prefSide = defaultSides[idx] || 'right';
          const stepH = stepEl.offsetHeight;
          let best: { side: 'right' | 'left'; shift: number; cost: number } = {
            side: prefSide,
            shift: 0,
            cost: Infinity,
          };
          const sides: Array<'right' | 'left'> = [prefSide, prefSide === 'right' ? 'left' : 'right'];
          for (const side of sides) {
            const boxes = measureBoxes(side);
            for (let frac = -0.7; frac <= 0.41; frac += 0.05) {
              const shift = Math.round(frac * stepH);
              const topOffset = anchor.y - 10 + shift;
              const absBoxes = boxes.map((bx) => ({
                left: anchor.x + bx.left,
                right: anchor.x + bx.right,
                top: topOffset + bx.top,
                bottom: topOffset + bx.bottom,
              }));
              if (absBoxes.some((bx) => bx.left < 0 || bx.right > width)) continue;
              const hits = samples.filter((pt) =>
                absBoxes.some((bx) => pt.x > bx.left && pt.x < bx.right && pt.y > bx.top && pt.y < bx.bottom)
              ).length;
              const cost = hits * 1000 + Math.abs(shift) + (side === prefSide ? 0 : 40);
              if (cost < best.cost) {
                best = { side, shift, cost };
              }
            }
          }
          applyPos(best.side, best.shift);
        });
      };

      const renderProgress = (p: number) => {
        const clamped = Math.max(0, Math.min(1, p));
        const len = totalLen * clamped;
        trailEl.style.strokeDashoffset = `${totalLen - len}`;
        const pt = trailEl.getPointAtLength(len);
        riderEl.setAttribute('transform', `translate(${pt.x} ${pt.y})`);
        const idxReached = milestoneLens.filter((ml) => len >= ml - 2).length - 1;
        if (idxReached !== reachedIdx) {
          reachedIdx = idxReached;
          stepEls.forEach((el, i) => el.classList.toggle('is-reached', i <= idxReached));
        }
      };

      const resetLayout = () => {
        mapEl.classList.remove('is-drawn', 'is-riding');
        mapEl.style.height = '';
        for (const el of stepEls) {
          el.style.top = '';
          el.style.left = '';
          el.style.right = '';
          el.style.removeProperty('--shift');
          el.classList.remove('is-reached');
        }
        reachedIdx = -2;
      };

      const wideMq = window.matchMedia('(min-width: 900px)');
      const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
      let localModeCleanup: (() => void) | null = null;

      const setupMode = () => {
        if (localModeCleanup) {
          localModeCleanup();
          localModeCleanup = null;
        }
        if (!wideMq.matches) {
          resetLayout();
          return;
        }

        const cleanMode: Array<() => void> = [];
        mapEl.classList.add('is-drawn');
        layoutMap();
        let lastWidth = mapEl.clientWidth;

        if (reducedMq.matches) {
          renderProgress(1);
          riderEl.style.display = 'none';
          const ro = new ResizeObserver(() => {
            if (mapEl.clientWidth !== lastWidth) {
              lastWidth = mapEl.clientWidth;
              layoutMap();
              renderProgress(1);
            }
          });
          ro.observe(mapEl);
          cleanMode.push(() => {
            ro.disconnect();
            riderEl.style.display = '';
            resetLayout();
          });
          localModeCleanup = () => cleanMode.forEach((fn) => fn());
          return;
        }

        mapEl.classList.add('is-riding');
        let currentP = 0;
        let targetP = 0;
        let rafId = 0;
        let lastTime = performance.now();

        const computeTarget = () => {
          const rect = mapEl.getBoundingClientRect();
          const vh = window.innerHeight || document.documentElement.clientHeight;
          const startTop = vh * 0.65;
          const endTop = vh * 0.70 - rect.height;
          const denom = Math.max(1, startTop - endTop);
          targetP = Math.max(0, Math.min(1, (startTop - rect.top) / denom));
        };

        const tick = (now: number) => {
          const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
          lastTime = now;
          const diff = targetP - currentP;
          if (Math.abs(diff) > 0.0005) {
            currentP += diff * (1 - Math.exp(-dt * 8));
            renderProgress(currentP);
            rafId = window.requestAnimationFrame(tick);
          } else {
            currentP = targetP;
            renderProgress(currentP);
            rafId = 0;
          }
        };

        const onScroll = () => {
          computeTarget();
          if (!rafId) {
            lastTime = performance.now();
            rafId = window.requestAnimationFrame(tick);
          }
        };

        computeTarget();
        currentP = targetP;
        renderProgress(currentP);

        const ro = new ResizeObserver(() => {
          if (mapEl.clientWidth !== lastWidth) {
            lastWidth = mapEl.clientWidth;
            layoutMap();
            computeTarget();
            renderProgress(currentP);
          }
        });
        ro.observe(mapEl);
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });

        cleanMode.push(() => {
          if (rafId) window.cancelAnimationFrame(rafId);
          ro.disconnect();
          window.removeEventListener('scroll', onScroll);
          window.removeEventListener('resize', onScroll);
          resetLayout();
        });
        localModeCleanup = () => cleanMode.forEach((fn) => fn());
      };

      setupMode();
      wideMq.addEventListener('change', setupMode);
      reducedMq.addEventListener('change', setupMode);

      activeProcessCleanup = () => {
        if (localModeCleanup) localModeCleanup();
        wideMq.removeEventListener('change', setupMode);
        reducedMq.removeEventListener('change', setupMode);
      };
    };

    let activeDragCleanup: (() => void) | null = null;
    const initDraggableCarouselEnhancer = () => {
      if (activeDragCleanup) {
        activeDragCleanup();
        activeDragCleanup = null;
      }
      const dragRoot = document.querySelector<HTMLElement>('.carousel-draggable-v1 .draggable, .draggable');
      if (!dragRoot) return;
      if (!dragRoot.style.position) dragRoot.style.position = 'relative';

      let prevBtn = dragRoot.querySelector<HTMLButtonElement>('.agf-drag-arrow--prev');
      let nextBtn = dragRoot.querySelector<HTMLButtonElement>('.agf-drag-arrow--next');
      if (!prevBtn) {
        prevBtn = document.createElement('button');
        prevBtn.type = 'button';
        prevBtn.className = 'agf-drag-arrow agf-drag-arrow--prev';
        prevBtn.setAttribute('aria-label', 'Previous');
        prevBtn.innerHTML = '&#8592;';
        dragRoot.appendChild(prevBtn);
      }
      if (!nextBtn) {
        nextBtn = document.createElement('button');
        nextBtn.type = 'button';
        nextBtn.className = 'agf-drag-arrow agf-drag-arrow--next';
        nextBtn.setAttribute('aria-label', 'Next');
        nextBtn.innerHTML = '&#8594;';
        dragRoot.appendChild(nextBtn);
      }

      let currentIdx = 0;
      let paused = false;

      const getDots = () =>
        Array.from(dragRoot.querySelectorAll<HTMLElement>('.draggable__dots > *'));

      const step = (delta: number) => {
        const inner = dragRoot.querySelector<HTMLElement>('.draggable__inner');
        if (window.innerWidth <= 820 && inner && inner.scrollWidth > inner.clientWidth + 10) {
          const card = inner.querySelector<HTMLElement>('.draggable__item');
          const dist = (card?.offsetWidth || inner.clientWidth * 0.8) + 16;
          inner.scrollBy({ left: delta * dist, behavior: 'smooth' });
          return;
        }
        const dots = getDots();
        if (dots.length < 2) return;
        const foundIdx = dots.findIndex((d) =>
          /(^|\s)(--active|is-active|active)(\s|$)/i.test(d.className)
        );
        const baseIdx = foundIdx >= 0 ? foundIdx : currentIdx;
        const nextIdx = (baseIdx + delta + dots.length) % dots.length;
        currentIdx = nextIdx;
        dots[nextIdx].click();
      };

      const onPrev = (e: MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        step(-1);
      };
      const onNext = (e: MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        step(1);
      };
      const onEnter = () => { paused = true; };
      const onLeave = () => { paused = false; };

      prevBtn.addEventListener('click', onPrev);
      nextBtn.addEventListener('click', onNext);
      dragRoot.addEventListener('mouseenter', onEnter);
      dragRoot.addEventListener('mouseleave', onLeave);
      dragRoot.addEventListener('touchstart', onEnter, { passive: true });

      const timer = window.setInterval(() => {
        if (!paused && document.visibilityState === 'visible') {
          step(1);
        }
      }, 4500);

      activeDragCleanup = () => {
        window.clearInterval(timer);
        prevBtn?.removeEventListener('click', onPrev);
        nextBtn?.removeEventListener('click', onNext);
        dragRoot.removeEventListener('mouseenter', onEnter);
        dragRoot.removeEventListener('mouseleave', onLeave);
        dragRoot.removeEventListener('touchstart', onEnter);
      };
    };

    const syncLodgeDetailSlot = () => {
      const path = window.location.pathname.toLowerCase();
      const matched = LODGE_DETAIL_SLUGS.find((s) => path.includes(`/lodges/${s}`));
      const mainEl = document.querySelector<HTMLElement>('main#main');
      if (!matched || !mainEl) {
        setLodgeDetailSlot(null);
        return;
      }
      let mount = mainEl.querySelector<HTMLElement>('#agafay-lodge-detail-slot');
      if (!mount) {
        mainEl.innerHTML = '';
        mount = document.createElement('div');
        mount.id = 'agafay-lodge-detail-slot';
        mainEl.appendChild(mount);
      }
      setLodgeDetailSlot((prev) =>
        prev && prev.el === mount && prev.slug === matched ? prev : { el: mount!, slug: matched }
      );
    };

    initDraggableCarouselEnhancer();
    syncLodgeDetailSlot();

    // Single debounced MutationObserver for Taxi.js DOM swaps (replaces 5 separate observers)
    let domSyncRaf = 0;
    const syncAllOnDomChange = () => {
      if (domSyncRaf) return;
      domSyncRaf = window.requestAnimationFrame(() => {
        domSyncRaf = 0;
        const currTs = document.querySelector('.ts-lodges');
        if (currTs !== lastTsRoot) {
          lastTsRoot = currTs;
          initTidescapeLodges();
        }
        const currHg = document.querySelector('.hg-dine');
        if (currHg !== lastHgRoot) {
          lastHgRoot = currHg;
          initHotelGardenDine();
        }
        const currSr = document.querySelector('[data-scroll-reveal]');
        if (currSr !== lastSrEl) {
          lastSrEl = currSr;
          initScrollReveal();
        }
        const currRr = document.querySelector('[data-reading-reveal]');
        if (currRr !== lastRrEl) {
          lastRrEl = currRr;
          initReadingReveal();
        }
        const currAnim1 = document.getElementById('agafay-anim1-showcase');
        if (currAnim1 !== lastAnim1Sec) {
          lastAnim1Sec = currAnim1;
          initAnim1Showcase();
        }
        const currProcess = document.querySelector('#process .process__map');
        if (currProcess !== lastProcessRoot) {
          lastProcessRoot = currProcess;
          initProcessMap();
        }
        const currDrag = document.querySelector('.draggable');
        if (currDrag !== lastDragRoot) {
          lastDragRoot = currDrag;
          initDraggableCarouselEnhancer();
        }
        syncLodgeDetailSlot();
        const currModernHero = document.getElementById('agafay-modern-hero-slot');
        if (currModernHero !== lastModernHeroSlot) {
          lastModernHeroSlot = currModernHero;
          setModernHeroSlot(currModernHero);
        }
        const currHeroBooking = document.getElementById('agafay-hero-booking-slot');
        if (currHeroBooking !== lastHeroBookingSlot) {
          lastHeroBookingSlot = currHeroBooking;
          if (currHeroBooking) {
            const rawLang = (currHeroBooking.getAttribute('data-booking-lang') || 'fr').slice(0, 2).toLowerCase();
            const safeLang: BookingLang =
              rawLang === 'en' || rawLang === 'es' || rawLang === 'de' || rawLang === 'it' ? rawLang : 'fr';
            setHeroBookingSlot({ el: currHeroBooking, lang: safeLang });
          } else {
            setHeroBookingSlot(null);
          }
        }
        mountHeroInk();
      });
    };

    let lastDragRoot = document.querySelector('.draggable');
    let lastModernHeroSlot = document.getElementById('agafay-modern-hero-slot');
    if (lastModernHeroSlot) {
      setModernHeroSlot(lastModernHeroSlot);
    }
    let lastHeroBookingSlot = document.getElementById('agafay-hero-booking-slot');
    if (lastHeroBookingSlot) {
      const rawLang = (lastHeroBookingSlot.getAttribute('data-booking-lang') || 'fr').slice(0, 2).toLowerCase();
      const safeLang: BookingLang =
        rawLang === 'en' || rawLang === 'es' || rawLang === 'de' || rawLang === 'it' ? rawLang : 'fr';
      setHeroBookingSlot({ el: lastHeroBookingSlot, lang: safeLang });
    }

    const appRoot = document.getElementById('app') || document.body;
    const unifiedDomObserver = new MutationObserver(syncAllOnDomChange);
    unifiedDomObserver.observe(appRoot, { childList: true, subtree: true });
    cleanups.push(() => {
      unifiedDomObserver.disconnect();
      if (domSyncRaf) window.cancelAnimationFrame(domSyncRaf);
      if (activeDragCleanup) {
        activeDragCleanup();
        activeDragCleanup = null;
      }
      setHeroInkSlot(null);
      setModernHeroSlot(null);
      setHeroBookingSlot(null);
      setLodgeDetailSlot(null);
    });

    return () => {
      window.removeEventListener('unhandledrejection', handleUnhandledRejection);
      document.removeEventListener('submit', handleContactSubmit, true);
      document.removeEventListener('click', handleFilterClick);
      cleanups.forEach((fn) => fn());
    };
  }, [lang, bodyClass, hasReserveWidget]);

  return (
    <>
      {hasReserveWidget && (
        <link rel="stylesheet" href="/assets/css/reserve-agafay.css" />
      )}
      {headStyles ? (
        <style dangerouslySetInnerHTML={{ __html: headStyles }} />
      ) : null}
      {jsonLd.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: schema }}
        />
      ))}
      <StaticHtmlBody html={bodyHtml} />
      {heroInkSlot
        ? createPortal(
            <InkHeadline
              key={heroInkSlot.key}
              as="h1"
              by="word"
              trigger="inView"
              duration={1100}
              stagger={130}
              ease="linear"
              bleed={0.6}
              feather={0.12}
              noiseScale={2.2}
              delayMs={0}
              italicAfterFirstLine={heroInkSlot.italicAfterFirstLine}
              className={heroInkSlot.className}
            >
              {heroInkSlot.text}
            </InkHeadline>,
            heroInkSlot.el
          )
        : null}
      {heroBookingSlot
        ? createPortal(<HeroBookingBar lang={heroBookingSlot.lang} />, heroBookingSlot.el)
        : null}
      {lodgeDetailSlot
        ? createPortal(
            <LodgeDetailShowcase slug={lodgeDetailSlot.slug} lang={normalizedLang} />,
            lodgeDetailSlot.el
          )
        : null}
      {modernHeroSlot
        ? createPortal(
            <SmoothScrollHero
              lang={normalizedLang}
            />,
            modernHeroSlot
          )
        : null}
      {bookingOverlayOpen && typeof document !== 'undefined'
        ? createPortal(
            <div
              className="agf-hb-overlay"
              role="dialog"
              aria-modal="true"
              onClick={(e) => {
                if (e.target === e.currentTarget) setBookingOverlayOpen(false);
              }}
            >
              <button
                type="button"
                className="agf-hb-overlay-close"
                aria-label="Close"
                onClick={() => setBookingOverlayOpen(false)}
              >
                ×
              </button>
              <div className="agf-hb-overlay-inner">
                <HeroBookingBar lang={normalizedLang} inOverlay />
              </div>
            </div>,
            document.body
          )
        : null}
    </>
  );
}

