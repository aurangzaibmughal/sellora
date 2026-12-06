// app/faqs/layout.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'FAQs — Sellora AI Chatbot Setup & Widget Guide',
  description:
    'Find answers about Sellora AI setup, Roman Urdu and English replies, 1-line website widget embedding, lead capture, and free tier usage.',
  alternates: { canonical: '/faqs' },
  openGraph: {
    title: 'FAQs — Sellora AI Chatbot Setup & Widget Guide',
    description:
      'Answers about Sellora AI setup, Roman Urdu support, widget embedding, and free tier.',
    url: '/faqs',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FAQs — Sellora AI Chatbot Setup & Widget Guide',
    description:
      'Answers about Sellora AI setup, Roman Urdu support, widget embedding, and free tier.',
  },
};

export default function FaqsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
