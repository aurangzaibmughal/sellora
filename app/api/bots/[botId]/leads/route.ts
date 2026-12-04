// app/api/bots/[botId]/leads/route.ts - Leads management
import { NextRequest, NextResponse } from 'next/server';
import getDb from '@/lib/db';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ botId: string }> }
) {
  const { botId } = await params;

  try {
    const db = getDb();
    const leads = db.prepare(
      'SELECT * FROM leads WHERE bot_id = ? ORDER BY created_at DESC'
    ).all(botId);

    return NextResponse.json({ leads });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch leads' }, { status: 500 });
  }
}
