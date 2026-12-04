// app/api/bots/[botId]/chat/route.ts - Chat API (Multi-Agent Orchestrator)
import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import getDb from '@/lib/db';
import { orchestrateAgents } from '@/lib/agents';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders });
}

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ botId: string }> }
) {
  const { botId } = await params;

  try {
    const { message, sessionId } = await req.json();

    if (!message?.trim()) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400, headers: corsHeaders });
    }

    const db = getDb();
    const bot = db.prepare('SELECT * FROM bots WHERE id = ?').get(botId) as any;

    if (!bot) {
      return NextResponse.json({ error: 'Bot not found' }, { status: 404, headers: corsHeaders });
    }

    // Create or reuse session
    let currentSessionId = sessionId;
    if (!currentSessionId) {
      currentSessionId = uuidv4();
      db.prepare(
        'INSERT INTO chat_sessions (id, bot_id) VALUES (?, ?)'
      ).run(currentSessionId, botId);
    }

    // Run multi-agent orchestration
    const { reply, leadCaptured } = await orchestrateAgents({
      botId,
      botName: bot.name,
      websiteUrl: bot.website_url,
      welcomeMessage: bot.welcome_message,
      sessionId: currentSessionId,
      userMessage: message.trim(),
    });

    return NextResponse.json({
      reply,
      sessionId: currentSessionId,
      leadCaptured,
    }, { headers: corsHeaders });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json({ error: 'Chat failed' }, { status: 500, headers: corsHeaders });
  }
}

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ botId: string }> }
) {
  const { botId } = await params;
  const url = new URL(req.url);
  const sessionId = url.searchParams.get('sessionId');

  try {
    const db = getDb();

    if (sessionId) {
      // Get specific session messages
      const messages = db.prepare(
        'SELECT * FROM chat_messages WHERE session_id = ? ORDER BY created_at ASC'
      ).all(sessionId);
      return NextResponse.json({ messages });
    }

    // Get all sessions for this bot
    const sessions = db.prepare(
      `SELECT cs.*, COUNT(cm.id) as message_count 
       FROM chat_sessions cs 
       LEFT JOIN chat_messages cm ON cs.id = cm.session_id
       WHERE cs.bot_id = ? 
       GROUP BY cs.id
       ORDER BY cs.created_at DESC`
    ).all(botId);

    return NextResponse.json({ sessions });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch chat data' }, { status: 500 });
  }
}
