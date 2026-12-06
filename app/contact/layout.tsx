// app/contact/layout.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Sellora AI — Support & Custom Setup',
  description:
    'Get in touch with Sellora AI for custom chatbot integration, agency partnerships, or technical help in English and Roman Urdu.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact Sellora AI — Support & Custom Setup',
    description:
      'Contact Sellora AI for custom chatbot setup, partnerships, or support.',
    url: '/contact',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Sellora AI — Support & Custom Setup',
    description:
      'Contact Sellora AI for custom chatbot setup, partnerships, or support.',
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
