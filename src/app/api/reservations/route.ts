import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { createReservation, listReservations } from '@/lib/db';
import { buildTrackingUrl, sendReservationCreatedEmails } from '@/lib/email';

export async function GET(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status') || 'all';
  const q = searchParams.get('q') || '';
  const items = listReservations({ status, q });
  return NextResponse.json({ reservations: items });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const guestName = String(body.guestName || body.name || '').trim();
    const guestEmail = String(body.guestEmail || body.email || '').trim();
    const guestPhone = String(body.guestPhone || body.phone || '').trim();
    const serviceType = String(body.serviceType || body.service || body.room || '').trim();
    const checkIn = String(body.checkIn || body.checkin || body.arrival || '').trim();
    const checkOut = String(body.checkOut || body.checkout || body.departure || '').trim();

    if (!guestName || !guestEmail || !guestPhone || !checkIn) {
      return NextResponse.json(
        { error: 'Champs obligatoires manquants (nom, e-mail, téléphone, date d’arrivée).' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(guestEmail)) {
      return NextResponse.json({ error: 'Adresse e-mail invalide.' }, { status: 400 });
    }

    const record = createReservation({
      lang: body.lang || 'fr',
      serviceType: serviceType || 'Séjour / Expérience Agafay Ecolodge',
      checkIn,
      checkOut,
      adults: Number(body.adults) || 2,
      children: Number(body.children) || 0,
      guestName,
      guestEmail,
      guestPhone,
      country: body.country || '',
      message: body.message || body.note || '',
      estimatedTotal: body.estimatedTotal || '',
    });

    await sendReservationCreatedEmails(record);

    const trackingUrl = buildTrackingUrl(record);

    return NextResponse.json(
      {
        ok: true,
        reference: record.reference,
        trackingToken: record.trackingToken,
        trackingUrl,
        status: record.status,
        reservation: {
          reference: record.reference,
          status: record.status,
          serviceType: record.serviceType,
          checkIn: record.checkIn,
          checkOut: record.checkOut,
          adults: record.adults,
          children: record.children,
          guestName: record.guestName,
          createdAt: record.createdAt,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('POST /api/reservations error:', err);
    return NextResponse.json(
      { error: 'Erreur lors de l’enregistrement de votre demande.' },
      { status: 500 }
    );
  }
}

