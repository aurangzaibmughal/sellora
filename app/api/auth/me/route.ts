// app/api/auth/me/route.ts
import { NextResponse } from 'next/server';
import { getSessionUser, isAdminUser, isGoogleOAuthConfigured } from '@/lib/auth';

export async function GET() {
  const user = await getSessionUser();
  const isAdmin = await isAdminUser(user);
  return NextResponse.json({
    user,
    isAdmin,
    googleConfigured: isGoogleOAuthConfigured(),
  });
}
