/* ==========================================================================
   GÜLSÜM AI ASİSTAN — BAĞIMSIZ MOTOR & ARAYÜZ (gulsum-ai/gulsum-ai.js)
   script.js içinden birebir ayrılmıştır.
   Bağımlılıklar: gulsum-ai/avatar.js, gulsum-ai/knowledge-base.js,
                  gulsum-ai/gulsum-ai.css
   ========================================================================== */

(function () {
  'use strict';

  function aiDelay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function getAvatarSrc() {
    return (typeof window.GHOST_SRC === 'string' && window.GHOST_SRC) ? window.GHOST_SRC : '';
  }

  function ensureAiAssistantWidget() {
    if (!document.body) return;
    const avatarSrc = getAvatarSrc();

    if (!document.getElementById('ai-fab-wrap')) {
      const aiFabWrap = document.createElement('div');
      aiFabWrap.innerHTML = `
      <div id="ai-fab-wrap" class="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end" style="pointer-events:none;">
        <div id="ai-greeting-bubble" class="mb-2.5 hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl shadow-xl border text-xs font-semibold transition-all bg-[#2B124C] text-[#FBE4D8] dark:bg-[#522B5B] border-[#DFB6B2]/40" style="pointer-events:auto;">
          <span>✨ Selam! Ben Gülsüm AI, laflayalım mı?</span>
          <button onclick="document.getElementById('ai-greeting-bubble').remove()" class="text-xs opacity-70 hover:opacity-100">✕</button>
        </div>
        <button onclick="toggleChatWindow()" id="ai-chat-fab" title="Gülsüm AI Asistan" style="pointer-events:auto;" class="relative group p-3.5 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 flex items-center justify-center bg-gradient-to-tr from-[#2B124C] via-[#522B5B] to-[#854F6C] text-[#FBE4D8] border-2 border-[#DFB6B2]/70 dark:border-[#DFB6B2]/40 shadow-purple-900/50">
          <span class="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 ring-2 ring-white dark:ring-[#190019]"></span>
          <img src="${avatarSrc}" alt="Gülsüm AI Asistan" class="w-7 h-7 object-contain" style="display:block; filter:drop-shadow(0 1px 4px rgba(25,0,25,.35));">
          <span class="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 text-xs font-bold">Gülsüm AI Asistan</span>
        </button>
      </div>
    `;
      document.body.appendChild(aiFabWrap.firstElementChild);
    }

    if (!document.getElementById('ai-chat-window')) {
      const aiWinWrap = document.createElement('div');
      aiWinWrap.innerHTML = `
      <div id="ai-chat-window"
           style="display:none; position:fixed; bottom:84px; right:20px; z-index:9000;
                  width:340px; max-width:calc(100vw - 24px); height:460px; max-height:80vh;
                  border-radius:22px; border:1.5px solid #854F6C80;
                  box-shadow:0 12px 48px rgba(25,0,25,.35), 0 2px 12px rgba(133,79,108,.18);
                  flex-direction:column; overflow:hidden; transition:opacity .25s, transform .25s;
                  pointer-events:auto;">
        <div style="padding:10px 14px; display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid rgba(133,79,108,.25); background:rgba(223,182,178,.4); flex-shrink:0;">
          <div style="display:flex; align-items:center; gap:9px;">
            <div style="position:relative; flex-shrink:0;">
              <img src="${avatarSrc}" alt="AI" style="width:38px; height:38px; object-fit:contain; display:block; filter:drop-shadow(0 2px 6px rgba(133,79,108,.35));">
              <span style="position:absolute; bottom:0; right:0; width:9px; height:9px; background:#22c55e; border-radius:50%; border:2px solid white;"></span>
            </div>
            <div>
              <div style="display:flex; align-items:center; gap:5px;">
                <span style="font-size:12px; font-weight:700; color:#190019;" class="dark-text-cream">Gülsüm AI Asistan</span>
              </div>
              <span class="ai-chat-subtitle" style="font-size:10px; color:#854F6C;">Gülsüm&rsquo;ün geliştirdiği AI asistan</span>
            </div>
          </div>
          <div style="display:flex; gap:2px;">
            <button class="ai-chat-hdr-btn" onclick="resetChat()" title="Sohbeti Temizle" style="width:28px; height:28px; border-radius:50%; border:none; cursor:pointer; background:transparent; display:flex; align-items:center; justify-content:center; color:#854F6C; transition:background .15s;" onmouseover="this.style.background='rgba(0,0,0,.08)'" onmouseout="this.style.background='transparent'">
              <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
            </button>
            <button class="ai-chat-hdr-btn" onclick="toggleChatWindow()" title="Kapat" style="width:28px; height:28px; border-radius:50%; border:none; cursor:pointer; background:transparent; display:flex; align-items:center; justify-content:center; color:#854F6C; transition:background .15s;" onmouseover="this.style.background='rgba(0,0,0,.08)'" onmouseout="this.style.background='transparent'">
              <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
          </div>
        </div>
        <div id="ai-chat-messages" style="flex:1; padding:12px; overflow-y:auto; display:flex; flex-direction:column; gap:10px; font-size:11.5px; line-height:1.55; scroll-behavior:smooth;"></div>
        <div id="ai-chat-quick-wrap" style="position:relative; display:flex; align-items:center; border-top:1px solid rgba(133,79,108,.16); background:rgba(255,255,255,.2); flex-shrink:0;">
          <button type="button" id="ai-qr-btn-prev" class="qr-nav-arrow qr-nav-left" title="Önceki sorular" onclick="scrollQuickReplies(-110)" aria-label="Sola kaydır">
            <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 19l-7-7 7-7"/></svg>
          </button>
          <div id="ai-chat-quick-replies" style="flex:1; padding:7px 6px; display:flex; gap:6px; overflow-x:auto; overflow-y:hidden; scrollbar-width:none; -webkit-overflow-scrolling:touch; scroll-behavior:smooth; cursor:grab;"></div>
          <button type="button" id="ai-qr-btn-next" class="qr-nav-arrow qr-nav-right" title="Sonraki sorular" onclick="scrollQuickReplies(110)" aria-label="Sağa kaydır">
            <svg width="11" height="11" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7"/></svg>
          </button>
        </div>
        <form onsubmit="handleChatSubmit(event)" style="padding:10px 12px; border-top:1px solid rgba(133,79,108,.2); display:flex; align-items:center; gap:7px; background:rgba(255,255,255,.35); flex-shrink:0;">
          <input id="ai-chat-input" type="text" placeholder="Bir şeyler yaz…" autocomplete="off"
            style="flex:1; padding:8px 13px; border-radius:999px; font-size:11.5px; border:1.5px solid rgba(133,79,108,.5); outline:none; background:rgba(255,255,255,.8); color:#190019; transition:border .2s;"
            onfocus="this.style.borderColor='#854F6C'" onblur="this.style.borderColor='rgba(133,79,108,.5)'">
          <button type="submit" id="ai-chat-send" style="width:34px; height:34px; border-radius:50%; border:none; cursor:pointer; background:#854F6C; color:#FBE4D8; display:flex; align-items:center; justify-content:center; flex-shrink:0; transition:background .15s, transform .15s;" onmouseover="this.style.background='#522B5B'; this.style.transform='scale(1.08)'" onmouseout="this.style.background='#854F6C'; this.style.transform='scale(1)'">
            <svg width="15" height="15" fill="#FBE4D8" viewBox="0 0 20 20" style="transform:rotate(45deg) translateX(-1px)"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"/></svg>
          </button>
        </form>
      </div>
    `;
      document.body.appendChild(aiWinWrap.firstElementChild);
    }
  }

  let isChatOpen = false;
  let chatHideTimer = null;
  let isAiTyping = false;
  let chatHistory = [];

  function toggleChatWindow() {
    ensureAiAssistantWidget();
    isChatOpen = !isChatOpen;
    const win = document.getElementById('ai-chat-window');
    const bubble = document.getElementById('ai-greeting-bubble');
    if (bubble) bubble.remove();

    clearTimeout(chatHideTimer);
    if (isChatOpen) {
      win.style.display = 'flex';
      win.style.opacity = '0';
      win.style.transform = 'translateY(12px) scale(0.97)';
      setTimeout(() => {
        win.style.opacity = '1';
        win.style.transform = 'translateY(0) scale(1)';
      }, 10);
      if (chatHistory.length === 0) {
        appendMessage('assistant', window.GULSUM_KB.welcome);
      }
      renderQuickReplies();
      setTimeout(() => {
        const input = document.getElementById('ai-chat-input');
        if (input) input.focus();
      }, 150);
    } else {
      win.style.opacity = '0';
      win.style.transform = 'translateY(12px) scale(0.97)';
      chatHideTimer = setTimeout(() => { win.style.display = 'none'; }, 220);
    }
  }

  function openChatWindow() {
    ensureAiAssistantWidget();
    if (!isChatOpen) {
      toggleChatWindow();
    } else {
      const win = document.getElementById('ai-chat-window');
      if (win) win.style.display = 'flex';
      const input = document.getElementById('ai-chat-input');
      if (input) setTimeout(() => input.focus(), 60);
    }
  }

  const askedPresets = new Set();
  let isQrDragging = false;
  let qrStartX = 0;
  let qrScrollLeft = 0;
  let qrDragged = false;

  function scrollQuickReplies(offset) {
    const qrBar = document.getElementById('ai-chat-quick-replies');
    if (qrBar) qrBar.scrollBy({ left: offset, behavior: 'smooth' });
  }

  function initQuickRepliesInteractions() {
    const qrBar = document.getElementById('ai-chat-quick-replies');
    if (!qrBar || qrBar.dataset.scrollInited) return;
    qrBar.dataset.scrollInited = 'true';

    qrBar.addEventListener('wheel', (e) => {
      const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (delta !== 0) {
        e.preventDefault();
        qrBar.scrollLeft += delta;
      }
    }, { passive: false });

    qrBar.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      isQrDragging = true;
      qrDragged = false;
      qrStartX = e.pageX - qrBar.getBoundingClientRect().left;
      qrScrollLeft = qrBar.scrollLeft;
      qrBar.classList.add('is-dragging');
    });

    window.addEventListener('mousemove', (e) => {
      if (!isQrDragging) return;
      const x = e.pageX - qrBar.getBoundingClientRect().left;
      const walk = x - qrStartX;
      if (Math.abs(walk) > 4) qrDragged = true;
      qrBar.scrollLeft = qrScrollLeft - walk;
    });

    window.addEventListener('mouseup', () => {
      if (isQrDragging) {
        isQrDragging = false;
        qrBar.classList.remove('is-dragging');
        setTimeout(() => { qrDragged = false; }, 60);
      }
    });
  }

  function renderQuickReplies() {
    const qrBar = document.getElementById('ai-chat-quick-replies');
    if (!qrBar) return;
    initQuickRepliesInteractions();
    qrBar.innerHTML = '';

    const presets = Array.isArray(window.GULSUM_AI_PRESETS) ? window.GULSUM_AI_PRESETS : [];
    presets.forEach((p) => {
      const btn = document.createElement('button');
      const asked = askedPresets.has(p.q) || chatHistory.some((m) => m.sender === 'user' && m.text === p.q);
      btn.className = 'quick-reply-btn' + (asked ? ' asked' : '');
      btn.type = 'button';
      btn.innerHTML = p.icon + ' ' + p.label + (asked ? ' ✓' : '');
      btn.onclick = (e) => {
        if (qrDragged) { e.preventDefault(); return; }
        askPreset(p.q);
      };
      qrBar.appendChild(btn);
    });
  }

  function resetChat() {
    chatHistory = [];
    askedPresets.clear();
    const msgContainer = document.getElementById('ai-chat-messages');
    if (msgContainer) msgContainer.innerHTML = '';
    appendMessage('assistant', window.GULSUM_KB.welcome);
    renderQuickReplies();
  }

  function askPreset(question) {
    if (!isChatOpen) toggleChatWindow();
    if (isAiTyping) return;
    askedPresets.add(question);
    renderQuickReplies();
    const input = document.getElementById('ai-chat-input');
    if (input) {
      input.value = question;
      handleChatSubmit(new Event('submit'));
    }
  }

  function formatChatText(text) {
    const tokens = [];
    const stash = (html) => { tokens.push(html); return '\u0000' + (tokens.length - 1) + '\u0000'; };
    const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

    let out = String(text).replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, label, url) => {
      const isHashSection = /^(index|hakkimda|etkinlikler|projeler|galeri|iletisim|admin)\.html$/i.test(url);
      if (!/^(https?:\/\/|mailto:|tel:)/i.test(url) && !isHashSection) return label;
      const external = /^https?:/i.test(url);
      return stash('<a href="' + esc(url) + '"' + (external ? ' target="_blank" rel="noopener noreferrer"' : '') + ' class="chat-link">' + esc(label) + '</a>');
    });

    out = esc(out)
      .replace(/\*\*(.+?)\*\*/g, '<strong class="chat-strong">$1</strong>')
      .replace(/\n/g, '<br>');

    return out.replace(/\u0000(\d+)\u0000/g, (m, i) => tokens[Number(i)]);
  }

  function appendMessage(sender, text) {
    const msgContainer = document.getElementById('ai-chat-messages');
    if (!msgContainer) return null;

    chatHistory.push({ sender, text });
    const msgDiv = document.createElement('div');
    const avatarSrc = getAvatarSrc();

    if (sender === 'user') {
      msgDiv.className = 'flex justify-end';
      msgDiv.innerHTML = `
      <div class="max-w-[85%] rounded-2xl rounded-tr-xs px-3.5 py-2.5 shadow-sm text-xs font-medium bg-[#854F6C] text-[#FBE4D8]">
        ${formatChatText(text)}
      </div>
    `;
      msgContainer.appendChild(msgDiv);
      msgContainer.scrollTop = msgContainer.scrollHeight;
    } else {
      msgDiv.className = 'flex items-start gap-2 justify-start';
      msgDiv.innerHTML = `
      <div class="w-8 h-8 shrink-0 mt-0.5">
        <img src="${avatarSrc}" alt="AI" class="w-full h-full object-contain">
      </div>
      <div class="max-w-[85%] rounded-2xl rounded-tl-xs px-3.5 py-2.5 shadow-sm text-xs leading-relaxed border transition-colors bg-white/80 dark:bg-[#2B124C] border-[#854F6C]/30 text-[#190019] dark:text-[#FBE4D8]">
        ${formatChatText(text)}
      </div>
    `;
      msgContainer.appendChild(msgDiv);

      if (chatHistory.length > 1) {
        setTimeout(() => {
          msgDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 40);
      } else {
        msgContainer.scrollTop = 0;
      }
    }

    return msgDiv;
  }

  function showTypingIndicator() {
    const msgContainer = document.getElementById('ai-chat-messages');
    if (!msgContainer) return null;

    const typingDiv = document.createElement('div');
    typingDiv.id = 'ai-typing-indicator';
    typingDiv.className = 'flex items-center gap-2 justify-start';
    typingDiv.innerHTML = `
    <div class="w-8 h-8 shrink-0">
      <img src="${getAvatarSrc()}" alt="AI" class="w-full h-full object-contain">
    </div>
    <div class="rounded-2xl rounded-tl-xs px-3.5 py-2.5 border flex items-center gap-1.5 bg-white/80 dark:bg-[#2B124C] border-[#854F6C]/30">
      <span class="w-1.5 h-1.5 rounded-full bg-[#854F6C] animate-bounce"></span>
      <span class="w-1.5 h-1.5 rounded-full bg-[#854F6C] animate-bounce [animation-delay:0.2s]"></span>
      <span class="w-1.5 h-1.5 rounded-full bg-[#854F6C] animate-bounce [animation-delay:0.4s]"></span>
    </div>
  `;
    msgContainer.appendChild(typingDiv);
    msgContainer.scrollTop = msgContainer.scrollHeight;
    return typingDiv;
  }

  function normalizeText(str) {
    return str.toLocaleLowerCase('tr-TR')
      .replace(/ğ/g, 'g')
      .replace(/ü|û/g, 'u')
      .replace(/ş/g, 's')
      .replace(/ı|î/g, 'i')
      .replace(/ö/g, 'o')
      .replace(/ç/g, 'c')
      .replace(/â/g, 'a')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  // Kelime başından eşleştirir; "$" ile biten anahtar tam kelime ister.
  function hasKeyword(norm, keyword) {
    const exact = keyword.endsWith('$');
    const word = exact ? keyword.slice(0, -1) : keyword;
    return (' ' + norm + ' ').includes(' ' + word + (exact ? ' ' : ''));
  }

  function isMoreQuestionsRequest(norm) {
    const patterns = Array.isArray(window.GULSUM_AI_MORE_PATTERNS) ? window.GULSUM_AI_MORE_PATTERNS : [];
    return patterns.some((p) => hasKeyword(norm, p));
  }

  // Birden fazla seçeneği olan cevaplarda aynısını art arda verme.
  const lastPick = {};
  function pickReply(key) {
    const value = (window.GULSUM_KB || {})[key];
    if (!Array.isArray(value)) return value;
    let i = Math.floor(Math.random() * value.length);
    if (value.length > 1 && i === lastPick[key]) i = (i + 1) % value.length;
    lastPick[key] = i;
    return value[i];
  }

  function getAiResponse(userText) {
    const norm = normalizeText(userText);

    if (isMoreQuestionsRequest(norm)) return pickReply('moreQuestions');

    const rules = Array.isArray(window.GULSUM_AI_RULES) ? window.GULSUM_AI_RULES : [];
    const rule = rules.find((r) => r.keywords.some((k) => hasKeyword(norm, k)));
    return (rule && pickReply(rule.key)) || pickReply('fallback');
  }

  async function handleChatSubmit(e) {
    if (e) e.preventDefault();
    if (isAiTyping) return;

    const input = document.getElementById('ai-chat-input');
    if (!input) return;

    const userText = input.value.trim();
    if (!userText) return;

    input.value = '';
    appendMessage('user', userText);

    isAiTyping = true;
    const sendBtn = document.getElementById('ai-chat-send');
    if (sendBtn) sendBtn.disabled = true;

    const indicator = showTypingIndicator();
    await aiDelay(450);

    if (indicator) indicator.remove();
    const aiReply = getAiResponse(userText);
    appendMessage('assistant', aiReply);
    renderQuickReplies();

    isAiTyping = false;
    if (sendBtn) sendBtn.disabled = false;
  }

  // Mevcut global fonksiyon adlarını koru
  window.ensureAiAssistantWidget = ensureAiAssistantWidget;
  window.toggleChatWindow = toggleChatWindow;
  window.openChatWindow = openChatWindow;
  window.scrollQuickReplies = scrollQuickReplies;
  window.resetChat = resetChat;
  window.askPreset = askPreset;
  window.handleChatSubmit = handleChatSubmit;
  window.getAiResponse = getAiResponse;
  window.formatChatText = formatChatText;
  window.appendMessage = appendMessage;
  window.renderQuickReplies = renderQuickReplies;
  window.showTypingIndicator = showTypingIndicator;
  window.normalizeText = normalizeText;
  window.aiDelay = aiDelay;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ensureAiAssistantWidget);
  } else {
    ensureAiAssistantWidget();
  }
})();
