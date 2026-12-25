'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';
import { usePathname } from 'next/navigation';

const GA_MEASUREMENT_ID = 'G-N6C759YN0W';
const CONSENT_KEY = 'agafay_cookie_consent'; // 'accepted' | 'rejected'

type Lang = 'fr' | 'en' | 'es' | 'de' | 'it';

const COPY: Record<
  Lang,
  {
    text: string;
    policy: string;
    policyHref: string;
    accept: string;
    reject: string;
  }
> = {
  fr: {
    text: 'Nous utilisons des cookies de mesure d’audience (Google Analytics) uniquement avec votre accord.',
    policy: 'Politique de cookies',
    policyHref: '/politique-de-cookies/',
    accept: 'Accepter',
    reject: 'Refuser',
  },
  en: {
    text: 'We use analytics cookies (Google Analytics) only with your consent.',
    policy: 'Cookie policy',
    policyHref: '/en/politique-de-cookies/',
    accept: 'Accept',
    reject: 'Decline',
  },
  es: {
    text: 'Utilizamos cookies de análisis (Google Analytics) solo con su consentimiento.',
    policy: 'Política de cookies',
    policyHref: '/es/politique-de-cookies/',
    accept: 'Aceptar',
    reject: 'Rechazar',
  },
  de: {
    text: 'Wir verwenden Analyse-Cookies (Google Analytics) nur mit Ihrer Zustimmung.',
    policy: 'Cookie-Richtlinie',
    policyHref: '/de/politique-de-cookies/',
    accept: 'Akzeptieren',
    reject: 'Ablehnen',
  },
  it: {
    text: 'Utilizziamo cookie di analisi (Google Analytics) solo con il tuo consenso.',
    policy: 'Politica sui cookie',
    policyHref: '/it/politique-de-cookies/',
    accept: 'Accetta',
    reject: 'Rifiuta',
  },
};

function detectLang(pathname: string): Lang {
  if (pathname.startsWith('/en')) return 'en';
  if (pathname.startsWith('/es')) return 'es';
  if (pathname.startsWith('/de')) return 'de';
  if (pathname.startsWith('/it')) return 'it';
  return 'fr';
}

export default function CookieConsentAndGA() {
  const pathname = usePathname() || '/';
  const [consent, setConsent] = useState<'pending' | 'accepted' | 'rejected' | null>(null);

  const isAdmin = pathname.startsWith('/admin');

  useEffect(() => {
    const saved = window.localStorage.getItem(CONSENT_KEY);
    if (saved === 'accepted' || saved === 'rejected') {
      setConsent(saved);
    } else {
      setConsent('pending');
    }
  }, []);

  const choose = (value: 'accepted' | 'rejected') => {
    window.localStorage.setItem(CONSENT_KEY, value);
    setConsent(value);
  };

  const lang = detectLang(pathname);
  const t = COPY[lang];

  return (
    <>
      {consent === 'accepted' && !isAdmin && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}

      {consent === 'pending' && !isAdmin && (
        <div
          role="dialog"
          aria-live="polite"
          aria-label={t.policy}
          style={{
            position: 'fixed',
            left: '50%',
            transform: 'translateX(-50%)',
            bottom: 16,
            zIndex: 1200,
            width: 'min(calc(100vw - 28px), 680px)',
            background: 'rgba(247, 244, 238, 0.97)',
            color: '#1e1b18',
            border: '1px solid rgba(30, 27, 24, 0.18)',
            boxShadow: '0 12px 34px rgba(0, 0, 0, 0.16)',
            backdropFilter: 'blur(8px)',
            padding: '14px 18px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            fontSize: 13,
            lineHeight: 1.45,
          }}
        >
          <p style={{ margin: 0, flex: '1 1 280px', color: '#2b2723' }}>
            {t.text}{' '}
            <a
              href={t.policyHref}
              style={{ color: '#5c6350', textDecoration: 'underline', whiteSpace: 'nowrap' }}
            >
              {t.policy}
            </a>
          </p>
          <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
            <button
              type="button"
              onClick={() => choose('rejected')}
              style={{
                padding: '8px 14px',
                border: '1px solid rgba(30, 27, 24, 0.25)',
                background: 'transparent',
                color: '#1e1b18',
                fontSize: 12,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              {t.reject}
            </button>
            <button
              type="button"
              onClick={() => choose('accepted')}
              style={{
                padding: '8px 16px',
                border: '1px solid #5c6350',
                background: '#5c6350',
                color: '#ffffff',
                fontSize: 12,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              {t.accept}
            </button>
          </div>
        </div>
      )}
    </>
  );
}

