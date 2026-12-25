'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';

type SuiviLang = 'fr' | 'en' | 'es' | 'de' | 'it';

interface HistoryItem {
  status: string;
  at: string;
  note?: string;
}

interface TrackedReservation {
  reference: string;
  status: string;
  serviceType: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  guestName: string;
  estimatedTotal?: string;
  adminNote?: string;
  createdAt: string;
  updatedAt: string;
  history: HistoryItem[];
}

const SUIVI_COPY: Record<
  SuiviLang,
  {
    locale: string;
    newRequest: string;
    title: string;
    subtitle: string;
    refLabel: string;
    tokenLabel: string;
    tokenPlaceholder: string;
    submit: string;
    loading: string;
    notFound: string;
    networkErr: string;
    refHeading: string;
    guest: string;
    service: string;
    dates: string;
    participants: string;
    adultSuffix: string;
    childSuffix: string;
    teamMessage: string;
    historyTitle: string;
    suspenseFallback: string;
    statuses: Record<string, string>;
  }
> = {
  fr: {
    locale: 'fr-FR',
    newRequest: 'Nouvelle demande',
    title: 'Suivi de votre demande',
    subtitle: 'Consultez l’état en temps réel de votre demande de séjour, Pass Journée, Pass Soirée ou expérience dans le désert d’Agafay.',
    refLabel: 'Référence (ex. AGF-20261210-ABCD)',
    tokenLabel: 'Code privé de suivi (reçu par e-mail)',
    tokenPlaceholder: 'Jeton privé',
    submit: 'Consulter ma demande',
    loading: 'Recherche...',
    notFound: 'Demande introuvable ou lien invalide.',
    networkErr: 'Impossible de contacter le serveur. Veuillez réessayer.',
    refHeading: 'RÉFÉRENCE',
    guest: 'Voyageur',
    service: 'Prestation',
    dates: 'Dates',
    participants: 'Participants',
    adultSuffix: 'adulte(s)',
    childSuffix: 'enfant(s)',
    teamMessage: 'Message de l’équipe Agafay Ecolodge',
    historyTitle: 'Historique de la demande',
    suspenseFallback: 'Chargement...',
    statuses: {
      en_attente: 'En attente de vérification',
      en_cours: 'En cours de traitement',
      confirmee: 'Confirmée',
      refusee: 'Non disponible',
      annulee: 'Annulée',
    },
  },
  en: {
    locale: 'en-US',
    newRequest: 'New request',
    title: 'Track Your Booking Request',
    subtitle: 'Check the real-time status of your stay, Day Pass, Evening Pass, or desert experience request at Agafay Ecolodge.',
    refLabel: 'Reference (e.g. AGF-20261210-ABCD)',
    tokenLabel: 'Private tracking token (received by email)',
    tokenPlaceholder: 'Private token',
    submit: 'Check my request',
    loading: 'Searching...',
    notFound: 'Request not found or invalid link.',
    networkErr: 'Unable to reach the server. Please try again.',
    refHeading: 'REFERENCE',
    guest: 'Guest',
    service: 'Experience / Stay',
    dates: 'Dates',
    participants: 'Guests',
    adultSuffix: 'adult(s)',
    childSuffix: 'child(ren)',
    teamMessage: 'Message from Agafay Ecolodge team',
    historyTitle: 'Request history',
    suspenseFallback: 'Loading...',
    statuses: {
      en_attente: 'Pending verification',
      en_cours: 'In progress',
      confirmee: 'Confirmed',
      refusee: 'Unavailable',
      annulee: 'Cancelled',
    },
  },
  es: {
    locale: 'es-ES',
    newRequest: 'Nueva solicitud',
    title: 'Seguimiento de su solicitud',
    subtitle: 'Consulte en tiempo real el estado de su solicitud de estancia, Day Pass, Pase de Noche o experiencia en el desierto de Agafay.',
    refLabel: 'Referencia (ej. AGF-20261210-ABCD)',
    tokenLabel: 'Código privado de seguimiento (recibido por correo)',
    tokenPlaceholder: 'Código privado',
    submit: 'Consultar mi solicitud',
    loading: 'Buscando...',
    notFound: 'Solicitud no encontrada o enlace inválido.',
    networkErr: 'No se pudo contactar con el servidor. Inténtelo de nuevo.',
    refHeading: 'REFERENCIA',
    guest: 'Huésped',
    service: 'Servicio',
    dates: 'Fechas',
    participants: 'Huéspedes',
    adultSuffix: 'adulto(s)',
    childSuffix: 'niño(s)',
    teamMessage: 'Mensaje del equipo de Agafay Ecolodge',
    historyTitle: 'Historial de la solicitud',
    suspenseFallback: 'Cargando...',
    statuses: {
      en_attente: 'Pendiente de verificación',
      en_cours: 'En curso',
      confirmee: 'Confirmada',
      refusee: 'No disponible',
      annulee: 'Cancelada',
    },
  },
  de: {
    locale: 'de-DE',
    newRequest: 'Neue Anfrage',
    title: 'Status Ihrer Anfrage verfolgen',
    subtitle: 'Verfolgen Sie in Echtzeit den Status Ihrer Buchungsanfrage für Ihren Aufenthalt, Tagespass, Abendpass oder ein Wüstenerlebnis.',
    refLabel: 'Referenz (z. B. AGF-20261210-ABCD)',
    tokenLabel: 'Privater Tracking-Code (per E-Mail erhalten)',
    tokenPlaceholder: 'Privater Code',
    submit: 'Anfrage prüfen',
    loading: 'Suche läuft...',
    notFound: 'Anfrage nicht gefunden oder ungültiger Link.',
    networkErr: 'Verbindung zum Server fehlgeschlagen. Bitte versuchen Sie es erneut.',
    refHeading: 'REFERENZ',
    guest: 'Gast',
    service: 'Leistung',
    dates: 'Daten',
    participants: 'Teilnehmer',
    adultSuffix: 'Erwachsene(r)',
    childSuffix: 'Kind(er)',
    teamMessage: 'Nachricht vom Team der Agafay Ecolodge',
    historyTitle: 'Verlauf der Anfrage',
    suspenseFallback: 'Wird geladen...',
    statuses: {
      en_attente: 'Überprüfung ausstehend',
      en_cours: 'In Bearbeitung',
      confirmee: 'Bestätigt',
      refusee: 'Nicht verfügbar',
      annulee: 'Storniert',
    },
  },
  it: {
    locale: 'it-IT',
    newRequest: 'Nuova richiesta',
    title: 'Segui la tua richiesta',
    subtitle: 'Consulta in tempo reale lo stato della tua richiesta di soggiorno, Day Pass, Pass Serata o esperienza nel deserto di Agafay.',
    refLabel: 'Riferimento (es. AGF-20261210-ABCD)',
    tokenLabel: 'Codice privato di tracciamento (ricevuto via e-mail)',
    tokenPlaceholder: 'Codice privato',
    submit: 'Consulta la mia richiesta',
    loading: 'Ricerca in corso...',
    notFound: 'Richiesta non trovata o link non valido.',
    networkErr: 'Impossibile contattare il server. Riprova.',
    refHeading: 'RIFERIMENTO',
    guest: 'Ospite',
    service: 'Servizio',
    dates: 'Date',
    participants: 'Partecipanti',
    adultSuffix: 'adulto/i',
    childSuffix: 'bambino/i',
    teamMessage: 'Messaggio dal team di Agafay Ecolodge',
    historyTitle: 'Cronologia della richiesta',
    suspenseFallback: 'Caricamento...',
    statuses: {
      en_attente: 'In attesa di verifica',
      en_cours: 'In elaborazione',
      confirmee: 'Confermata',
      refusee: 'Non disponibile',
      annulee: 'Annullata',
    },
  },
};

