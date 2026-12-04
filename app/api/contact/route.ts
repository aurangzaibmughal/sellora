// app/api/contact/route.ts - Contact form submission API (SQLite backed)
import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import getDb from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, whatsapp, subject, message } = body;

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: 'Name, email, and message are required.' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const db = getDb();
    const id = uuidv4();
    db.prepare(
      `INSERT INTO contact_messages (id, name, email, whatsapp, subject, message)
       VALUES (?, ?, ?, ?, ?, ?)`
    ).run(
      id,
      name.trim(),
      email.trim(),
      whatsapp?.trim() || null,
      subject?.trim() || 'General Inquiry',
      message.trim()
    );

    return NextResponse.json({
      success: true,
      id,
      message: 'Aapka message receive ho gaya hai! Hum jald rabta karenge.',
    }, { status: 201 });
  } catch (error) {
    console.error('Contact API error:', error);
    return NextResponse.json({ error: 'Failed to submit contact form.' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const db = getDb();
    const messages = db
      .prepare('SELECT * FROM contact_messages ORDER BY created_at DESC LIMIT 50')
      .all();
    return NextResponse.json({ messages });
  } catch {
    return NextResponse.json({ error: 'Failed to load messages' }, { status: 500 });
  }
}
