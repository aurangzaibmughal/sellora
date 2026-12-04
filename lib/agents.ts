// lib/agents.ts - Multi-Agent System using FREE Gemini API
import { GoogleGenerativeAI } from '@google/generative-ai';
import getDb from './db';

const GEMINI_KEY = process.env.GEMINI_API_KEY || '';
const HAS_VALID_KEY = Boolean(GEMINI_KEY && GEMINI_KEY !== 'your_gemini_api_key_here');
const genAI = new GoogleGenerativeAI(GEMINI_KEY);

function detectLocalLanguage(message: string): 'roman_urdu' | 'english' | 'mixed' {
  const lower = message.toLowerCase();
  const romanUrduWords = ['bhai', 'kya', 'hai', 'hain', 'kitna', 'kitne', 'kab', 'kaise', 'kahan', 'chahiye', 'karna', 'karo', 'batao', 'batayein', 'mera', 'naam', 'aap', 'hum', 'nahi', 'haan', 'ji', 'theek', 'shukriya', 'assalam', 'walaikum', 'salam', 'paise', 'keemat', 'hogayi', 'hoga', 'hogi', 'aur', 'mein', 'se', 'ko', 'ka', 'ki', 'ke'];
  const matches = romanUrduWords.filter(w => new RegExp(`\\b${w}\\b`, 'i').test(lower)).length;
  if (matches >= 2) return 'roman_urdu';
  if (matches === 1) return 'mixed';
  return 'english';
}

// ============================================================
// AGENT 1: ROUTER AGENT - Language & Intent Detection
// ============================================================
export async function routerAgent(message: string): Promise<{
  language: 'roman_urdu' | 'english' | 'mixed';
  intent: 'question' | 'sales' | 'complaint' | 'lead' | 'greeting';
}> {
  const fallbackLang = detectLocalLanguage(message);
  if (!HAS_VALID_KEY) {
    const lower = message.toLowerCase();
    const intent = /\b(hi|hello|salam|assalam|hey)\b/.test(lower)
      ? 'greeting'
      : /(\+92|03\d{2}|whatsapp|number|naam|name)/.test(lower)
      ? 'lead'
      : /(price|rate|cost|buy|order|service|keemat|kitna|kitne)/.test(lower)
      ? 'sales'
      : 'question';
    return { language: fallbackLang, intent };
  }

  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

  const prompt = `Analyze this customer message and return JSON only:
Message: "${message}"

Return ONLY this JSON (no markdown, no explanation):
{
  "language": "roman_urdu" or "english" or "mixed",
  "intent": "question" or "sales" or "complaint" or "lead" or "greeting"
}

Roman Urdu examples: "bhai kya rate hai", "delivery kab hogi", "kitna time lagega"
Sales intent: asking about products, prices, ordering
Lead intent: sharing contact info, asking to be called back`;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text().trim();
    const json = text.replace(/```json\n?|\n?```/g, '').trim();
    return JSON.parse(json);
  } catch {
    return { language: fallbackLang, intent: 'question' };
  }
}

// ============================================================
// AGENT 2: RESEARCHER AGENT - Find relevant info from knowledge base
// ============================================================
export async function researcherAgent(
  botId: string,
  query: string
): Promise<string> {
  const db = getDb();

  // Get all knowledge chunks for this bot
  const chunks = db.prepare(
    'SELECT content, source_url FROM knowledge_chunks WHERE bot_id = ? LIMIT 500'
  ).all(botId) as Array<{ content: string; source_url: string }>;

  if (chunks.length === 0) {
    return 'No knowledge base found for this bot.';
  }

  const stopWords = new Set([
    'the', 'and', 'for', 'are', 'with', 'tell', 'about', 'what', 'how', 'you',
    'your', 'have', 'this', 'that', 'from', 'bhai', 'kya', 'hai', 'hain',
    'aap', 'aur', 'mein', 'kaun', 'kitna', 'kitne', 'par', 'store', 'book',
  ]);

  const allWords = query
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length > 2);

  const keyWords = allWords.filter(w => !stopWords.has(w));
  const queryWords = keyWords.length > 0 ? keyWords : allWords;

  const scored = chunks.map(chunk => {
    const contentLower = chunk.content.toLowerCase();
    let uniqueHits = 0;
    let totalHits = 0;
    for (const word of queryWords) {
      const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const matches = contentLower.match(new RegExp(`\\b${escaped}`, 'g'));
      if (matches && matches.length > 0) {
        uniqueHits += 1;
        totalHits += Math.min(matches.length, 3);
      }
    }
    const score = uniqueHits * 10 + totalHits;
    return { ...chunk, score };
  });

  // Top 5 most relevant chunks
  const topChunks = scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 5)
    .filter(c => c.score > 0)
    .map(c => c.content)
    .join('\n\n---\n\n');

  return topChunks || chunks.slice(0, 3).map(c => c.content).join('\n\n---\n\n');
}

