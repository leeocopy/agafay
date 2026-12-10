'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';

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

const STATUS_META: Record<string, { label: string; bg: string; color: string }> = {
  en_attente: { label: 'En attente de vérification', bg: '#fef3c7', color: '#92400e' },
  en_cours: { label: 'En cours de traitement', bg: '#dbeafe', color: '#1e40af' },
  confirmee: { label: 'Confirmée', bg: '#dcfce7', color: '#166534' },
  refusee: { label: 'Non disponible', bg: '#fee2e2', color: '#991b1b' },
  annulee: { label: 'Annulée', bg: '#f3f4f6', color: '#374151' },
};

function SuiviContent() {
  const params = useSearchParams();
  const [refInput, setRefInput] = useState(params.get('ref') || '');
  const [tokenInput, setTokenInput] = useState(params.get('token') || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [data, setData] = useState<TrackedReservation | null>(null);

  async function fetchReservation(r: string, t: string) {
    if (!r.trim() || !t.trim()) return;
    setLoading(true);
    setError('');
    try {
      const resp = await fetch(
        `/api/reservations/${encodeURIComponent(r.trim())}/?token=${encodeURIComponent(t.trim())}`
      );
      const json = await resp.json();
      if (!resp.ok) {
        setData(null);
        setError(json.error || 'Demande introuvable ou lien invalide.');
      } else {
        setData(json.reservation);
      }
    } catch {
      setError('Impossible de contacter le serveur. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const r = params.get('ref');
    const t = params.get('token');
    if (r && t) {
      setRefInput(r);
      setTokenInput(t);
      fetchReservation(r, t);
    }
  }, [params]);

  const badge = data
    ? STATUS_META[data.status] || { label: data.status, bg: '#eee', color: '#222' }
    : null;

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
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
          <a href="/" style={{ textDecoration: 'none', color: '#1f2421', fontWeight: 600, letterSpacing: '0.12em', fontSize: 13 }}>
            ← AGAFAY ECOLODGE
          </a>
          <a href="/contact/#agf-booking" style={{ textDecoration: 'none', color: '#8c7355', fontSize: 13 }}>
            Nouvelle demande
          </a>
        </div>

        <h1 style={{ fontFamily: '"PP Fragment Serif", Georgia, serif', fontWeight: 400, fontSize: 36, margin: '0 0 10px' }}>
          Suivi de votre demande
        </h1>
        <p style={{ color: '#5c5850', margin: '0 0 28px', lineHeight: 1.6 }}>
          Consultez l’état en temps réel de votre demande de séjour, Pass Journée, Pass Soirée ou expérience dans le désert d’Agafay.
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
                Référence (ex. AGF-20261210-ABCD)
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
                Code privé de suivi (reçu par e-mail)
              </label>
              <input
                value={tokenInput}
                onChange={(e) => setTokenInput(e.target.value)}
                required
                placeholder="Jeton privé"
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
            {loading ? 'Recherche...' : 'Consulter ma demande'}
          </button>
        </form>

        {error && (
          <div style={{ background: '#fee2e2', color: '#991b1b', padding: 16, borderRadius: 10, marginBottom: 24 }}>
            {error}
          </div>
        )}

        {data && badge && (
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
                <div style={{ fontSize: 12, color: '#8c7355', letterSpacing: '0.1em' }}>RÉFÉRENCE</div>
                <div style={{ fontSize: 22, fontWeight: 600 }}>{data.reference}</div>
              </div>
              <span
                style={{
                  background: badge.bg,
                  color: badge.color,
                  padding: '6px 14px',
                  borderRadius: 999,
                  fontSize: 13,
                  fontWeight: 600,
                }}
              >
                {badge.label}
              </span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, padding: '16px 0', borderTop: '1px solid #eee7dc', borderBottom: '1px solid #eee7dc' }}>
              <div>
                <div style={{ fontSize: 12, color: '#6e6a62' }}>Voyageur</div>
                <div style={{ fontWeight: 500 }}>{data.guestName}</div>
              </div>
              <div>
                <div style={{ fontSize: 12, color: '#6e6a62' }}>Prestation</div>
                <div style={{ fontWeight: 500 }}>{data.serviceType}</div>
              </div>
              <div>
                <div style={{ fontSize: 12, color: '#6e6a62' }}>Dates</div>
                <div style={{ fontWeight: 500 }}>
                  {data.checkIn}
                  {data.checkOut ? ` → ${data.checkOut}` : ''}
                </div>
              </div>
              <div>
                <div style={{ fontSize: 12, color: '#6e6a62' }}>Participants</div>
                <div style={{ fontWeight: 500 }}>
                  {data.adults} adulte(s){data.children ? `, ${data.children} enfant(s)` : ''}
                </div>
              </div>
            </div>

            {data.adminNote && (
              <div style={{ marginTop: 18, padding: 14, background: '#f7f5f0', borderLeft: '3px solid #c6a87c', borderRadius: 6 }}>
                <div style={{ fontSize: 12, color: '#8c7355', marginBottom: 4 }}>Message de l’équipe Agafay Ecolodge</div>
                <div style={{ fontSize: 14, lineHeight: 1.5 }}>{data.adminNote}</div>
              </div>
            )}

            <div style={{ marginTop: 24 }}>
              <h2 style={{ fontSize: 15, margin: '0 0 12px', color: '#5c5850' }}>Historique de la demande</h2>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 10 }}>
                {data.history.map((h, i) => (
                  <li key={i} style={{ fontSize: 13, display: 'flex', justifyContent: 'space-between', gap: 12, padding: '8px 12px', background: '#faf8f5', borderRadius: 8 }}>
                    <span>
                      <strong>{STATUS_META[h.status]?.label || h.status}</strong>
                      {h.note ? ` — ${h.note}` : ''}
                    </span>
                    <span style={{ color: '#8c7355', whiteSpace: 'nowrap' }}>
                      {new Date(h.at).toLocaleString('fr-FR')}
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
    <Suspense fallback={<div style={{ padding: 48, textAlign: 'center' }}>Chargement...</div>}>
      <SuiviContent />
    </Suspense>
  );
}

