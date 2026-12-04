// app/api/auth/login/route.ts
import { NextRequest, NextResponse } from 'next/server';
import getDb from '@/lib/db';
import { setSessionCookie, verifyPassword } from '@/lib/auth';

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email?.trim() || !password) {
      return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const db = getDb();
    const user = db
      .prepare('SELECT id, name, email, password_hash, avatar_url, provider FROM users WHERE email = ?')
      .get(normalizedEmail) as
      | {
          id: string;
          name: string;
          email: string;
          password_hash: string | null;
          avatar_url: string | null;
          provider: string;
        }
      | undefined;

    if (!user) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }

    if (!user.password_hash) {
      return NextResponse.json(
        { error: 'This account uses Google Sign-In. Please click "Continue with Google".' },
        { status: 401 }
      );
    }

    if (!verifyPassword(password, user.password_hash)) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }

    await setSessionCookie(user.id);

    return NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        avatar_url: user.avatar_url,
        provider: user.provider,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Login failed.' }, { status: 500 });
  }
}
