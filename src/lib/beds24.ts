export type LodgeSlug =
  | 'tente-vue-piscine'
  | 'tente-vue-jardin'
  | 'suite-deluxe-baignoire'
  | 'chambre-royale-familiale'
  | 'tente-triple-vue-jardin';

export interface LodgeMeta {
  slug: LodgeSlug;
  beds24RoomId: number;
  beds24Name: string;
  defaultRateEur: number;
  maxPeople: number;
  qty: number;
}

export const LODGE_ROOM_MAP: Record<LodgeSlug, LodgeMeta> = {
  'tente-vue-piscine': {
    slug: 'tente-vue-piscine',
    beds24RoomId: 770810,
    beds24Name: 'King Room with Pool View',
    defaultRateEur: 200,
    maxPeople: 3,
    qty: 5,
  },
  'tente-vue-jardin': {
    slug: 'tente-vue-jardin',
    beds24RoomId: 770811,
    beds24Name: 'King Room with Garden View',
    defaultRateEur: 200,
    maxPeople: 3,
    qty: 1,
  },
  'suite-deluxe-baignoire': {
    slug: 'suite-deluxe-baignoire',
    beds24RoomId: 770812,
    beds24Name: 'Queen Room with Spa Bath',
    defaultRateEur: 300,
    maxPeople: 2,
    qty: 2,
  },
  'chambre-royale-familiale': {
    slug: 'chambre-royale-familiale',
    beds24RoomId: 770813,
    beds24Name: 'Deluxe Family Suite',
    defaultRateEur: 500,
    maxPeople: 3,
    qty: 1,
  },
  'tente-triple-vue-jardin': {
    slug: 'tente-triple-vue-jardin',
    beds24RoomId: 770814,
    beds24Name: 'Triple Room with Garden View',
    defaultRateEur: 280,
    maxPeople: 4,
    qty: 1,
  },
};

const ALL_LODGES = Object.values(LODGE_ROOM_MAP);

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function inferLodgeId(input?: string | null): LodgeSlug | null {
  if (!input) return null;
  const raw = String(input).trim();
  if ((raw as LodgeSlug) in LODGE_ROOM_MAP) {
    return raw as LodgeSlug;
  }

  const norm = normalizeText(raw);
  if (!norm) return null;

  // Exclude non-Beds24 packages & activities explicitly
  if (
    norm.includes('pass journee') ||
    norm.includes('day pass') ||
    norm.includes('pase de dia') ||
    norm.includes('tagespass') ||
    norm.includes('pass soiree') ||
    norm.includes('evening pass') ||
    norm.includes('pase de noche') ||
    norm.includes('abendpass') ||
    norm.includes('restaurant') ||
    norm.includes('quad') ||
    norm.includes('buggy') ||
    norm.includes('dromadaire') ||
    norm.includes('camel') ||
    norm.includes('experience')
  ) {
    return null;
  }

  if (
    norm.includes('pool view') ||
    norm.includes('vue piscine') ||
    norm.includes('vista piscina') ||
    norm.includes('poolblick') ||
    norm.includes('770810')
  ) {
    return 'tente-vue-piscine';
  }

  if (
    norm.includes('triple') ||
    norm.includes('dreibett') ||
    norm.includes('770814')
  ) {
    return 'tente-triple-vue-jardin';
  }

  if (
    norm.includes('garden view') ||
    norm.includes('vue jardin') ||
    norm.includes('vista jardin') ||
    norm.includes('gartenblick') ||
    norm.includes('770811')
  ) {
    return 'tente-vue-jardin';
  }

  if (
    norm.includes('baignoire') ||
    norm.includes('spa bath') ||
    norm.includes('bañera') ||
    norm.includes('banera') ||
    norm.includes('badewanne') ||
    norm.includes('suite deluxe') ||
    norm.includes('deluxe suite') ||
    norm.includes('770812')
  ) {
    return 'suite-deluxe-baignoire';
  }

  if (
    norm.includes('royale') ||
    norm.includes('royal') ||
    norm.includes('family suite') ||
    norm.includes('suite real') ||
    norm.includes('konigliche') ||
    norm.includes('770813')
  ) {
    return 'chambre-royale-familiale';
  }

  return null;
}

const BEDS24_BASE_URL = 'https://api.beds24.com/v2';

let cachedToken: string | null = null;
let cachedTokenExpiresAt = 0;

