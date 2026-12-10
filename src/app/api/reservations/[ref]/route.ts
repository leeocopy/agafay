import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import {
  deleteReservation,
  getReservationByRef,
  ReservationStatus,
  updateReservation,
} from '@/lib/db';
import { sendReservationStatusEmail } from '@/lib/email';

const VALID_STATUSES: ReservationStatus[] = [
  'en_attente',
  'en_cours',
  'confirmee',
  'refusee',
  'annulee',
];

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ ref: string }> }
) {
  const { ref } = await context.params;
  const record = getReservationByRef(ref);
  if (!record) {
    return NextResponse.json({ error: 'Demande introuvable.' }, { status: 404 });
  }

  const isAdmin = await isAdminAuthenticated();
  const { searchParams } = new URL(request.url);
  const token = searchParams.get('token') || '';

  if (isAdmin) {
    return NextResponse.json({ reservation: record });
  }

  if (!token || token !== record.trackingToken) {
    return NextResponse.json(
      { error: 'Lien de suivi invalide ou jeton manquant.' },
      { status: 403 }
    );
  }

  // Return safe guest view (no internal secrets)
  return NextResponse.json({
    reservation: {
      reference: record.reference,
      status: record.status,
      lang: record.lang,
      serviceType: record.serviceType,
      checkIn: record.checkIn,
      checkOut: record.checkOut,
      adults: record.adults,
      children: record.children,
      guestName: record.guestName,
      estimatedTotal: record.estimatedTotal,
      adminNote: record.adminNote,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
      history: record.history,
    },
  });
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ ref: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
  }

  const { ref } = await context.params;
  const body = await request.json();

  if (body.status && !VALID_STATUSES.includes(body.status)) {
    return NextResponse.json({ error: 'Statut invalide.' }, { status: 400 });
  }

  const existing = getReservationByRef(ref);
  if (!existing) {
    return NextResponse.json({ error: 'Demande introuvable.' }, { status: 404 });
  }

  const updated = updateReservation(ref, {
    status: body.status,
    adminNote: typeof body.adminNote === 'string' ? body.adminNote : undefined,
  });

  if (!updated) {
    return NextResponse.json({ error: 'Erreur de mise à jour.' }, { status: 500 });
  }

  if (body.notifyGuest !== false && body.status && body.status !== existing.status) {
    await sendReservationStatusEmail(updated);
  }

  return NextResponse.json({ ok: true, reservation: updated });
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ ref: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
  }
  const { ref } = await context.params;
  const ok = deleteReservation(ref);
  if (!ok) {
    return NextResponse.json({ error: 'Demande introuvable.' }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}

