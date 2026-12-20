import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

export type ReservationStatus =
  | 'en_attente'
  | 'en_cours'
  | 'confirmee'
  | 'refusee'
  | 'annulee';

export type SupportedLang = 'fr' | 'en' | 'es' | 'de' | 'it';

export interface StatusHistoryEntry {
  status: ReservationStatus;
  at: string;
  note?: string;
}

export interface ReservationRecord {
  id: string;
  reference: string;
  trackingToken: string;
  status: ReservationStatus;
  lang: SupportedLang;
  serviceType: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  country?: string;
  message: string;
  estimatedTotal?: string;
  beds24BookingIds?: number[];
  adminNote: string;
  createdAt: string;
  updatedAt: string;
  history: StatusHistoryEntry[];
}

export interface ContactRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  lang: SupportedLang;
  status: 'nouveau' | 'traite';
  createdAt: string;
}

export interface EmailLogRecord {
  id: string;
  to: string;
  subject: string;
  provider: 'resend' | 'smtp' | 'local-log';
  status: 'sent' | 'logged' | 'failed';
  error?: string;
  reference?: string;
  previewText: string;
  createdAt: string;
}

interface DatabaseSchema {
  reservations: ReservationRecord[];
  contacts: ContactRecord[];
  emailLogs: EmailLogRecord[];
}

function resolveDbPath(): string {
  const localDir = path.join(process.cwd(), 'data');
  try {
    if (!fs.existsSync(localDir)) {
      fs.mkdirSync(localDir, { recursive: true });
    }
    const testFile = path.join(localDir, '.write-test');
    fs.writeFileSync(testFile, 'ok');
    fs.unlinkSync(testFile);
    return path.join(localDir, 'agafay.db.json');
  } catch {
    return path.join('/tmp', 'agafay.db.json');
  }
}

const DB_PATH = resolveDbPath();

