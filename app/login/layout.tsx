// app/login/layout.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sign In — Sellora AI',
  description:
    'Sign in to Sellora AI with Google or email to manage your website chatbots and WhatsApp leads.',
  alternates: { canonical: '/login' },
  robots: { index: false, follow: true },
  openGraph: {
    title: 'Sign In — Sellora AI',
    description: 'Sign in to Sellora AI to manage your website chatbots.',
    url: '/login',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sign In — Sellora AI',
    description: 'Sign in to Sellora AI to manage your website chatbots.',
  },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
