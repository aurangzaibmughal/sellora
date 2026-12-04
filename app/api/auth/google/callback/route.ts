// app/api/auth/google/callback/route.ts - Handle Google OAuth 2.0 Callback
import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { v4 as uuidv4 } from 'uuid';
import { execute, queryOne } from '@/lib/db';
import {
  OAUTH_STATE_COOKIE,
  getAppBaseUrl,
  isGoogleOAuthConfigured,
  setSessionCookie,
} from '@/lib/auth';

export async function GET(req: NextRequest) {
  const baseUrl = getAppBaseUrl(req.nextUrl.origin);
  const code = req.nextUrl.searchParams.get('code');
  const state = req.nextUrl.searchParams.get('state');
  const error = req.nextUrl.searchParams.get('error');

  if (error) {
    return NextResponse.redirect(new URL('/login?error=google_access_denied', baseUrl));
  }

  if (!isGoogleOAuthConfigured() || !code || !state) {
    return NextResponse.redirect(new URL('/login?error=invalid_oauth_request', baseUrl));
  }

  // Verify CSRF state
  const cookieStore = await cookies();
  const savedState = cookieStore.get(OAUTH_STATE_COOKIE)?.value;
  cookieStore.delete(OAUTH_STATE_COOKIE);

  if (!savedState || savedState !== state) {
    return NextResponse.redirect(new URL('/login?error=oauth_state_mismatch', baseUrl));
  }

  let nextPath = '/dashboard';
  try {
    const parsed = JSON.parse(Buffer.from(state, 'base64url').toString('utf8'));
    if (typeof parsed.next === 'string' && parsed.next.startsWith('/')) {
      nextPath = parsed.next;
    }
  } catch {}

  try {
    // Exchange authorization code for tokens
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: process.env.GOOGLE_CLIENT_ID || '',
        client_secret: process.env.GOOGLE_CLIENT_SECRET || '',
        redirect_uri: `${baseUrl}/api/auth/google/callback`,
        grant_type: 'authorization_code',
      }),
    });

    if (!tokenRes.ok) {
      return NextResponse.redirect(new URL('/login?error=google_token_exchange_failed', baseUrl));
    }

    const tokenData = await tokenRes.json();
    const accessToken = tokenData.access_token;
    if (!accessToken) {
      return NextResponse.redirect(new URL('/login?error=missing_access_token', baseUrl));
    }

    // Fetch Google user profile
    const profileRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    if (!profileRes.ok) {
      return NextResponse.redirect(new URL('/login?error=google_profile_failed', baseUrl));
    }

    const profile = await profileRes.json();
    const email = (profile.email || '').toLowerCase().trim();
    const name = profile.name || email.split('@')[0] || 'Google User';
    const avatarUrl = profile.picture || null;
    const googleId = profile.sub || null;

    if (!email) {
      return NextResponse.redirect(new URL('/login?error=google_email_missing', baseUrl));
    }

    const existing = await queryOne<{ id: string }>('SELECT id FROM users WHERE email = ?', [email]);

    let userId: string;
    if (existing) {
      userId = existing.id;
      await execute(
        `UPDATE users SET name = ?, avatar_url = ?, google_id = ?, provider = 'google' WHERE id = ?`,
        [name, avatarUrl, googleId, userId]
      );
    } else {
      userId = uuidv4();
      await execute(
        `INSERT INTO users (id, name, email, avatar_url, provider, google_id) VALUES (?, ?, ?, ?, 'google', ?)`,
        [userId, name, email, avatarUrl, googleId]
      );
    }

    await setSessionCookie(userId);
    return NextResponse.redirect(new URL(nextPath, baseUrl));
  } catch (err) {
    console.error('Google callback error:', err);
    return NextResponse.redirect(new URL('/login?error=oauth_server_error', baseUrl));
  }
}