const STATUS_STYLE: Record<string, { bg: string; color: string }> = {
  en_attente: { bg: '#fef3c7', color: '#92400e' },
  en_cours: { bg: '#dbeafe', color: '#1e40af' },
  confirmee: { bg: '#dcfce7', color: '#166534' },
  refusee: { bg: '#fee2e2', color: '#991b1b' },
  annulee: { bg: '#f3f4f6', color: '#374151' },
};

function SuiviContent() {
  const params = useSearchParams();
  const rawLang = (params.get('lang') || 'fr').slice(0, 2).toLowerCase();
  const lang: SuiviLang = rawLang === 'en' || rawLang === 'es' || rawLang === 'de' || rawLang === 'it' ? rawLang : 'fr';
  const t = SUIVI_COPY[lang];
  const prefix = lang === 'fr' ? '' : `/${lang}`;
  const homeHref = lang === 'fr' ? '/' : `/${lang}/`;

  const [refInput, setRefInput] = useState(params.get('ref') || '');
  const [tokenInput, setTokenInput] = useState(params.get('token') || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [data, setData] = useState<TrackedReservation | null>(null);

  async function fetchReservation(r: string, tok: string) {
    if (!r.trim() || !tok.trim()) return;
    setLoading(true);
    setError('');
    try {
      const resp = await fetch(
        `/api/reservations/${encodeURIComponent(r.trim())}/?token=${encodeURIComponent(tok.trim())}`
      );
      const json = await resp.json();
      if (!resp.ok) {
        setData(null);
        setError(json.error || t.notFound);
      } else {
        setData(json.reservation);
      }
    } catch {
      setError(t.networkErr);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const r = params.get('ref');
    const tok = params.get('token');
    if (r && tok) {
      setRefInput(r);
      setTokenInput(tok);
      fetchReservation(r, tok);
    }
  }, [params]);

  const styleMeta = data ? STATUS_STYLE[data.status] || { bg: '#eee', color: '#222' } : null;
  const statusLabel = data ? t.statuses[data.status] || data.status : '';

  const langQuery = (l: SuiviLang) => {
    const q = new URLSearchParams();
    if (refInput) q.set('ref', refInput);
    if (tokenInput) q.set('token', tokenInput);
    q.set('lang', l);
    return `/suivi/?${q.toString()}`;
  };

  return (
    <main
      style={{
        minHeight: '100vh',
        background: '#f7f5f0',
        color: '#1f2421',
        padding: '48px 20px 80px',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      <div style={{ maxWidth: 720, margin: '0 auto' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 32 }}>
          <a href={homeHref} style={{ textDecoration: 'none', color: '#1f2421', fontWeight: 600, letterSpacing: '0.12em', fontSize: 13 }}>
            ← AGAFAY ECOLODGE
          </a>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 12, fontSize: 12, letterSpacing: '0.08em' }}>
              {(['fr', 'en', 'es', 'de', 'it'] as SuiviLang[]).map((l) => (
                <a
                  key={l}
                  href={langQuery(l)}
                  style={{
                    color: l === lang ? '#1f2421' : '#8c8376',
                    textDecoration: 'none',
                    fontWeight: l === lang ? 700 : 400,
                    textTransform: 'uppercase',
                    padding: '2px 4px',
                  }}
                >
                  {l}
                </a>
              ))}
            </span>
            <a href={`${prefix}/contact/#agf-booking`} style={{ textDecoration: 'none', color: '#8c7355', fontSize: 13 }}>
              {t.newRequest}
            </a>
          </div>
        </div>

        <h1 style={{ fontFamily: '"PP Fragment Serif", Georgia, serif', fontWeight: 400, fontSize: 36, margin: '0 0 10px' }}>
          {t.title}
        </h1>
        <p style={{ color: '#5c5850', margin: '0 0 28px', lineHeight: 1.6 }}>
          {t.subtitle}
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchReservation(refInput, tokenInput);
          }}
          style={{
            background: '#ffffff',
            border: '1px solid #e6dfd3',
            borderRadius: 12,
            padding: 20,
            display: 'grid',
            gap: 12,
            marginBottom: 24,
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
            <div>
              <label style={{ display: 'block', fontSize: 12, color: '#6e6a62', marginBottom: 4 }}>
                {t.refLabel}
              </label>
              <input
                value={refInput}
                onChange={(e) => setRefInput(e.target.value)}
                required
                placeholder="AGF-..."
                style={{ width: '100%', padding: '10px 12px', border: '1px solid #d9d1c3', borderRadius: 8, fontSize: 14 }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 12, color: '#6e6a62', marginBottom: 4 }}>
                {t.tokenLabel}
              </label>
              <input
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value)}
                required
                placeholder={t.tokenPlaceholder}
                style={{ width: '100%', padding: '10px 12px', border: '1px solid #d9d1c3', borderRadius: 8, fontSize: 14 }}
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            style={{
              justifySelf: 'start',
              background: '#1f2421',
              color: '#ffffff',
              border: 'none',
              borderRadius: 999,
              padding: '11px 24px',
              fontSize: 14,
              cursor: 'pointer',
            }}
          >
            {loading ? t.loading : t.submit}
          </button>
        </form>

        {error && (
          <div style={{ background: '#fee2e2', color: '#991b1b', padding: 16, borderRadius: 10, marginBottom: 24 }}>
            {error}
          </div>
        )}

        {data && styleMeta && (
          <section
            style={{
              background: '#ffffff',
              border: '1px solid #e6dfd3',
              borderRadius: 14,
              padding: 28,
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <div>
                <div style={{ fontSize: 12, color: '#8c7355', letterSpacing: '0.1em' }}>{t.refHeading}</div>
                <div style={{ fontSize: 22, fontWeight: 600 }}>{data.reference}</div>
              </div>
              <span
                style={{
                  background: styleMeta.bg,
                  color: styleMeta.color,
                  padding: '6px 14px',
                  borderRadius: 999,
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                {statusLabel}
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, padding: '16px 0', borderTop: '1px solid #eee7dc', borderBottom: '1px solid #eee7dc' }}>
              <div>
                <div style={{ fontSize: 12, color: '#6e6a62' }}>{t.guest}</div>
                <div style={{ fontWeight: 500 }}>{data.guestName}</div>
              </div>
              <div>
                <div style={{ fontSize: 12, color: '#6e6a62' }}>{t.service}</div>
                <div style={{ fontWeight: 500 }}>{data.serviceType}</div>
              </div>
              <div>
                <div style={{ fontSize: 12, color: '#6e6a62' }}>{t.dates}</div>
                <div style={{ fontWeight: 500 }}>
                  {data.checkIn}
                  {data.checkOut ? ` → ${data.checkOut}` : ''}
                </div>
              </div>
              <div>
                <div style={{ fontSize: 12, color: '#6e6a62' }}>{t.participants}</div>
                <div style={{ fontWeight: 500 }}>
                  {data.adults} {t.adultSuffix}{data.children ? `, ${data.children} ${t.childSuffix}` : ''}
                </div>
              </div>
            </div>

            {data.adminNote && (
              <div style={{ marginTop: 18, padding: 14, background: '#f7f5f0', borderLeft: '3px solid #c6a87c', borderRadius: 6 }}>
                <div style={{ fontSize: 12, color: '#8c7355', marginBottom: 4 }}>{t.teamMessage}</div>
                <div style={{ fontSize: 14, lineHeight: 1.5 }}>{data.adminNote}</div>
              </div>
            )}

            <div style={{ marginTop: 24 }}>
              <h2 style={{ fontSize: 15, margin: '0 0 12px', color: '#5c5850' }}>{t.historyTitle}</h2>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 10 }}>
                {data.history.map((h, i) => (
                  <li key={i} style={{ fontSize: 13, display: 'flex', justifyContent: 'space-between', gap: 12, padding: '8px 12px', background: '#faf8f5', borderRadius: 8 }}>
                    <span>
                      <strong>{t.statuses[h.status] || h.status}</strong>
                      {h.note ? ` — ${h.note}` : ''}
                    </span>
                    <span style={{ color: '#8c7355', whiteSpace: 'nowrap' }}>
                      {new Date(h.at).toLocaleString(t.locale)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

export default function SuiviPage() {
  return (
    <Suspense fallback={<div style={{ padding: 48, textAlign: 'center' }}>...</div>}>
      <SuiviContent />
    </Suspense>
  );
}