// ============================================================
// AGENT 3: SALES AGENT - Main conversation handler
// ============================================================
export async function salesAgent(params: {
  botId: string;
  botName: string;
  websiteUrl: string;
  welcomeMessage: string;
  userMessage: string;
  conversationHistory: Array<{ role: string; content: string }>;
  relevantKnowledge: string;
  language: 'roman_urdu' | 'english' | 'mixed';
  intent: string;
}): Promise<string> {
  if (!HAS_VALID_KEY) {
    const leadInfo = leadDetectorAgent(params.userMessage);
    if (leadInfo.hasWhatsApp || (params.intent === 'lead' && leadInfo.hasName)) {
      const who = leadInfo.name ? ` ${leadInfo.name}` : '';
      const numText = leadInfo.whatsapp ? ` (${leadInfo.whatsapp})` : '';
      if (params.language === 'roman_urdu' || params.language === 'mixed') {
        return `Shukriya${who}! Aapka contact${numText} save kar liya gaya hai. Humari ${params.botName} team jald aap se WhatsApp par rabta karegi!`;
      }
      return `Thank you${who}! We have saved your contact${numText} and our ${params.botName} team will reach out to you on WhatsApp shortly!`;
    }

    const snippet = params.relevantKnowledge && !params.relevantKnowledge.startsWith('No knowledge base')
      ? params.relevantKnowledge.slice(0, 260).trim() + '...'
      : '';
    if (params.language === 'roman_urdu' || params.language === 'mixed') {
      return snippet
        ? `Assalam o Alaikum! ${params.botName} ki website (${params.websiteUrl}) ke mutabiq: "${snippet}" — Mazeed detail ya order ke liye apna naam aur WhatsApp number share kar dein!`
        : `Assalam o Alaikum! Main ${params.botName} hoon. Aap apni requirement aur WhatsApp number share kar dein, humari team aap se foran rabta karegi! (Note: Full AI replies ke liye .env.local mein free GEMINI_API_KEY add karein.)`;
    }
    return snippet
      ? `Hello! Based on ${params.botName} (${params.websiteUrl}): "${snippet}" — Please share your name and WhatsApp number so our team can assist you further!`
      : `Hello! I'm ${params.botName}. Please share your inquiry along with your name and WhatsApp number, and our team will reach out shortly! (Tip: Add your free GEMINI_API_KEY in .env.local for full AI responses.)`;
  }

  const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

  const languageInstruction =
    params.language === 'roman_urdu'
      ? `MUST reply in Roman Urdu (Urdu words written in English letters). Be friendly and conversational like a desi sales rep. Use words like "bhai", "aap", "bilkul", "zaroor", "acha", "theek hai".`
      : params.language === 'english'
      ? `Reply in clear, friendly English.`
      : `Reply in mix of Roman Urdu and English as the customer is using both.`;

  const historyText = params.conversationHistory
    .slice(-6)
    .map(m => `${m.role === 'user' ? 'Customer' : 'Assistant'}: ${m.content}`)
    .join('\n');

  const systemPrompt = `You are "${params.botName}", an AI sales assistant for the website: ${params.websiteUrl}

LANGUAGE RULE: ${languageInstruction}

YOUR KNOWLEDGE BASE (use ONLY this information to answer questions):
${params.relevantKnowledge || 'General information about the website.'}

AGENT RULES:
1. Answer ONLY based on the knowledge base above. Never make up information.
2. If you don't know something, say "Main is ke baare mein sure nahi hoon, apni team se confirm karke aapko batata hoon" (in Roman Urdu) or "I'll need to check with our team and get back to you" (in English).
3. Be a helpful sales rep - try to understand customer needs and guide them.
4. If customer shows interest in buying or needs help, politely ask for their name and WhatsApp number.
5. Keep replies short and conversational (2-4 sentences max).
6. If customer shares WhatsApp/phone number, acknowledge it warmly and say the team will contact them.

CONVERSATION HISTORY:
${historyText}

Customer message: ${params.userMessage}

Your reply:`;

  try {
    const result = await model.generateContent(systemPrompt);
    return result.response.text().trim();
  } catch (error) {
    console.error('Sales agent error:', error);
    return params.language === 'roman_urdu'
      ? 'Maafi chahta hoon, kuch technical issue aa gaya. Thodi der baad try karein.'
      : 'Sorry, I encountered an issue. Please try again in a moment.';
  }
}

