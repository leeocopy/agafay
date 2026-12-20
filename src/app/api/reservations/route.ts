import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import {
  createBeds24Booking,
  getLiveAvailability,
  inferLodgeId,
  isBeds24Configured,
  isValidIsoDate,
  UnavailabilityReason,
} from '@/lib/beds24';
import { createReservation, listReservations, SupportedLang } from '@/lib/db';
import { buildTrackingUrl, sendReservationCreatedEmails } from '@/lib/email';

function unavailableMessage(
  lang: SupportedLang,
  reason: UnavailabilityReason,
  minStay: number,
  maxPeople: number
): string {
  const copy: Record<SupportedLang, Record<string, string>> = {
    fr: {
      min_stay: `Séjour minimum requis sur ces dates : ${minStay} nuit(s).`,
      max_guests: `Capacité maximale de cet hébergement : ${maxPeople} personne(s) par unité.`,
      insufficient_units: `Pas assez d’unités disponibles sur ces dates.`,
      sold_out: `Cet hébergement n’est plus disponible sur les dates sélectionnées.`,
    },
    en: {
      min_stay: `Minimum stay required for these dates: ${minStay} night(s).`,
      max_guests: `Maximum capacity for this lodging: ${maxPeople} guest(s) per unit.`,
      insufficient_units: `Not enough units available for the selected dates.`,
      sold_out: `This lodging is sold out for the selected dates.`,
    },
    es: {
      min_stay: `Estancia mínima requerida para estas fechas: ${minStay} noche(s).`,
      max_guests: `Capacidad máxima de este alojamiento: ${maxPeople} persona(s) por unidad.`,
      insufficient_units: `No hay suficientes unidades disponibles para estas fechas.`,
      sold_out: `Este alojamiento está completo para las fechas seleccionadas.`,
    },
    de: {
      min_stay: `Mindestaufenthalt für diese Daten: ${minStay} Nacht/Nächte.`,
      max_guests: `Maximale Belegung dieser Unterkunft: ${maxPeople} Person(en) pro Einheit.`,
      insufficient_units: `Nicht genügend Einheiten für diese Daten verfügbar.`,
      sold_out: `Diese Unterkunft ist für die gewählten Daten ausgebucht.`,
    },
    it: {
      min_stay: `Soggiorno minimo richiesto per queste date: ${minStay} notte/i.`,
      max_guests: `Capacità massima di questo alloggio: ${maxPeople} persona/e per unità.`,
      insufficient_units: `Non ci sono abbastanza unità disponibili per queste date.`,
      sold_out: `Questo alloggio è al completo per le date selezionate.`,
    },
  };
  return (copy[lang] || copy.fr)[reason || 'sold_out'];
}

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

    const lang = (['fr', 'en', 'es', 'de', 'it'].includes(String(body.lang || '').toLowerCase())
      ? String(body.lang).toLowerCase()
      : 'fr') as SupportedLang;
    const adults = Math.max(1, Number(body.adults) || 2);
    const children = Math.max(0, Number(body.children) || 0);
    const roomsCount = Math.max(1, Number(body.roomsCount || body.rooms) || 1);
    const lodgeId = inferLodgeId(body.roomId || body.lodgeId || serviceType);

    let initialStatus: 'en_attente' | 'confirmee' = 'en_attente';
    let statusNote: string | undefined;
    let beds24BookingIds: number[] | undefined;
    let resolvedEstimatedTotal = String(body.estimatedTotal || '').trim();

    if (
      lodgeId &&
      isBeds24Configured() &&
      isValidIsoDate(checkIn) &&
      isValidIsoDate(checkOut) &&
      checkOut > checkIn
    ) {
      const avail = await getLiveAvailability({
        checkIn,
        checkOut,
        roomsCount,
        adults,
        children,
      });
      const roomAvail = avail.rooms[lodgeId];
      if (!roomAvail || !roomAvail.available) {
        return NextResponse.json(
          {
            error: unavailableMessage(
              lang,
              roomAvail?.reason || 'sold_out',
              roomAvail?.minStay || 1,
              roomAvail?.maxPeople || 2
            ),
            code: roomAvail?.reason || 'sold_out',
            unitsAvailable: roomAvail?.unitsAvailable ?? 0,
            minStay: roomAvail?.minStay ?? 1,
          },
          { status: 409 }
        );
      }

      const authoritativeTotal =
        roomAvail.totalPriceEur ?? roomAvail.nightlyRateEur * Math.max(1, roomAvail.nightsCount) * roomsCount;
      const unitPriceEur = Math.round(authoritativeTotal / roomsCount);
      resolvedEstimatedTotal = `${authoritativeTotal} €`;

      const b24 = await createBeds24Booking({
        lodgeId,
        checkIn,
        checkOut,
        adults,
        children,
        roomsCount,
        guestName,
        guestEmail,
        guestPhone,
        country: body.country || '',
        message: body.message || body.note || '',
        unitPriceEur,
      });

      initialStatus = 'confirmee';
      beds24BookingIds = b24.bookingIds;
      statusNote = `Confirmée automatiquement sur Beds24 (Booking ID: ${b24.bookingIds.join(', ')})`;
    }

    const record = createReservation({
      lang,
      serviceType: serviceType || 'Séjour / Expérience Agafay Ecolodge',
      checkIn,
      checkOut,
      adults,
      children,
      guestName,
      guestEmail,
      guestPhone,
      country: body.country || '',
      message: body.message || body.note || '',
      estimatedTotal: resolvedEstimatedTotal,
      initialStatus,
      statusNote,
      beds24BookingIds,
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
        beds24Confirmed: Boolean(beds24BookingIds?.length),
        beds24BookingIds: beds24BookingIds || [],
        reservation: {
          reference: record.reference,
          status: record.status,
          serviceType: record.serviceType,
          checkIn: record.checkIn,
          checkOut: record.checkOut,
          adults: record.adults,
          children: record.children,
          guestName: record.guestName,
          estimatedTotal: record.estimatedTotal,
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

