import nodemailer from 'nodemailer';
import {
  ContactRecord,
  logEmail,
  ReservationRecord,
  ReservationStatus,
  SupportedLang,
} from './db';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:8080').replace(/\/$/, '');
const DEFAULT_TEAM_EMAILS = ['contact@agafayecolodge.com', 'agafayecolodge@gmail.com'];
const TEAM_EMAILS = (
  process.env.TEAM_NOTIFICATION_EMAIL
    ? process.env.TEAM_NOTIFICATION_EMAIL.split(',').map((s) => s.trim()).filter(Boolean)
    : DEFAULT_TEAM_EMAILS
);
const EMAIL_FROM = process.env.EMAIL_FROM || 'Agafay Ecolodge <contact@agafayecolodge.com>';

const STATUS_LABELS: Record<SupportedLang, Record<ReservationStatus, string>> = {
  fr: {
    en_attente: 'En attente de vérification',
    en_cours: 'En cours de traitement',
    confirmee: 'Confirmée',
    refusee: 'Non disponible',
    annulee: 'Annulée',
  },
  en: {
    en_attente: 'Pending verification',
    en_cours: 'In progress',
    confirmee: 'Confirmed',
    refusee: 'Unavailable',
    annulee: 'Cancelled',
  },
  es: {
    en_attente: 'Pendiente de verificación',
    en_cours: 'En proceso',
    confirmee: 'Confirmada',
    refusee: 'No disponible',
    annulee: 'Cancelada',
  },
  de: {
    en_attente: 'Wartet auf Prüfung',
    en_cours: 'In Bearbeitung',
    confirmee: 'Bestätigt',
    refusee: 'Nicht verfügbar',
    annulee: 'Storniert',
  },
  it: {
    en_attente: 'In attesa di verifica',
    en_cours: 'In lavorazione',
    confirmee: 'Confermata',
    refusee: 'Non disponibile',
    annulee: 'Annullata',
  },
};

const GUEST_COPY: Record<
  SupportedLang,
  {
    subjectNew: (ref: string) => string;
    subjectConfirmed: (ref: string) => string;
    subjectStatus: (ref: string, status: string) => string;
    greeting: (name: string) => string;
    introNew: string;
    introConfirmed: string;
    introStatus: (status: string) => string;
    trackCta: string;
    footer: string;
  }
