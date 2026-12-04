// public/widget.js - 1-Line Embeddable Chat Widget (Zero Dependencies)
(function () {
  const script = document.currentScript || document.querySelector('script[data-bot-id]');
  if (!script) return;

  const botId = script.getAttribute('data-bot-id');
  if (!botId) return;

  const apiBase = new URL(script.src).origin;
  let sessionId = localStorage.getItem('chatbot_session_' + botId) || null;
  let isOpen = false;
  let botColor = '#6366f1';
  let botName = 'Sellora AI';
  let welcomeMsg = 'Assalam o Alaikum! Main aapki kaise madad kar sakta hoon?';

  // Fetch bot config
  fetch(`${apiBase}/api/bots/${botId}`)
    .then((r) => r.json())
    .then((data) => {
      if (data.bot) {
        botColor = data.bot.bot_color || '#6366f1';
        botName = data.bot.name || 'AI Assistant';
        welcomeMsg = data.bot.welcome_message || welcomeMsg;
        updateUI();
      }
    })
    .catch(() => {});

  // Create container
  const container = document.createElement('div');
  container.id = 'cb-saas-widget';
  document.body.appendChild(container);

  const style = document.createElement('style');
  style.textContent = `
    #cb-saas-btn {
      position: fixed; bottom: 24px; right: 24px; z-index: 999999;
      width: 60px; height: 60px; border-radius: 50%; border: none;
      cursor: pointer; color: white; font-size: 26px;
      box-shadow: 0 8px 30px rgba(0,0,0,0.35);
      display: flex; align-items: center; justify-content: center;
      transition: transform 0.2s ease;
    }
    #cb-saas-btn:hover { transform: scale(1.08); }
    #cb-saas-box {
      position: fixed; bottom: 96px; right: 24px; z-index: 999999;
      width: 360px; max-width: calc(100vw - 32px); height: 500px; max-height: calc(100vh - 120px);
      background: #0f0f17; border: 1px solid rgba(255,255,255,0.12);
      border-radius: 20px; display: none; flex-direction: column; overflow: hidden;
      box-shadow: 0 20px 60px rgba(0,0,0,0.5); font-family: system-ui, -apple-system, sans-serif;
    }
    #cb-saas-header {
      padding: 16px; color: white; display: flex; align-items: center; justify-content: space-between;
    }
    #cb-saas-msgs {
      flex: 1; padding: 14px; overflow-y: auto; display: flex; flex-direction: column; gap: 10px;
    }
    .cb-msg {
      max-width: 82%; padding: 10px 14px; border-radius: 14px; font-size: 13.5px; line-height: 1.45;
    }
    .cb-bot { background: #1e1e2e; color: #e2e8f0; align-self: flex-start; border-bottom-left-radius: 4px; }
    .cb-user { color: white; align-self: flex-end; border-bottom-right-radius: 4px; }
    #cb-saas-form {
      padding: 12px; border-top: 1px solid rgba(255,255,255,0.1); display: flex; gap: 8px; background: #0a0a10;
    }
    #cb-saas-input {
      flex: 1; padding: 10px 12px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.15);
      background: #161622; color: white; font-size: 13px; outline: none;
    }
    #cb-saas-send {
      padding: 0 16px; border-radius: 10px; border: none; color: white; font-weight: 600; cursor: pointer;
    }
  `;
  document.head.appendChild(style);

  container.innerHTML = `
    <button id="cb-saas-btn" aria-label="Open Chat">💬</button>
    <div id="cb-saas-box">
      <div id="cb-saas-header">
        <div>
          <div id="cb-saas-title" style="font-weight:700;font-size:15px;">AI Assistant</div>
          <div style="font-size:11px;opacity:0.85;">Roman Urdu & English • Online</div>
        </div>
        <button id="cb-saas-close" style="background:none;border:none;color:white;font-size:18px;cursor:pointer;">✕</button>
      </div>
      <div id="cb-saas-msgs"></div>
      <form id="cb-saas-form">
        <input id="cb-saas-input" type="text" placeholder="Message likhein..." autocomplete="off" />
        <button id="cb-saas-send" type="submit">Send</button>
      </form>
    </div>
  `;

  const btn = document.getElementById('cb-saas-btn');
  const box = document.getElementById('cb-saas-box');
  const header = document.getElementById('cb-saas-header');
  const titleEl = document.getElementById('cb-saas-title');
  const closeBtn = document.getElementById('cb-saas-close');
  const msgsEl = document.getElementById('cb-saas-msgs');
  const form = document.getElementById('cb-saas-form');
  const input = document.getElementById('cb-saas-input');
  const sendBtn = document.getElementById('cb-saas-send');

  function updateUI() {
    btn.style.background = botColor;
    header.style.background = botColor;
    sendBtn.style.background = botColor;
    titleEl.textContent = botName;
    if (msgsEl.children.length === 0) {
      addMsg(welcomeMsg, 'bot');
    }
  }

  function addMsg(text, type) {
    const div = document.createElement('div');
    div.className = 'cb-msg ' + (type === 'user' ? 'cb-user' : 'cb-bot');
    if (type === 'user') div.style.background = botColor;
    div.textContent = text;
    msgsEl.appendChild(div);
    msgsEl.scrollTop = msgsEl.scrollHeight;
  }

  btn.onclick = () => {
    isOpen = !isOpen;
    box.style.display = isOpen ? 'flex' : 'none';
    updateUI();
  };

  closeBtn.onclick = () => {
    isOpen = false;
    box.style.display = 'none';
  };

  form.onsubmit = async (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    addMsg(text, 'user');

    const typing = document.createElement('div');
    typing.className = 'cb-msg cb-bot';
    typing.textContent = '...';
    msgsEl.appendChild(typing);

    try {
      const res = await fetch(`${apiBase}/api/bots/${botId}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, sessionId }),
      });
      const data = await res.json();
      typing.remove();
      if (data.sessionId) {
        sessionId = data.sessionId;
        localStorage.setItem('chatbot_session_' + botId, sessionId);
      }
      addMsg(data.reply || 'Sorry, please try again.', 'bot');
    } catch {
      typing.remove();
      addMsg('Connection error.', 'bot');
    }
  };

  updateUI();
})();
