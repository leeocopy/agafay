'use client';

import { useEffect, useState } from 'react';

type ReservationStatus = 'en_attente' | 'en_cours' | 'confirmee' | 'refusee' | 'annulee';

interface Reservation {
  id: string;
  reference: string;
  trackingToken: string;
  status: ReservationStatus;
  lang: string;
  serviceType: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  message: string;
  estimatedTotal?: string;
  adminNote: string;
  createdAt: string;
}

interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
}

interface EmailLog {
  id: string;
  to: string;
  subject: string;
  provider: string;
  status: string;
  reference?: string;
  previewText: string;
  createdAt: string;
}

const STATUS_LABELS: Record<ReservationStatus, string> = {
  en_attente: 'En attente',
  en_cours: 'En cours',
  confirmee: 'Confirmée',
  refusee: 'Non disponible',
  annulee: 'Annulée',
};

export default function AdminPage() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [tab, setTab] = useState<'reservations' | 'contacts' | 'emails'>('reservations');
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [emails, setEmails] = useState<EmailLog[]>([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [savingRef, setSavingRef] = useState<string | null>(null);
  const [draftNotes, setDraftNotes] = useState<Record<string, string>>({});

  async function checkAuth() {
    const r = await fetch('/api/admin/auth/');
    const d = await r.json();
    setAuthed(Boolean(d.authenticated));
  }

  async function loadAll() {
    const [rRes, cRes, eRes] = await Promise.all([
      fetch(`/api/reservations/?status=${encodeURIComponent(statusFilter)}&q=${encodeURIComponent(search)}`),
      fetch('/api/contact/'),
      fetch('/api/admin/emails/'),
    ]);
    if (rRes.ok) {
      const d = await rRes.json();
      setReservations(d.reservations || []);
    }
    if (cRes.ok) {
      const d = await cRes.json();
      setContacts(d.contacts || []);
    }
    if (eRes.ok) {
      const d = await eRes.json();
      setEmails(d.emails || []);
    }
  }

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (authed) {
      loadAll();
    }
  }, [authed, statusFilter]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthError('');
    const resp = await fetch('/api/admin/auth/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    if (resp.ok) {
      setAuthed(true);
      setPassword('');
    } else {
      setAuthError('Mot de passe incorrect.');
    }
  }

  async function handleLogout() {
    await fetch('/api/admin/auth/', { method: 'DELETE' });
    setAuthed(false);
  }

  async function updateStatus(ref: string, nextStatus: ReservationStatus) {
    setSavingRef(ref);
    try {
      const adminNote = draftNotes[ref];
      await fetch(`/api/reservations/${encodeURIComponent(ref)}/`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus, adminNote, notifyGuest: true }),
      });
      await loadAll();
    } finally {
      setSavingRef(null);
    }
  }

  if (authed === null) {
    return <div style={{ padding: 48, textAlign: 'center', fontFamily: 'sans-serif' }}>Chargement...</div>;
  }

  if (!authed) {
    return (
      <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#1f2421', padding: 20, fontFamily: 'system-ui, sans-serif' }}>
        <form
          onSubmit={handleLogin}
          style={{ width: '100%', maxWidth: 380, background: '#f7f5f0', padding: 32, borderRadius: 16 }}
        >
          <div style={{ fontSize: 11, letterSpacing: '0.16em', color: '#8c7355', marginBottom: 6 }}>AGAFAY ECOLODGE</div>
          <h1 style={{ fontFamily: '"PP Fragment Serif", Georgia, serif', fontWeight: 400, fontSize: 26, margin: '0 0 18px', color: '#1f2421' }}>
            Administration
          </h1>
          <label style={{ display: 'block', fontSize: 13, marginBottom: 6, color: '#4a463f' }}>Mot de passe</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: '100%', padding: '11px 12px', borderRadius: 8, border: '1px solid #d6cec0', marginBottom: 14, boxSizing: 'border-box' }}
          />
          {authError && <p style={{ color: '#b91c1c', fontSize: 13, margin: '0 0 12px' }}>{authError}</p>}
          <button
            type="submit"
            style={{ width: '100%', padding: '12px', borderRadius: 999, border: 'none', background: '#1f2421', color: '#fff', fontSize: 14, cursor: 'pointer' }}
          >
            Connexion
          </button>
          <div style={{ marginTop: 14, textAlign: 'center' }}>
            <a href="/" style={{ fontSize: 12, color: '#8c7355', textDecoration: 'none' }}>← Retour au site</a>
          </div>
        </form>
      </main>
    );
  }

  const pendingCount = reservations.filter((r) => r.status === 'en_attente').length;
  const confirmedCount = reservations.filter((r) => r.status === 'confirmee').length;

  return (
    <main style={{ minHeight: '100vh', background: '#f7f5f0', color: '#1f2421', padding: '28px 24px 64px', fontFamily: 'system-ui, sans-serif' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto' }}>
        <header style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16, marginBottom: 28 }}>
          <div>
            <div style={{ fontSize: 11, letterSpacing: '0.16em', color: '#8c7355' }}>AGAFAY ECOLODGE · BACK-OFFICE</div>
            <h1 style={{ fontFamily: '"PP Fragment Serif", Georgia, serif', fontWeight: 400, fontSize: 30, margin: '4px 0 0' }}>
              Gestion des demandes de réservation
            </h1>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <a href="/" style={{ padding: '9px 16px', borderRadius: 999, border: '1px solid #d6cec0', color: '#1f2421', textDecoration: 'none', fontSize: 13 }}>
              Voir le site
            </a>
            <button
              onClick={handleLogout}
              style={{ padding: '9px 16px', borderRadius: 999, border: 'none', background: '#1f2421', color: '#fff', fontSize: 13, cursor: 'pointer' }}
            >
              Déconnexion
            </button>
          </div>
        </header>

        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 14, marginBottom: 24 }}>
          {[
            { label: 'Total demandes', val: reservations.length },
            { label: 'En attente', val: pendingCount },
            { label: 'Confirmées', val: confirmedCount },
            { label: 'Messages contact', val: contacts.length },
            { label: 'E-mails envoyés / journalisés', val: emails.length },
          ].map((k) => (
            <div key={k.label} style={{ background: '#fff', border: '1px solid #e6dfd3', borderRadius: 12, padding: 18 }}>
              <div style={{ fontSize: 12, color: '#6e6a62' }}>{k.label}</div>
              <div style={{ fontSize: 26, fontWeight: 600, marginTop: 4 }}>{k.val}</div>
            </div>
          ))}
        </section>

        <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
          {([
            ['reservations', `Réservations (${reservations.length})`],
            ['contacts', `Contacts (${contacts.length})`],
            ['emails', `Journal E-mails (${emails.length})`],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              style={{
                padding: '10px 18px',
                borderRadius: 999,
                border: '1px solid #d6cec0',
                background: tab === key ? '#1f2421' : '#fff',
                color: tab === key ? '#fff' : '#1f2421',
                fontSize: 13,
                cursor: 'pointer',
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === 'reservations' && (
          <>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && loadAll()}
                placeholder="Rechercher par référence, nom, e-mail, prestation..."
                style={{ flex: '1 1 260px', padding: '10px 14px', borderRadius: 8, border: '1px solid #d6cec0', background: '#fff' }}
              />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                style={{ padding: '10px 14px', borderRadius: 8, border: '1px solid #d6cec0', background: '#fff' }}
              >
                <option value="all">Tous les statuts</option>
                {Object.entries(STATUS_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>{v}</option>
                ))}
              </select>
              <button
                onClick={loadAll}
                style={{ padding: '10px 18px', borderRadius: 8, border: 'none', background: '#8c7355', color: '#fff', cursor: 'pointer' }}
              >
                Actualiser
              </button>
            </div>

            {reservations.length === 0 ? (
              <div style={{ background: '#fff', padding: 32, borderRadius: 12, textAlign: 'center', color: '#6e6a62' }}>
                Aucune demande enregistrée pour le moment.
              </div>
            ) : (
              <div style={{ display: 'grid', gap: 14 }}>
                {reservations.map((r) => {
                  const trackPath = `/suivi/?ref=${encodeURIComponent(r.reference)}&token=${encodeURIComponent(r.trackingToken)}`;
                  return (
                    <article key={r.id} style={{ background: '#fff', border: '1px solid #e6dfd3', borderRadius: 12, padding: 20 }}>
                      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12, marginBottom: 12 }}>
                        <div>
                          <strong style={{ fontSize: 16 }}>{r.reference}</strong>{' '}
                          <span style={{ fontSize: 12, color: '#8c7355', marginLeft: 6 }}>
                            [{r.lang.toUpperCase()}] · {new Date(r.createdAt).toLocaleString('fr-FR')}
                          </span>
                          <div style={{ fontSize: 15, marginTop: 4 }}>
                            <strong>{r.guestName}</strong> · {r.guestEmail} · {r.guestPhone}
                          </div>
                        </div>
                        <a
                          href={trackPath}
                          target="_blank"
                          rel="noreferrer"
                          style={{ fontSize: 12, color: '#8c7355', alignSelf: 'center' }}
                        >
                          Lien privé de suivi ↗
                        </a>
                      </div>

                      <div style={{ fontSize: 14, color: '#3e3a34', marginBottom: 12 }}>
                        <strong>Prestation :</strong> {r.serviceType} · <strong>Dates :</strong> {r.checkIn}
                        {r.checkOut ? ` → ${r.checkOut}` : ''} · <strong>Voyageurs :</strong> {r.adults} ad.
                        {r.children ? `, ${r.children} enf.` : ''}
                        {r.estimatedTotal ? ` · ${r.estimatedTotal}` : ''}
                      </div>
                      {r.message && (
                        <p style={{ fontSize: 13, background: '#faf8f5', padding: 10, borderRadius: 8, margin: '0 0 12px' }}>
                          {r.message}
                        </p>
                      )}

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
                        <input
                          value={draftNotes[r.reference] ?? r.adminNote}
                          onChange={(e) => setDraftNotes({ ...draftNotes, [r.reference]: e.target.value })}
                          placeholder="Note pour le client / équipe..."
                          style={{ flex: '1 1 240px', padding: '8px 12px', borderRadius: 8, border: '1px solid #d6cec0', fontSize: 13 }}
                        />
                        <select
                          value={r.status}
                          disabled={savingRef === r.reference}
                          onChange={(e) => updateStatus(r.reference, e.target.value as ReservationStatus)}
                          style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #d6cec0', fontSize: 13, background: '#f7f5f0' }}
                        >
                          {Object.entries(STATUS_LABELS).map(([k, v]) => (
                            <option key={k} value={k}>{v}</option>
                          ))}
                        </select>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}

        {tab === 'contacts' && (
          <div style={{ display: 'grid', gap: 12 }}>
            {contacts.length === 0 ? (
              <div style={{ background: '#fff', padding: 32, borderRadius: 12, textAlign: 'center', color: '#6e6a62' }}>
                Aucun message de contact pour le moment.
              </div>
            ) : (
              contacts.map((c) => (
                <article key={c.id} style={{ background: '#fff', border: '1px solid #e6dfd3', borderRadius: 12, padding: 18 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <strong>{c.name} ({c.email}{c.phone ? ` · ${c.phone}` : ''})</strong>
                    <span style={{ fontSize: 12, color: '#8c7355' }}>{new Date(c.createdAt).toLocaleString('fr-FR')}</span>
                  </div>
                  <div style={{ fontSize: 13, color: '#6e6a62', marginBottom: 6 }}>{c.subject}</div>
                  <p style={{ margin: 0, fontSize: 14 }}>{c.message}</p>
                </article>
              ))
            )}
          </div>
        )}

        {tab === 'emails' && (
          <div style={{ display: 'grid', gap: 10 }}>
            {emails.length === 0 ? (
              <div style={{ background: '#fff', padding: 32, borderRadius: 12, textAlign: 'center', color: '#6e6a62' }}>
                Aucun e-mail journalisé pour le moment.
              </div>
            ) : (
              emails.map((em) => (
                <article key={em.id} style={{ background: '#fff', border: '1px solid #e6dfd3', borderRadius: 10, padding: 14, fontSize: 13 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                    <strong>{em.subject}</strong>
                    <span style={{ color: '#8c7355' }}>{em.provider} · {em.status}</span>
                  </div>
                  <div style={{ color: '#5c5850', margin: '4px 0' }}>À : {em.to}</div>
                  <div style={{ color: '#6e6a62' }}>{em.previewText}</div>
                </article>
              ))
            )}
          </div>
        )}
      </div>
    </main>
  );
}

