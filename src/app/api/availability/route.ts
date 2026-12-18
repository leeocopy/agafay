import { NextRequest, NextResponse } from 'next/server';
import { buildFallbackAvailability, getLiveAvailability, isValidIsoDate } from '@/lib/beds24';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const checkInRaw = searchParams.get('checkin') || searchParams.get('checkIn') || '';
  const checkOutRaw = searchParams.get('checkout') || searchParams.get('checkOut') || '';
  const checkIn = isValidIsoDate(checkInRaw) ? checkInRaw : null;
  const checkOut = isValidIsoDate(checkOutRaw) ? checkOutRaw : null;
  const roomsCount = Math.max(1, Number(searchParams.get('rooms') || searchParams.get('roomsCount') || 1) || 1);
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

