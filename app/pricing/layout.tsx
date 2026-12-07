// app/pricing/layout.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pricing & Plans — Sellora AI Chatbot Builder',
  description:
    'Start free with Sellora AI or upgrade to Pro (Rs. 2,999/mo) and Business/Agency (Rs. 7,999/mo) with EasyPaisa, HBL IBFT, and WhatsApp activation.',
  alternates: { canonical: '/pricing' },
  openGraph: {
    title: 'Pricing & Plans — Sellora AI Chatbot Builder',
    description:
      'Transparent PKR & USD pricing for Sellora AI chatbots. Pay via EasyPaisa or HBL Bank Transfer and activate on WhatsApp.',
    url: '/pricing',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pricing & Plans — Sellora AI Chatbot Builder',
    description:
      'Transparent PKR & USD pricing for Sellora AI chatbots with EasyPaisa & HBL support.',
  },
};

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
