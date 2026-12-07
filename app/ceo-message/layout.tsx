// app/ceo-message/layout.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'CEO Message — Aurangzaib Mughal | Sellora AI',
  description:
    'Read the Founder & CEO message from Aurangzaib Mughal on building Sellora AI to empower businesses with Roman Urdu and English AI sales agents.',
  alternates: { canonical: '/ceo-message' },
  openGraph: {
    title: 'CEO Message — Aurangzaib Mughal | Sellora AI',
    description:
      'Founder & CEO Aurangzaib Mughal shares the vision behind Sellora AI’s bilingual multi-agent chatbot platform.',
    url: '/ceo-message',
    images: [{ url: '/ceo-aurangzaib.jpg', alt: 'Aurangzaib Mughal — Founder & CEO, Sellora AI' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CEO Message — Aurangzaib Mughal | Sellora AI',
    description:
      'Founder & CEO Aurangzaib Mughal shares the vision behind Sellora AI.',
    images: ['/ceo-aurangzaib.jpg'],
  },
};

export default function CeoMessageLayout({ children }: { children: React.ReactNode }) {
  return children;
}