> = {
  fr: {
    subjectNew: (ref) => `Votre demande de réservation ${ref} — Agafay Ecolodge`,
    subjectConfirmed: (ref) => `Confirmation de votre réservation ${ref} — Agafay Ecolodge`,
    subjectStatus: (ref, st) => `Mise à jour de votre demande ${ref} : ${st} — Agafay Ecolodge`,
    greeting: (n) => `Bonjour ${n},`,
    introNew:
      'Nous avons bien enregistré votre demande de réservation à Agafay Ecolodge. Notre équipe vérifie la disponibilité et vous répondra sous 24 heures.',
    introConfirmed:
      'Votre réservation à Agafay Ecolodge est confirmée immédiatement. Vous trouverez ci-dessous le récapitulatif de votre séjour.',
    introStatus: (st) => `Le statut de votre demande de réservation est désormais : ${st}.`,
    trackCta: 'Suivre ma demande en ligne',
    footer: 'Agafay Ecolodge · Désert d’Agafay, Marrakech · +212 666 56 38 71',
  },
  en: {
    subjectNew: (ref) => `Your booking request ${ref} — Agafay Ecolodge`,
    subjectConfirmed: (ref) => `Booking confirmed ${ref} — Agafay Ecolodge`,
    subjectStatus: (ref, st) => `Update on your booking request ${ref}: ${st} — Agafay Ecolodge`,
    greeting: (n) => `Hello ${n},`,
    introNew:
      'We have received your booking request at Agafay Ecolodge. Our team is checking availability and will reply within 24 hours.',
    introConfirmed:
      'Your booking at Agafay Ecolodge is confirmed. Here is the summary of your stay.',
    introStatus: (st) => `Your booking request status has been updated to: ${st}.`,
    trackCta: 'Track my request online',
    footer: 'Agafay Ecolodge · Agafay Desert, Marrakech · +212 666 56 38 71',
  },
  es: {
    subjectNew: (ref) => `Su solicitud de reserva ${ref} — Agafay Ecolodge`,
    subjectConfirmed: (ref) => `Reserva confirmada ${ref} — Agafay Ecolodge`,
    subjectStatus: (ref, st) => `Actualización de su solicitud ${ref}: ${st} — Agafay Ecolodge`,
    greeting: (n) => `Hola ${n},`,
    introNew:
      'Hemos registrado su solicitud de reserva en Agafay Ecolodge. Nuestro equipo comprobará la disponibilidad y le responderá en menos de 24 horas.',
    introConfirmed:
      'Su reserva en Agafay Ecolodge ha sido confirmada al instante. A continuación encontrará el resumen de su estancia.',
    introStatus: (st) => `El estado de su solicitud de reserva es ahora: ${st}.`,
    trackCta: 'Seguir mi solicitud en línea',
    footer: 'Agafay Ecolodge · Desierto de Agafay, Marrakech · +212 666 56 38 71',
  },
  de: {
    subjectNew: (ref) => `Ihre Buchungsanfrage ${ref} — Agafay Ecolodge`,
    subjectConfirmed: (ref) => `Buchungsbestätigung ${ref} — Agafay Ecolodge`,
    subjectStatus: (ref, st) => `Status-Update zu Ihrer Anfrage ${ref}: ${st} — Agafay Ecolodge`,
    greeting: (n) => `Hallo ${n},`,
    introNew:
      'Wir haben Ihre Buchungsanfrage bei Agafay Ecolodge erhalten. Unser Team prüft die Verfügbarkeit und meldet sich innerhalb von 24 Stunden.',
    introConfirmed:
      'Ihre Buchung im Agafay Ecolodge wurde sofort bestätigt. Unten finden Sie Ihre Aufenthaltsübersicht.',
    introStatus: (st) => `Der Status Ihrer Buchungsanfrage lautet jetzt: ${st}.`,
    trackCta: 'Meine Anfrage online verfolgen',
    footer: 'Agafay Ecolodge · Agafay-Wüste, Marrakesch · +212 666 56 38 71',
  },
  it: {
    subjectNew: (ref) => `La tua richiesta di prenotazione ${ref} — Agafay Ecolodge`,
    subjectConfirmed: (ref) => `Prenotazione confermata ${ref} — Agafay Ecolodge`,
    subjectStatus: (ref, st) => `Aggiornamento sulla richiesta ${ref}: ${st} — Agafay Ecolodge`,
    greeting: (n) => `Ciao ${n},`,
    introNew:
      'Abbiamo ricevuto la tua richiesta di prenotazione presso Agafay Ecolodge. Il nostro team verificherà la disponibilità e risponderà entro 24 ore.',
    introConfirmed:
      'La tua prenotazione presso Agafay Ecolodge è confermata. Qui sotto trovi il riepilogo del tuo soggiorno.',
    introStatus: (st) => `Lo stato della tua richiesta di prenotazione è ora: ${st}.`,
    trackCta: 'Segui la mia richiesta online',
    footer: 'Agafay Ecolodge · Deserto di Agafay, Marrakech · +212 666 56 38 71',
  },
};

async function sendRawEmail(params: {
  to: string;
  subject: string;
  html: string;
  text: string;
  reference?: string;
  replyTo?: string;
}): Promise<void> {
  // 1. Try Resend API if configured
  if (process.env.RESEND_API_KEY) {
    try {
      const payload: Record<string, unknown> = {
        from: EMAIL_FROM,
        to: [params.to],
        subject: params.subject,
        html: params.html,
        text: params.text,
      };
      if (params.replyTo) {
        payload.reply_to = params.replyTo;
      }
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const errBody = await res.text();
        throw new Error(`Resend ${res.status}: ${errBody}`);
      }
      logEmail({
        to: params.to,
        subject: params.subject,
        provider: 'resend',
        status: 'sent',
        reference: params.reference,
        previewText: params.text.slice(0, 280),
      });
      return;
    } catch (err) {
      logEmail({
        to: params.to,
        subject: params.subject,
        provider: 'resend',
        status: 'failed',
        error: err instanceof Error ? err.message : String(err),
        reference: params.reference,
        previewText: params.text.slice(0, 280),
      });
      return;
    }
  }

  // 2. Try SMTP if configured
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: Number(process.env.SMTP_PORT || 587) === 465,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });
      await transporter.sendMail({
        from: EMAIL_FROM,
        to: params.to,
        replyTo: params.replyTo,
        subject: params.subject,
        html: params.html,
        text: params.text,
      });
      logEmail({
        to: params.to,
        subject: params.subject,
        provider: 'smtp',
        status: 'sent',
        reference: params.reference,
        previewText: params.text.slice(0, 280),
      });
      return;
    } catch (err) {
      logEmail({
        to: params.to,
        subject: params.subject,
        provider: 'smtp',
        status: 'failed',
        error: err instanceof Error ? err.message : String(err),
        reference: params.reference,
        previewText: params.text.slice(0, 280),
      });
      return;
    }
  }

  // 3. Fallback: persist in local email outbox log (inspectable in /admin)
  logEmail({
    to: params.to,
    subject: params.subject,
    provider: 'local-log',
    status: 'logged',
    reference: params.reference,
    previewText: params.text.slice(0, 280),
  });
}

