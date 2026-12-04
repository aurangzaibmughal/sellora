// app/api/bots/[botId]/route.ts - Get single bot info & widget config
import { NextRequest, NextResponse } from 'next/server';
import getDb from '@/lib/db';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, PATCH, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders });
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ botId: string }> }
) {
  const { botId } = await params;

  try {
    const db = getDb();
    const bot = db.prepare(`
      SELECT b.*,
        COUNT(DISTINCT kc.id) as chunk_count,
        COUNT(DISTINCT l.id) as lead_count,
        COUNT(DISTINCT cs.id) as session_count
      FROM bots b
      LEFT JOIN knowledge_chunks kc ON b.id = kc.bot_id
      LEFT JOIN leads l ON b.id = l.bot_id
      LEFT JOIN chat_sessions cs ON b.id = cs.bot_id
      WHERE b.id = ?
      GROUP BY b.id
    `).get(botId);

    if (!bot) {
      return NextResponse.json({ error: 'Bot not found' }, { status: 404, headers: corsHeaders });
    }

    return NextResponse.json({ bot }, { headers: corsHeaders });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch bot' }, { status: 500, headers: corsHeaders });
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ botId: string }> }
) {
  const { botId } = await params;

  try {
    const body = await req.json();
    const { name, bot_color, welcome_message } = body;

    const db = getDb();
    db.prepare(`
      UPDATE bots SET name = ?, bot_color = ?, welcome_message = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(name, bot_color, welcome_message, botId);

    const bot = db.prepare('SELECT * FROM bots WHERE id = ?').get(botId);
    return NextResponse.json({ bot });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update bot' }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ botId: string }> }
) {
  const { botId } = await params;

  try {
    const db = getDb();
    db.prepare('DELETE FROM bots WHERE id = ?').run(botId);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete bot' }, { status: 500 });
  }
}