// ============================================================
// AGENT 4: LEAD DETECTOR - Extract contact info from messages
// ============================================================
export function leadDetectorAgent(message: string): {
  hasName: boolean;
  hasWhatsApp: boolean;
  name?: string;
  whatsapp?: string;
} {
  // Detect Pakistani/international phone numbers
  const phoneRegex = /(\+92|0092|92|0)?[\s\-]?([3][0-9]{2})[\s\-]?([0-9]{7})|(\+[1-9][0-9]{6,14})/;
  const phoneMatch = message.match(phoneRegex);

  // Detect name patterns like "mera naam X hai" or "I am X" or "My name is X"
  const nameRegex =
    /(?:mera naam|my name is|i am|main hoon|naam|name)\s+([A-Za-z]+(?:\s+(?!hai\b|aur\b|and\b|is\b|hoon\b|my\b|mera\b|whatsapp\b)[A-Za-z]+)?)(?=\s+(?:hai|aur|and|mera|my|whatsapp|number|phone|par|se|ko)\b|[.,!?\d]|$)/i;
  const nameMatch = message.match(nameRegex);

  return {
    hasWhatsApp: !!phoneMatch,
    hasName: !!nameMatch,
    whatsapp: phoneMatch?.[0]?.replace(/\D/g, '').slice(-10),
    name: nameMatch?.[1]?.trim(),
  };
}

// ============================================================
// MAIN ORCHESTRATOR - Coordinates all agents
// ============================================================
export async function orchestrateAgents(params: {
  botId: string;
  botName: string;
  websiteUrl: string;
  welcomeMessage: string;
  sessionId: string;
  userMessage: string;
}): Promise<{ reply: string; leadCaptured: boolean }> {
  const db = getDb();

  // Get conversation history
  const history = db.prepare(
    `SELECT role, content FROM chat_messages 
     WHERE session_id = ? ORDER BY created_at ASC LIMIT 20`
  ).all(params.sessionId) as Array<{ role: string; content: string }>;

  // Agent 1: Detect language & intent
  const { language, intent } = await routerAgent(params.userMessage);

  // Agent 2: Find relevant knowledge
  const knowledge = await researcherAgent(params.botId, params.userMessage);

  // Agent 3: Generate reply
  const reply = await salesAgent({
    botId: params.botId,
    botName: params.botName,
    websiteUrl: params.websiteUrl,
    welcomeMessage: params.welcomeMessage,
    userMessage: params.userMessage,
    conversationHistory: history,
    relevantKnowledge: knowledge,
    language,
    intent,
  });

  // Agent 4: Check for leads in user message
  const leadInfo = leadDetectorAgent(params.userMessage);
  let leadCaptured = false;

  if (leadInfo.hasWhatsApp || leadInfo.hasName) {
    // Save lead to database
    const leadId = crypto.randomUUID();
    db.prepare(
      `INSERT OR IGNORE INTO leads (id, bot_id, name, whatsapp, message) VALUES (?, ?, ?, ?, ?)`
    ).run(
      leadId,
      params.botId,
      leadInfo.name || null,
      leadInfo.whatsapp || null,
      params.userMessage
    );
    leadCaptured = true;

    // Update session with visitor info
    if (leadInfo.name) {
      db.prepare('UPDATE chat_sessions SET visitor_name = ? WHERE id = ?').run(
        leadInfo.name,
        params.sessionId
      );
    }
    if (leadInfo.whatsapp) {
      db.prepare('UPDATE chat_sessions SET visitor_whatsapp = ? WHERE id = ?').run(
        leadInfo.whatsapp,
        params.sessionId
      );
    }
  }

  // Save messages to DB
  const userMsgId = crypto.randomUUID();
  const botMsgId = crypto.randomUUID();

  db.prepare(
    `INSERT INTO chat_messages (id, session_id, bot_id, role, content) VALUES (?, ?, ?, ?, ?)`
  ).run(userMsgId, params.sessionId, params.botId, 'user', params.userMessage);

  db.prepare(
    `INSERT INTO chat_messages (id, session_id, bot_id, role, content) VALUES (?, ?, ?, ?, ?)`
  ).run(botMsgId, params.sessionId, params.botId, 'assistant', reply);

  return { reply, leadCaptured };
}