export function buildTrackingUrl(rec: ReservationRecord): string {
  return `${SITE_URL}/suivi/?ref=${encodeURIComponent(rec.reference)}&token=${encodeURIComponent(rec.trackingToken)}`;
}

export async function sendReservationCreatedEmails(rec: ReservationRecord): Promise<void> {
  const copy = GUEST_COPY[rec.lang] || GUEST_COPY.fr;
  const trackingUrl = buildTrackingUrl(rec);
  const statusLabel = (STATUS_LABELS[rec.lang] || STATUS_LABELS.fr)[rec.status];
  const isConfirmed = rec.status === 'confirmee';
  const introText = isConfirmed ? copy.introConfirmed : copy.introNew;

  const guestHtml = `
    <div style="font-family:Georgia,serif;max-width:600px;margin:0 auto;color:#1f2421;background:#f7f5f0;padding:32px;border-radius:12px;">
      <p style="letter-spacing:0.18em;font-size:12px;text-transform:uppercase;color:#8c7355;margin:0 0 8px;">Agafay Ecolodge</p>
      <h1 style="font-size:24px;font-weight:400;margin:0 0 16px;">${copy.greeting(rec.guestName)}</h1>
      <p style="font-family:sans-serif;font-size:15px;line-height:1.6;">${introText}</p>
      <div style="background:#ffffff;border:1px solid #e6dfd3;border-radius:8px;padding:18px;margin:20px 0;font-family:sans-serif;font-size:14px;line-height:1.7;">
        <strong>Référence :</strong> ${rec.reference}<br/>
        <strong>Statut :</strong> ${statusLabel}<br/>
        <strong>Prestation :</strong> ${rec.serviceType}<br/>
        <strong>Arrivée :</strong> ${rec.checkIn}${rec.checkOut ? ` → ${rec.checkOut}` : ''}<br/>
        <strong>Voyageurs :</strong> ${rec.adults} adulte(s)${rec.children ? `, ${rec.children} enfant(s)` : ''}
        ${rec.estimatedTotal ? `<br/><strong>Estimation :</strong> ${rec.estimatedTotal}` : ''}
      </div>
      <p style="text-align:center;margin:24px 0;">
        <a href="${trackingUrl}" style="display:inline-block;background:#1f2421;color:#ffffff;text-decoration:none;padding:12px 24px;border-radius:999px;font-family:sans-serif;font-size:14px;">${copy.trackCta}</a>
      </p>
      <p style="font-family:sans-serif;font-size:12px;color:#6e6a62;border-top:1px solid #e6dfd3;padding-top:16px;">${copy.footer}</p>
    </div>
  `;

  const guestText = `${copy.greeting(rec.guestName)}\n\n${introText}\n\nRef: ${rec.reference}\nStatut: ${statusLabel}\nPrestation: ${rec.serviceType}\nDates: ${rec.checkIn}${rec.checkOut ? ' -> ' + rec.checkOut : ''}\nSuivi: ${trackingUrl}\n\n${copy.footer}`;

  const beds24Badge = rec.beds24BookingIds?.length
    ? `<li><strong>Beds24 Confirmed ID :</strong> ${rec.beds24BookingIds.join(', ')}</li>`
    : '';

  const teamHtml = `
    <div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#1f2421;">
      <h2>${isConfirmed ? 'Réservation reçue &amp; enregistrée sur Beds24' : 'Nouvelle demande de réservation'} — ${rec.reference}</h2>
      <p><strong>${rec.guestName}</strong> a effectué une demande de réservation sur le site et attend votre confirmation.</p>
      <ul>
        <li><strong>Client :</strong> ${rec.guestName}</li>
        <li><strong>E-mail client :</strong> <a href="mailto:${rec.guestEmail}">${rec.guestEmail}</a></li>
        <li><strong>Téléphone / WhatsApp :</strong> ${rec.guestPhone}</li>
        <li><strong>Langue :</strong> ${rec.lang.toUpperCase()}</li>
        <li><strong>Prestation :</strong> ${rec.serviceType}</li>
        <li><strong>Dates :</strong> ${rec.checkIn}${rec.checkOut ? ` au ${rec.checkOut}` : ''}</li>
        <li><strong>Voyageurs :</strong> ${rec.adults} adulte(s), ${rec.children} enfant(s)</li>
        ${rec.estimatedTotal ? `<li><strong>Montant :</strong> ${rec.estimatedTotal}</li>` : ''}
        ${beds24Badge}
        ${rec.message ? `<li><strong>Message :</strong> ${rec.message}</li>` : ''}
      </ul>
      <p style="font-size:13px;color:#5c5850;">Astuce : cliquez simplement sur <strong>Répondre</strong> pour écrire directement à ${rec.guestName} (${rec.guestEmail}).</p>
      <p><a href="${SITE_URL}/admin/">Ouvrir le tableau de bord Admin</a></p>
    </div>
  `;

  const teamText = `${rec.guestName} (${rec.guestEmail} / ${rec.guestPhone}) — ${isConfirmed ? 'Confirmée Beds24' : 'En attente de confirmation'} | ${rec.reference} | ${rec.serviceType} | ${rec.checkIn}${rec.checkOut ? ' -> ' + rec.checkOut : ''} | ${rec.adults} ad., ${rec.children} enf. | Admin: ${SITE_URL}/admin/`;

  await Promise.all([
    sendRawEmail({
      to: rec.guestEmail,
      subject: isConfirmed ? copy.subjectConfirmed(rec.reference) : copy.subjectNew(rec.reference),
      html: guestHtml,
      text: guestText,
      reference: rec.reference,
    }),
    ...TEAM_EMAILS.map((teamEmail) =>
      sendRawEmail({
        to: teamEmail,
        replyTo: rec.guestEmail,
        subject: `[${rec.guestName}] ${isConfirmed ? 'Réservation Beds24' : 'Demande de réservation'} ${rec.reference} — ${rec.checkIn}${rec.checkOut ? ` → ${rec.checkOut}` : ''}`,
        html: teamHtml,
        text: teamText,
        reference: rec.reference,
      })
    ),
  ]);
}

