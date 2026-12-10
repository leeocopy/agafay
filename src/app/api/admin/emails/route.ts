import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { listEmailLogs } from '@/lib/db';

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
  }
  return NextResponse.json({ emails: listEmailLogs() });
}

