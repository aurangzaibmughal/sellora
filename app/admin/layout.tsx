// app/admin/layout.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin Control Center — Sellora AI',
  description:
    'Platform administration console for Sellora AI users, chatbots, leads, and contact messages.',
  alternates: { canonical: '/admin' },
  robots: { index: false, follow: true },
  openGraph: {
    title: 'Admin Control Center — Sellora AI',
    description: 'Sellora AI platform administration console.',
    url: '/admin',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Admin Control Center — Sellora AI',
    description: 'Sellora AI platform administration console.',
  },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