export async function sendReservationStatusEmail(rec: ReservationRecord): Promise<void> {
  const copy = GUEST_COPY[rec.lang] || GUEST_COPY.fr;
  const statusLabel = (STATUS_LABELS[rec.lang] || STATUS_LABELS.fr)[rec.status];
  const trackingUrl = buildTrackingUrl(rec);

  const html = `
    <div style="font-family:Georgia,serif;max-width:600px;margin:0 auto;color:#1f2421;background:#f7f5f0;padding:32px;border-radius:12px;">
      <p style="letter-spacing:0.18em;font-size:12px;text-transform:uppercase;color:#8c7355;margin:0 0 8px;">Agafay Ecolodge</p>
      <h1 style="font-size:24px;font-weight:400;margin:0 0 16px;">${copy.greeting(rec.guestName)}</h1>
      <p style="font-family:sans-serif;font-size:15px;line-height:1.6;">${copy.introStatus(statusLabel)}</p>
      ${rec.adminNote ? `<p style="font-family:sans-serif;font-size:14px;background:#fff;padding:14px;border:1px solid #e6dfd3;border-radius:8px;">${rec.adminNote}</p>` : ''}
      <p style="text-align:center;margin:24px 0;">
        <a href="${trackingUrl}" style="display:inline-block;background:#1f2421;color:#ffffff;text-decoration:none;padding:12px 24px;border-radius:999px;font-family:sans-serif;font-size:14px;">${copy.trackCta}</a>
      </p>
      <p style="font-family:sans-serif;font-size:12px;color:#6e6a62;border-top:1px solid #e6dfd3;padding-top:16px;">${copy.footer}</p>
    </div>
  `;

  const text = `${copy.greeting(rec.guestName)}\n\n${copy.introStatus(statusLabel)}\n${rec.adminNote ? `Note: ${rec.adminNote}\n` : ''}\nSuivi: ${trackingUrl}\n\n${copy.footer}`;

  await sendRawEmail({
    to: rec.guestEmail,
    subject: copy.subjectStatus(rec.reference, statusLabel),
    html,
    text,
    reference: rec.reference,
  });
}

export async function sendContactNotificationEmail(rec: ContactRecord): Promise<void> {
  const html = `
    <div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#1f2421;">
      <h2>Nouveau message de contact — Agafay Ecolodge</h2>
      <p><strong>Nom :</strong> ${rec.name}<br/>
      <strong>E-mail :</strong> ${rec.email}<br/>
      <strong>Téléphone :</strong> ${rec.phone || '—'}<br/>
      <strong>Sujet :</strong> ${rec.subject}</p>
      <p style="background:#f7f5f0;padding:16px;border-radius:8px;">${rec.message}</p>
    </div>
  `;
  await Promise.all(
    TEAM_EMAILS.map((teamEmail) =>
      sendRawEmail({
        to: teamEmail,
        replyTo: rec.email,
        subject: `[Contact] ${rec.name} — ${rec.subject}`,
        html,
        text: `Contact de ${rec.name} (${rec.email} / ${rec.phone}): ${rec.message}`,
      })
    )
  );
}

