'use client';

import { useEffect } from 'react';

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
  useEffect(() => {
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
      await loadScript('/assets/js/vendor.min.js');
      await loadScript('/assets/js/app.min.js');
      await loadScript('/assets/js/agafay-booking.js');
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
        (window.location.pathname.startsWith('/contact') && form.querySelector('textarea'))
      ) {
        e.preventDefault();
        const fd = new FormData(form);
        const payload = {
          name: String(fd.get('name') || fd.get('nom') || fd.get('your-name') || '').trim(),
          email: String(fd.get('email') || fd.get('your-email') || '').trim(),
          phone: String(fd.get('phone') || fd.get('tel') || fd.get('telephone') || '').trim(),
          subject: String(fd.get('subject') || fd.get('sujet') || 'Contact site web').trim(),
          message: String(fd.get('message') || fd.get('your-message') || '').trim(),
          lang: (document.documentElement.lang || 'fr').slice(0, 2).toLowerCase(),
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
          if (!resp.ok) throw new Error(data.error || 'Erreur');
          let msgEl = form.querySelector('.agf-contact-feedback') as HTMLElement | null;
          if (!msgEl) {
            msgEl = document.createElement('p');
            msgEl.className = 'agf-contact-feedback';
            msgEl.style.cssText =
              'margin-top:12px;padding:12px 16px;background:#eef5ee;color:#1f4d2e;border-radius:8px;font-size:14px;';
            form.appendChild(msgEl);
          }
          msgEl.textContent = 'Merci ! Votre message a bien été envoyé à notre équipe.';
          form.reset();
        } catch {
          alert('Erreur lors de l’envoi du message. Veuillez réessayer.');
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
            }

            const clampedP = Math.max(0, Math.min(1, st.p));
            const scale = 1 - 0.5 * clampedP; // 1.0 -> 0.5 (exact Tidescape!)
            const opacity = 1 - clampedP; // 1.0 -> 0.0 (exact Tidescape!)
            card.style.transform = clampedP > 0.0005 ? `scale(${scale.toFixed(4)})` : 'none';
            card.style.opacity = clampedP > 0.0005 ? opacity.toFixed(4) : '1';
          });

          // Animate 4-corner CTA spread + center bloom (exact Tidescape tGhh5Lmwf)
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
              // Progress goes 0 -> 1 over the first 65% of the sticky runway, then holds at 1
              const rawP = (-rect.top) / (scrollable * 0.65);
              const targetCtaP = Math.max(0, Math.min(1, rawP));

              const force = -STIFFNESS * (ctaSpring.p - targetCtaP) - DAMPING * ctaSpring.v;
              ctaSpring.v += force * dt;
              ctaSpring.p += ctaSpring.v * dt;
              if (Math.abs(ctaSpring.p - targetCtaP) < 0.0005 && Math.abs(ctaSpring.v) < 0.0005) {
                ctaSpring.p = targetCtaP;
                ctaSpring.v = 0;
              }

              const p = Math.max(0, Math.min(1, ctaSpring.p));
              const inv = 1 - p;

              // Exact Tidescape offsets (Desktop vs Tablet)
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

              // Center title bloom: opacity 0->1, scale 0->1, y 140->0
              ctaCenter.style.opacity = p.toFixed(4);
              ctaCenter.style.transform = `translate3d(0, ${(140 * inv).toFixed(2)}px, 0) scale(${p.toFixed(4)})`;
            }
          }

          rafId = window.requestAnimationFrame(tick);
        };

        rafId = window.requestAnimationFrame(tick);
        localCleanups.push(() => window.cancelAnimationFrame(rafId));
      }

      activeTsCleanup = () => localCleanups.forEach((fn) => fn());
    };

    initTidescapeLodges();
    // Re-init automatically if Taxi.js swaps .ts-lodges into the DOM
    let lastTsRoot = document.querySelector('.ts-lodges');
    const tsDomObserver = new MutationObserver(() => {
      const currentTsRoot = document.querySelector('.ts-lodges');
      if (currentTsRoot !== lastTsRoot) {
        lastTsRoot = currentTsRoot;
        initTidescapeLodges();
      }
    });
    tsDomObserver.observe(document.body, { childList: true, subtree: true });
    cleanups.push(() => {
      tsDomObserver.disconnect();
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
    const hgDomObserver = new MutationObserver(() => {
      const currentHgRoot = document.querySelector('.hg-dine');
      if (currentHgRoot !== lastHgRoot) {
        lastHgRoot = currentHgRoot;
        initHotelGardenDine();
      }
    });
    hgDomObserver.observe(document.body, { childList: true, subtree: true });
    cleanups.push(() => {
      hgDomObserver.disconnect();
      if (activeHgCleanup) activeHgCleanup();
    });

    // 100%-viewport smooth scroll controller for #agafay-anim1-showcase
    const sec = document.getElementById('agafay-anim1-showcase');
    const frame = document.getElementById('agafay-anim1-frame') as HTMLIFrameElement | null;

    if (sec && frame) {
      let frameReady = false;
      let triggered = false;
      let locked = false;
      let exiting = false;
      let exitTimer: number | null = null;
      let lockedTop = 0;
      let prevScrollY = window.scrollY;
      let prevRectTop = sec.getBoundingClientRect().top;
      let savedPaddingRight = '';

      const loadIframeIfNeeded = () => {
        const targetSrc = frame.getAttribute('data-src');
        if (targetSrc && (!frame.getAttribute('src') || frame.getAttribute('src') === 'about:blank')) {
          frame.setAttribute('src', targetSrc);
        }
      };

      // Preload iframe smoothly when user is within 700px of the section
      const preloadObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            loadIframeIfNeeded();
            preloadObserver.disconnect();
          }
        },
        { rootMargin: '700px 0px' }
      );
      preloadObserver.observe(sec);
      cleanups.push(() => preloadObserver.disconnect());

      const tryPlay = () => {
        if (triggered || !frameReady || !frame.contentWindow) return;
        triggered = true;
        frame.contentWindow.postMessage({ type: 'anim1-play' }, '*');
      };

      const onFrameLoad = () => {
        if (frame.getAttribute('src') === 'about:blank') return;
        try {
          frame.contentWindow?.postMessage({ type: 'anim1-ping' }, '*');
        } catch {}
      };
      frame.addEventListener('load', onFrameLoad);
      cleanups.push(() => frame.removeEventListener('load', onFrameLoad));

      // Block parent wheel/touchmove (including Lenis) while locked inside the iframe
      const blockParentScroll = (e: Event) => {
        if (!locked) return;
        e.preventDefault();
        e.stopPropagation();
      };
      window.addEventListener('wheel', blockParentScroll, { passive: false, capture: true });
      window.addEventListener('touchmove', blockParentScroll, { passive: false, capture: true });

      const lockSection = (enteringFromBelow: boolean) => {
        if (locked || exiting) return;
        loadIframeIfNeeded();
        locked = true;
        lockedTop = Math.round(window.scrollY + sec.getBoundingClientRect().top);
        window.scrollTo({ top: lockedTop, behavior: 'auto' });

        // Prevent Lenis from hijacking or drifting the parent scroll
        sec.setAttribute('data-lenis-prevent', '');
        sec.setAttribute('data-lenis-prevent-wheel', '');
        sec.setAttribute('data-lenis-prevent-touch', '');

        // Compensate scrollbar width so locking causes zero horizontal jump
        const scrollbarW = window.innerWidth - document.documentElement.clientWidth;
        savedPaddingRight = document.body.style.paddingRight;
        if (scrollbarW > 0) {
          document.body.style.paddingRight = `${scrollbarW}px`;
        }
        document.documentElement.style.overflow = 'hidden';
        document.body.style.overflow = 'hidden';
        frame.style.pointerEvents = 'auto';

        try {
          frame.contentWindow?.postMessage(
            { type: 'anim1-reset-edge', edge: enteringFromBelow ? 'bottom' : 'top' },
            '*'
          );
          frame.focus({ preventScroll: true });
        } catch {}
        tryPlay();
      };

      const unlockAndMove = (dir: 'up' | 'down') => {
        if (!locked) return;
        locked = false;
        exiting = true;
        frame.style.pointerEvents = 'none';
        sec.removeAttribute('data-lenis-prevent');
        sec.removeAttribute('data-lenis-prevent-wheel');
        sec.removeAttribute('data-lenis-prevent-touch');
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
        document.body.style.paddingRight = savedPaddingRight;

        const r = sec.getBoundingClientRect();
        const targetY =
          dir === 'down'
            ? Math.round(window.scrollY + r.bottom + 2)
            : Math.max(0, Math.round(window.scrollY + r.top - 120));

        window.scrollTo({ top: targetY, behavior: 'smooth' });
        prevRectTop = sec.getBoundingClientRect().top;
        if (exitTimer) window.clearTimeout(exitTimer);
        exitTimer = window.setTimeout(() => {
          exiting = false;
          prevRectTop = sec.getBoundingClientRect().top;
        }, 750);
      };

      const checkFullViewport = () => {
        const currentY = window.scrollY;
        const goingUp = currentY < prevScrollY;
        prevScrollY = currentY;

        // If Lenis momentum tries to drift parent scroll while locked, pin it back
        if (locked) {
          if (Math.abs(currentY - lockedTop) > 1) {
            window.scrollTo({ top: lockedTop, behavior: 'auto' });
          }
          return;
        }

        const r = sec.getBoundingClientRect();
        const prevTop = prevRectTop;
        prevRectTop = r.top;

        if (exiting) return;

        const vh = window.innerHeight || document.documentElement.clientHeight;
        const visibleH = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));

        // Detect crossing the viewport top (impossible to overshoot on fast scroll) OR full viewport fit
        const crossedDown = !goingUp && prevTop > 0 && r.top <= 40 && r.bottom >= vh * 0.5;
        const crossedUp = goingUp && prevTop < 0 && r.top >= -40 && r.bottom >= vh * 0.5;
        const fillsViewport = visibleH >= vh * 0.96 || (Math.abs(r.top) <= 16 && r.bottom >= vh - 16);

        if (crossedDown || crossedUp || fillsViewport) {
          lockSection(goingUp);
        }
      };

      const onMessage = (e: MessageEvent) => {
        if (!e.data || typeof e.data !== 'object') return;
        if (e.data.type === 'anim1-ready') {
          frameReady = true;
          if (locked) tryPlay();
        } else if (e.data.type === 'anim1-edge' && (e.data.dir === 'up' || e.data.dir === 'down')) {
          unlockAndMove(e.data.dir);
        }
      };

      const onResize = () => {
        if (!locked) return;
        lockedTop = Math.round(window.scrollY + sec.getBoundingClientRect().top);
        window.scrollTo({ top: lockedTop, behavior: 'auto' });
      };

      window.addEventListener('message', onMessage);
      window.addEventListener('scroll', checkFullViewport, { passive: true });
      window.addEventListener('resize', onResize, { passive: true });

      cleanups.push(() => {
        window.removeEventListener('wheel', blockParentScroll, true);
        window.removeEventListener('touchmove', blockParentScroll, true);
        window.removeEventListener('message', onMessage);
        window.removeEventListener('scroll', checkFullViewport);
        window.removeEventListener('resize', onResize);
        if (exitTimer) window.clearTimeout(exitTimer);
        sec.removeAttribute('data-lenis-prevent');
        sec.removeAttribute('data-lenis-prevent-wheel');
        sec.removeAttribute('data-lenis-prevent-touch');
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
        document.body.style.paddingRight = savedPaddingRight;
      });
    }

    return () => {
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
      <div suppressHydrationWarning dangerouslySetInnerHTML={{ __html: bodyHtml }} />
    </>
  );
}

