import { NextRequest, NextResponse } from 'next/server';
import {
  buildFallbackAvailability,
  getCalendarSoldOutDates,
  getLiveAvailability,
  inferLodgeId,
  isValidIsoDate,
} from '@/lib/beds24';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const mode = searchParams.get('mode') || '';
  const roomsCount = Math.max(1, Number(searchParams.get('rooms') || searchParams.get('roomsCount') || 1) || 1);

  if (mode === 'calendar') {
    const startDate = searchParams.get('startDate') || '';
    const endDate = searchParams.get('endDate') || '';
    const lodgeId = inferLodgeId(searchParams.get('room') || searchParams.get('roomId') || '');
    if (!isValidIsoDate(startDate) || !isValidIsoDate(endDate) || endDate < startDate) {
      return NextResponse.json({ ok: false, soldOutDates: [] }, { status: 400 });
    }
    try {
      const cal = await getCalendarSoldOutDates({ startDate, endDate, roomsCount, lodgeId });
      return NextResponse.json({ ok: true, ...cal });
    } catch (err) {
      console.error('GET /api/availability?mode=calendar Beds24 error:', err);
      return NextResponse.json({ ok: true, source: 'fallback', soldOutDates: [] });
    }
  }

  const checkInRaw = searchParams.get('checkin') || searchParams.get('checkIn') || '';
  const checkOutRaw = searchParams.get('checkout') || searchParams.get('checkOut') || '';
  const checkIn = isValidIsoDate(checkInRaw) ? checkInRaw : null;
  const checkOut = isValidIsoDate(checkOutRaw) ? checkOutRaw : null;
  const adults = Math.max(1, Number(searchParams.get('adults') || 2) || 2);
  const children = Math.max(0, Number(searchParams.get('children') || 0) || 0);

  try {
    const result = await getLiveAvailability({
      checkIn,
      checkOut,
      roomsCount,
      adults,
      children,
    });
    return NextResponse.json({ ok: true, ...result });
  } catch (err) {
    console.error('GET /api/availability Beds24 error:', err);
    const fallback = buildFallbackAvailability({ checkIn, checkOut, roomsCount });
    return NextResponse.json({
      ok: true,
      ...fallback,
      warning: 'Live availability temporarily unavailable; showing standard rates.',
    });
  }
}

