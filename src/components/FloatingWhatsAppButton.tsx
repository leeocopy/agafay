'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { MessageCircle } from 'lucide-react';

const WHATSAPP_NUMBER = '212661616836';

const LABELS: Record<'fr' | 'en' | 'es' | 'de' | 'it', { label: string; msg: string }> = {
  fr: {
    label: 'Contacter Agafay Ecolodge sur WhatsApp',
    msg: 'Bonjour Agafay Ecolodge, je souhaite des informations pour une réservation.',
  },
  en: {
    label: 'Contact Agafay Ecolodge on WhatsApp',
    msg: 'Hello Agafay Ecolodge, I would like information about booking a stay.',
  },
  es: {
    label: 'Contactar a Agafay Ecolodge por WhatsApp',
    msg: 'Hola Agafay Ecolodge, me gustaría información para reservar.',
  },
  de: {
    label: 'Agafay Ecolodge per WhatsApp kontaktieren',
    msg: 'Hallo Agafay Ecolodge, ich möchte Informationen zu einer Buchung.',
  },
  it: {
    label: 'Contatta Agafay Ecolodge su WhatsApp',
    msg: 'Ciao Agafay Ecolodge, vorrei informazioni per prenotare.',
  },
};

export default function FloatingWhatsAppButton() {
  const pathname = usePathname() || '/';
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || pathname.startsWith('/admin') || pathname.startsWith('/suivi')) {
    return null;
  }

  const lang = pathname.startsWith('/en')
    ? 'en'
    : pathname.startsWith('/es')
      ? 'es'
      : pathname.startsWith('/de')
        ? 'de'
        : pathname.startsWith('/it')
          ? 'it'
          : 'fr';

  const { label, msg } = LABELS[lang];
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

  return (
    <>
      <style>{`
        .agf-wa-float {
          position: fixed;
          right: 20px;
          bottom: 20px;
          z-index: 950;
          width: 46px;
          height: 46px;
          border-radius: 9999px;
          border: 1px solid rgba(37, 99, 63, 0.35);
          background: #25633f;
          color: #f7f4ee;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.18);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          transition: transform 0.2s ease, background 0.2s ease;
        }
        .agf-wa-float:hover {
          transform: translateY(-2px);
          background: #1d5032;
        }
        @media (max-width: 767px) {
          .agf-wa-float {
            right: 14px;
            bottom: 70px;
            width: 42px;
            height: 42px;
          }
        }
      `}</style>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        title={label}
        className="agf-wa-float"
      >
        <MessageCircle size={20} strokeWidth={1.9} aria-hidden="true" />
      </a>
    </>
  );
}