export function isBeds24Configured(): boolean {
  return Boolean(process.env.BEDS24_REFRESH_TOKEN && process.env.BEDS24_REFRESH_TOKEN.trim());
}

export function getBeds24PropertyId(): number {
  const parsed = Number(process.env.BEDS24_PROPERTY_ID || '374485');
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 374485;
}

export async function getBeds24AccessToken(forceRefresh = false): Promise<string> {
  const now = Date.now();
  if (!forceRefresh && cachedToken && now < cachedTokenExpiresAt - 5 * 60 * 1000) {
    return cachedToken;
  }

  const refreshToken = process.env.BEDS24_REFRESH_TOKEN?.trim();
  if (!refreshToken) {
    throw new Error('BEDS24_REFRESH_TOKEN is not configured');
  }

  const res = await fetch(`${BEDS24_BASE_URL}/authentication/token`, {
    method: 'GET',
    headers: {
      accept: 'application/json',
      refreshToken,
    },
    cache: 'no-store',
  });

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`Beds24 token refresh failed (${res.status}): ${body.slice(0, 200)}`);
  }

  const json = (await res.json()) as { token?: string; expiresIn?: number };
  if (!json.token) {
    throw new Error('Beds24 token refresh returned empty token');
  }

  cachedToken = json.token;
  const expiresInSec = Number(json.expiresIn) || 3600;
  cachedTokenExpiresAt = now + expiresInSec * 1000;
  return cachedToken;
}

async function beds24Fetch(path: string, init: RequestInit = {}, retryOnAuth = true): Promise<Response> {
  const token = await getBeds24AccessToken(false);
  const res = await fetch(`${BEDS24_BASE_URL}${path}`, {
    ...init,
    cache: 'no-store',
    headers: {
      accept: 'application/json',
      ...(init.headers || {}),
      token,
    },
  });

  if (res.status === 401 && retryOnAuth) {
    const freshToken = await getBeds24AccessToken(true);
    return fetch(`${BEDS24_BASE_URL}${path}`, {
      ...init,
      cache: 'no-store',
      headers: {
        accept: 'application/json',
        ...(init.headers || {}),
        token: freshToken,
      },
    });
  }

  return res;
}

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export function isValidIsoDate(value?: string | null): value is string {
  return Boolean(value && ISO_DATE_RE.test(value));
}

export function addDaysIso(isoDate: string, deltaDays: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
  return dt.toISOString().slice(0, 10);
}

export function listStayNights(checkIn: string, checkOut: string): string[] {
  if (!isValidIsoDate(checkIn) || !isValidIsoDate(checkOut) || checkOut <= checkIn) {
    return [];
  }
  const nights: string[] = [];
  let cursor = checkIn;
  let guard = 0;
  while (cursor < checkOut && guard < 90) {
    nights.push(cursor);
    cursor = addDaysIso(cursor, 1);
    guard += 1;
  }
  return nights;
}

interface CalendarSpan {
  from?: string;
  to?: string;
  numAvail?: number | null;
  minStay?: number | null;
  maxStay?: number | null;
  price1?: number | null;
  override?: string | null;
}

interface CalendarRoomData {
  roomId: number;
  propertyId?: number;
  name?: string;
  calendar?: CalendarSpan[];
}

export type UnavailabilityReason = 'sold_out' | 'insufficient_units' | 'min_stay' | 'max_guests' | null;

export interface RoomAvailability {
  slug: LodgeSlug;
  beds24RoomId: number;
  available: boolean;
  unitsAvailable: number;
  minStay: number;
  nightlyRateEur: number;
  totalPriceEur: number | null;
  nightsCount: number;
  maxPeople: number;
  reason: UnavailabilityReason;
}

export interface LiveAvailabilityResult {
  source: 'beds24' | 'fallback';
  checkIn: string | null;
  checkOut: string | null;
  nightsCount: number;
  roomsCount: number;
  rooms: Record<LodgeSlug, RoomAvailability>;
}

function expandCalendarToDayMap(calendar: CalendarSpan[] = []): Map<string, CalendarSpan> {
  const byDay = new Map<string, CalendarSpan>();
  for (const span of calendar) {
    if (!isValidIsoDate(span.from)) continue;
    const end = isValidIsoDate(span.to) && span.to >= span.from ? span.to : span.from;
    let cursor = span.from;
    let guard = 0;
    while (cursor <= end && guard < 120) {
      byDay.set(cursor, span);
      cursor = addDaysIso(cursor, 1);
      guard += 1;
    }
  }
  return byDay;
}

