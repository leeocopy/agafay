'use client';

import { memo, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import InkHeadline from './ui/ink-headline';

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
            p.setAttribute('aria-label', rawText);
            p.textContent = '';
            const frag = document.createDocumentFragment();
            rawText.split(/(\s+)/).forEach((tok) => {
              if (!tok) return;
              if (tok.trim() === '') {
                frag.appendChild(document.createTextNode(tok));
              } else {
                const w = document.createElement('span');
                w.className = 'scroll-reveal-word';
                w.setAttribute('aria-hidden', 'true');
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
        instances.forEach(({ el, pieces, last, total }) => {
          const rect = el.getBoundingClientRect();
          const elH = Math.max(1, el.offsetHeight);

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

    initScrollReveal();
    let lastSrEl = document.querySelector('[data-scroll-reveal]');
    cleanups.push(() => {
      if (activeSrCleanup) activeSrCleanup();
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

    initReadingReveal();
    let lastRrEl = document.querySelector('[data-reading-reveal]');
    cleanups.push(() => {
      if (activeRrCleanup) activeRrCleanup();
    });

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
        Array.from(homeHeadline.children).forEach((child) => {
          if (!(child as HTMLElement).classList.contains('ink-portal-host')) {
            (child as HTMLElement).style.display = 'none';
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
          className: 'title --xlarge --text-center',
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
        hgH1.style.display = 'none';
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
          className: '',
          italicAfterFirstLine: false,
          key: Date.now(),
        });
        return;
      }

      if (tsH1) {
        const text = (tsH1.textContent || '').trim();
        const parent = tsH1.parentElement;
        if (!parent) return;
        tsH1.style.display = 'none';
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
          className: 'ts-hero-title',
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

      // Preload well ahead so the title is already visible when approaching from "Nos hébergements"
      const preloadObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            loadIframeIfNeeded();
            preloadObserver.disconnect();
          }
        },
        { rootMargin: '1200px 0px' }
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

      const syncScrub = () => {
        rafId = 0;
        if (!frameReady || !frame.contentWindow) return;
        const rect = sec.getBoundingClientRect();
        const vh = window.innerHeight || document.documentElement.clientHeight;
        const scrollable = Math.max(1, rect.height - vh);
        const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
        if (Math.abs(progress - lastProgress) < 0.0002) return;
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
          if (typeof e.data.scrollHeight === 'number' && e.data.scrollHeight > window.innerHeight) {
            sec.style.height = `${Math.round(e.data.scrollHeight)}px`;
          }
          tryPlay();
          lastProgress = -1;
          scheduleScrub();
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

    initAnim1Showcase();
    let lastAnim1Sec = document.getElementById('agafay-anim1-showcase');
    cleanups.push(() => {
      if (activeAnim1Cleanup) activeAnim1Cleanup();
    });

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
        mountHeroInk();
      });
    };

    const appRoot = document.getElementById('app') || document.body;
    const unifiedDomObserver = new MutationObserver(syncAllOnDomChange);
    unifiedDomObserver.observe(appRoot, { childList: true, subtree: true });
    cleanups.push(() => {
      unifiedDomObserver.disconnect();
      if (domSyncRaf) window.cancelAnimationFrame(domSyncRaf);
      setHeroInkSlot(null);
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
              duration={1800}
              stagger={240}
              ease="linear"
              bleed={0.6}
              feather={0.12}
              noiseScale={2.2}
              delayMs={350}
              italicAfterFirstLine={heroInkSlot.italicAfterFirstLine}
              className={heroInkSlot.className}
            >
              {heroInkSlot.text}
            </InkHeadline>,
            heroInkSlot.el
          )
        : null}
    </>
  );
}