function readDb(): DatabaseSchema {
  try {
    if (!fs.existsSync(DB_PATH)) {
      return { reservations: [], contacts: [], emailLogs: [] };
    }
    const raw = fs.readFileSync(DB_PATH, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<DatabaseSchema>;
    return {
      reservations: Array.isArray(parsed.reservations) ? parsed.reservations : [],
      contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
      emailLogs: Array.isArray(parsed.emailLogs) ? parsed.emailLogs : [],
    };
  } catch {
    return { reservations: [], contacts: [], emailLogs: [] };
  }
}

function writeDb(data: DatabaseSchema): void {
  const tmpPath = `${DB_PATH}.${process.pid}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tmpPath, DB_PATH);
}

export function generateReference(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `AGF-${y}${m}${d}-${rand}`;
}

export function createReservation(input: {
  lang?: string;
  serviceType: string;
  checkIn: string;
  checkOut?: string;
  adults?: number;
  children?: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  country?: string;
  message?: string;
  estimatedTotal?: string;
  initialStatus?: ReservationStatus;
  statusNote?: string;
  beds24BookingIds?: number[];
}): ReservationRecord {
  const db = readDb();
  const now = new Date().toISOString();
  const lang = (['fr', 'en', 'es', 'de', 'it'].includes((input.lang || '').toLowerCase())
    ? (input.lang || 'fr').toLowerCase()
    : 'fr') as SupportedLang;
  const status: ReservationStatus = input.initialStatus || 'en_attente';

  let reference = generateReference();
  while (db.reservations.some((r) => r.reference === reference)) {
    reference = generateReference();
  }

  const record: ReservationRecord = {
    id: crypto.randomUUID(),
    reference,
    trackingToken: crypto.randomBytes(16).toString('hex'),
    status,
    lang,
    serviceType: input.serviceType.trim(),
    checkIn: input.checkIn.trim(),
    checkOut: (input.checkOut || '').trim(),
    adults: Math.max(1, Number(input.adults) || 2),
    children: Math.max(0, Number(input.children) || 0),
    guestName: input.guestName.trim(),
    guestEmail: input.guestEmail.trim().toLowerCase(),
    guestPhone: input.guestPhone.trim(),
    country: (input.country || '').trim(),
    message: (input.message || '').trim(),
    estimatedTotal: (input.estimatedTotal || '').trim(),
    ...(input.beds24BookingIds?.length ? { beds24BookingIds: input.beds24BookingIds } : {}),
    adminNote: '',
    createdAt: now,
    updatedAt: now,
    history: [
      {
        status,
        at: now,
        note: input.statusNote || (status === 'confirmee' ? 'Confirmée sur Beds24' : 'Demande créée'),
      },
    ],
  };

  db.reservations.unshift(record);
  writeDb(db);
  return record;
}

export function listReservations(filters?: {
  status?: string;
  q?: string;
}): ReservationRecord[] {
  const db = readDb();
  let items = db.reservations;
  if (filters?.status && filters.status !== 'all') {
    items = items.filter((r) => r.status === filters.status);
  }
  if (filters?.q) {
    const q = filters.q.toLowerCase().trim();
    items = items.filter(
      (r) =>
        r.reference.toLowerCase().includes(q) ||
        r.guestName.toLowerCase().includes(q) ||
        r.guestEmail.toLowerCase().includes(q) ||
        r.guestPhone.toLowerCase().includes(q) ||
        r.serviceType.toLowerCase().includes(q)
    );
  }
  return items;
}

export function getReservationByRef(reference: string): ReservationRecord | null {
  const db = readDb();
  return (
    db.reservations.find(
      (r) => r.reference.toUpperCase() === reference.trim().toUpperCase()
    ) || null
  );
}

export function updateReservation(
  reference: string,
  updates: { status?: ReservationStatus; adminNote?: string }
): ReservationRecord | null {
  const db = readDb();
  const idx = db.reservations.findIndex(
    (r) => r.reference.toUpperCase() === reference.trim().toUpperCase()
  );
  if (idx === -1) return null;

  const existing = db.reservations[idx];
  const now = new Date().toISOString();
  const nextStatus = updates.status || existing.status;
  const nextNote =
    typeof updates.adminNote === 'string' ? updates.adminNote : existing.adminNote;

  const history = [...existing.history];
  if (updates.status && updates.status !== existing.status) {
    history.push({
      status: updates.status,
      at: now,
      note: updates.adminNote || undefined,
    });
  }

  const updated: ReservationRecord = {
    ...existing,
    status: nextStatus,
    adminNote: nextNote,
    updatedAt: now,
    history,
  };
  db.reservations[idx] = updated;
  writeDb(db);
  return updated;
}

export function deleteReservation(reference: string): boolean {
  const db = readDb();
  const before = db.reservations.length;
  db.reservations = db.reservations.filter(
    (r) => r.reference.toUpperCase() !== reference.trim().toUpperCase()
  );
  if (db.reservations.length === before) return false;
  writeDb(db);
  return true;
}

export function createContact(input: {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  lang?: string;
}): ContactRecord {
  const db = readDb();
  const lang = (['fr', 'en', 'es', 'de', 'it'].includes((input.lang || '').toLowerCase())
    ? (input.lang || 'fr').toLowerCase()
    : 'fr') as SupportedLang;

  const record: ContactRecord = {
    id: crypto.randomUUID(),
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    phone: (input.phone || '').trim(),
    subject: (input.subject || 'Message de contact').trim(),
    message: input.message.trim(),
    lang,
    status: 'nouveau',
    createdAt: new Date().toISOString(),
  };

  db.contacts.unshift(record);
  writeDb(db);
  return record;
}

export function listContacts(): ContactRecord[] {
  return readDb().contacts;
}

export function logEmail(entry: Omit<EmailLogRecord, 'id' | 'createdAt'>): EmailLogRecord {
  const db = readDb();
  const record: EmailLogRecord = {
    ...entry,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  db.emailLogs.unshift(record);
  if (db.emailLogs.length > 200) {
    db.emailLogs = db.emailLogs.slice(0, 200);
  }
  writeDb(db);
  return record;
}

export function listEmailLogs(): EmailLogRecord[] {
  return readDb().emailLogs;
}

