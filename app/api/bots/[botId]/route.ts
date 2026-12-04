// app/api/bots/[botId]/route.ts - Get single bot info & widget config (Supabase + SQLite)
import { NextRequest, NextResponse } from 'next/server';
import { execute, queryOne } from '@/lib/db';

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
    const bot = await queryOne(
      `SELECT b.*,
        CAST(COUNT(DISTINCT kc.id) AS INTEGER) as chunk_count,
        CAST(COUNT(DISTINCT l.id) AS INTEGER) as lead_count,
        CAST(COUNT(DISTINCT cs.id) AS INTEGER) as session_count
      FROM bots b
      LEFT JOIN knowledge_chunks kc ON b.id = kc.bot_id
      LEFT JOIN leads l ON b.id = l.bot_id
      LEFT JOIN chat_sessions cs ON b.id = cs.bot_id
      WHERE b.id = ?
      GROUP BY b.id`,
      [botId]
    );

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

    await execute(
      `UPDATE bots SET name = ?, bot_color = ?, welcome_message = ?, updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`,
      [name, bot_color, welcome_message, botId]
    );

    const bot = await queryOne('SELECT * FROM bots WHERE id = ?', [botId]);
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
    await execute('DELETE FROM bots WHERE id = ?', [botId]);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete bot' }, { status: 500 });
  }
}
