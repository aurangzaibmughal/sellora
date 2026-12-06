// app/dashboard/create/layout.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Create Chatbot — Sellora AI',
  description:
    'Launch a new Roman Urdu and English AI chatbot for your website in 4 simple steps with Sellora.',
  alternates: { canonical: '/dashboard/create' },
  robots: { index: false, follow: true },
  openGraph: {
    title: 'Create Chatbot — Sellora AI',
    description: 'Launch a new AI chatbot for your website in 4 steps.',
    url: '/dashboard/create',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Create Chatbot — Sellora AI',
    description: 'Launch a new AI chatbot for your website in 4 steps.',
  },
};

export default function CreateBotLayout({ children }: { children: React.ReactNode }) {
  return children;
}
