// app/dashboard/layout.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Bot Dashboard — Sellora AI',
  description:
    'Manage your crawled website chatbots, captured WhatsApp leads, and embed widget scripts in Sellora.',
  alternates: { canonical: '/dashboard' },
  robots: { index: false, follow: true },
  openGraph: {
    title: 'Bot Dashboard — Sellora AI',
    description: 'Manage your Sellora AI chatbots and WhatsApp leads.',
    url: '/dashboard',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bot Dashboard — Sellora AI',
    description: 'Manage your Sellora AI chatbots and WhatsApp leads.',
  },
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return children;
}
