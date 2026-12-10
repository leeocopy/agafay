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
    // Sync html lang & body classes for exact theme behavior
    document.documentElement.lang = lang || 'fr-FR';
    document.body.dataset.site = 'agafay';
    document.body.className = bodyClass || 'agafay-theme';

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

    // 100%-viewport smooth scroll controller for #agafay-anim1-showcase
    const cleanups: Array<() => void> = [];
    const sec = document.getElementById('agafay-anim1-showcase');
    const frame = document.getElementById('agafay-anim1-frame') as HTMLIFrameElement | null;

    if (sec && frame) {
      let frameReady = false;
      let triggered = false;
      let locked = false;
      let exiting = false;
      let exitTimer: number | null = null;
      let prevScrollY = window.scrollY;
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

      const lockSection = (enteringFromBelow: boolean) => {
        if (locked || exiting) return;
        loadIframeIfNeeded();
        locked = true;
        const exactTop = Math.round(window.scrollY + sec.getBoundingClientRect().top);
        window.scrollTo({ top: exactTop, behavior: 'auto' });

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
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
        document.body.style.paddingRight = savedPaddingRight;

        const r = sec.getBoundingClientRect();
        const targetY =
          dir === 'down'
            ? Math.round(window.scrollY + r.bottom + 4)
            : Math.max(0, Math.round(window.scrollY + r.top - window.innerHeight * 0.65));

        window.scrollTo({ top: targetY, behavior: 'smooth' });
        if (exitTimer) window.clearTimeout(exitTimer);
        exitTimer = window.setTimeout(() => {
          exiting = false;
        }, 900);
      };

      const checkFullViewport = () => {
        const currentY = window.scrollY;
        const goingUp = currentY < prevScrollY;
        prevScrollY = currentY;
        if (locked || exiting) return;

        const r = sec.getBoundingClientRect();
        const vh = window.innerHeight || document.documentElement.clientHeight;
        const visibleH = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));

        // Trigger ONLY when the section fills virtually 100% of the viewport
        if (visibleH >= vh * 0.98 || (Math.abs(r.top) <= 10 && r.bottom >= vh - 10)) {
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
        const exactTop = Math.round(window.scrollY + sec.getBoundingClientRect().top);
        window.scrollTo({ top: exactTop, behavior: 'auto' });
      };

      window.addEventListener('message', onMessage);
      window.addEventListener('scroll', checkFullViewport, { passive: true });
      window.addEventListener('resize', onResize, { passive: true });

      cleanups.push(() => {
        window.removeEventListener('message', onMessage);
        window.removeEventListener('scroll', checkFullViewport);
        window.removeEventListener('resize', onResize);
        if (exitTimer) window.clearTimeout(exitTimer);
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
        document.body.style.paddingRight = savedPaddingRight;
      });
    }

    return () => {
      document.removeEventListener('submit', handleContactSubmit, true);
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