export function buildFallbackAvailability(params: {
  checkIn?: string | null;
  checkOut?: string | null;
  roomsCount?: number;
}): LiveAvailabilityResult {
  const roomsCount = Math.max(1, Number(params.roomsCount) || 1);
  const nights =
    params.checkIn && params.checkOut ? listStayNights(params.checkIn, params.checkOut) : [];
  const rooms = {} as Record<LodgeSlug, RoomAvailability>;

  for (const meta of ALL_LODGES) {
    const nightsCount = nights.length;
    const totalPriceEur = nightsCount > 0 ? meta.defaultRateEur * nightsCount * roomsCount : null;
    rooms[meta.slug] = {
      slug: meta.slug,
      beds24RoomId: meta.beds24RoomId,
      available: true,
      unitsAvailable: meta.qty,
      minStay: 1,
      nightlyRateEur: meta.defaultRateEur,
      totalPriceEur,
      nightsCount,
      maxPeople: meta.maxPeople,
      reason: null,
    };
  }

  return {
    source: 'fallback',
    checkIn: nights.length > 0 ? params.checkIn || null : null,
    checkOut: nights.length > 0 ? params.checkOut || null : null,
    nightsCount: nights.length,
    roomsCount,
    rooms,
  };
}

export async function getLiveAvailability(params: {
  checkIn?: string | null;
  checkOut?: string | null;
  roomsCount?: number;
  adults?: number;
  children?: number;
}): Promise<LiveAvailabilityResult> {
  const roomsCount = Math.max(1, Number(params.roomsCount) || 1);
  const adults = Math.max(1, Number(params.adults) || 2);
  const children = Math.max(0, Number(params.children) || 0);

  if (!isBeds24Configured()) {
    return buildFallbackAvailability(params);
  }

  const nights =
    params.checkIn && params.checkOut ? listStayNights(params.checkIn, params.checkOut) : [];
  const hasStayDates = nights.length > 0;
  const todayIso = new Date().toISOString().slice(0, 10);
  const startDate = hasStayDates ? nights[0] : todayIso;
  const endDate = hasStayDates ? nights[nights.length - 1] : todayIso;

  const qs = new URLSearchParams();
  for (const meta of ALL_LODGES) {
    qs.append('roomId', String(meta.beds24RoomId));
  }
  qs.set('startDate', startDate);
  qs.set('endDate', endDate);
  qs.set('includePrices', 'true');
  qs.set('includeNumAvail', 'true');
  qs.set('includeMinStay', 'true');

  const res = await beds24Fetch(`/inventory/rooms/calendar?${qs.toString()}`);
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Beds24 calendar failed (${res.status}): ${text.slice(0, 200)}`);
  }

  const payload = (await res.json()) as { success?: boolean; data?: CalendarRoomData[] };
  if (!Array.isArray(payload.data)) {
    throw new Error('Beds24 calendar returned invalid payload');
  }

  const dataByRoomId = new Map<number, CalendarRoomData>();
  for (const item of payload.data) {
    dataByRoomId.set(Number(item.roomId), item);
  }

  const rooms = {} as Record<LodgeSlug, RoomAvailability>;
  const guestsPerRoom = Math.ceil((adults + children) / roomsCount);

  for (const meta of ALL_LODGES) {
    const calData = dataByRoomId.get(meta.beds24RoomId);
    const dayMap = expandCalendarToDayMap(calData?.calendar || []);

    if (!hasStayDates) {
      const todaySpan = dayMap.get(todayIso);
      const liveRate =
        todaySpan && typeof todaySpan.price1 === 'number' && todaySpan.price1 > 0
          ? Math.round(todaySpan.price1)
          : meta.defaultRateEur;
      const unitsAvail =
        todaySpan && typeof todaySpan.numAvail === 'number' ? Math.max(0, todaySpan.numAvail) : meta.qty;

      rooms[meta.slug] = {
        slug: meta.slug,
        beds24RoomId: meta.beds24RoomId,
        available: unitsAvail > 0,
        unitsAvailable: unitsAvail,
        minStay: todaySpan && typeof todaySpan.minStay === 'number' && todaySpan.minStay > 0 ? todaySpan.minStay : 1,
        nightlyRateEur: liveRate,
        totalPriceEur: null,
        nightsCount: 0,
        maxPeople: meta.maxPeople,
        reason: unitsAvail > 0 ? null : 'sold_out',
      };
      continue;
    }

    let minAvail = meta.qty;
    let maxMinStay = 1;
    let totalSingleUnitPrice = 0;

    for (const night of nights) {
      const span = dayMap.get(night);
      const dayAvail = span && typeof span.numAvail === 'number' ? Math.max(0, span.numAvail) : 0;
      const dayMinStay = span && typeof span.minStay === 'number' && span.minStay > 0 ? span.minStay : 1;
      const dayPrice =
        span && typeof span.price1 === 'number' && span.price1 > 0 ? span.price1 : meta.defaultRateEur;
      const isBlackout = span?.override === 'blackout' || span?.override === 'closed';

      if (isBlackout) {
        minAvail = 0;
      } else {
        minAvail = Math.min(minAvail, dayAvail);
      }
      maxMinStay = Math.max(maxMinStay, dayMinStay);
      totalSingleUnitPrice += dayPrice;
    }

    let reason: UnavailabilityReason = null;
    if (minAvail <= 0) {
      reason = 'sold_out';
    } else if (minAvail < roomsCount) {
      reason = 'insufficient_units';
    } else if (nights.length < maxMinStay) {
      reason = 'min_stay';
    } else if (guestsPerRoom > meta.maxPeople) {
      reason = 'max_guests';
    }

    const totalPriceEur = Math.round(totalSingleUnitPrice * roomsCount);
    const nightlyRateEur = Math.round(totalSingleUnitPrice / nights.length);

    rooms[meta.slug] = {
      slug: meta.slug,
      beds24RoomId: meta.beds24RoomId,
      available: reason === null,
      unitsAvailable: minAvail,
      minStay: maxMinStay,
      nightlyRateEur,
      totalPriceEur,
      nightsCount: nights.length,
      maxPeople: meta.maxPeople,
      reason,
    };
  }

  return {
    source: 'beds24',
    checkIn: hasStayDates ? params.checkIn! : null,
    checkOut: hasStayDates ? params.checkOut! : null,
    nightsCount: nights.length,
    roomsCount,
    rooms,
  };
}

export async function getCalendarSoldOutDates(params: {
  startDate: string;
  endDate: string;
  roomsCount?: number;
  lodgeId?: LodgeSlug | null;
}): Promise<{ source: 'beds24' | 'fallback'; soldOutDates: string[] }> {
  if (!isBeds24Configured() || !isValidIsoDate(params.startDate) || !isValidIsoDate(params.endDate) || params.endDate < params.startDate) {
    return { source: 'fallback', soldOutDates: [] };
  }

  const roomsCount = Math.max(1, Number(params.roomsCount) || 1);
  const lodgesToCheck = params.lodgeId && LODGE_ROOM_MAP[params.lodgeId]
    ? [LODGE_ROOM_MAP[params.lodgeId]]
    : ALL_LODGES;
  const qs = new URLSearchParams();
  for (const meta of lodgesToCheck) {
    qs.append('roomId', String(meta.beds24RoomId));
  }
  qs.set('startDate', params.startDate);
  qs.set('endDate', params.endDate);
  qs.set('includeNumAvail', 'true');

  const res = await beds24Fetch(`/inventory/rooms/calendar?${qs.toString()}`);
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`Beds24 calendar dates failed (${res.status}): ${text.slice(0, 200)}`);
  }

  const payload = (await res.json()) as { success?: boolean; data?: CalendarRoomData[] };
  if (!Array.isArray(payload.data)) {
    throw new Error('Beds24 calendar dates returned invalid payload');
  }

  const dayMaps = new Map<number, Map<string, CalendarSpan>>();
  for (const item of payload.data) {
    dayMaps.set(Number(item.roomId), expandCalendarToDayMap(item.calendar || []));
  }

  const soldOutDates: string[] = [];
  let cursor = params.startDate;
  let guard = 0;
  while (cursor <= params.endDate && guard < 100) {
    let anyAvailable = false;
    for (const meta of lodgesToCheck) {
      const span = dayMaps.get(meta.beds24RoomId)?.get(cursor);
      const isBlackout = span?.override === 'blackout' || span?.override === 'closed';
      const avail = span && typeof span.numAvail === 'number' ? Math.max(0, span.numAvail) : 0;
      if (!isBlackout && avail >= roomsCount) {
        anyAvailable = true;
        break;
      }
    }
    if (!anyAvailable) {
      soldOutDates.push(cursor);
    }
    cursor = addDaysIso(cursor, 1);
    guard += 1;
  }

  return { source: 'beds24', soldOutDates };
}

function splitGuestName(fullName: string): { firstName: string; lastName: string } {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { firstName: 'Client', lastName: 'Agafay' };
  if (parts.length === 1) return { firstName: parts[0], lastName: '-' };
  return {
    firstName: parts[0],
    lastName: parts.slice(1).join(' '),
  };
}

export interface CreateBeds24BookingInput {
  lodgeId: LodgeSlug;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  roomsCount: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  country?: string;
  message?: string;
  unitPriceEur: number;
  siteReference?: string;
}

export interface CreateBeds24BookingResult {
  bookingIds: number[];
}

export async function createBeds24Booking(
  input: CreateBeds24BookingInput
): Promise<CreateBeds24BookingResult> {
  const meta = LODGE_ROOM_MAP[input.lodgeId];
  if (!meta) {
    throw new Error(`Unknown lodge ID: ${input.lodgeId}`);
  }

  const propertyId = getBeds24PropertyId();
  const { firstName, lastName } = splitGuestName(input.guestName);
  const units = Math.max(1, Number(input.roomsCount) || 1);

  const totalAdults = Math.max(1, Number(input.adults) || 2);
  const totalChildren = Math.max(0, Number(input.children) || 0);
  const baseAdult = Math.floor(totalAdults / units);
  const extraAdults = totalAdults % units;
  const baseChild = Math.floor(totalChildren / units);
  const extraChildren = totalChildren % units;
  const noteParts = [
    input.siteReference ? `Ref site: ${input.siteReference}` : '',
    totalChildren > 0 ? `Enfants déclarés: ${totalChildren}` : '',
    input.message ? input.message.trim() : '',
  ].filter(Boolean);

  const payload = Array.from({ length: units }, (_, idx) => {
    const rawAdult = Math.max(1, baseAdult + (idx < extraAdults ? 1 : 0));
    const unitAdult = Math.min(meta.maxPeople, rawAdult);
    const rawChild = baseChild + (idx < extraChildren ? 1 : 0);
    const unitChild = Math.min(2, Math.max(0, meta.maxPeople - unitAdult), rawChild);
    return {
      propertyId,
      roomId: meta.beds24RoomId,
      status: 'confirmed',
      arrival: input.checkIn,
      departure: input.checkOut,
      numAdult: unitAdult,
      numChild: unitChild,
      firstName,
      lastName,
      email: input.guestEmail,
      phone: input.guestPhone,
      country: input.country || '',
      price: Math.round(input.unitPriceEur),
      referer: 'Agafay Ecolodge Website',
      comments: noteParts.join(' | '),
      notes: `Site Web Direct (${input.lodgeId})`,
    };
  });

  const res = await beds24Fetch('/bookings', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const text = await res.text().catch(() => '');
  if (!res.ok) {
    throw new Error(`Beds24 booking create failed (${res.status}): ${text.slice(0, 300)}`);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error(`Beds24 booking returned invalid JSON: ${text.slice(0, 200)}`);
  }

  const items: Array<{ success?: boolean; id?: number; new?: { id?: number }; errors?: unknown }> =
    Array.isArray(parsed)
      ? parsed
      : Array.isArray((parsed as { data?: unknown[] })?.data)
        ? (parsed as { data: Array<{ success?: boolean; id?: number; new?: { id?: number }; errors?: unknown }> }).data
        : [];

  if (items.length === 0) {
    throw new Error(`Beds24 booking returned empty result: ${text.slice(0, 200)}`);
  }

  const bookingIds: number[] = [];
  for (const item of items) {
    const id = Number(item?.id ?? item?.new?.id);
    if (item?.success === false || !Number.isFinite(id) || id <= 0) {
      throw new Error(`Beds24 rejected booking item: ${JSON.stringify(item).slice(0, 250)}`);
    }
    bookingIds.push(id);
  }

  return { bookingIds };
}

