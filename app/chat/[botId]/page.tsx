'use client';
// app/chat/[botId]/page.tsx - Live Test Chat Playground
import { useState, useEffect, useRef } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function TestChatPage() {
  const { botId } = useParams() as { botId: string };
  const [bot, setBot] = useState<any>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [leadAlert, setLeadAlert] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch(`/api/bots/${botId}`)
      .then(res => res.json())
      .then(data => {
        if (data.bot) {
          setBot(data.bot);
          setMessages([
            {
              role: 'assistant',
              content: data.bot.welcome_message || 'Assalam o Alaikum! Main aapki kaise madad kar sakta hoon?',
            },
          ]);
        }
      });
  }, [botId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async (textToSend?: string) => {
    const text = (textToSend ?? input).trim();
    if (!text || loading) return;

    if (!textToSend) setInput('');
    setMessages(prev => [...prev, { role: 'user', content: text }]);
    setLoading(true);

    try {
      const res = await fetch(`/api/bots/${botId}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, sessionId }),
      });
      const data = await res.json();
      if (data.sessionId) setSessionId(data.sessionId);
      if (data.leadCaptured) setLeadAlert(true);

      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: data.reply || 'Maafi chahta hoon, jawab nahi mil saka.' },
      ]);
    } catch {
      setMessages(prev => [
        ...prev,
        { role: 'assistant', content: '⚠️ Network error. Please check your GEMINI_API_KEY in .env.local' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const quickPrompts = [
    'Bhai aapki services aur prices kya hain?',
    'What services do you offer?',
    'Mera naam Ali hai aur WhatsApp 03001234567 hai',
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#05060a] bg-grid overflow-x-clip">
      {/* Header */}
      <header
        className="px-4 sm:px-6 py-3.5 sm:py-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] bg-[#05060a]/90 backdrop-blur-xl"
      >
        <div className="flex items-center gap-4">
          <Link href={`/dashboard/${botId}`} className="text-slate-400 hover:text-white text-sm">
            ← Back
          </Link>
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
              style={{ background: bot?.bot_color || '#6366f1' }}
            >
              🤖
            </div>
            <div>
              <h1 className="text-white font-bold text-sm">{bot?.name || 'Loading...'}</h1>
              <p className="text-green-400 text-xs flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
                Multi-Agent AI Active (Roman Urdu + English)
              </p>
            </div>
          </div>
        </div>

        {leadAlert && (
          <div
            className="px-3 py-1.5 rounded-full text-xs font-semibold"
            style={{ background: 'rgba(16,185,129,0.15)', color: '#10b981', border: '1px solid rgba(16,185,129,0.3)' }}
          >
            🎯 Lead Captured!
          </div>
        )}
      </header>

      {/* Chat Area */}
      <div className="flex-1 max-w-3xl w-full mx-auto px-4 py-6 overflow-y-auto space-y-4">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[88%] sm:max-w-[80%] px-4 py-3 text-sm leading-relaxed break-words ${
                m.role === 'user' ? 'chat-bubble-user text-white' : 'chat-bubble-bot text-slate-200'
              }`}
            >
              {m.content}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="chat-bubble-bot px-4 py-3 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-indigo-400 typing-dot" />
              <span className="w-2 h-2 rounded-full bg-indigo-400 typing-dot" />
              <span className="w-2 h-2 rounded-full bg-indigo-400 typing-dot" />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Test Prompts */}
      <div className="max-w-3xl w-full mx-auto px-4 pb-2 flex flex-wrap gap-2">
        {quickPrompts.map((q, i) => (
          <button
            key={i}
            onClick={() => sendMessage(q)}
            className="text-xs px-3 py-1.5 rounded-full text-indigo-300 transition-all hover:opacity-80"
            style={{ background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.25)' }}
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input */}
      <div
        className="p-3 sm:p-4"
        style={{ borderTop: '1px solid rgba(99,102,241,0.15)', background: 'rgba(10,10,15,0.95)' }}
      >
        <form
          onSubmit={e => {
            e.preventDefault();
            sendMessage();
          }}
          className="max-w-3xl mx-auto flex gap-2 sm:gap-3"
        >
          <input
            type="text"
            placeholder="Roman Urdu ya English mein message likhein..."
            value={input}
            onChange={e => setInput(e.target.value)}
            className="min-w-0 flex-1 px-3.5 sm:px-4 py-3 rounded-xl text-white placeholder-slate-500 text-sm"
            style={{ background: 'rgba(21,21,31,0.9)', border: '1px solid rgba(99,102,241,0.25)' }}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="px-4 sm:px-6 py-3 rounded-xl font-semibold text-white text-sm transition-all hover:scale-105 disabled:opacity-50 flex-shrink-0"
            style={{ background: bot?.bot_color || 'linear-gradient(135deg,#6366f1,#4f46e5)' }}
          >
            Send →
          </button>
        </form>
      </div>
    </div>
  );
}
