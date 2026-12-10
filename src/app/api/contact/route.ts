import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { createContact, listContacts } from '@/lib/db';
import { sendContactNotificationEmail } from '@/lib/email';

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Non autorisé' }, { status: 401 });
  }
  return NextResponse.json({ contacts: listContacts() });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim();
    const phone = String(body.phone || '').trim();
    const subject = String(body.subject || 'Message de contact').trim();
    const message = String(body.message || '').trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Veuillez renseigner votre nom, e-mail et message.' },
        { status: 400 }
      );
    }

    const record = createContact({
      name,
      email,
      phone,
      subject,
      message,
      lang: body.lang || 'fr',
    });

    await sendContactNotificationEmail(record);

    return NextResponse.json({ ok: true, id: record.id }, { status: 201 });
  } catch (err) {
    console.error('POST /api/contact error:', err);
    return NextResponse.json(
      { error: 'Erreur lors de l’envoi du message.' },
      { status: 500 }
    );
  }
}

