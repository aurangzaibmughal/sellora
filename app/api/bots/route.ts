// app/api/bots/route.ts - Create & List Bots API (Auth Scoped)
import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import getDb from '@/lib/db';
import { getSessionUser } from '@/lib/auth';

export async function GET() {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = getDb();
    const bots = db.prepare(`
      SELECT b.*, 
        COUNT(DISTINCT kc.id) as chunk_count,
        COUNT(DISTINCT l.id) as lead_count,
        COUNT(DISTINCT cs.id) as session_count
      FROM bots b
      LEFT JOIN knowledge_chunks kc ON b.id = kc.bot_id
      LEFT JOIN leads l ON b.id = l.bot_id
      LEFT JOIN chat_sessions cs ON b.id = cs.bot_id
      WHERE b.user_id = ? OR b.user_id IS NULL
      GROUP BY b.id
      ORDER BY b.created_at DESC
    `).all(user.id);
    return NextResponse.json({ bots });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch bots' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: 'Please sign in first' }, { status: 401 });
    }

    const body = await req.json();
    const { name, website_url, bot_color, welcome_message } = body;

    if (!name || !website_url) {
      return NextResponse.json({ error: 'Name and website URL are required' }, { status: 400 });
    }

    const db = getDb();
    const id = uuidv4();

    db.prepare(`
      INSERT INTO bots (id, user_id, name, website_url, bot_color, welcome_message, status)
      VALUES (?, ?, ?, ?, ?, ?, 'pending')
    `).run(
      id,
      user.id,
      name,
      website_url,
      bot_color || '#6366f1',
      welcome_message || 'Assalam o Alaikum! Main aapki kaise madad kar sakta hoon? / Hello! How can I help you today?'
    );

    const bot = db.prepare('SELECT * FROM bots WHERE id = ?').get(id);
    return NextResponse.json({ bot }, { status: 201 });
  } catch (error) {
    console.error('Create bot error:', error);
    return NextResponse.json({ error: 'Failed to create bot' }, { status: 500 });
  }
}
