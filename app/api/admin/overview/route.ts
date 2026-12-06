// app/api/admin/overview/route.ts - Sellora Super Admin API
import { NextRequest, NextResponse } from 'next/server';
import { execute, queryAll } from '@/lib/db';
import { getSessionUser, isAdminUser } from '@/lib/auth';

export async function GET() {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const admin = await isAdminUser(user);
    if (!admin) {
      return NextResponse.json({ error: 'Forbidden: Admin access required' }, { status: 403 });
    }

    const [users, bots, leads, contacts, sessions] = await Promise.all([
      queryAll(
        `SELECT u.id, u.name, u.email, u.avatar_url, u.provider, u.created_at,
          CAST(COUNT(DISTINCT b.id) AS INTEGER) as bot_count
         FROM users u
         LEFT JOIN bots b ON u.id = b.user_id
         GROUP BY u.id
         ORDER BY u.created_at DESC`
      ),
      queryAll(
        `SELECT b.*, u.email as owner_email, u.name as owner_name,
          CAST(COUNT(DISTINCT kc.id) AS INTEGER) as chunk_count,
          CAST(COUNT(DISTINCT l.id) AS INTEGER) as lead_count,
          CAST(COUNT(DISTINCT cs.id) AS INTEGER) as session_count
         FROM bots b
         LEFT JOIN users u ON b.user_id = u.id
         LEFT JOIN knowledge_chunks kc ON b.id = kc.bot_id
         LEFT JOIN leads l ON b.id = l.bot_id
         LEFT JOIN chat_sessions cs ON b.id = cs.bot_id
         GROUP BY b.id, u.email, u.name
         ORDER BY b.created_at DESC`
      ),
      queryAll(
        `SELECT l.*, b.name as bot_name, b.website_url
         FROM leads l
         LEFT JOIN bots b ON l.bot_id = b.id
         ORDER BY l.created_at DESC
         LIMIT 200`
      ),
      queryAll(
        `SELECT * FROM contact_messages ORDER BY created_at DESC LIMIT 200`
      ),
      queryAll(`SELECT id FROM chat_sessions`),
    ]);

    const stats = {
      totalUsers: users.length,
      totalBots: bots.length,
      readyBots: bots.filter((b: any) => b.status === 'ready').length,
      totalLeads: leads.length,
      totalSessions: sessions.length,
      totalContacts: contacts.length,
    };

    return NextResponse.json({ stats, users, bots, leads, contacts });
  } catch (error) {
    console.error('Admin overview error:', error);
    return NextResponse.json({ error: 'Failed to load admin overview' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const admin = await isAdminUser(user);
    if (!admin) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const type = req.nextUrl.searchParams.get('type');
    const id = req.nextUrl.searchParams.get('id');
    if (!type || !id) {
      return NextResponse.json({ error: 'type and id are required' }, { status: 400 });
    }

    if (type === 'bot') {
      await execute('DELETE FROM bots WHERE id = ?', [id]);
    } else if (type === 'lead') {
      await execute('DELETE FROM leads WHERE id = ?', [id]);
    } else if (type === 'contact') {
      await execute('DELETE FROM contact_messages WHERE id = ?', [id]);
    } else if (type === 'user') {
      if (id === user.id) {
        return NextResponse.json({ error: 'Cannot delete your own admin account' }, { status: 400 });
      }
      await execute('DELETE FROM users WHERE id = ?', [id]);
    } else {
      return NextResponse.json({ error: 'Invalid type' }, { status: 400 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Admin delete error:', error);
    return NextResponse.json({ error: 'Delete failed' }, { status: 500 });
  }
}
