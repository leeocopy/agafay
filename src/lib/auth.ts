import crypto from 'crypto';
import { cookies } from 'next/headers';

export const ADMIN_COOKIE_NAME = 'agafay_admin_session';

function getSecret(): string {
  return process.env.ADMIN_SESSION_SECRET || 'agafay-ecolodge-default-session-secret-2026';
}

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD || 'agafay2026';
}

export function signSessionToken(): string {
  const payload = `admin:${Date.now()}`;
  const sig = crypto.createHmac('sha256', getSecret()).update(payload).digest('hex');
  return Buffer.from(`${payload}:${sig}`).toString('base64url');
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  try {
    const decoded = Buffer.from(token, 'base64url').toString('utf-8');
    const parts = decoded.split(':');
    if (parts.length !== 3 || parts[0] !== 'admin') return false;
    const payload = `${parts[0]}:${parts[1]}`;
    const expected = crypto.createHmac('sha256', getSecret()).update(payload).digest('hex');
    const actual = parts[2];
    if (expected.length !== actual.length) return false;
    return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(actual));
  } catch {
    return false;
  }
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const store = await cookies();
  const token = store.get(ADMIN_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

