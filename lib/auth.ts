// lib/auth.ts - Zero-dependency Google OAuth 2.0 + Signed Session Cookie + Scrypt Auth
import crypto from 'crypto';
import { cookies } from 'next/headers';
import { queryOne } from './db';

export const SESSION_COOKIE_NAME = 'sellora_session';
export const OAUTH_STATE_COOKIE = 'sellora_oauth_state';

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  avatar_url?: string | null;
  provider: string;
}

function getSecret(): string {
  return process.env.AUTH_SECRET || 'sellora_fallback_dev_secret_key_change_me';
}

export function isGoogleOAuthConfigured(): boolean {
  const clientId = process.env.GOOGLE_CLIENT_ID || '';
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET || '';
  return Boolean(
    clientId &&
      clientSecret &&
      clientId !== 'your_google_client_id_here' &&
      clientSecret !== 'your_google_client_secret_here'
  );
}

export function getAppBaseUrl(reqOrigin?: string): string {
  return process.env.NEXT_PUBLIC_APP_URL || reqOrigin || 'http://localhost:3005';
}

export function getGoogleAuthUrl(state: string, baseUrl: string): string {
  const params = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID || '',
    redirect_uri: `${baseUrl}/api/auth/google/callback`,
    response_type: 'code',
    scope: 'openid email profile',
    access_type: 'offline',
    prompt: 'select_account',
    state,
  });
  return `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;
}

// Password hashing via Node crypto.scryptSync
export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, keyHex] = storedHash.split(':');
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(keyHex, 'hex');
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

// HMAC-SHA256 signed session tokens
export function signSessionToken(userId: string): string {
  const payload = {
    uid: userId,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days
  };
  const data = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', getSecret()).update(data).digest('base64url');
  return `${data}.${sig}`;
}

export function verifySessionToken(token: string): { uid: string } | null {
  try {
    const [data, sig] = token.split('.');
    if (!data || !sig) return null;
    const expectedSig = crypto.createHmac('sha256', getSecret()).update(data).digest('base64url');
    const sigBuf = Buffer.from(sig);
    const expectedBuf = Buffer.from(expectedSig);
    if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
      return null;
    }
    const payload = JSON.parse(Buffer.from(data, 'base64url').toString('utf8'));
    if (!payload.uid || Date.now() > payload.exp) return null;
    return { uid: payload.uid };
  } catch {
    return null;
  }
}

export async function setSessionCookie(userId: string) {
  const token = signSessionToken(userId);
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: (process.env.NEXT_PUBLIC_APP_URL || '').startsWith('https://'),
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearSessionCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function getSessionUser(): Promise<SessionUser | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (!token) return null;

    const verified = verifySessionToken(token);
    if (!verified) return null;

    const user = await queryOne<SessionUser>(
      'SELECT id, name, email, avatar_url, provider FROM users WHERE id = ?',
      [verified.uid]
    );

    return user || null;
  } catch {
    return null;
  }
}

export async function isAdminUser(user: SessionUser | null): Promise<boolean> {
  if (!user) return false;

  const configured = (process.env.ADMIN_EMAILS || '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);

  if (configured.length > 0) {
    return configured.includes(user.email.toLowerCase());
  }

  // Fallback when ADMIN_EMAILS is not configured: first registered user is platform owner/admin
  const firstUser = await queryOne<{ id: string }>(
    'SELECT id FROM users ORDER BY created_at ASC LIMIT 1'
  );
  return Boolean(firstUser && firstUser.id === user.id);
}
