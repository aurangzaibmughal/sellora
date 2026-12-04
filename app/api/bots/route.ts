// app/api/bots/route.ts - Create & List Bots API (Auth Scoped, Supabase + SQLite)
import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import { execute, queryAll, queryOne } from '@/lib/db';
import { getSessionUser } from '@/lib/auth';

export async function GET() {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const bots = await queryAll(
      `SELECT b.*, 
        CAST(COUNT(DISTINCT kc.id) AS INTEGER) as chunk_count,
        CAST(COUNT(DISTINCT l.id) AS INTEGER) as lead_count,
        CAST(COUNT(DISTINCT cs.id) AS INTEGER) as session_count
      FROM bots b
      LEFT JOIN knowledge_chunks kc ON b.id = kc.bot_id
      LEFT JOIN leads l ON b.id = l.bot_id
      LEFT JOIN chat_sessions cs ON b.id = cs.bot_id
      WHERE b.user_id = ? OR b.user_id IS NULL
      GROUP BY b.id
      ORDER BY b.created_at DESC`,
      [user.id]
    );
    return NextResponse.json({ bots });
  } catch (error) {
    console.error('Fetch bots error:', error);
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

    const id = uuidv4();

    await execute(
      `INSERT INTO bots (id, user_id, name, website_url, bot_color, welcome_message, status)
       VALUES (?, ?, ?, ?, ?, ?, 'pending')`,
      [
        id,
        user.id,
        name,
        website_url,
        bot_color || '#6366f1',
        welcome_message || 'Assalam o Alaikum! Main aapki kaise madad kar sakta hoon? / Hello! How can I help you today?',
      ]
    );

    const bot = await queryOne('SELECT * FROM bots WHERE id = ?', [id]);
    return NextResponse.json({ bot }, { status: 201 });
  } catch (error) {
    console.error('Create bot error:', error);
    return NextResponse.json({ error: 'Failed to create bot' }, { status: 500 });
  }
}
