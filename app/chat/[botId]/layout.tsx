// app/chat/[botId]/layout.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Test Chatbot — Sellora AI',
  description: 'Live multi-agent chatbot testing playground for Sellora AI.',
  robots: { index: false, follow: false },
};

export default function ChatLayout({ children }: { children: React.ReactNode }) {
  return children;
}
