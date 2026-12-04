// app/api/auth/google/route.ts - Initiate Google OAuth 2.0 Flow
import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import {
  OAUTH_STATE_COOKIE,
  getAppBaseUrl,
  getGoogleAuthUrl,
  isGoogleOAuthConfigured,
} from '@/lib/auth';

export async function GET(req: NextRequest) {
  const baseUrl = getAppBaseUrl(req.nextUrl.origin);

  if (!isGoogleOAuthConfigured()) {
    return NextResponse.redirect(new URL('/login?error=google_not_configured', baseUrl));
  }

  const nextPath = req.nextUrl.searchParams.get('next') || '/dashboard';
  const safeNext = nextPath.startsWith('/') ? nextPath : '/dashboard';

  const nonce = crypto.randomBytes(16).toString('hex');
  const statePayload = Buffer.from(JSON.stringify({ nonce, next: safeNext })).toString('base64url');

  const cookieStore = await cookies();
  cookieStore.set(OAUTH_STATE_COOKIE, statePayload, {
    httpOnly: true,
    sameSite: 'lax',
    secure: baseUrl.startsWith('https://'),
    path: '/',
    maxAge: 60 * 10, // 10 minutes
  });

  const authUrl = getGoogleAuthUrl(statePayload, baseUrl);
  return NextResponse.redirect(authUrl);
}
