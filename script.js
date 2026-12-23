/* ==========================================================================
   GÜLSÜM ŞANLI — ORTAK JAVASCRIPT DOSYASI (script.js)
   Tema Yönetimi, Çok Sayfalı Aktif Menü Vurgusu, Scroll Reveal,
   İletişim Formu, Şeker Patlatma Mini Oyunu ve Gülsüm AI Asistan
   ========================================================================== */

// Gülsüm AI avatarı (GHOST_SRC) gulsum-ai/avatar.js dosyasına taşındı.

// ==========================================
// ORTAK BİLEŞENLER (ŞEKER OYUNU & GÜLSÜM AI)
// Her sayfaya dinamik olarak enjekte edilir
// ==========================================
function ensureSharedWidgets() {
  if (!document.getElementById('candy-sprites-svg')) {
    const svgWrap = document.createElement('div');
    svgWrap.innerHTML = `
      <svg id="candy-sprites-svg" width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
        <defs>
          <radialGradient id="gPink" cx="38%" cy="30%" r="75%"><stop offset="0" stop-color="#FFD3E6"/><stop offset="0.45" stop-color="#FF6FA8"/><stop offset="1" stop-color="#C2185B"/></radialGradient>
          <linearGradient id="gWrap" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".95"/><stop offset="1" stop-color="#FFB3D1" stop-opacity=".85"/></linearGradient>
          <radialGradient id="gRed" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#FF9A9A"/><stop offset="0.4" stop-color="#F0142F"/><stop offset="1" stop-color="#8E0A1A"/></radialGradient>
          <radialGradient id="gBlue" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#CBEBFF"/><stop offset="0.45" stop-color="#3FA2F6"/><stop offset="1" stop-color="#0F4AA8"/></radialGradient>
          <radialGradient id="gLemonRind" cx="50%" cy="50%" r="55%"><stop offset="0.75" stop-color="#F6C90E"/><stop offset="1" stop-color="#D99A00"/></radialGradient>
          <radialGradient id="gLemon" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="#FFFBC2"/><stop offset="0.6" stop-color="#FFE74A"/><stop offset="1" stop-color="#F4B800"/></radialGradient>
          <radialGradient id="gMint" cx="38%" cy="30%" r="80%"><stop offset="0" stop-color="#D9FFE8"/><stop offset="0.5" stop-color="#3ED58A"/><stop offset="1" stop-color="#0E7A47"/></radialGradient>
          <clipPath id="cpPink"><rect x="17" y="17" width="30" height="30" rx="13"/></clipPath>
          <clipPath id="cpMint"><circle cx="32" cy="32" r="23"/></clipPath>
          <radialGradient id="gGrape" cx="36%" cy="30%" r="80%"><stop offset="0" stop-color="#EBCCFF"/><stop offset="0.45" stop-color="#A24FE0"/><stop offset="1" stop-color="#4A1A88"/></radialGradient>
          <radialGradient id="gOrangeRind" cx="50%" cy="100%" r="90%"><stop offset="0.6" stop-color="#FF9A1F"/><stop offset="1" stop-color="#D96A00"/></radialGradient>
          <radialGradient id="gOrange" cx="50%" cy="95%" r="95%"><stop offset="0" stop-color="#FFD07A"/><stop offset="0.55" stop-color="#FF9F1A"/><stop offset="1" stop-color="#F26B00"/></radialGradient>
        </defs>
        <symbol id="candy-0" viewBox="0 0 64 64">
          <ellipse cx="32" cy="55" rx="18" ry="3" fill="#000" opacity=".18"/>
          <path d="M4 20 L19 28 L19 36 L4 44 Q9 32 4 20Z" fill="url(#gWrap)" stroke="#E0558F" stroke-width="1.2" stroke-linejoin="round"/>
          <path d="M60 20 L45 28 L45 36 L60 44 Q55 32 60 20Z" fill="url(#gWrap)" stroke="#E0558F" stroke-width="1.2" stroke-linejoin="round"/>
          <path d="M8 26 L17 31 M8 38 L17 33 M56 26 L47 31 M56 38 L47 33" stroke="#E0558F" stroke-width=".9" opacity=".6" fill="none"/>
          <rect x="17" y="17" width="30" height="30" rx="13" fill="url(#gPink)" stroke="#A8135A" stroke-width="1.4"/>
          <g clip-path="url(#cpPink)"><path d="M10 50 L28 12 M20 54 L40 12 M30 56 L52 12 M42 56 L58 18" stroke="#fff" stroke-width="4" opacity=".8" fill="none"/></g>
          <ellipse cx="26" cy="24" rx="6" ry="3" transform="rotate(-35 26 24)" fill="#fff" opacity=".85"/>
          <rect x="17" y="17" width="30" height="30" rx="13" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1"/>
        </symbol>
        <symbol id="candy-1" viewBox="0 0 64 64">
          <rect x="30" y="40" width="4.5" height="22" rx="2.2" fill="#F8EBD8" stroke="#C9A98A" stroke-width="1"/>
          <path d="M32 46 C8 31 6 9 21 6 C27 5 31 9 32 13 C33 9 37 5 43 6 C58 9 56 31 32 46Z" fill="url(#gRed)" stroke="#730815" stroke-width="1.5" stroke-linejoin="round"/>
          <path d="M32 37 C19 28 17 16 24 14.5 C28.5 13.5 31 17 32 21" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".5" fill="none"/>
          <path d="M32 31 C26 26 25 21 28 20.5" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".4" fill="none"/>
          <ellipse cx="19" cy="15" rx="5" ry="2.6" transform="rotate(-38 19 15)" fill="#fff" opacity=".9"/>
          <path d="M26 48 Q32 53 38 48" stroke="#E64A8D" stroke-width="3" stroke-linecap="round" fill="none"/>
        </symbol>
        <symbol id="candy-2" viewBox="0 0 64 64">
          <ellipse cx="33" cy="52" rx="19" ry="3" fill="#000" opacity=".18"/>
          <ellipse cx="32" cy="32" rx="23" ry="14" transform="rotate(-30 32 32)" fill="url(#gBlue)" stroke="#0B3A85" stroke-width="1.5"/>
          <g fill="#fff" opacity=".55"><circle cx="22" cy="38" r=".9"/><circle cx="28" cy="42" r=".9"/><circle cx="36" cy="35" r=".9"/><circle cx="43" cy="27" r=".9"/><circle cx="31" cy="30" r=".9"/><circle cx="40" cy="37" r=".9"/><circle cx="25" cy="31" r=".9"/><circle cx="46" cy="33" r=".8"/></g>
          <ellipse cx="25" cy="23.5" rx="9" ry="3.2" transform="rotate(-30 25 23.5)" fill="#fff" opacity=".85"/>
          <path d="M17 38 Q25 48 40 42" stroke="#0A2F6E" stroke-width="2" opacity=".35" stroke-linecap="round" fill="none"/>
        </symbol>
        <symbol id="candy-3" viewBox="0 0 64 64">
          <circle cx="32" cy="34" r="25" fill="#000" opacity=".15"/>
          <circle cx="32" cy="32" r="25" fill="url(#gLemonRind)" stroke="#B78200" stroke-width="1.4"/>
          <circle cx="32" cy="32" r="21" fill="#FFF8D2"/>
          <circle cx="32" cy="32" r="18.5" fill="url(#gLemon)"/>
          <g stroke="#FFFBE0" stroke-width="2" stroke-linecap="round"><path d="M32 32 L32 14.5"/><path d="M32 32 L44.4 19.6"/><path d="M32 32 L49.5 32"/><path d="M32 32 L44.4 44.4"/><path d="M32 32 L32 49.5"/><path d="M32 32 L19.6 44.4"/><path d="M32 32 L14.5 32"/><path d="M32 32 L19.6 19.6"/></g>
          <circle cx="32" cy="32" r="2.2" fill="#FFFBE0"/>
          <g fill="#fff" opacity=".95"><circle cx="24" cy="21" r="1.1"/><circle cx="40" cy="24" r="1"/><circle cx="43" cy="38" r="1.1"/><circle cx="28" cy="43" r="1"/><circle cx="21" cy="33" r="1"/><circle cx="36" cy="16" r=".9"/><circle cx="37" cy="45" r=".9"/></g>
          <path d="M15 24 A19 19 0 0 1 28 13" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".7" fill="none"/>
        </symbol>
        <symbol id="candy-4" viewBox="0 0 64 64">
          <ellipse cx="32" cy="55" rx="18" ry="3" fill="#000" opacity=".18"/>
          <circle cx="32" cy="32" r="23" fill="url(#gMint)" stroke="#0A5D36" stroke-width="1.5"/>
          <g clip-path="url(#cpMint)" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".88"><path d="M32 32 Q46 12 62 26"/><path d="M32 32 Q46 12 62 26" transform="rotate(120 32 32)"/><path d="M32 32 Q46 12 62 26" transform="rotate(240 32 32)"/></g>
          <circle cx="32" cy="32" r="4" fill="#fff" opacity=".9"/>
          <circle cx="32" cy="32" r="23" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2"/>
          <ellipse cx="22" cy="20" rx="6" ry="3" transform="rotate(-40 22 20)" fill="#fff" opacity=".85"/>
        </symbol>
        <symbol id="candy-5" viewBox="0 0 64 64">
          <ellipse cx="32" cy="57" rx="19" ry="3" fill="#000" opacity=".18"/>
          <path d="M32 18 C32 12 34 9 38 7" stroke="#6B4A2B" stroke-width="2.6" stroke-linecap="round" fill="none"/>
          <path d="M35 11 C42 5 51 8 52 14 C45 17 38 16 35 11Z" fill="#4CC36B" stroke="#1E7A3A" stroke-width="1.1" stroke-linejoin="round"/>
          <path d="M37 11.5 C42 10.5 47 11.5 50 13.5" stroke="#B9F5C6" stroke-width=".9" fill="none" opacity=".8"/>
          <circle cx="21" cy="41" r="14.5" fill="url(#gGrape)" stroke="#3A1470" stroke-width="1.3"/>
          <circle cx="43" cy="41" r="14.5" fill="url(#gGrape)" stroke="#3A1470" stroke-width="1.3"/>
          <circle cx="32" cy="27" r="14.5" fill="url(#gGrape)" stroke="#3A1470" stroke-width="1.3"/>
          <ellipse cx="26" cy="21" rx="5" ry="2.6" transform="rotate(-35 26 21)" fill="#fff" opacity=".85"/>
          <ellipse cx="15.5" cy="35.5" rx="4" ry="2.1" transform="rotate(-35 15.5 35.5)" fill="#fff" opacity=".7"/>
          <ellipse cx="37.5" cy="35.5" rx="4" ry="2.1" transform="rotate(-35 37.5 35.5)" fill="#fff" opacity=".7"/>
          <g fill="#fff" opacity=".35"><circle cx="30" cy="46" r=".9"/><circle cx="46" cy="47" r=".9"/><circle cx="24" cy="48" r=".9"/><circle cx="36" cy="31" r=".9"/></g>
        </symbol>
        <symbol id="candy-6" viewBox="0 0 64 64">
          <ellipse cx="32" cy="53" rx="25" ry="3" fill="#000" opacity=".18"/>
          <g transform="translate(0,6)">
            <path d="M5 44 A27 27 0 0 1 59 44 Z" fill="url(#gOrangeRind)" stroke="#B85A00" stroke-width="1.5" stroke-linejoin="round"/>
            <path d="M9.5 41.5 A22.5 22.5 0 0 1 54.5 41.5 Z" fill="#FFF3D6"/>
            <path d="M12 40 A20 20 0 0 1 52 40 Z" fill="url(#gOrange)"/>
            <g stroke="#FFF3D6" stroke-width="1.9" stroke-linecap="round"><path d="M32 41 L14.7 31"/><path d="M32 41 L21.5 23.8"/><path d="M32 41 L32 21"/><path d="M32 41 L42.5 23.8"/><path d="M32 41 L49.3 31"/></g>
            <g fill="#fff" opacity=".9"><circle cx="19" cy="35" r="1"/><circle cx="26" cy="28" r="1"/><circle cx="38" cy="28" r="1"/><circle cx="45" cy="35" r="1"/><circle cx="32" cy="30" r="1"/></g>
            <path d="M11 38 A21 21 0 0 1 22 22" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".6" fill="none"/>
            <path d="M5 44 H59" stroke="#B85A00" stroke-width="1.5" stroke-linecap="round"/>
          </g>
        </symbol>
        <symbol id="candy-7" viewBox="0 0 64 64">
          <ellipse cx="32" cy="57" rx="19" ry="3" fill="#000" opacity=".18"/>
          <circle cx="32" cy="32" r="24" fill="#FF3B5C" stroke="#5B2A7A" stroke-width="1.4"/>
          <circle cx="32" cy="32" r="20.5" fill="#FF9F1A"/>
          <circle cx="32" cy="32" r="17" fill="#FFE53B"/>
          <circle cx="32" cy="32" r="13.5" fill="#4CD964"/>
          <circle cx="32" cy="32" r="10" fill="#3FA2F6"/>
          <circle cx="32" cy="32" r="6.5" fill="#A24FE0"/>
          <circle cx="32" cy="32" r="3" fill="#FFD6F2"/>
          <ellipse cx="22.5" cy="20.5" rx="7" ry="3" transform="rotate(-40 22.5 20.5)" fill="#fff" opacity=".8"/>
          <path d="M49 10 L50.6 14.4 L55 16 L50.6 17.6 L49 22 L47.4 17.6 L43 16 L47.4 14.4Z" fill="#fff" opacity=".95"/>
          <path d="M12 46 L13 48.6 L15.6 49.6 L13 50.6 L12 53.2 L11 50.6 L8.4 49.6 L11 48.6Z" fill="#fff" opacity=".85"/>
        </symbol>
      </svg>
    `;
    document.body.insertBefore(svgWrap.firstElementChild, document.body.firstChild);
  }

  if (!document.getElementById('candy-game-modal')) {
    const gameModalWrap = document.createElement('div');
    gameModalWrap.innerHTML = `
      <div id="candy-game-modal" class="hidden fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/75 backdrop-blur-md transition-all">
        <div class="relative w-full max-w-md max-h-[94vh] overflow-y-auto custom-scrollbar rounded-3xl border shadow-2xl p-5 transition-colors bg-[#FBE4D8] dark:bg-[#190019] border-[#854F6C] text-[#190019] dark:text-[#FBE4D8]">
          <div class="relative flex items-center justify-between pb-3 border-b border-[#854F6C]/40 mb-4">
            <div class="flex items-center gap-2">
              <span class="text-2xl">🍬</span>
              <div>
                <h3 class="text-base font-bold leading-tight text-[#190019] dark:text-[#FBE4D8]">Şeker Patlatma (Match-3)</h3>
                <p class="text-[11px] text-[#854F6C] dark:text-[#DFB6B2]">Tıkla ya da parmağınla/imleçle sürükleyerek yer değiştir!</p>
              </div>
            </div>
            <div class="flex items-center gap-1.5">
            <button type="button" id="candy-sound-btn" onclick="toggleCandySound()" class="candy-sound-btn" title="Sesi kapat" aria-label="Sesi kapat" aria-pressed="false">🔊</button>
            <button onclick="closeCandyGame()" class="w-8 h-8 rounded-full flex items-center justify-center transition-all bg-[#DFB6B2] hover:bg-rose-500 hover:text-white dark:bg-[#2B124C] text-[#190019] dark:text-[#FBE4D8]">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
            </div>
          </div>
          <div class="flex flex-wrap gap-2 mb-3">
            <button type="button" onclick="confirmNewGame()" class="flex-1 px-3 py-1.5 rounded-full text-[11px] font-semibold bg-[#854F6C] hover:bg-[#522B5B] text-[#FBE4D8]">🔄 Skoru Sıfırla / Yeni Oyun</button>
          </div>
          <div class="mb-3 flex items-center gap-2 px-3 py-2 rounded-xl border border-[#854F6C]/50 bg-white/70 dark:bg-[#2B124C]">
            <span id="candy-resume-banner" role="status" class="flex-1 min-w-0 text-xs font-bold"></span>
            <button type="button" onclick="showNameGate()" class="shrink-0 px-2 py-0.5 rounded-full text-[10px] font-semibold border border-[#854F6C]">✏️ İsim Değiştir</button>
          </div>
          <div class="grid grid-cols-3 gap-2 mb-3 text-center">
            <div class="p-2.5 rounded-2xl border bg-white/70 dark:bg-[#2B124C] border-[#854F6C]">
              <span class="text-[10px] uppercase font-bold text-[#854F6C] dark:text-[#DFB6B2] block">Seviye</span>
              <span id="game-level" class="text-lg font-extrabold text-[#190019] dark:text-[#FBE4D8]">1</span>
            </div>
            <div class="p-2.5 rounded-2xl border bg-white/70 dark:bg-[#2B124C] border-[#854F6C]">
              <span class="text-[10px] uppercase font-bold text-[#854F6C] dark:text-[#DFB6B2] block">Skor</span>
              <span id="game-score" class="text-lg font-extrabold text-[#190019] dark:text-[#FBE4D8]">0</span>
            </div>
            <div class="p-2.5 rounded-2xl border bg-white/70 dark:bg-[#2B124C] border-[#854F6C]">
              <span class="text-[10px] uppercase font-bold text-[#854F6C] dark:text-[#DFB6B2] block" id="game-moves-label">Hamle</span>
              <span id="game-moves" class="text-lg font-extrabold text-[#854F6C] dark:text-[#DFB6B2]">25</span>
            </div>
          </div>
          <div class="mb-3">
            <div class="flex items-center justify-between text-[11px] font-semibold mb-1 text-[#2B124C] dark:text-[#DFB6B2]">
              <span>Hedef: <strong id="game-target" class="text-[#190019] dark:text-[#FBE4D8]">300</strong> puan</span>
              <span id="game-progress-text">0 / 300</span>
            </div>
            <div class="h-2.5 w-full rounded-full overflow-hidden border border-[#854F6C]/50 bg-white/60 dark:bg-[#2B124C]">
              <div id="game-progress-bar" class="h-full rounded-full bg-gradient-to-r from-[#854F6C] via-[#DFB6B2] to-[#FBE4D8] transition-all duration-500" style="width:0%"></div>
            </div>
            <div class="flex items-center gap-2 mt-2">
              <span class="text-[10px] uppercase font-bold text-[#854F6C] dark:text-[#DFB6B2] shrink-0">Şekerler</span>
              <div id="candy-types-row" class="flex flex-wrap items-center gap-1"></div>
            </div>
          </div>
          <div id="candy-task" class="candy-task" hidden></div>
          <div class="relative p-3 rounded-2xl border shadow-inner flex items-center justify-center bg-[#DFB6B2]/40 dark:bg-[#2B124C]/60 border-[#854F6C]">
            <div id="candy-grid" class="grid grid-cols-6 gap-2 w-full max-w-[320px] aspect-square"></div>
            <canvas id="candy-fx-canvas"></canvas>
            <div id="candy-fx-layer"></div>
            <div id="candy-mode-overlay" class="candy-mode-overlay">
              <div class="candy-mode-title">🍬 Oyun Modu Seç</div>
              <button type="button" class="candy-mode-btn" onclick="startCandyMode('classic')">
                <span class="candy-mode-ico" aria-hidden="true">🎯</span>
                <span class="candy-mode-txt"><strong>Klasik Mod</strong><small>20 Hamle</small></span>
              </button>
              <button type="button" class="candy-mode-btn" onclick="startCandyMode('speed')">
                <span class="candy-mode-ico" aria-hidden="true">⏱️</span>
                <span class="candy-mode-txt"><strong>Hız Modu</strong><small>60 Sn • her kombo +2 sn</small></span>
              </button>
              <p class="candy-mode-tip">4'lü eşleşme → ⚡ Çizgili Şeker<br>5'li eşleşme → 🌈 Gökkuşağı Bombası</p>
            </div>
            <div id="candy-name-gate" style="display:none; z-index:40;" class="absolute inset-0 flex-col items-center justify-center text-center rounded-2xl bg-[#190019]/95 px-5 text-[#FBE4D8]">
              <form onsubmit="submitPlayerName(event)" class="w-full flex flex-col items-center gap-3">
                <label for="candy-gate-name" class="text-sm font-bold">👤 Oyuncu adını yaz</label>
                <input id="candy-gate-name" type="text" maxlength="16" placeholder="Adın" autocomplete="off" class="w-full px-4 py-2 rounded-full text-sm text-center outline-none bg-[#FBE4D8] text-[#190019]">
                <p id="candy-gate-error" role="alert" class="text-[11px] font-semibold text-rose-300"></p>
                <button type="submit" id="candy-gate-btn" class="px-5 py-2 rounded-full text-xs font-bold bg-[#854F6C] hover:bg-[#522B5B]">Devam Et</button>
                <button type="button" id="candy-gate-cancel" onclick="hideNameGate()" class="text-[11px] underline opacity-80">Vazgeç</button>
              </form>
            </div>
            <div id="candy-level-overlay" style="display:none; z-index:30;" class="absolute inset-0 flex-col items-center justify-center text-center rounded-2xl bg-[#190019]/88 backdrop-blur-sm pointer-events-none overflow-hidden px-4">
              <div id="candy-confetti" class="absolute inset-0 overflow-hidden"></div>
              <div class="relative text-4xl mb-1">🎉</div>
              <div id="level-up-title" class="relative text-2xl font-extrabold tracking-wide text-[#FBE4D8]">SEVİYE 2!</div>
              <div id="level-up-sub" class="relative text-xs font-semibold mt-1 text-[#DFB6B2]"></div>
              <div id="level-up-new" class="relative flex items-center gap-2 mt-3 px-3 py-1.5 rounded-full border border-[#854F6C] bg-[#2B124C]/80 text-[#FBE4D8] text-xs font-bold"></div>
            </div>
          </div>
          <div id="candy-tools" class="candy-tools">
            <button type="button" id="candy-undo-btn" class="candy-tool" onclick="useUndo()" hidden></button>
            <button type="button" id="candy-hammer-btn" class="candy-tool" onclick="toggleHammer()" aria-pressed="false" hidden></button>
            <button type="button" id="candy-extra-btn" class="candy-tool" onclick="useExtraMoves()" hidden></button>
          </div>
          <div id="candy-badges" class="candy-badges" hidden></div>
          <div id="candy-unlock-toast" class="candy-unlock-toast" role="status" aria-live="polite"></div>
          <div id="candy-welcome" class="hidden mt-3 px-3 py-1.5 rounded-full text-[11px] font-bold text-center truncate border border-[#854F6C]/40 bg-white/60 dark:bg-[#2B124C]/70 text-[#190019] dark:text-[#FBE4D8]"></div>
          <div class="flex items-center justify-between gap-3 mt-3 pt-3 border-t border-[#854F6C]/40">
            <div class="text-[11px] flex items-center gap-1.5 text-[#2B124C] dark:text-[#DFB6B2]">
              <span class="w-2 h-2 rounded-full bg-emerald-500 animate-ping shrink-0"></span>
              <span id="game-status-text">İki komşu şekere tıklayın ya da sürükleyin</span>
            </div>
            <button onclick="confirmNewGame()" class="px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all shrink-0 bg-[#854F6C] hover:bg-[#522B5B] text-[#FBE4D8]">
              Yeniden Başlat
            </button>
          </div>
          <div class="mt-4 pt-3 border-t border-[#854F6C]/40">
            <h4 class="text-sm font-bold flex items-center gap-1.5 mb-2 text-[#190019] dark:text-[#FBE4D8]">
              <span>🏆</span><span>En Yüksek Skorlar</span><span class="text-[10px] font-medium opacity-70">(Liderlik Tablosu)</span>
              <span id="lb-source" class="ml-auto text-[10px] font-semibold opacity-80"></span>
            </h4>
            <ol id="candy-leaderboard" class="space-y-1 max-h-36 overflow-y-auto custom-scrollbar text-xs"></ol>
                      </div>
        </div>
      </div>
    `;
    document.body.appendChild(gameModalWrap.firstElementChild);
  }

  // Gülsüm AI widget DOM enjeksiyonu gulsum-ai/gulsum-ai.js içinde yönetilir.
}

// ==========================================
// BACKEND AYARLARI
// ==========================================
const BACKEND = {
  web3formsKey: '60d10b2b-cac6-45fa-b776-34eddb60648c',
  supabaseUrl:  'https://tqfosmfmorswwkpinbgo.supabase.co',
  supabaseKey:  'sb_publishable_BI8RpbNf8xEBeTQWxKN92g_0s93y_pR',
  scoresTable:  'candy_scores'
};
const mailReady = () => /^[0-9a-f-]{20,}$/i.test(BACKEND.web3formsKey);
const dbReady   = () => /^https:\/\/.+\.supabase\.co\/?$/i.test(BACKEND.supabaseUrl) && BACKEND.supabaseKey.length > 30;

// Supabase istemcisi (supabase-js, CDN'den yüklenir)
let sb = null;
try {
  if (dbReady() && window.supabase && typeof window.supabase.createClient === 'function') {
    sb = window.supabase.createClient(BACKEND.supabaseUrl, BACKEND.supabaseKey);
  }
} catch (e) { console.warn('Supabase istemcisi başlatılamadı:', e); }

async function fetchWithTimeout(url, options, ms) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms || 8000);
  try { return await fetch(url, Object.assign({}, options, { signal: ctrl.signal })); }
  finally { clearTimeout(timer); }
}

// ==========================================
// AÇIK / KOYU MOD (DARK/LIGHT MODE)
// ==========================================
let isDarkMode = true;
let lastContactTs = 0;

function applyTheme(isDark) {
  isDarkMode = isDark;
  try { localStorage.setItem('siteTheme', isDark ? 'dark' : 'light'); } catch (e) {}
  const htmlEl = document.documentElement;
  if (isDark) {
    htmlEl.classList.add('dark');
  } else {
    htmlEl.classList.remove('dark');
  }
  updateActiveNavStyles();
  if (typeof updateCanvasColors === 'function') {
    updateCanvasColors(isDark);
  }
}

function toggleTheme() {
  applyTheme(!isDarkMode);
}

// ==========================================
// TEK SAYFA NAVİGASYON, SCROLLSPY & SCROLL REVEAL
// ==========================================
function navHeight() {
  const n = document.getElementById('main-nav');
  return n ? n.offsetHeight : 0;
}

function syncNavOffset() {
  document.documentElement.style.setProperty('--nav-h', navHeight() + 'px');
}

function prefersReducedMotion() {
  return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

let activeSectionId = 'hero';

function setActiveNavPill(sectionId) {
  if (sectionId) activeSectionId = sectionId;
  const links = document.querySelectorAll('.nav-pill-btn');
  links.forEach(link => {
    const targetId = link.getAttribute('data-section') || (link.getAttribute('href') || '').replace('#', '');
    const isActive = targetId === activeSectionId;
    link.classList.toggle('active', isActive);
    if (isActive) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

function updateActiveNavStyles() {
  setActiveNavPill(activeSectionId);
}

function updateNavShrink() {
  const n = document.getElementById('main-nav');
  if (!n) return;
  const scrolled = window.scrollY > 50;
  if (n.classList.contains('nav-scrolled') !== scrolled) n.classList.toggle('nav-scrolled', scrolled);
}

function initScrollReveal() {
  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible', 'reveal-done'));
    return;
  }

  const items = [];
  const add = (el, delay) => {
    if (!el || el.classList.contains('reveal')) return;
    el.classList.add('reveal');
    el.style.setProperty('--rd', delay + 'ms');
    items.push(el);
  };

  document.querySelectorAll('.hero-copy').forEach(g => Array.from(g.children).forEach((c, i) => add(c, Math.min(i, 6) * 70)));
  document.querySelectorAll('.hero-photo').forEach(el => add(el, 150));

  document.querySelectorAll('.section-header').forEach(g => {
    Array.from(g.children).forEach((ch, i) => add(ch, Math.min(i, 4) * 80));
  });

  document.querySelectorAll('.portfolio-section .glass-card').forEach(el => {
    const parent = el.parentElement;
    const sibs = parent ? Array.from(parent.children).filter(c => c.classList.contains('glass-card')) : [el];
    add(el, Math.min(Math.max(sibs.indexOf(el), 0), 5) * 80);
  });

  document.querySelectorAll('.timeline-item').forEach((el, i) => add(el, Math.min(i, 4) * 90));

  const footer = document.querySelector('footer');
  if (footer) add(footer, 0);

  const SHOW_RATIO = 0.08;
  const show = (el) => {
    if (el.classList.contains('is-visible')) return;
    el.classList.add('is-visible');
    const d = parseInt(el.style.getPropertyValue('--rd'), 10) || 0;
    clearTimeout(el._revealTimer);
    el._revealTimer = setTimeout(() => {
      if (el.classList.contains('is-visible')) el.classList.add('reveal-done');
    }, d + 650);
  };
  const hide = (el) => {
    clearTimeout(el._revealTimer);
    el.classList.remove('is-visible', 'reveal-done');
  };

  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      const el = en.target;
      if (en.isIntersecting && en.intersectionRatio >= SHOW_RATIO) show(el);
      else if (!en.isIntersecting) hide(el);
    });
  }, { threshold: [0, SHOW_RATIO], rootMargin: '0px 0px -4% 0px' });

  items.forEach(el => io.observe(el));

  window.addEventListener('beforeprint', () => items.forEach(el => el.classList.add('is-visible', 'reveal-done')));
}

function initOnePageNav() {
  syncNavOffset();

  const nav = document.getElementById('main-nav');
  if (nav && 'ResizeObserver' in window) new ResizeObserver(syncNavOffset).observe(nav);
  window.addEventListener('resize', syncNavOffset, { passive: true });

  let scrollTicking = false;
  window.addEventListener('scroll', () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      updateNavShrink();
      scrollTicking = false;
    });
  }, { passive: true });
  updateNavShrink();


  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || href.length < 2) return;
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      e.preventDefault();
      if (target.classList.contains('portfolio-section')) setActiveNavPill(target.id);
      target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    });
  });

  setActiveNavPill(document.body.dataset.page || 'hero');
}

function initTiltCards() {
  if (prefersReducedMotion()) return;
  if (!window.matchMedia || !window.matchMedia('(pointer: fine)').matches) return;

  document.querySelectorAll('.tilt-card').forEach(card => {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = 'true';
    let tiltRaf = 0;

    card.addEventListener('mousemove', (e) => {
      const clientX = e.clientX;
      const clientY = e.clientY;
      if (tiltRaf) cancelAnimationFrame(tiltRaf);
      tiltRaf = requestAnimationFrame(() => {
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const x = clientX - rect.left;
        const y = clientY - rect.top;
        const px = (x / rect.width) - 0.5;
        const py = (y / rect.height) - 0.5;
        const rotX = (-py * 7).toFixed(2);
        const rotY = (px * 8).toFixed(2);

        card.classList.add('is-tilting');
        card.style.setProperty('--mx', `${x}px`);
        card.style.setProperty('--my', `${y}px`);
        card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
      });
    }, { passive: true });

    card.addEventListener('mouseleave', () => {
      if (tiltRaf) cancelAnimationFrame(tiltRaf);
      card.classList.remove('is-tilting');
      card.style.transform = '';
    }, { passive: true });
  });
}

function initProjectFilters() {
  const buttons = document.querySelectorAll('.filter-btn[data-filter]');
  const cards = document.querySelectorAll('.project-card[data-category]');
  if (!buttons.length || !cards.length) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      buttons.forEach(b => b.classList.toggle('active', b === btn));

      cards.forEach(card => {
        const cat = card.getAttribute('data-category');
        const show = filter === 'all' || cat === filter;
        card.classList.toggle('is-filtered-out', !show);
        if (show) {
          card.classList.add('is-visible', 'reveal-done');
        }
      });
    });
  });
}

function copyEmailAddress() {
  const email = 'sanligulsumm1@gmail.com';
  const labelEl = document.getElementById('copy-email-label');
  const setCopiedFeedback = () => {
    if (!labelEl) return;
    labelEl.textContent = 'Kopyalandı ✓';
    clearTimeout(copyEmailAddress._t);
    copyEmailAddress._t = setTimeout(() => {
      labelEl.textContent = 'E-Postayı Kopyala';
    }, 2200);
  };

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email).then(setCopiedFeedback).catch(() => {
      fallbackCopyEmail(email);
      setCopiedFeedback();
    });
  } else {
    fallbackCopyEmail(email);
    setCopiedFeedback();
  }
}

function fallbackCopyEmail(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand('copy'); } catch (e) {}
  ta.remove();
}

function initMessageTemplates() {
  const chips = document.querySelectorAll('.template-chip[data-template]');
  const form = document.getElementById('contact-form');
  if (!chips.length || !form) return;

  const templates = {
    proje: {
      subject: 'Proje Fikri Hakkında',
      message: 'Merhaba Gülsüm, web/uygulama geliştirme konusunda bir proje fikrimiz var. Uygun olduğunuzda detayları paylaşmak isterim.'
    },
    tanisma: {
      subject: 'Tanışma & Network',
      message: 'Merhaba Gülsüm, web siteni inceledim ve çalışmalarını çok beğendim. Yazılım ve bilişim alanındaki deneyimlerini paylaşmak isterim.'
    },
    soru: {
      subject: 'Kısa Bir Soru',
      message: 'Merhaba Gülsüm, sitendeki çalışmaların veya eğitim sürecin hakkında sana kısa bir soru sormak istiyorum.'
    }
  };

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      const key = chip.getAttribute('data-template');
      const tpl = templates[key];
      if (!tpl) return;
      chips.forEach(c => c.classList.toggle('active', c === chip));
      if (form.elements['subject']) form.elements['subject'].value = tpl.subject;
      if (form.elements['message']) {
        form.elements['message'].value = tpl.message;
        form.elements['message'].focus();
      }
    });
  });
}

// ==========================================
// İLETİŞİM FORMU (Web3Forms)
// ==========================================
function showFormStatus(msg, ok) {
  const box = document.getElementById('form-success');
  if (!box) return;
  box.textContent = msg;
  box.className = 'mt-4 p-4 rounded-2xl text-xs font-semibold border ' +
    (ok ? 'bg-emerald-100 text-emerald-900 border-emerald-300' : 'bg-red-100 text-red-900 border-red-300');
  clearTimeout(showFormStatus._t);
  showFormStatus._t = setTimeout(() => box.classList.add('hidden'), ok ? 6000 : 9000);
}

async function handleFormSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('button[type="submit"]');
  const label = btn ? btn.querySelector('span') : null;
  const val = (n) => ((form.elements[n] && form.elements[n].value) || '').trim();

  const data = { name: val('name'), email: val('email'), subject: val('subject'), message: val('message') };

  if (form.elements['botcheck'] && form.elements['botcheck'].checked) { form.reset(); return; }

  if (!data.name || !data.email || !data.subject || !data.message) {
    return showFormStatus('Lütfen tüm alanları doldurun.', false);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) {
    return showFormStatus('Lütfen geçerli bir e-posta adresi girin.', false);
  }
  if (data.message.length < 10) {
    return showFormStatus('Mesajınız biraz daha ayrıntılı olsun (en az 10 karakter).', false);
  }

  const last = lastContactTs;
  if (Date.now() - last < 30000) {
    return showFormStatus('Çok hızlı gönderiyorsunuz, lütfen biraz bekleyip tekrar deneyin.', false);
  }

  if (!mailReady()) {
    return showFormStatus('Mail servisi henüz ayarlanmadı. Lütfen bana doğrudan e-posta ile ulaşın.', false);
  }

  if (btn) btn.disabled = true;
  if (label) label.textContent = 'Gönderiliyor…';
  try {
    const res = await fetchWithTimeout('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        access_key: BACKEND.web3formsKey,
        subject: 'Kişisel web sitesi: ' + data.subject,
        from_name: data.name,
        name: data.name,
        email: data.email,
        message: data.message
      })
    }, 10000);
    const json = await res.json().catch(() => ({}));
    if (res.ok && json.success) {
      lastContactTs = Date.now();
      form.reset();
      showFormStatus('Teşekkürler! Mesajınız e-posta ile Gülsüm Şanlı\'ya iletildi.', true);
    } else {
      showFormStatus('Mesaj gönderilemedi: ' + (json.message || 'sunucu hatası') + '. Lütfen tekrar deneyin.', false);
    }
  } catch (err) {
    showFormStatus('Bağlantı hatası: mesaj gönderilemedi. İnternetinizi kontrol edip tekrar deneyin.', false);
  } finally {
    if (btn) btn.disabled = false;
    if (label) label.textContent = 'Mesajı Gönder';
  }
}

// ==========================================
// 3'LÜ EŞLEŞTİRME ŞEKER OYUNU (MATCH-3)
// ==========================================
const CANDY_TYPES = [
  { id: 0, sym: 'candy-0', name: 'Akide şekeri',   bg: 'bg-[#522B5B]/70', border: 'border-[#DFB6B2]' },
  { id: 1, sym: 'candy-1', name: 'Kalp lolipop',   bg: 'bg-[#854F6C]/70', border: 'border-[#FBE4D8]' },
  { id: 2, sym: 'candy-2', name: 'Mavi jelibon',   bg: 'bg-[#2B124C]/70', border: 'border-[#DFB6B2]' },
  { id: 3, sym: 'candy-3', name: 'Limon dilimi',   bg: 'bg-[#854F6C]/50', border: 'border-[#FBE4D8]' },
  { id: 4, sym: 'candy-4', name: 'Nane şekeri',    bg: 'bg-[#522B5B]/50', border: 'border-[#DFB6B2]' },
  { id: 5, sym: 'candy-5', name: 'Üzüm şekeri',    bg: 'bg-[#2B124C]/60', border: 'border-[#DFB6B2]' },
  { id: 6, sym: 'candy-6', name: 'Portakal dilimi', bg: 'bg-[#854F6C]/60', border: 'border-[#FBE4D8]' },
  { id: 7, sym: 'candy-7', name: 'Gökkuşağı şekeri', bg: 'bg-[#522B5B]/60', border: 'border-[#FBE4D8]' }
];
const RAINBOW_ID = 7;
const BASE_TYPES = 4;
const START_MOVES = 20;   // Klasik Mod hamle sayısı
const POINTS_PER_CANDY = 10;
const RAINBOW_BONUS = 5;
const AVG_POINTS_PER_MOVE = { 4: 150, 5: 105, 6: 85, 7: 72, 8: 65 };
const CANDY_FX = [
  ['#FF6FA8', '#FFD3E6', '#FFFFFF'],
  ['#F0142F', '#FF9A9A', '#FFFFFF'],
  ['#3FA2F6', '#CBEBFF', '#FFFFFF'],
  ['#FFE74A', '#F6C90E', '#FFFBC2'],
  ['#3ED58A', '#D9FFE8', '#FFFFFF'],
  ['#A24FE0', '#EBCCFF', '#FFFFFF'],
  ['#FF9F1A', '#FFD07A', '#FFFFFF'],
  ['#FF3B5C', '#FFE53B', '#4CD964', '#3FA2F6', '#A24FE0']
];
const ROWS = 6;
const COLS = 6;

let board = [];
let selectedCell = null;
let gameScore = 0;
let gameMoves = START_MOVES;
let gameLevel = 1;
let isProcessing = false;
let gameOver = false;
let savedThisRun = false;
let gameEpoch = 0;
let drag = null;

// ==========================================
// ÖZEL ŞEKERLER • OYUN MODLARI • İPUCU • SES
// ==========================================
const BOMB_ID = 99;                 // Gökkuşağı Bombası'nın tahta değeri (hiçbir renkle eşleşmez)
const SPEED_SECONDS = 60;           // Hız Modu süresi
const COMBO_BONUS_SECONDS = 2;      // Hız Modu: her kombo için eklenen süre
const HINT_DELAY_MS = 5000;         // İpucu için beklenecek süre
const MAX_FX_PARTICLES = 320;
const COMBO_COLORS = ['#FFE74A', '#FF9F1A', '#FF6FA8', '#C77DFF', '#3FA2F6', '#3ED58A'];

let special = [];                   // special[r][c]: null | 'stripeH' | 'stripeV' | 'bomb'
let gameMode = null;                // 'classic' | 'speed'
let gameStarted = false;
let timeLeft = SPEED_SECONDS;
let timerHandle = null;
let timerLast = 0;
let timerPaused = false;
let pendingTimeUp = false;
let hintCells = [];
let hintWatcher = null;
let lastActionTs = 0;

// ---------- Web Audio: harici dosya yok, sesler kodla üretilir ----------
const SFX = (function () {
  const PENTA = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51, 1567.98, 1760.0];
  let ac = null;
  let master = null;
  let muted = false;
  try { muted = localStorage.getItem('candyMuted') === '1'; } catch (e) {}

  function ctx() {
    if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try {
        ac = new AC();
        master = ac.createGain();
        master.gain.value = muted ? 0 : 0.55;
        const comp = ac.createDynamicsCompressor();
        master.connect(comp);
        comp.connect(ac.destination);
      } catch (e) { ac = null; master = null; return null; }
    }
    if (ac.state === 'suspended') { try { ac.resume().catch(function () {}); } catch (e) {} }
    return ac;
  }

  function tone(o) {
    if (muted) return;
    const a = ctx();
    if (!a) return;
    const t0 = a.currentTime + (o.at || 0);
    const dur = o.dur || 0.15;
    const vol = o.v === undefined ? 0.2 : o.v;
    const osc = a.createOscillator();
    const g = a.createGain();
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(o.f, t0);
    if (o.to) osc.frequency.exponentialRampToValueAtTime(Math.max(20, o.to), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.03);
  }

  function noise(o) {
    if (muted) return;
    const a = ctx();
    if (!a) return;
    const t0 = a.currentTime + (o.at || 0);
    const dur = o.dur || 0.2;
    const len = Math.max(1, Math.floor(a.sampleRate * dur));
    const buf = a.createBuffer(1, len, a.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = a.createBufferSource();
    src.buffer = buf;
    const f = a.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.setValueAtTime(o.f0 || 1200, t0);
    if (o.f1) f.frequency.exponentialRampToValueAtTime(o.f1, t0 + dur);
    f.Q.value = o.q || 1.2;
    const g = a.createGain();
    g.gain.value = o.v === undefined ? 0.15 : o.v;
    src.connect(f);
    f.connect(g);
    g.connect(master);
    src.start(t0);
  }

  return {
    unlock: function () { ctx(); },
    isMuted: function () { return muted; },
    setMuted: function (m) {
      muted = !!m;
      try { localStorage.setItem('candyMuted', muted ? '1' : '0'); } catch (e) {}
      if (master) master.gain.value = muted ? 0 : 0.55;
      if (!muted) ctx();
    },
    swap: function () { tone({ f: 420, to: 640, dur: 0.09, v: 0.12 }); },
    invalid: function () { tone({ f: 250, to: 170, dur: 0.14, v: 0.12, type: 'triangle' }); },
    pop: function (count, combo) {
      const n = Math.min(5, Math.max(1, count - 2));
      const lift = Math.min(combo - 1, 4);
      for (let i = 0; i < n; i++) {
        const at = i * 0.05;
        tone({ f: 820 + Math.random() * 260 + lift * 60, to: 240, dur: 0.1, v: 0.2, at: at });
        tone({ f: PENTA[Math.min(PENTA.length - 1, lift + i)] * 2, dur: 0.2, v: 0.06, at: at + 0.02, type: 'triangle' });
      }
    },
    combo: function (n) {
      const steps = Math.min(n + 2, 7);
      const root = Math.min(n - 2, 3);
      for (let i = 0; i < steps; i++) {
        const f = PENTA[Math.min(PENTA.length - 1, root + i)];
        tone({ f: f, dur: 0.28, v: 0.14, at: 0.04 + i * 0.065 });
        tone({ f: f * 2, dur: 0.2, v: 0.05, at: 0.04 + i * 0.065, type: 'triangle' });
      }
    },
    special: function () {
      for (let i = 0; i < 6; i++) tone({ f: 900 * Math.pow(1.2, i), dur: 0.2, v: 0.1, at: i * 0.05, type: 'triangle' });
    },
    stripe: function () {
      noise({ f0: 500, f1: 4200, dur: 0.3, v: 0.12 });
      tone({ f: 1500, to: 220, dur: 0.25, v: 0.1, type: 'triangle' });
    },
    bomb: function () {
      for (let i = 0; i < 8; i++) tone({ f: PENTA[i], dur: 0.3, v: 0.13, at: i * 0.05 });
      tone({ f: 140, to: 55, dur: 0.5, v: 0.25 });
      noise({ f0: 300, f1: 5000, dur: 0.5, v: 0.12 });
    },
    shuffle: function () {
      noise({ f0: 400, f1: 3000, dur: 0.45, v: 0.1 });
      for (let i = 0; i < 9; i++) {
        tone({ f: PENTA[Math.floor(Math.random() * PENTA.length)], dur: 0.12, v: 0.1, at: i * 0.045, type: 'triangle' });
      }
    },
    hint: function () {
      tone({ f: 1318.5, dur: 0.18, v: 0.07 });
      tone({ f: 1760, dur: 0.22, v: 0.06, at: 0.12 });
    },
    levelUp: function () {
      [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) {
        tone({ f: f, dur: 0.3, v: 0.15, at: i * 0.11 });
        tone({ f: f * 2, dur: 0.22, v: 0.05, at: i * 0.11, type: 'triangle' });
      });
    },
    gameOver: function () {
      [523.25, 466.16, 392.0, 329.63].forEach(function (f, i) {
        tone({ f: f, dur: 0.35, v: 0.15, at: i * 0.2 });
      });
    }
  };
})();

function updateSoundBtn() {
  const b = document.getElementById('candy-sound-btn');
  if (!b) return;
  const m = SFX.isMuted();
  b.textContent = m ? '🔇' : '🔊';
  b.setAttribute('aria-pressed', m ? 'true' : 'false');
  b.setAttribute('aria-label', m ? 'Sesi aç' : 'Sesi kapat');
  b.title = m ? 'Sesi aç' : 'Sesi kapat';
}

function toggleCandySound() {
  SFX.setMuted(!SFX.isMuted());
  updateSoundBtn();
  if (!SFX.isMuted()) SFX.pop(3, 1);
}

// ---------- Hız Modu zamanlayıcısı ----------
function startGameTimer() {
  stopGameTimer();
  timerLast = performance.now();
  timerHandle = setInterval(tickGameTimer, 100);
}

function stopGameTimer() {
  if (timerHandle) { clearInterval(timerHandle); timerHandle = null; }
}

function tickGameTimer() {
  const now = performance.now();
  const dt = Math.min(0.25, (now - timerLast) / 1000);
  timerLast = now;
  if (gameMode !== 'speed' || !gameStarted || gameOver || timerPaused || isNameGateOpen()) return;
  const modal = document.getElementById('candy-game-modal');
  if (!modal || modal.classList.contains('hidden')) return;   // oyun penceresi kapalıyken süre akmaz
  const before = Math.ceil(timeLeft);
  timeLeft = Math.max(0, timeLeft - dt);
  if (Math.ceil(timeLeft) !== before) {
    const g = readGame();
    if (g) { g.time = timeLeft; writeGame(g); }
  }
  renderMovesOrTime();
  if (timeLeft <= 0) {
    if (isProcessing) pendingTimeUp = true;   // süren kombo zinciri bitsin, sonra oyun biter
    else endGame();
  }
}

// ---------- İpucu ----------
function startHintWatcher() {
  if (hintWatcher) return;
  hintWatcher = setInterval(hintWatch, 400);
}

function hintWatch() {
  if (!gameStarted || gameOver) return;
  const now = performance.now();
  const modal = document.getElementById('candy-game-modal');
  if (!modal || modal.classList.contains('hidden') || isProcessing || drag) { lastActionTs = now; return; }
  if (hintCells.length) return;
  if (now - lastActionTs < HINT_DELAY_MS) return;
  showHint();
}

function showHint() {
  const moves = listValidMoves();
  if (!moves.length) return;
  const m = moves[Math.floor(Math.random() * moves.length)];
  hintCells = [m.a, m.b];
  hintCells.forEach(function (p) { cellEl(p.r, p.c).classList.add('hint'); });
  SFX.hint();
}

function clearHint() {
  hintCells.forEach(function (p) {
    const el = cellEl(p.r, p.c);
    if (el) el.classList.remove('hint');
  });
  hintCells = [];
}

// ---------- Görsel efekt yardımcıları ----------
function fxAddEl(cls, styles, ms) {
  const layer = document.getElementById('candy-fx-layer');
  if (!layer) return null;
  const el = document.createElement('div');
  el.className = cls;
  if (styles) Object.keys(styles).forEach(function (k) { el.style[k] = styles[k]; });
  layer.appendChild(el);
  setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, ms || 1000);
  return el;
}

function showBeam(kind, r, c) {
  const wrap = fxWrapper();
  const g = document.getElementById('candy-grid');
  if (!wrap || !g || !wrap.clientWidth) return;
  const p = cellCenterInWrapper(r, c, wrap);
  const gr = g.getBoundingClientRect();
  const wr = wrap.getBoundingClientRect();
  const thick = cellStep() * 0.55;
  if (kind === 'stripeH') {
    fxAddEl('candy-beam candy-beam-h', {
      left: (gr.left - wr.left) + 'px', width: gr.width + 'px',
      top: (p.y - thick / 2) + 'px', height: thick + 'px'
    }, 650);
  } else {
    fxAddEl('candy-beam candy-beam-v', {
      top: (gr.top - wr.top) + 'px', height: gr.height + 'px',
      left: (p.x - thick / 2) + 'px', width: thick + 'px'
    }, 650);
  }
}

function showBombFlash() { fxAddEl('candy-bomb-flash', null, 800); }

function showSpawnRing(r, c) {
  const wrap = fxWrapper();
  if (!wrap || !wrap.clientWidth) return;
  const p = cellCenterInWrapper(r, c, wrap);
  const s = cellStep();
  fxAddEl('candy-spawn-ring', { left: p.x + 'px', top: p.y + 'px', width: s + 'px', height: s + 'px' }, 750);
}

function showComboText(combo, bonusSec) {
  const layer = document.getElementById('candy-fx-layer');
  if (layer) layer.querySelectorAll('.candy-combo-text').forEach(function (n) { n.remove(); });
  const color = COMBO_COLORS[(combo - 2) % COMBO_COLORS.length];
  const size = Math.min(46, 24 + combo * 4);
  const el = fxAddEl('candy-combo-text', { fontSize: size + 'px', color: color }, 1200);
  if (!el) return;
  el.textContent = combo + 'x Kombo!';
  if (bonusSec) {
    const small = document.createElement('small');
    small.textContent = '+' + bonusSec + ' sn ⏱️';
    el.appendChild(small);
  }
}

function showBanner(text, extraCls, ms) {
  const el = fxAddEl('candy-banner ' + (extraCls || ''), null, ms || 1300);
  if (el) el.textContent = text;
}

// ---------- Eşleşme tespiti, özel şekerler ----------
function findRuns() {
  const runs = [];
  for (let r = 0; r < ROWS; r++) {
    let c = 0;
    while (c < COLS) {
      const v = board[r][c];
      if (v === null || v === BOMB_ID) { c++; continue; }
      let e = c + 1;
      while (e < COLS && board[r][e] === v) e++;
      if (e - c >= 3) {
        const cells = [];
        for (let k = c; k < e; k++) cells.push({ r: r, c: k });
        runs.push({ type: v, dir: 'h', len: e - c, cells: cells });
      }
      c = e;
    }
  }
  for (let c = 0; c < COLS; c++) {
    let r = 0;
    while (r < ROWS) {
      const v = board[r][c];
      if (v === null || v === BOMB_ID) { r++; continue; }
      let e = r + 1;
      while (e < ROWS && board[e][c] === v) e++;
      if (e - r >= 3) {
        const cells = [];
        for (let k = r; k < e; k++) cells.push({ r: k, c: c });
        runs.push({ type: v, dir: 'v', len: e - r, cells: cells });
      }
      r = e;
    }
  }
  return runs;
}

function dominantType() {
  const cnt = {};
  let best = 0, bc = -1;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const v = board[r][c];
      if (v === null || v === BOMB_ID) continue;
      cnt[v] = (cnt[v] || 0) + 1;
      if (cnt[v] > bc) { bc = cnt[v]; best = v; }
    }
  }
  return best;
}

// Patlayacak tüm hücreleri hesaplar: çizgili şeker satır/sütunu, bomba rengi temizler, zincirleme tetiklenir
function expandClear(seeds, bombTargets) {
  const clear = new Set(seeds);
  const activated = [];
  const done = new Set();
  const queue = Array.from(seeds);
  const addCell = function (r, c) {
    if (board[r][c] === null) return;
    const k = r + ',' + c;
    clear.add(k);
    queue.push(k);
  };
  while (queue.length) {
    const k = queue.pop();
    if (done.has(k)) continue;
    done.add(k);
    const parts = k.split(',');
    const r = +parts[0], c = +parts[1];
    const sp = special[r][c];
    if (!sp || board[r][c] === null) continue;
    activated.push({ r: r, c: c, kind: sp });
    if (sp === 'stripeH') {
      for (let cc = 0; cc < COLS; cc++) addCell(r, cc);
    } else if (sp === 'stripeV') {
      for (let rr = 0; rr < ROWS; rr++) addCell(rr, c);
    } else if (sp === 'bomb') {
      const t = (bombTargets && bombTargets[k] !== undefined) ? bombTargets[k] : dominantType();
      for (let rr = 0; rr < ROWS; rr++) {
        for (let cc = 0; cc < COLS; cc++) {
          const v = board[rr][cc];
          if (v === null) continue;
          if (t === 'all' || v === t) addCell(rr, cc);
        }
      }
      clear.add(k);
    }
  }
  return { clear: clear, activated: activated };
}

// 4'lü → Çizgili Şeker, 5'li ve üstü → Gökkuşağı Bombası
function planSpawns(runs, swapCells) {
  const spawns = new Map();
  runs.filter(function (run) { return run.len >= 4; })
    .sort(function (a, b) { return b.len - a.len; })
    .forEach(function (run) {
      const cand = run.cells.filter(function (p) { return !special[p.r][p.c] && !spawns.has(p.r + ',' + p.c); });
      if (!cand.length) return;
      let pick = null;
      if (swapCells) {
        pick = cand.find(function (p) { return swapCells.some(function (s) { return s.r === p.r && s.c === p.c; }); });
      }
      if (!pick) pick = cand[Math.floor(cand.length / 2)];
      const kind = run.len >= 5 ? 'bomb' : (run.dir === 'h' ? 'stripeH' : 'stripeV');
      spawns.set(pick.r + ',' + pick.c, { r: pick.r, c: pick.c, kind: kind, type: run.type });
    });
  return spawns;
}

// Bir yer değiştirmenin geçerli olup olmadığını ve özel şeker tetiklerini hesaplar
function analyzeSwap(r1, c1, r2, c2) {
  const s1 = special[r1][c1], s2 = special[r2][c2];
  const t1 = board[r1][c1], t2 = board[r2][c2];
  const k1 = r1 + ',' + c1, k2 = r2 + ',' + c2;
  const plan = { valid: false, cells: [{ r: r1, c: c1 }, { r: r2, c: c2 }], seeds: null, bombTargets: null };
  if (s1 === 'bomb' || s2 === 'bomb') {
    // Bomba herhangi bir komşu şekerle takas edilince o rengin tamamını patlatır
    plan.valid = true;
    plan.seeds = [];
    plan.bombTargets = {};
    if (s1 === 'bomb' && s2 === 'bomb') {
      plan.seeds.push(k1, k2);
      plan.bombTargets[k1] = 'all';
      plan.bombTargets[k2] = 'all';
    } else if (s1 === 'bomb') {
      plan.seeds.push(k2);            // takastan sonra bomba (r2,c2)'de
      plan.bombTargets[k2] = t2;
    } else {
      plan.seeds.push(k1);            // takastan sonra bomba (r1,c1)'de
      plan.bombTargets[k1] = t1;
    }
    return plan;
  }
  if (s1 && s2) {                      // iki çizgili şeker takası
    plan.valid = true;
    plan.seeds = [k1, k2];
    return plan;
  }
  swapValues(r1, c1, r2, c2);
  plan.valid = checkMatches().length > 0;
  swapValues(r1, c1, r2, c2);
  return plan;
}

function isValidSwap(r1, c1, r2, c2) {
  if (board[r1][c1] === null || board[r2][c2] === null) return false;
  const s1 = special[r1][c1], s2 = special[r2][c2];
  if (s1 === 'bomb' || s2 === 'bomb') return true;
  if (s1 && s2) return true;
  swapValues(r1, c1, r2, c2);
  const ok = checkMatches().length > 0;
  swapValues(r1, c1, r2, c2);
  return ok;
}

function listValidMoves() {
  const out = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (c < COLS - 1 && isValidSwap(r, c, r, c + 1)) out.push({ a: { r: r, c: c }, b: { r: r, c: c + 1 } });
      if (r < ROWS - 1 && isValidSwap(r, c, r + 1, c)) out.push({ a: { r: r, c: c }, b: { r: r + 1, c: c } });
    }
  }
  return out;
}

// Mevcut taşları (özel şekerler dahil) yeniden dizer; eşleşme olmayan ama hamlesi olan bir düzen bulur
function shuffleBoardTiles() {
  const items = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) items.push({ v: board[r][c], s: special[r][c] });
  for (let attempt = 0; attempt < 300; attempt++) {
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = items[i]; items[i] = items[j]; items[j] = t;
    }
    let k = 0;
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) { board[r][c] = items[k].v; special[r][c] = items[k].s; k++; }
    }
    if (checkMatches().length === 0 && hasPossibleMove()) return true;
  }
  generateBoard();   // çok nadir: taze tahta
  return false;
}

async function autoShuffle(ep) {
  timerPaused = true;
  try {
    setStatus('Hamle kalmadı, şekerler karıştırılıyor! 🔀');
    showBanner('Karıştırılıyor!', 'candy-banner-shuffle', 1500);
    SFX.shuffle();
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) cellEl(r, c).classList.add('shuffling');
    await delay(650);
    if (ep !== gameEpoch) return;
    shuffleBoardTiles();
    paintAll(null);
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) cellEl(r, c).classList.add('shuffle-land');
    setTimeout(function () {
      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
        const el = cellEl(r, c);
        if (el) el.classList.remove('shuffle-land');
      }
    }, 420);
    await delay(380);
    if (ep !== gameEpoch) return;
    setStatus('Şekerler yeniden dizildi! 🔀');
  } finally {
    if (ep === gameEpoch) timerPaused = false;
  }
}

// ---------- Mod seçimi ----------
function showModeOverlay() {
  const el = document.getElementById('candy-mode-overlay');
  if (el) el.style.display = 'flex';
}

function hideModeOverlay() {
  const el = document.getElementById('candy-mode-overlay');
  if (el) el.style.display = 'none';
}

function startCandyMode(mode) {
  if (gameStarted) return;
  if (!getCurrentName()) { showNameGate(); return; }
  SFX.unlock();
  gameMode = mode === 'speed' ? 'speed' : 'classic';
  gameStarted = true;
  gameMoves = START_MOVES;
  timeLeft = SPEED_SECONDS;
  timerPaused = false;
  pendingTimeUp = false;
  lastActionTs = performance.now();
  hideModeOverlay();
  updateHud();
  startHintWatcher();
  if (gameMode === 'speed') {
    startGameTimer();
    setStatus('Hız Modu: ' + SPEED_SECONDS + ' saniyen var, her kombo +' + COMBO_BONUS_SECONDS + ' sn! ⏱️');
  } else {
    stopGameTimer();
    setStatus('Klasik Mod: ' + START_MOVES + ' hamlede en yüksek skoru yap! 🎯');
  }
  SFX.special();
  saveGame();
}

function renderMovesOrTime() {
  const label = document.getElementById('game-moves-label');
  const el = document.getElementById('game-moves');
  if (!el) return;
  if (gameMode === 'speed') {
    if (label) label.innerText = 'Süre';
    const s = Math.ceil(timeLeft);
    el.innerText = s + ' sn';
    el.style.color = s <= 10 ? '#e11d48' : '';
    el.classList.toggle('candy-time-urgent', s <= 10 && !gameOver);
  } else {
    if (label) label.innerText = 'Hamle';
    el.innerText = gameMoves;
    el.style.color = gameMoves <= 5 ? '#e11d48' : '';
    el.classList.remove('candy-time-urgent');
  }
}

// Hedefler: 1500, 3500, 6000, sonra her seviyede +3000 (bonus puanlar hedefe sayılmaz)
function levelTarget(l) { return l <= 3 ? [1500, 3500, 6000][l - 1] : 6000 + 3000 * (l - 3); }
function progressScore() { return gameScore - bonusScore; }
// Yeni seviyenin hamle hakkı: hedef farkı / (renk sayısına göre ortalama hamle puanı)
function movesForLevel(l) {
  const avg = AVG_POINTS_PER_MOVE[activeTypeCount()] || 65;
  return Math.ceil((levelTarget(l) - prevTarget(l)) / avg * 1.2);
}

// ---------- Kademeli özellikler ----------
const UNLOCKS = {
  2: 'Geri Al ve Şeker Toplama Görevi',
  3: 'Buzlu Kareler ve Mini Çekiç',
  4: '+3 Ekstra Hamle ve Rozetler'
};
const UNDO_PER_LEVEL = 3;
const HAMMER_PER_LEVEL = 2;
const EXTRA_PER_LEVEL = 1;
const MATCH_POINTS = { 3: 60, 4: 120, 5: 250 };
const ICE_POINTS = 100;
const TASK_POINTS = 300;
const MOVE_BONUS = 150;
const BADGES = [
  { id: 'rainbow', icon: '🌈', name: 'İlk Gökkuşağı', how: 'Bir Gökkuşağı Bombası oluştur' },
  { id: 'combo',   icon: '🔥', name: 'Kombo Ustası',  how: '4x kombo yap' },
  { id: 'ice',     icon: '🧊', name: 'Buz Kırıcı',    how: 'Toplam 10 buz kır' }
];

let bonusScore = 0;
let ice = emptyIce();
let task = null;          // { type, need, have, done }
let badges = [];
let iceBroken = 0;
let undoLeft = 0, hammerLeft = 0, extraLeft = 0;
let undoSnap = null;
let hammerArmed = false;

function emptyIce() { return Array.from({ length: ROWS }, () => new Array(COLS).fill(false)); }

// Seviyeye göre hakları, görevi ve buzları hazırlar
function setupLevelFeatures() {
  undoSnap = null;
  hammerArmed = false;
  undoLeft = gameLevel >= 2 ? UNDO_PER_LEVEL : 0;
  hammerLeft = gameLevel >= 3 ? HAMMER_PER_LEVEL : 0;
  extraLeft = gameLevel >= 4 ? EXTRA_PER_LEVEL : 0;
  task = gameLevel >= 2
    ? { type: Math.floor(Math.random() * activeTypeCount()), need: Math.min(20, 8 + gameLevel * 2), have: 0, done: false }
    : null;
  ice = emptyIce();
  if (gameLevel >= 3) {
    let n = Math.min(10, gameLevel + 1);
    while (n > 0) {
      const r = Math.floor(Math.random() * ROWS), c = Math.floor(Math.random() * COLS);
      if (!ice[r][c]) { ice[r][c] = true; n--; }
    }
  }
}

function featureState() {
  return { bonus: bonusScore, ice: ice, task: task, badges: badges, iceBroken: iceBroken,
    undo: undoLeft, hammer: hammerLeft, extra: extraLeft };
}

function loadFeatureState(x) {
  undoSnap = null;
  hammerArmed = false;
  if (!x) {                       // güncellemeden önce kaydedilmiş oyun
    bonusScore = gameScore - Math.max(gameScore, prevTarget(gameLevel));
    badges = [];
    iceBroken = 0;
    setupLevelFeatures();
    return;
  }
  bonusScore = x.bonus || 0;
  ice = x.ice || emptyIce();
  task = x.task || null;
  badges = x.badges || [];
  iceBroken = x.iceBroken || 0;
  undoLeft = x.undo || 0;
  hammerLeft = x.hammer || 0;
  extraLeft = x.extra || 0;
}

function awardBadge(id) {
  if (gameLevel < 4 || badges.indexOf(id) !== -1) return;
  badges.push(id);
  const b = BADGES.find(x => x.id === id);
  showToast(b.icon + ' Rozet kazandın: ' + b.name);
}

function showToast(text) {
  const el = document.getElementById('candy-unlock-toast');
  if (!el) return;
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove('show'), 2800);
}

function hideToast() {
  clearTimeout(showToast._t);
  const el = document.getElementById('candy-unlock-toast');
  if (el) el.classList.remove('show');
}

function setTool(id, show, label, enabled) {
  const b = document.getElementById(id);
  if (!b) return;
  b.hidden = !show;
  b.textContent = label;
  b.disabled = !enabled;
}

function renderFeatures() {
  const live = gameStarted && !gameOver && !isProcessing;
  setTool('candy-undo-btn', gameLevel >= 2, '↩️ Geri Al (' + undoLeft + ')', live && undoLeft > 0 && !!undoSnap);
  setTool('candy-hammer-btn', gameLevel >= 3, '🔨 Çekiç (' + hammerLeft + ')', live && hammerLeft > 0);
  setTool('candy-extra-btn', gameLevel >= 4 && gameMode !== 'speed', '➕ 3 Hamle (' + extraLeft + ')', live && extraLeft > 0 && gameMoves <= 3);
  const h = document.getElementById('candy-hammer-btn');
  if (h) h.setAttribute('aria-pressed', hammerArmed ? 'true' : 'false');
  const grid = document.getElementById('candy-grid');
  if (grid) grid.classList.toggle('hammer-mode', hammerArmed);

  const t = document.getElementById('candy-task');
  if (t) {
    t.hidden = !task;
    if (task) {
      t.innerHTML = '<span class="candy-task-ico">' + candySvg(task.type) + '</span><span>Görev: ' + CANDY_TYPES[task.type].name +
        ' topla</span><strong>' + (task.done ? '✓ +' + TASK_POINTS : task.have + ' / ' + task.need) + '</strong>';
    }
  }
  const bx = document.getElementById('candy-badges');
  if (bx) {
    bx.hidden = gameLevel < 4;
    bx.innerHTML = BADGES.map(b => '<span class="candy-badge' + (badges.indexOf(b.id) !== -1 ? ' earned' : '') +
      '" title="' + b.how + '">' + b.icon + ' ' + b.name + '</span>').join('');
  }
}

function takeSnapshot() {
  return JSON.stringify({ board: board, special: special, score: gameScore, moves: gameMoves, x: featureState() });
}

function useUndo() {
  if (isProcessing || gameOver || !gameStarted || undoLeft <= 0 || !undoSnap) return;
  const snap = JSON.parse(undoSnap);
  const left = undoLeft - 1;
  clearHint();
  clearSelection();
  board = snap.board;
  special = snap.special;
  gameScore = snap.score;
  gameMoves = snap.moves;
  loadFeatureState(snap.x);
  undoLeft = left;
  lastActionTs = performance.now();
  paintAll(null);
  updateHud();
  setStatus('Son hamle geri alındı ↩️');
  saveGame();
}

function toggleHammer() {
  if (isProcessing || gameOver || !gameStarted || hammerLeft <= 0) return;
  hammerArmed = !hammerArmed;
  clearSelection();
  renderFeatures();
  setStatus(hammerArmed ? 'Kırmak istediğin şekere dokun 🔨' : 'Çekiç bırakıldı.');
}

async function useHammer(r, c) {
  if (isProcessing || gameOver || !gameStarted || hammerLeft <= 0) return;
  const ep = gameEpoch;
  undoSnap = takeSnapshot();
  isProcessing = true;
  hammerArmed = false;
  hammerLeft--;
  clearHint();
  clearSelection();
  renderFeatures();
  try {
    await resolveMatches(ep, { seeds: [r + ',' + c], cells: [], bombTargets: null });
    if (ep !== gameEpoch) return;
    queueScore();
    await afterTurn(ep);
  } finally {
    finishTurn(ep);
  }
}

function finishTurn(ep) {
  if (ep !== gameEpoch) return;
  isProcessing = false;
  lastActionTs = performance.now();
  if (pendingTimeUp) {
    pendingTimeUp = false;
    if (gameMode === 'speed' && timeLeft <= 0 && !gameOver) endGame();
  }
  renderFeatures();
  saveGame();
}

function grantExtraMoves() {
  extraLeft--;
  gameMoves += 3;
  undoSnap = null;
  updateHud();
  setStatus('+3 ekstra hamle! 💪');
}

function useExtraMoves() {
  if (isProcessing || gameOver || !gameStarted || gameMode === 'speed' || extraLeft <= 0 || gameMoves > 3) return;
  grantExtraMoves();
  saveGame();
}
function prevTarget(l) { return l <= 1 ? 0 : levelTarget(l - 1); }
function activeTypeCount() { return Math.min(CANDY_TYPES.length, BASE_TYPES + gameLevel - 1); }
function randomCandy() {
  const n = activeTypeCount();
  if (gameLevel > 1 && n > BASE_TYPES && gameLevel === n - BASE_TYPES + 1) {
    const newest = n - 1;
    const total = (n - 1) + 1.6;
    let x = Math.random() * total;
    for (let i = 0; i < n; i++) {
      x -= (i === newest) ? 1.6 : 1;
      if (x <= 0) return i;
    }
  }
  return Math.floor(Math.random() * n);
}

function candySvg(typeId) {
  return '<svg viewBox="0 0 64 64" class="w-full h-full" style="pointer-events:none;display:block" aria-hidden="true"><use href="#' + CANDY_TYPES[typeId].sym + '"/></svg>';
}
function setStatus(msg) {
  const el = document.getElementById('game-status-text');
  if (el) el.innerText = msg;
}
function cellEl(r, c) {
  return document.getElementById('candy-grid').children[r * COLS + c];
}
function cellStep() {
  const g = document.getElementById('candy-grid');
  if (!g || g.children.length < 2) return 48;
  const s = Math.abs(g.children[1].getBoundingClientRect().left - g.children[0].getBoundingClientRect().left);
  return s > 10 ? s : 48;
}

// ---------- İsim girişi ve otomatik kayıt (localStorage) ----------
const NAME_KEY = 'candyName';
const GAME_KEY = 'candyActiveGame';

function getCurrentName() {
  try {
    const n = (localStorage.getItem(NAME_KEY) || '').trim();
    if (n) return n.slice(0, 16);
  } catch (e) {}
  const me = getSavedPlayer();
  return me ? me.name : '';
}

function setCurrentName(name) {
  try { localStorage.setItem(NAME_KEY, name); } catch (e) {}
}

function readGame() {
  try {
    const g = JSON.parse(localStorage.getItem(GAME_KEY) || 'null');
    const grid = (a, ok) => Array.isArray(a) && a.length === ROWS && a.every(r => Array.isArray(r) && r.length === COLS && r.every(ok));
    if (g && (g.mode === 'classic' || g.mode === 'speed') &&
        [g.score, g.moves, g.time, g.level].every(Number.isFinite) &&
        grid(g.board, v => v === BOMB_ID || !!CANDY_TYPES[v]) &&
        grid(g.special, v => v === null || typeof v === 'string')) return g;
  } catch (e) {}
  return null;
}

function writeGame(g) {
  try { localStorage.setItem(GAME_KEY, JSON.stringify(g)); } catch (e) {}
}

// Yalnızca tahta durağanken (patlama animasyonu yokken) tam kayıt alınır
function saveGame() {
  if (!gameStarted || isProcessing || gameOver) return;
  writeGame({ name: getCurrentName(), mode: gameMode, score: gameScore, moves: gameMoves,
    time: timeLeft, level: gameLevel, board: board, special: special, over: gameOver, x: featureState() });
}

function clearSavedGame() {
  try { localStorage.removeItem(GAME_KEY); } catch (e) {}
}

function restoreGame() {
  const g = readGame();
  if (!g || g.name !== getCurrentName()) return false;
  gameMode = g.mode;
  gameScore = g.score;
  gameMoves = g.moves;
  timeLeft = g.time;
  gameLevel = g.level;
  board = g.board;
  special = g.special;
  loadFeatureState(g.x);
  gameStarted = true;
  gameOver = !!g.over || (g.mode === 'classic' ? g.moves <= 0 : g.time <= 0);
  lastActionTs = performance.now();
  hideModeOverlay();
  paintAll(null);
  updateHud();
  renderTypesRow(null);
  if (gameOver) {
    setStatus('Biten oyunun: ' + gameScore + ' puan.');
    autoSaveFinalScore();
  } else {
    startHintWatcher();
    if (gameMode === 'speed') startGameTimer();
    setStatus('Kaldığın yerden devam!');
  }
  return true;
}

function showResumeBanner(text) {
  const el = document.getElementById('candy-resume-banner');
  if (el) el.textContent = text;
}

function isNameGateOpen() {
  const g = document.getElementById('candy-name-gate');
  return !!g && g.style.display !== 'none';
}

function showNameGate() {
  if (isProcessing) return;
  const gate = document.getElementById('candy-name-gate');
  const input = document.getElementById('candy-gate-name');
  input.value = getCurrentName();
  document.getElementById('candy-gate-error').textContent = '';
  document.getElementById('candy-gate-cancel').style.display = getCurrentName() ? '' : 'none';
  gate.style.display = 'flex';
  setTimeout(() => input.focus(), 50);
}

function hideNameGate() {
  document.getElementById('candy-name-gate').style.display = 'none';
}

async function submitPlayerName(e) {
  e.preventDefault();
  const btn = document.getElementById('candy-gate-btn');
  const error = document.getElementById('candy-gate-error');
  const name = document.getElementById('candy-gate-name').value.replace(/\s+/g, ' ').trim().slice(0, 16);
  if (!name) { error.textContent = EMPTY_NAME_MSG; return; }
  const old = getCurrentName();
  if (name === old) { setCurrentName(name); hideNameGate(); return; }
  const me = getSavedPlayer();
  if (!me || nameKey(me.name) !== nameKey(name)) {
    btn.disabled = true;
    let taken = false;
    try { taken = await isNameTaken(name); } catch (err) { console.warn('İsim kontrolü yapılamadı:', err); }
    btn.disabled = false;
    if (taken) { error.textContent = DUP_NAME_MSG; return; }
  }
  if (old && readGame() && !window.confirm('İsim değişirse devam eden oyun sıfırlanır. Devam edilsin mi?')) return;
  setCurrentName(name);
  hideNameGate();
  showResumeBanner('');
  newCandyGame();
}

function newCandyGame() {
  clearSavedGame();
  initCandyGame();
}

function confirmNewGame() {
  if (isNameGateOpen()) return;
  if (gameStarted && !gameOver && gameScore > 0 && !window.confirm('Mevcut skor sıfırlanıp yeni oyun başlasın mı?')) return;
  newCandyGame();
}

const PENDING_KEY = 'candyPendingScores';
let flushingScores = false;

function readPending() {
  try {
    const list = JSON.parse(localStorage.getItem(PENDING_KEY) || '[]');
    if (Array.isArray(list)) return list;
  } catch (e) {}
  return [];
}

function writePending(list) {
  try { localStorage.setItem(PENDING_KEY, JSON.stringify(list)); } catch (e) {}
}

// Kuyrukta oyuncu başına tek kayıt tutulur (en güncel ve en yüksek skor)
function queueScore(final) {
  const name = getCurrentName();
  if (!name || gameScore <= 0) return;
  const entry = { name: name, score: gameScore, level: gameLevel, final: !!final };
  const list = readPending();
  const higher = list.find(e => e.name === name && e.score > entry.score);
  if (higher) { higher.final = higher.final || entry.final; writePending(list); return flushPendingScores(); }
  writePending(list.filter(e => e.name !== name).concat(entry));
  flushPendingScores();
}

function autoSaveFinalScore() {
  if (savedThisRun) return;
  savedThisRun = true;
  clearSavedGame();
  if (gameScore <= 0) return;
  showResumeBanner('Skorun kaydediliyor…');
  queueScore(true);
}

// Oyuncunun satırı yoksa eklenir, varsa yalnızca skor yükseldiyse güncellenir
async function upsertScore(entry) {
  const found = await sb.from(BACKEND.scoresTable)
    .select('id,score,level').eq('name', entry.name)
    .order('score', { ascending: false }).limit(1);
  if (found.error) throw found.error;
  const row = found.data && found.data[0];
  if (!row) return { id: (await postScoreToServer(entry)).id };
  if (row.score > entry.score) return { id: row.id, kept: true };
  if (row.score === entry.score && row.level >= entry.level) return { id: row.id };
  if (!await updateScoreOnServer(row.id, entry)) throw new Error('Güncelleme izni yok (Supabase UPDATE politikası)');
  return { id: row.id };
}

async function flushPendingScores() {
  if (flushingScores || !readPending().length) return;
  flushingScores = true;
  let entry;
  try {
    if (!sb) throw new Error('Supabase bağlantısı yok');
    while ((entry = readPending()[0])) {
      const result = await upsertScore(entry);
      // istek sürerken daha yeni bir skor geldiyse kuyrukta kalsın
      writePending(readPending().filter(e => !(e.name === entry.name && e.score <= entry.score && (entry.final || !e.final))));
      const me = getSavedPlayer();
      const best = me && nameKey(me.name) === nameKey(entry.name) ? Math.max(me.best, entry.score) : entry.score;
      savePlayer(entry.name, best, result.id);
      if (entry.final) {
        showResumeBanner(result.kept
          ? 'Tebrikler ' + entry.name + '! Tablodaki daha yüksek skorun korundu.'
          : 'Tebrikler ' + entry.name + '! Skorun (' + entry.score + ') liderlik tablosuna kaydedildi.');
      }
      await refreshLeaderboard(result.id);
      if (isAdminOpen() && adminUnlocked) loadAdminRows();
    }
  } catch (err) {
    console.warn('Skor kaydedilemedi:', err);
    showResumeBanner('Skor şu an kaydedilemedi, sonraki hamlede tekrar denenecek.');
  } finally {
    flushingScores = false;
  }
}

window.addEventListener('online', flushPendingScores);

window.addEventListener('pagehide', () => saveGame());

function openCandyGame() {
  ensureSharedWidgets();
  document.getElementById('candy-game-modal').classList.remove('hidden');
  if (board.length === 0) {
    initCandyGame();
    const name = getCurrentName();
    if (!name) showNameGate();
    else if (restoreGame()) showResumeBanner('Hoş geldin ' + name + '! Kaldığın yerden devam et');
  } else {
    renderLeaderboard();
  }
  const nameInput = document.getElementById('candy-player-name');
  const savedMe = getSavedPlayer();
  if (nameInput && !nameInput.value) nameInput.value = getCurrentName() || (savedMe ? savedMe.name : '');
  updateSoundBtn();
  flushPendingScores();
  lastActionTs = performance.now();
  refreshLeaderboard();
}

function closeCandyGame() {
  saveGame();
  const modal = document.getElementById('candy-game-modal');
  if (modal) modal.classList.add('hidden');
  clearHint();
  if (drag) {
    try { drag.el.releasePointerCapture(drag.pid); } catch (e) {}
    drag.el.classList.remove('dragging');
    if (!drag.swiped) drag.el.style.transform = '';
    drag = null;
  }
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (typeof isCommandCenterOpen === 'function' && isCommandCenterOpen()) return;
    if (isAdminOpen()) closeAdminPanel(); else closeCandyGame();
  }
});
let overlayDownTarget = null;
document.addEventListener('pointerdown', (e) => { overlayDownTarget = e.target; }, true);
document.addEventListener('click', (e) => {
  const modal = document.getElementById('candy-game-modal');
  if (modal && e.target === modal && overlayDownTarget === modal) closeCandyGame();
});

function initCandyGame() {
  gameEpoch++;
  clearHint();
  stopGameTimer();
  gameScore = 0;
  gameMoves = START_MOVES;
  gameLevel = 1;
  selectedCell = null;
  isProcessing = false;
  gameOver = false;
  savedThisRun = false;
  drag = null;
  gameMode = null;
  gameStarted = false;
  timeLeft = SPEED_SECONDS;
  timerPaused = false;
  pendingTimeUp = false;

  bonusScore = 0;
  badges = [];
  iceBroken = 0;
  setupLevelFeatures();
  hideToast();

  buildGridIfNeeded();
  clearFx();
  generateBoard();
  paintAll(null);
  hideLevelOverlay();
  updateHud();
  renderTypesRow(null);
  renderLeaderboard();
  resetSaveUi();
  showModeOverlay();
  setStatus('Bir oyun modu seç ve başla!');
}

function generateBoard(forceType, minCount) {
  let attempts = 0;
  do {
    board = [];
    special = [];
    for (let r = 0; r < ROWS; r++) {
      const row = [];
      const srow = [];
      for (let c = 0; c < COLS; c++) { row.push(randomCandy()); srow.push(null); }
      board.push(row);
      special.push(srow);
    }
    if (forceType !== undefined && forceType !== null && attempts < 400) {
      let count = 0;
      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (board[r][c] === forceType) count++;
      let guard = 0;
      while (count < minCount && guard < 300) {
        const r = Math.floor(Math.random() * ROWS);
        const c = Math.floor(Math.random() * COLS);
        if (board[r][c] !== forceType) { board[r][c] = forceType; count++; }
        guard++;
      }
    }
    attempts++;
  } while ((checkMatches().length > 0 || !hasPossibleMove()) && attempts < 500);
}

function buildGridIfNeeded() {
  const grid = document.getElementById('candy-grid');
  if (!grid || grid.children.length === ROWS * COLS) return;
  grid.innerHTML = '';
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'candy-cell rounded-2xl p-1 flex items-center justify-center border shadow-sm';
      btn.dataset.r = r;
      btn.dataset.c = c;
      btn.addEventListener('click', (e) => { if (e.detail === 0) tapCell(r, c); });
      grid.appendChild(btn);
    }
  }
  grid.addEventListener('pointerdown', onGridPointerDown);
  grid.addEventListener('pointermove', onGridPointerMove);
  grid.addEventListener('pointerup', onGridPointerUp);
  grid.addEventListener('pointercancel', onGridPointerCancel);
}

function paintCell(r, c) {
  const el = cellEl(r, c);
  const v = board[r][c];
  const sp = special[r][c];
  el.classList.remove('popping', 'falling', 'selected', 'hint', 'shuffling', 'shuffle-land', 'is-bomb');
  if (el._cls) { el.classList.remove.apply(el.classList, el._cls); el._cls = null; }
  delete el.dataset.sp;
  el.classList.toggle('iced', !!ice[r][c]);
  if (v === null || v === undefined) {
    delete el.dataset.t;
    el.innerHTML = '';
    return;
  }
  if (v === BOMB_ID) {
    el.dataset.t = v;
    el.dataset.sp = 'bomb';
    el.classList.add('is-bomb');
    el.setAttribute('aria-label', 'Gökkuşağı Bombası');
    el.innerHTML = '<span class="sp-bomb" aria-hidden="true"></span>';
    return;
  }
  const type = CANDY_TYPES[v];
  el.dataset.t = v;
  el._cls = [type.bg, type.border];
  el.classList.add(type.bg, type.border);
  let html = candySvg(v);
  let label = type.name;
  if (sp === 'stripeH' || sp === 'stripeV') {
    el.dataset.sp = sp;
    html += '<span class="sp-stripe ' + (sp === 'stripeH' ? 'sp-stripe-h' : 'sp-stripe-v') + '" aria-hidden="true"></span>';
    label += sp === 'stripeH' ? ' (Çizgili Şeker, satır)' : ' (Çizgili Şeker, sütun)';
  }
  el.setAttribute('aria-label', label);
  el.innerHTML = html;
}

function paintAll(falls) {
  const step = falls ? cellStep() : 0;
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      paintCell(r, c);
      if (falls && falls[r][c] > 0) {
        const el = cellEl(r, c);
        el.style.setProperty('--dy', (-falls[r][c] * step) + 'px');
        void el.offsetWidth;
        el.classList.add('falling');
      }
    }
  }
}

function resetCellStyle(el) {
  el.style.transition = 'none';
  el.style.transform = '';
  el.style.zIndex = '';
  void el.offsetWidth;
  el.style.transition = '';
}

function updateHud() {
  const target = levelTarget(gameLevel);
  const prev = prevTarget(gameLevel);
  const pct = Math.max(0, Math.min(1, (progressScore() - prev) / (target - prev)));
  document.getElementById('game-level').innerText = gameLevel;
  document.getElementById('game-score').innerText = gameScore;
  renderMovesOrTime();
  document.getElementById('game-target').innerText = target;
  document.getElementById('game-progress-text').innerText = progressScore() + ' / ' + target;
  document.getElementById('game-progress-bar').style.width = (pct * 100).toFixed(1) + '%';
  renderFeatures();
}

function renderTypesRow(highlightId) {
  const row = document.getElementById('candy-types-row');
  if (!row) return;
  row.innerHTML = '';
  for (let i = 0; i < activeTypeCount(); i++) {
    const s = document.createElement('span');
    s.title = CANDY_TYPES[i].name;
    s.className = 'inline-block w-6 h-6 rounded-lg p-0.5 ' + (i === highlightId ? 'ring-2 ring-[#FBE4D8] bg-[#854F6C]/60 animate-pulse' : 'bg-[#DFB6B2]/40 dark:bg-[#2B124C]/70');
    s.innerHTML = candySvg(i);
    row.appendChild(s);
  }
}

function clearSelection() {
  if (selectedCell) {
    const el = cellEl(selectedCell.r, selectedCell.c);
    if (el) el.classList.remove('selected');
  }
  selectedCell = null;
}

function tapCell(r, c) {
  if (isProcessing || gameOver || !gameStarted) return;
  if (hammerArmed) { useHammer(r, c); return; }
  if (!selectedCell) {
    selectedCell = { r, c };
    cellEl(r, c).classList.add('selected');
    return;
  }
  if (selectedCell.r === r && selectedCell.c === c) { clearSelection(); return; }
  const dr = Math.abs(selectedCell.r - r);
  const dc = Math.abs(selectedCell.c - c);
  if ((dr === 1 && dc === 0) || (dr === 0 && dc === 1)) {
    const s = selectedCell;
    clearSelection();
    attemptSwap(s.r, s.c, r, c);
  } else {
    clearSelection();
    selectedCell = { r, c };
    cellEl(r, c).classList.add('selected');
  }
}

function onGridPointerDown(e) {
  if (e.pointerType === 'mouse' && e.button !== 0) return;
  const el = e.target.closest ? e.target.closest('.candy-cell') : null;
  if (!el || isProcessing || gameOver || !gameStarted || drag) return;
  e.preventDefault();
  SFX.unlock();
  clearHint();
  lastActionTs = performance.now();
  if (hammerArmed) { useHammer(+el.dataset.r, +el.dataset.c); return; }
  drag = { r: +el.dataset.r, c: +el.dataset.c, el, pid: e.pointerId, sx: e.clientX, sy: e.clientY, step: cellStep(), swiped: false };
  try { el.setPointerCapture(e.pointerId); } catch (err) {}
  el.classList.add('dragging');
}

function onGridPointerMove(e) {
  if (!drag || e.pointerId !== drag.pid || drag.swiped) return;
  const dx = e.clientX - drag.sx;
  const dy = e.clientY - drag.sy;
  const ax = Math.abs(dx), ay = Math.abs(dy);
  const horizontal = ax >= ay;
  const lim = drag.step * 0.6;
  const tx = horizontal ? Math.max(-lim, Math.min(lim, dx)) : 0;
  const ty = horizontal ? 0 : Math.max(-lim, Math.min(lim, dy));
  drag.el.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(1.1)';

  if (Math.max(ax, ay) >= Math.max(14, drag.step * 0.38)) {
    drag.swiped = true;
    let r2 = drag.r, c2 = drag.c;
    if (horizontal) c2 += dx > 0 ? 1 : -1; else r2 += dy > 0 ? 1 : -1;
    const el = drag.el;
    el.classList.remove('dragging');
    if (r2 < 0 || r2 >= ROWS || c2 < 0 || c2 >= COLS) {
      el.style.transform = '';
    } else {
      attemptSwap(drag.r, drag.c, r2, c2);
    }
  }
}

function onGridPointerUp(e) {
  if (!drag || e.pointerId !== drag.pid) return;
  const d = drag;
  drag = null;
  try { d.el.releasePointerCapture(d.pid); } catch (err) {}
  d.el.classList.remove('dragging');
  if (!d.swiped) {
    d.el.style.transform = '';
    tapCell(d.r, d.c);
  }
}

function onGridPointerCancel(e) {
  if (!drag || e.pointerId !== drag.pid) return;
  const d = drag;
  drag = null;
  d.el.classList.remove('dragging');
  if (!d.swiped) d.el.style.transform = '';
}

function swapValues(r1, c1, r2, c2) {
  const tmp = board[r1][c1];
  board[r1][c1] = board[r2][c2];
  board[r2][c2] = tmp;
  const ts = special[r1][c1];
  special[r1][c1] = special[r2][c2];
  special[r2][c2] = ts;
}

async function attemptSwap(r1, c1, r2, c2) {
  if (isProcessing || gameOver || !gameStarted) return;
  const ep = gameEpoch;
  isProcessing = true;
  clearHint();
  lastActionTs = performance.now();
  clearSelection();
  try {
    const a = cellEl(r1, c1), b = cellEl(r2, c2);
    const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
    const dx = rb.left - ra.left, dy = rb.top - ra.top;

    const plan = analyzeSwap(r1, c1, r2, c2);

    [a, b].forEach(el => {
      el.classList.remove('dragging');
      el.style.zIndex = '15';
      el.style.transition = 'transform .2s ease';
    });
    a.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
    b.style.transform = 'translate(' + (-dx) + 'px,' + (-dy) + 'px)';
    SFX.swap();
    await delay(210);
    if (ep !== gameEpoch) return;

    if (plan.valid) {
      undoSnap = takeSnapshot();      // takastan hemen önceki durum
      hammerArmed = false;
      swapValues(r1, c1, r2, c2);
      resetCellStyle(a); resetCellStyle(b);
      paintCell(r1, c1); paintCell(r2, c2);
      if (gameMode === 'classic') gameMoves--;
      updateHud();
      await resolveMatches(ep, plan);
      if (ep !== gameEpoch) return;
      queueScore();
      await afterTurn(ep);
    } else {
      SFX.invalid();
      await delay(70);
      if (ep !== gameEpoch) return;
      a.style.transform = '';
      b.style.transform = '';
      await delay(230);
      if (ep !== gameEpoch) return;
      [a, b].forEach(el => { el.style.transition = ''; el.style.zIndex = ''; });
      setStatus('Eşleşme yok! Şekerler yerine döndü.');
    }
  } finally {
    finishTurn(ep);
  }
}

function checkMatches() {
  const seen = new Set();
  const out = [];
  findRuns().forEach(run => run.cells.forEach(p => {
    const k = p.r + ',' + p.c;
    if (!seen.has(k)) { seen.add(k); out.push({ r: p.r, c: p.c }); }
  }));
  return out;
}

function hasPossibleMove() {
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (c < COLS - 1 && isValidSwap(r, c, r, c + 1)) return true;
      if (r < ROWS - 1 && isValidSwap(r, c, r + 1, c)) return true;
    }
  }
  return false;
}

function applyGravity() {
  const falls = [];
  for (let r = 0; r < ROWS; r++) falls.push(new Array(COLS).fill(0));
  for (let c = 0; c < COLS; c++) {
    let emptyRow = ROWS - 1;
    for (let r = ROWS - 1; r >= 0; r--) {
      if (board[r][c] !== null) {
        if (emptyRow !== r) {
          board[emptyRow][c] = board[r][c];
          special[emptyRow][c] = special[r][c];
          board[r][c] = null;
          special[r][c] = null;
          falls[emptyRow][c] = emptyRow - r;
        }
        emptyRow--;
      }
    }
    const newCount = emptyRow + 1;
    for (let r = emptyRow; r >= 0; r--) {
      board[r][c] = randomCandy();
      special[r][c] = null;
      falls[r][c] = newCount;
    }
  }
  return falls;
}

function groupMatches(matches) {
  const key = (r, c) => r + ',' + c;
  const inSet = new Set(matches.map(m => key(m.r, m.c)));
  const seen = new Set();
  const groups = [];
  matches.forEach(({ r, c }) => {
    if (seen.has(key(r, c))) return;
    const type = board[r][c];
    const cells = [];
    const stack = [{ r, c }];
    seen.add(key(r, c));
    while (stack.length) {
      const cur = stack.pop();
      cells.push(cur);
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => {
        const nr = cur.r + dr, nc = cur.c + dc;
        const k = key(nr, nc);
        if (inSet.has(k) && !seen.has(k) && board[nr] && board[nr][nc] === type) {
          seen.add(k);
          stack.push({ r: nr, c: nc });
        }
      });
    }
    groups.push({ type, cells });
  });
  return groups;
}

async function resolveMatches(ep, swapInfo) {
  let combo = 1;
  let first = true;
  while (true) {
    const runs = findRuns();
    const seeds = new Set();
    const runCells = [];
    runs.forEach(run => run.cells.forEach(p => {
      const k = p.r + ',' + p.c;
      if (!seeds.has(k)) { seeds.add(k); runCells.push(p); }
    }));
    let bombTargets = null;
    if (first && swapInfo && swapInfo.seeds) {
      swapInfo.seeds.forEach(k => seeds.add(k));
      bombTargets = swapInfo.bombTargets;
    }
    if (seeds.size === 0) break;

    // Yeni özel şekerler ve patlayacak hücreler
    const spawns = planSpawns(runs, first && swapInfo ? swapInfo.cells : null);
    const exp = expandClear(seeds, bombTargets);
    const clear = exp.clear;
    spawns.forEach((s, k) => clear.delete(k));

    // Puan: 3'lü 60, 4'lü 120, 5'li 250; özel şekerin patlattığı diğer hücreler tek tek sayılır
    const groups = runs.map(run => ({ cells: run.cells, points: MATCH_POINTS[Math.min(5, run.len)] * combo }));
    const inRun = new Set(runCells.map(p => p.r + ',' + p.c));
    let extra = 0;
    const extraCells = [];
    let iceHit = 0;
    clear.forEach(k => {
      const p = k.split(',');
      const r = +p[0], c = +p[1];
      if (task && !task.done && board[r][c] === task.type) task.have = Math.min(task.need, task.have + 1);
      if (inRun.has(k)) return;
      const v = board[r][c];
      extra += POINTS_PER_CANDY + (v === RAINBOW_ID ? RAINBOW_BONUS : 0) + (v === BOMB_ID ? 20 : 0);
      extraCells.push({ r, c });
    });
    // Buz: patlayan veya özel şeker oluşan karedeki buz kırılır
    new Set([...clear, ...spawns.keys()]).forEach(k => {
      const p = k.split(',');
      if (ice[+p[0]][+p[1]]) { ice[+p[0]][+p[1]] = false; iceHit++; }
    });
    // Özel şekere dönüşen karedeki şeker de göreve sayılır
    spawns.forEach(s => { if (task && !task.done && s.type === task.type) task.have = Math.min(task.need, task.have + 1); });
    let total = extra * combo + iceHit * ICE_POINTS;
    groups.forEach(g => { total += g.points; });
    iceBroken += iceHit;
    if (task && !task.done && task.have >= task.need) {
      task.done = true;
      total += TASK_POINTS;
      showToast('🎯 Görev tamamlandı: +' + TASK_POINTS);
    }
    gameScore += total;
    if (Array.from(spawns.values()).some(s => s.kind === 'bomb')) awardBadge('rainbow');
    if (combo >= 4) awardBadge('combo');
    if (iceBroken >= 10) awardBadge('ice');

    // Kombo yazısı + Hız Modu süre bonusu
    if (combo >= 2) {
      let bonus = 0;
      if (gameMode === 'speed') { timeLeft += COMBO_BONUS_SECONDS; bonus = COMBO_BONUS_SECONDS; }
      showComboText(combo, bonus);
      SFX.combo(combo);
    }
    updateHud();
    let msg = combo > 1 ? 'Kombo! ' + combo + 'x (+' + total + ' Puan)' : 'Harika! +' + total + ' Puan!';
    if (spawns.size) msg += ' ✨ Özel şeker!';
    setStatus(msg);

    // Efektler ve sesler
    let hasBomb = false, hasStripe = false;
    exp.activated.forEach(a => {
      if (a.kind === 'bomb') hasBomb = true;
      else { hasStripe = true; showBeam(a.kind, a.r, a.c); }
    });
    if (hasBomb) { showBombFlash(); SFX.bomb(); }
    else if (hasStripe) SFX.stripe();
    const per = clear.size > 16 ? 5 : (combo > 1 ? 14 : 11);
    clear.forEach(k => {
      const p = k.split(',');
      const r = +p[0], c = +p[1];
      cellEl(r, c).classList.add('popping');
      burstAt(r, c, board[r][c], per);
    });
    spawns.forEach(s => {
      showSpawnRing(s.r, s.c);
      burstAt(s.r, s.c, s.kind === 'bomb' ? BOMB_ID : s.type, 14);
    });
    if (spawns.size) SFX.special();
    SFX.pop(clear.size, combo);
    groups.forEach(g => { if (g.points > 0) showFloatingScore(g, combo); });
    if (extra > 0) showFloatingScore({ cells: extraCells, points: extra * combo }, combo);
    await delay(280);
    if (ep !== gameEpoch) return;

    clear.forEach(k => {
      const p = k.split(',');
      board[+p[0]][+p[1]] = null;
      special[+p[0]][+p[1]] = null;
    });
    spawns.forEach(s => {
      board[s.r][s.c] = s.kind === 'bomb' ? BOMB_ID : s.type;
      special[s.r][s.c] = s.kind;
    });
    const falls = applyGravity();
    paintAll(falls);
    await delay(350);
    if (ep !== gameEpoch) return;

    combo++;
    first = false;
  }
}

let fxParticles = [];
let fxRaf = null;

function fxWrapper() {
  const g = document.getElementById('candy-grid');
  return g ? g.parentElement : null;
}

function fxEnsureCanvas() {
  const wrap = fxWrapper();
  const cv = document.getElementById('candy-fx-canvas');
  if (!wrap || !cv || wrap.clientWidth === 0) return null;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = Math.round(wrap.clientWidth * dpr), h = Math.round(wrap.clientHeight * dpr);
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  const cx = cv.getContext('2d');
  cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { cv, cx, wrap };
}

function cellCenterInWrapper(r, c, wrap) {
  const cr = cellEl(r, c).getBoundingClientRect();
  const wr = wrap.getBoundingClientRect();
  return { x: cr.left - wr.left + cr.width / 2, y: cr.top - wr.top + cr.height / 2 };
}

function burstAt(r, c, typeId, count) {
  const env = fxEnsureCanvas();
  if (!env || typeId === null || typeId === undefined) return;
  const pos = cellCenterInWrapper(r, c, env.wrap);
  const colors = typeId === BOMB_ID ? CANDY_FX[RAINBOW_ID] : (CANDY_FX[typeId] || CANDY_FX[0]);
  const n = Math.max(0, Math.min(count, MAX_FX_PARTICLES - fxParticles.length));
  for (let i = 0; i < n; i++) {
    const ang = Math.random() * Math.PI * 2;
    const sp = 1.2 + Math.random() * 3.8;
    const roll = Math.random();
    fxParticles.push({
      x: pos.x + (Math.random() - 0.5) * 6, y: pos.y + (Math.random() - 0.5) * 6,
      vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp - 1.2,
      size: 1.5 + Math.random() * 2.6,
      life: 0, max: 34 + Math.random() * 28,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: roll < 0.55 ? 'sparkle' : (roll < 0.8 ? 'circle' : 'rect'),
      rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.4,
      tw: Math.random() * Math.PI * 2
    });
  }
  if (!fxRaf) fxRaf = requestAnimationFrame(fxLoop);
}

function fxLoop() {
  const env = fxEnsureCanvas();
  if (!env) { fxParticles = []; fxRaf = null; return; }
  const cx = env.cx;
  cx.clearRect(0, 0, env.wrap.clientWidth, env.wrap.clientHeight);
  for (let i = fxParticles.length - 1; i >= 0; i--) {
    const p = fxParticles[i];
    p.life++;
    if (p.life > p.max) { fxParticles.splice(i, 1); continue; }
    p.vy += p.shape === 'sparkle' ? 0.07 : 0.11;
    p.vx *= 0.985; p.vy *= 0.99;
    p.x += p.vx; p.y += p.vy; p.rot += p.vr;
    const a = 1 - p.life / p.max;
    cx.save();
    cx.globalAlpha = Math.max(0, a * (p.shape === 'sparkle' ? 0.65 + 0.35 * Math.sin(p.life * 0.55 + p.tw) : 1));
    cx.shadowColor = p.color;
    cx.shadowBlur = 8;
    cx.fillStyle = p.color;
    cx.translate(p.x, p.y);
    cx.rotate(p.rot);
    const s = p.size * (0.5 + a * 0.7);
    if (p.shape === 'rect') {
      cx.fillRect(-s, -s * 0.5, s * 2, s);
    } else if (p.shape === 'sparkle') {
      // dört kollu pırıltı
      const L = s * 2.6, W = s * 0.5;
      cx.beginPath();
      cx.moveTo(0, -L);
      cx.quadraticCurveTo(W, -W, L, 0);
      cx.quadraticCurveTo(W, W, 0, L);
      cx.quadraticCurveTo(-W, W, -L, 0);
      cx.quadraticCurveTo(-W, -W, 0, -L);
      cx.fill();
    } else {
      cx.beginPath(); cx.arc(0, 0, s, 0, Math.PI * 2); cx.fill();
    }
    cx.restore();
  }
  if (fxParticles.length > 0) {
    fxRaf = requestAnimationFrame(fxLoop);
  } else {
    cx.clearRect(0, 0, env.wrap.clientWidth, env.wrap.clientHeight);
    fxRaf = null;
  }
}

function showFloatingScore(group, combo) {
  const wrap = fxWrapper();
  const layer = document.getElementById('candy-fx-layer');
  if (!wrap || !layer || wrap.clientWidth === 0) return;
  let sx = 0, sy = 0;
  group.cells.forEach(({ r, c }) => {
    const p = cellCenterInWrapper(r, c, wrap);
    sx += p.x; sy += p.y;
  });
  sx /= group.cells.length; sy /= group.cells.length;
  const el = document.createElement('div');
  el.className = 'candy-float';
  el.textContent = '+' + group.points + (combo > 1 ? ' 🔥' : '');
  el.style.left = sx + 'px';
  el.style.top = sy + 'px';
  el.style.fontSize = (group.cells.length >= 4 ? 22 : 18) + 'px';
  layer.appendChild(el);
  setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, 1100);
}

function clearFx() {
  fxParticles = [];
  const layer = document.getElementById('candy-fx-layer');
  if (layer) layer.innerHTML = '';
  const cv = document.getElementById('candy-fx-canvas');
  if (cv) { const cx = cv.getContext('2d'); cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, cv.width, cv.height); }
}

async function afterTurn(ep) {
  let leveled = false;
  let lastUnlocked = null;
  if (progressScore() >= levelTarget(gameLevel)) {
    timerPaused = true;   // kutlama sırasında Hız Modu süresi akmaz
    try {
      while (progressScore() >= levelTarget(gameLevel)) {
        const unlocked = await levelUp(ep, !leveled);
        if (ep !== gameEpoch) return;
        leveled = true;
        if (unlocked) lastUnlocked = unlocked;
      }
      setupLevelFeatures();
      if (task && lastUnlocked) task.type = lastUnlocked.id;
      await refreshBoardForLevel(ep, lastUnlocked);
      if (ep !== gameEpoch) return;
      updateHud();
      if (UNLOCKS[gameLevel]) showToast('✨ Yeni Özellik Açıldı: ' + UNLOCKS[gameLevel]);
      queueScore();
    } finally {
      if (ep === gameEpoch) timerPaused = false;
    }
  }
  if (gameMode === 'classic' && gameMoves <= 0) {
    if (extraLeft > 0 && window.confirm('Hamlen bitti! +3 ekstra hamle kullanılsın mı?')) grantExtraMoves();
    else { endGame(); return; }
  }
  if (gameMode === 'speed' && timeLeft <= 0) { endGame(); return; }
  if (!leveled && !hasPossibleMove()) {
    await autoShuffle(ep);
  }
}

async function refreshBoardForLevel(ep, unlocked) {
  setStatus('Yeni seviye için tahta yenileniyor... ✨');
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      cellEl(r, c).classList.add('popping');
      burstAt(r, c, board[r][c], 5);
    }
  }
  await delay(480);
  if (ep !== gameEpoch) return;

  generateBoard(unlocked ? unlocked.id : null, 6);
  const falls = [];
  for (let r = 0; r < ROWS; r++) falls.push(new Array(COLS).fill(ROWS));
  paintAll(falls);
  await delay(480);
  if (ep !== gameEpoch) return;
  setStatus(unlocked ? 'Yeni şeker: ' + unlocked.name + '! Taze tahta hazır 🍬' : 'Taze tahta hazır! Yeni hedef: ' + levelTarget(gameLevel) + ' puan');
}

async function levelUp(ep, cashMoves) {
  const prevCount = activeTypeCount();
  // Seviye bonusu + (yalnızca bir kez) kalan hamleler
  const bonus = gameLevel * 500 + (cashMoves && gameMode !== 'speed' ? gameMoves * MOVE_BONUS : 0);
  gameScore += bonus;
  bonusScore += bonus;
  gameLevel++;
  const newCount = activeTypeCount();
  let moves = 0;
  if (gameMode !== 'speed') { moves = movesForLevel(gameLevel); gameMoves = moves; }
  queueScore();
  const unlocked = newCount > prevCount ? CANDY_TYPES[newCount - 1] : null;
  updateHud();
  renderTypesRow(unlocked ? unlocked.id : null);
  setStatus('🎉 Seviye ' + gameLevel + '! +' + bonus + ' bonus puan');
  SFX.levelUp();
  await showLevelCelebration(gameLevel, bonus, moves, unlocked);
  return unlocked;
}

function spawnConfetti() {
  const box = document.getElementById('candy-confetti');
  if (!box) return;
  box.innerHTML = '';
  const colors = ['#FBE4D8', '#DFB6B2', '#854F6C', '#FF6FA8', '#FFE74A', '#3FA2F6', '#3ED58A', '#C77DFF', '#FF9F43'];
  for (let i = 0; i < 36; i++) {
    const s = document.createElement('span');
    s.className = 'confetti-piece';
    s.style.left = (Math.random() * 100) + '%';
    s.style.background = colors[i % colors.length];
    s.style.width = (6 + Math.random() * 6) + 'px';
    s.style.height = (8 + Math.random() * 8) + 'px';
    s.style.borderRadius = Math.random() < 0.4 ? '50%' : '2px';
    s.style.animationDelay = (Math.random() * 0.5) + 's';
    s.style.animationDuration = (1.5 + Math.random() * 1.2) + 's';
    box.appendChild(s);
  }
}

function hideLevelOverlay() {
  const ov = document.getElementById('candy-level-overlay');
  if (ov) ov.style.display = 'none';
}

async function showLevelCelebration(level, bonus, moves, unlocked) {
  const ep = gameEpoch;
  const ov = document.getElementById('candy-level-overlay');
  document.getElementById('level-up-title').innerText = 'SEVİYE ' + level + '!';
  document.getElementById('level-up-sub').innerText = '+' + bonus + ' puan • ' + (moves ? moves + ' hamle • ' : '') + 'Yeni hedef: ' + levelTarget(level);
  const nw = document.getElementById('level-up-new');
  if (unlocked) {
    nw.innerHTML = '<span class="inline-block w-8 h-8">' + candySvg(unlocked.id) + '</span><span>Yeni şeker: ' + unlocked.name + '</span>';
  } else {
    nw.innerHTML = '<span>🔥 Zorluk arttı, hedef büyüdü!</span>';
  }
  spawnConfetti();
  ov.style.display = 'flex';
  await delay(2400);
  if (ep !== gameEpoch) return;
  hideLevelOverlay();
  renderTypesRow(null);
}

function endGame() {
  if (gameOver) return;
  gameOver = true;
  clearHint();
  stopGameTimer();
  renderMovesOrTime();
  SFX.gameOver();
  setStatus((gameMode === 'speed' ? 'Süre doldu! ' : 'Oyun bitti! ') + gameScore + ' puan • Seviye ' + gameLevel);
  // endGame hamle işlenirken de çağrılabildiği için "bitti" kaydı doğrudan yazılır
  writeGame({ name: getCurrentName(), mode: gameMode, score: gameScore, moves: gameMoves,
    time: timeLeft, level: gameLevel, board: board.map(r => r.map(v => v === null ? 0 : v)), special: special, over: true, x: featureState() });
  autoSaveFinalScore();
}

let lbRemote = null;      // null: sunucuya ulaşılamadı / henüz yüklenmedi
let lbLoading = false;
let savingScore = false;

const DUP_NAME_MSG = 'Bu isim zaten alınmış! Lütfen farklı bir takma ad veya karakter girin.';
const EMPTY_NAME_MSG = 'Lütfen bir isim yaz (boş ya da sadece boşluk olamaz).';

function nameKey(n) {
  return String(n).replace(/\s+/g, ' ').trim().toLocaleLowerCase('tr-TR').replace(/ı/g, 'i');
}

// ---- Oyuncu hafızası (localStorage): ad + kişisel rekor ----
const PLAYER_KEY = 'candyPlayer';

function getSavedPlayer() {
  try {
    const p = JSON.parse(localStorage.getItem(PLAYER_KEY) || 'null');
    if (p && typeof p.name === 'string' && p.name.trim() && typeof p.best === 'number' && isFinite(p.best)) {
      return { name: p.name.slice(0, 16), best: p.best, id: p.id != null ? p.id : null };
    }
  } catch (e) {}
  return null;
}

function savePlayer(name, best, id) {
  try { localStorage.setItem(PLAYER_KEY, JSON.stringify({ name, best, id })); } catch (e) {}
}

function updateWelcome() {
  const name = getCurrentName();
  showResumeBanner(name ? 'Hoş geldin ' + name : '');
}

function showNameWarning(msg) {
  const box = document.getElementById('candy-name-warning');
  const txt = document.getElementById('candy-name-warning-text');
  const input = document.getElementById('candy-player-name');
  if (!box || !txt) return;
  txt.textContent = msg;
  box.classList.remove('hidden');
  box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake');
  if (input) {
    input.classList.add('border-red-500', 'ring-2', 'ring-red-400');
    try { input.focus(); } catch (e) {}
  }
}

function clearNameWarning() {
  const box = document.getElementById('candy-name-warning');
  const input = document.getElementById('candy-player-name');
  if (box) box.classList.add('hidden');
  if (input) input.classList.remove('border-red-500', 'ring-2', 'ring-red-400');
}

// ---- Supabase: ana liderlik tablosu (sadece ilk 10) ----
async function refreshLeaderboard(highlightId) {
  if (!sb) { lbRemote = null; renderLeaderboard(highlightId); return; }
  lbLoading = true;
  renderLeaderboard(highlightId);
  try {
    const { data, error } = await sb
      .from(BACKEND.scoresTable)
      .select('id,name,score,level')
      .order('score', { ascending: false })
      .order('level', { ascending: false })
      .limit(10);
    if (error) throw error;
    lbRemote = Array.isArray(data) ? data.filter(x => x && typeof x.score === 'number' && typeof x.name === 'string') : null;
  } catch (err) {
    console.warn('Skor tablosu sunucudan alınamadı:', err);
    lbRemote = null;
  }
  lbLoading = false;
  renderLeaderboard(highlightId);
}

async function isNameTaken(name) {
  if (!sb) throw new Error('Supabase bağlantısı yok');
  const key = nameKey(name);
  const { data, error } = await sb.from(BACKEND.scoresTable).select('name').limit(1000);
  if (error) throw error;
  return Array.isArray(data) && data.some(r => r && nameKey(r.name) === key);
}

async function postScoreToServer(entry) {
  const { data, error } = await sb
    .from(BACKEND.scoresTable)
    .insert({ name: entry.name, score: entry.score, level: entry.level })
    .select('id')
    .single();
  if (error) throw error;
  return data;
}

async function updateScoreOnServer(id, entry) {
  const { data, error } = await sb
    .from(BACKEND.scoresTable)
    .update({ score: entry.score, level: entry.level })
    .eq('id', id)
    .select('id');
  if (error) throw error;
  return Array.isArray(data) && data.length ? data[0] : null;
}

function renderLeaderboard(highlightId) {
  const ol = document.getElementById('candy-leaderboard');
  if (!ol) return;
  const list = lbRemote ? lbRemote.slice(0, 10) : [];
  const src = document.getElementById('lb-source');
  if (src) src.textContent = lbLoading ? '⏳ Yükleniyor…' : (lbRemote ? '🌐 Ortak tablo (online)' : '⚠️ Bağlantı yok');
  ol.innerHTML = '';
  if (list.length === 0) {
    const li = document.createElement('li');
    li.className = 'text-center py-2 text-[11px] text-[#854F6C] dark:text-[#DFB6B2]';
    li.textContent = lbLoading ? 'Skorlar yükleniyor…'
      : (lbRemote ? 'Henüz kayıtlı skor yok — ilk sen ol! 🍬' : 'Skor tablosuna şu an ulaşılamıyor.');
    ol.appendChild(li);
    return;
  }
  const medals = ['🥇', '🥈', '🥉'];
  list.forEach((entry, i) => {
    const li = document.createElement('li');
    const hl = entry.id === highlightId;
    li.className = 'flex items-center gap-2 px-3 py-1.5 rounded-xl border text-[#190019] dark:text-[#FBE4D8] ' +
      (hl ? 'bg-[#DFB6B2] dark:bg-[#854F6C] border-[#854F6C]' : 'bg-white/60 dark:bg-[#2B124C]/70 border-[#854F6C]/40');

    const rank = document.createElement('span');
    rank.className = 'w-6 text-center font-bold shrink-0';
    rank.textContent = i < 3 ? medals[i] : String(i + 1);

    const name = document.createElement('span');
    name.className = 'flex-1 min-w-0 truncate font-semibold';
    name.textContent = entry.name;

    const lvl = document.createElement('span');
    lvl.className = 'text-[10px] px-2 py-0.5 rounded-full shrink-0 bg-[#854F6C]/20 text-[#522B5B] dark:text-[#DFB6B2]';
    lvl.textContent = 'Sv. ' + entry.level;

    const score = document.createElement('span');
    score.className = 'font-extrabold shrink-0 tabular-nums';
    score.textContent = entry.score;

    li.appendChild(rank); li.appendChild(name); li.appendChild(lvl); li.appendChild(score);
    ol.appendChild(li);
  });
}

function resetSaveUi() {
  const btn = document.getElementById('candy-save-btn');
  const input = document.getElementById('candy-player-name');
  if (btn) { btn.disabled = false; btn.textContent = 'Skoru Kaydet'; btn.classList.remove('animate-pulse'); }
  if (input) input.value = getCurrentName();
  clearNameWarning();
  updateWelcome();
}

// ==========================================
// ZİYARETÇİ SAYACI (site_visits)
// Sayı ziyaretçilere gösterilmez, yalnızca Admin Panelinde görünür
// ==========================================
const VISITS_TABLE = 'site_visits';
const VISIT_FLAG = 'siteVisitCounted';
let visitPromise = Promise.resolve();

async function recordVisit() {
  if (!sb) return;
  try {
    if (sessionStorage.getItem(VISIT_FLAG)) return;   // bu oturumda zaten sayıldı
    sessionStorage.setItem(VISIT_FLAG, '1');          // istek sürerken çift kaydı önler
  } catch (e) {}
  try {
    const { error } = await sb.from(VISITS_TABLE).insert({});
    if (error) throw error;
  } catch (err) {
    console.warn('Ziyaret kaydedilemedi:', err);
    try { sessionStorage.removeItem(VISIT_FLAG); } catch (e) {}   // sonraki sayfada tekrar dene
  }
}

async function loadVisitStats() {
  const totalEl = document.getElementById('admin-visit-total');
  const todayEl = document.getElementById('admin-visit-today');
  if (!totalEl || !todayEl) return;
  totalEl.textContent = todayEl.textContent = '…';
  if (!sb) { totalEl.textContent = todayEl.textContent = '-'; return; }

  await visitPromise;   // kendi ziyaretin de sayıya dahil olsun
  const count = () => sb.from(VISITS_TABLE).select('id', { count: 'exact', head: true });
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);   // cihazın saatine göre bugün 00:00

  try {
    const [total, today] = await Promise.all([
      count(),
      count().gte('created_at', startOfToday.toISOString())
    ]);
    if (total.error || today.error) throw total.error || today.error;
    totalEl.textContent = total.count;
    todayEl.textContent = today.count;
  } catch (err) {
    console.warn('Ziyaretçi sayısı alınamadı:', err);
    totalEl.textContent = todayEl.textContent = '-';
  }
}

// ==========================================
// MERKEZİ ADMİN DASHBOARD YÖNLENDİRMESİ
// Eski hardcoded şifreli modal kaldırıldı; gerçek Supabase Auth + RLS
// korumalı admin.html paneline yönlendirir.
// ==========================================
let adminUnlocked = false;
function isAdminOpen() { return false; }
function closeAdminPanel() {}
function loadAdminRows() {}
function openAdminPanel() {
  window.location.href = 'admin.html';
}

function initAdminTriggers() {
  const nameEl = document.getElementById('footer-owner-name');
  let clicks = 0, timer = null;
  if (nameEl) {
    nameEl.addEventListener('click', () => {
      clicks++;
      clearTimeout(timer);
      timer = setTimeout(() => { clicks = 0; }, 3000);
      if (clicks >= 5) { clicks = 0; clearTimeout(timer); openAdminPanel(); }
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && (e.key === 'A' || e.key === 'a' || e.code === 'KeyA')) {
      e.preventDefault();
      openAdminPanel();
    }
  });
}

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Gülsüm AI Asistan kodları bağımsız gulsum-ai/ klasörüne taşındı.
// ==========================================
// BAŞLATMA (TEK SAYFA)
// ==========================================
function initPortfolioApp() {
  visitPromise = recordVisit();
  ensureSharedWidgets();
  updateSoundBtn();
  initAdminTriggers();
  let savedTheme = null;
  try { savedTheme = localStorage.getItem('siteTheme'); } catch (e) {}
  applyTheme(savedTheme !== 'light');
  initOnePageNav();
  initScrollReveal();
  initTiltCards();
  initProjectFilters();
  initMessageTemplates();
  initCommandCenter();
}

// ==========================================
// KOMUT MERKEZİ (COMMAND CENTER — CTRL+K / CMD+K)
// ==========================================
const CMD_RECENT_KEY = 'gulsumCmdRecent';
const CMD_HACKER_KEY = 'gulsumHackerMode';
const CMD_MAX_RECENT = 4;

const CMD_ICONS = {
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  cpu: '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>',
  'folder-kanban': '<path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"/><path d="M8 10v4"/><path d="M12 10v2"/><path d="M16 10v6"/>',
  'graduation-cap': '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  contrast: '<circle cx="12" cy="12" r="10"/><path d="M12 18a6 6 0 0 0 0-12v12z"/>',
  'refresh-cw': '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  'arrow-up': '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
  'gamepad-2': '<line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/>',
  sparkles: '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>',
  quote: '<path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>',
  terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" x2="20" y1="19" y2="19"/>',
  github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
  instagram: '<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  inbox: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>'
};

const MOTIVATION_QUOTES = [
  { text: 'Kod yazmak, gelecekle konuşmanın en yaratıcı yollarından biridir.', author: 'Günün İlhamı' },
  { text: 'Her uzman bir zamanlar ilk "Hello World" satırında heyecanlanan bir başlangıçtı.', author: 'Yazılım Notu' },
  { text: 'Mükemmelliği bekleme; çalışan bir ilk sürüm her zaman boş bir dosyadan iyidir.', author: 'Geliştirici İlkesi' },
  { text: 'Bugün çözdüğün küçük bir hata, yarın kuracağın büyük sistemin temelidir.', author: 'Günün İlhamı' },
  { text: 'Merakla öğren, sabırla üret, cesaretle paylaş.', author: 'Portfolyo Manifestosu' },
  { text: 'Tasarım yalnızca nasıl göründüğü değil, nasıl hissettirdiği ve çalıştığıdır.', author: 'Ürün Tasarımı' },
  { text: 'İyi yazılım, karmaşayı sadeleştirip kullanıcıya hafiflik hissettiren yazılımdır.', author: 'Mühendislik Notu' },
  { text: 'Her gün %1 daha iyi kod, bir yıl sonunda bambaşka bir seviye demektir.', author: 'Süreklilik' }
];

let cmdInitialized = false;
let cmdIsOpen = false;
let cmdActiveIndex = 0;
let cmdFlatItems = [];
let cmdLastFocusEl = null;
let cmdToastTimer = null;
let cmdLastQuoteIdx = -1;
let cmdChordKey = null;
let cmdChordTimer = null;

function cmdIconSvg(name, cls) {
  const body = CMD_ICONS[name] || CMD_ICONS.search;
  return `<svg${cls ? ' class="' + cls + '"' : ''} fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;
}

function cmdNormalizeTr(str) {
  return String(str || '')
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/â/g, 'a')
    .replace(/î/g, 'i')
    .replace(/û/g, 'u')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

function cmdCurrentPage() {
  const file = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  return file === '' ? 'index.html' : file;
}

function cmdNavigate(targetPage, hashId) {
  const current = cmdCurrentPage();
  const isSamePage = current === targetPage.toLowerCase() || (targetPage === 'index.html' && current === '');
  if (isSamePage) {
    if (hashId) {
      const el = document.getElementById(hashId);
      if (el) {
        const y = Math.max(0, el.getBoundingClientRect().top + window.scrollY - navHeight() - 14);
        window.scrollTo({ top: y, behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const url = targetPage + (hashId ? '#' + hashId : '');
  window.location.href = url;
}


function cmdLoadRecent() {
  try {
    const raw = JSON.parse(localStorage.getItem(CMD_RECENT_KEY) || '[]');
    return Array.isArray(raw) ? raw.slice(0, CMD_MAX_RECENT) : [];
  } catch (e) {
    return [];
  }
}

function cmdSaveRecent(id) {
  try {
    const list = cmdLoadRecent().filter((item) => item !== id);
    list.unshift(id);
    localStorage.setItem(CMD_RECENT_KEY, JSON.stringify(list.slice(0, CMD_MAX_RECENT)));
  } catch (e) {}
}

function isHackerMode() {
  return document.documentElement.classList.contains('hacker-mode');
}

function setHackerMode(enabled, notify) {
  document.documentElement.classList.toggle('hacker-mode', Boolean(enabled));
  try { sessionStorage.setItem(CMD_HACKER_KEY, enabled ? '1' : '0'); } catch (e) {}
  if (notify) {
    showCmdToast(
      enabled ? 'Terminal Aktif' : 'Standart Görünüm',
      enabled
        ? 'Gizli Hacker Modu açıldı. Kapatmak için Ctrl+K → Gizli Hacker Modu.'
        : 'Gizli Hacker Modu kapatıldı, mor-lacivert tema geri yüklendi.',
      'terminal'
    );
  }
}

function toggleHackerMode() {
  setHackerMode(!isHackerMode(), true);
}

function showCmdToast(title, text, iconName, opts) {
  const el = document.getElementById('cmd-toast');
  if (!el) return;
  const o = opts || {};
  clearTimeout(cmdToastTimer);

  const ico = el.querySelector('.cmd-toast-ico');
  const tEl = el.querySelector('.cmd-toast-title');
  const txtEl = el.querySelector('.cmd-toast-text');
  const authEl = el.querySelector('.cmd-toast-author');
  const nextBtn = el.querySelector('[data-toast-next]');

  if (ico) ico.innerHTML = cmdIconSvg(iconName || 'sparkles');
  if (tEl) tEl.textContent = title || 'Bilgi';
  if (txtEl) txtEl.textContent = text || '';
  if (authEl) {
    authEl.textContent = o.author || '';
    authEl.style.display = o.author ? 'block' : 'none';
  }
  if (nextBtn) nextBtn.style.display = o.onNext ? 'inline-flex' : 'none';
  el._onNext = o.onNext || null;

  el.classList.add('is-show');
  cmdToastTimer = setTimeout(() => {
    el.classList.remove('is-show');
  }, o.duration || 4200);
}

function hideCmdToast() {
  const el = document.getElementById('cmd-toast');
  if (el) el.classList.remove('is-show');
  clearTimeout(cmdToastTimer);
}

function showRandomQuote() {
  let idx = Math.floor(Math.random() * MOTIVATION_QUOTES.length);
  if (MOTIVATION_QUOTES.length > 1 && idx === cmdLastQuoteIdx) {
    idx = (idx + 1) % MOTIVATION_QUOTES.length;
  }
  cmdLastQuoteIdx = idx;
  const q = MOTIVATION_QUOTES[idx];
  showCmdToast('Motivasyon Sözü', '“' + q.text + '”', 'quote', {
    author: '— ' + q.author,
    duration: 7500,
    onNext: showRandomQuote
  });
}

function getCommandRegistry() {
  const hackerOn = isHackerMode();
  return [
    // Navigasyon
    {
      id: 'nav-home',
      category: 'Navigasyon',
      title: 'Ana Sayfaya Git',
      desc: 'Giriş ve öne çıkan kartlara dön',
      icon: 'home',
      keys: ['G', 'H'],
      keywords: ['ana sayfa', 'anasayfa', 'home', 'başlangıç', 'giriş', 'hero', 'vitrin', 'index'],
      run: () => cmdNavigate('index.html', 'hero')
    },
    {
      id: 'nav-about',
      category: 'Navigasyon',
      title: 'Hakkımda Bölümüne Git',
      desc: 'Ben kimim, hedeflerim ve biyografi',
      icon: 'user',
      keys: ['G', 'A'],
      keywords: ['hakkımda', 'ben kimim', 'biyografi', 'about', 'gülsüm', 'tanıtım', 'özgeçmiş', 'kimim'],
      run: () => cmdNavigate('hakkimda.html', 'hakkimda')
    },
    {
      id: 'nav-skills',
      category: 'Navigasyon',
      title: 'Yeteneklerime Git',
      desc: 'Teknolojiler, diller ve araçlar',
      icon: 'cpu',
      keys: ['G', 'Y'],
      keywords: ['yetenekler', 'teknolojiler', 'skills', 'diller', 'araçlar', 'python', 'html', 'css', 'javascript', 'js', 'bilgi'],
      run: () => cmdNavigate('hakkimda.html', 'teknolojiler')
    },
    {
      id: 'nav-projects',
      category: 'Navigasyon',
      title: 'Projelerime Git',
      desc: 'Tüm çalışmalarım ve geliştirilen projeler',
      icon: 'folder-kanban',
      keys: ['G', 'P'],
      keywords: ['projeler', 'çalışmalarım', 'portfolio', 'portfolyo', 'eserler', 'kodlar', 'projects', 'işler', 'örnekler'],
      run: () => cmdNavigate('projeler.html', 'projeler')
    },
    {
      id: 'nav-gallery',
      category: 'Navigasyon',
      title: 'Fotoğraf Galerisine Git',
      desc: 'Dinamik fotoğraf galerisi ve lightbox',
      icon: 'sparkles',
      keys: ['G', 'F'],
      keywords: ['galeri', 'fotoğraf', 'fotoğraflar', 'resim', 'gallery', 'albüm'],
      run: () => cmdNavigate('galeri.html', 'galeri')
    },
    {
      id: 'act-admin',
      category: 'Site İşlemleri',
      title: 'Yönetim Panelini Aç',
      desc: 'Admin Dashboard (giriş gerekli)',
      icon: 'terminal',
      keys: [],
      keywords: ['admin', 'yönetim', 'panel', 'dashboard', 'cms'],
      run: () => openAdminPanel()
    },
    {
      id: 'nav-education',
      category: 'Navigasyon',
      title: 'Eğitim Bilgilerime Git',
      desc: 'Üniversite, lise ve zaman çizelgesi',
      icon: 'graduation-cap',
      keys: ['G', 'E'],
      keywords: ['eğitim', 'okul', 'üniversite', 'zbeü', 'zonguldak', 'lise', 'iznik', 'bölüm', 'education', 'timeline', 'zaman çizelgesi', 'mezun', 'dersler'],
      run: () => cmdNavigate('hakkimda.html', 'egitim')
    },
    {
      id: 'nav-contact',
      category: 'Navigasyon',
      title: 'İletişim Bölümüne Git',
      desc: 'Mesaj formu ve iletişim kanalları',
      icon: 'mail',
      keys: ['G', 'I'],
      keywords: ['iletişim', 'mesaj', 'ulaş', 'contact', 'form', 'yaz', 'görüş', 'konuş'],
      run: () => cmdNavigate('iletisim.html', 'iletisim')
    },

    // Site İşlemleri
    {
      id: 'act-dark',
      category: 'Site İşlemleri',
      title: 'Karanlık Temayı Aç',
      desc: 'Derin mor-lacivert gece modunu etkinleştir',
      icon: 'moon',
      keys: ['T', 'D'],
      keywords: ['karanlık', 'koyu', 'dark', 'gece', 'siyah', 'tema', 'theme', 'night'],
      run: () => {
        applyTheme(true);
        showCmdToast('Tema Güncellendi', 'Karanlık tema etkinleştirildi.', 'moon', { duration: 2600 });
      }
    },
    {
      id: 'act-light',
      category: 'Site İşlemleri',
      title: 'Aydınlık Temayı Aç',
      desc: 'Ferah açık mor-beyaz gündüz modunu aç',
      icon: 'sun',
      keys: ['T', 'L'],
      keywords: ['aydınlık', 'açık', 'light', 'gündüz', 'beyaz', 'tema', 'theme', 'day'],
      run: () => {
        applyTheme(false);
        showCmdToast('Tema Güncellendi', 'Aydınlık tema etkinleştirildi.', 'sun', { duration: 2600 });
      }
    },
    {
      id: 'act-toggle-theme',
      category: 'Site İşlemleri',
      title: 'Tema Değiştir',
      desc: isDarkMode ? 'Şu an: Karanlık → Aydınlık moda geç' : 'Şu an: Aydınlık → Karanlık moda geç',
      icon: 'contrast',
      keys: ['T'],
      keywords: ['tema değiştir', 'değiştir', 'toggle', 'theme', 'mod', 'renk', 'karanlık', 'aydınlık'],
      run: () => {
        toggleTheme();
        showCmdToast(
          'Tema Değiştirildi',
          isDarkMode ? 'Karanlık tema aktif.' : 'Aydınlık tema aktif.',
          isDarkMode ? 'moon' : 'sun',
          { duration: 2600 }
        );
      }
    },
    {
      id: 'act-reload',
      category: 'Site İşlemleri',
      title: 'Sayfayı Yenile',
      desc: 'Mevcut sayfayı yeniden yükle',
      icon: 'refresh-cw',
      keys: ['R'],
      keywords: ['yenile', 'reload', 'refresh', 'f5', 'tazele', 'tekrar yükle'],
      run: () => window.location.reload()
    },
    {
      id: 'act-top',
      category: 'Site İşlemleri',
      title: 'En Üste Çık',
      desc: 'Sayfanın en başına akıcı kaydır',
      icon: 'arrow-up',
      keys: ['Home'],
      keywords: ['en üst', 'yukarı', 'üst', 'top', 'başa dön', 'scroll', 'yukarı çık'],
      run: () => window.scrollTo({ top: 0, behavior: 'smooth' })
    },

    // Eğlence
    {
      id: 'fun-game',
      category: 'Eğlence',
      title: 'Sıkıldıysan Oyna',
      desc: '3’lü şeker eşleştirme mini oyununu başlat',
      icon: 'gamepad-2',
      keys: ['O'],
      keywords: ['oyun', 'şeker', 'candy', 'match', 'sıkıldım', 'sıkıldıysan', 'eğlen', 'mini oyun', 'play', 'game'],
      run: () => openCandyGame()
    },
    {
      id: 'fun-ai',
      category: 'Eğlence',
      title: 'Gülsüm AI Asistanını Aç',
      desc: 'Site ve Gülsüm hakkında anında soru sor',
      icon: 'sparkles',
      keys: ['A'],
      keywords: ['ai', 'asistan', 'sohbet', 'chat', 'yapay zeka', 'soru', 'bot', 'gülsüm ai', 'yardım'],
      run: () => openChatWindow()
    },
    {
      id: 'fun-quote',
      category: 'Eğlence',
      title: 'Rastgele Motivasyon Sözü Göster',
      desc: 'Günü güzelleştiren kısa bir ilham notu',
      icon: 'quote',
      keys: ['M'],
      keywords: ['motivasyon', 'söz', 'ilham', 'quote', 'alıntı', 'rastgele', 'moral', 'güzel söz'],
      run: () => showRandomQuote()
    },
    {
      id: 'fun-hacker',
      category: 'Eğlence',
      title: hackerOn ? 'Gizli Hacker Modunu Kapat' : 'Gizli Hacker Modunu Aç',
      desc: hackerOn ? 'Standart mor-lacivert tasarıma geri dön' : 'Fosfor yeşil terminal CRT görünümünü dene',
      icon: 'terminal',
      keys: ['H'],
      keywords: ['hacker', 'matrix', 'terminal', 'gizli', 'kod', 'yeşil', 'crt', 'cyber', 'siber', 'easter egg'],
      run: () => toggleHackerMode()
    },

    // Sosyal Medya
    {
      id: 'soc-github',
      category: 'Sosyal Medya',
      title: 'GitHub Profilimi Aç',
      desc: 'github.com/glsmsanlli (yeni sekmede)',
      icon: 'github',
      keys: ['S', 'G'],
      keywords: ['github', 'repo', 'kod', 'git', 'glsmsanlli', 'profil', 'açık kaynak'],
      run: () => window.open('https://github.com/glsmsanlli', '_blank', 'noopener,noreferrer')
    },
    {
      id: 'soc-instagram',
      category: 'Sosyal Medya',
      title: 'Instagram Profilimi Aç',
      desc: '@glsmsanlli (yeni sekmede)',
      icon: 'instagram',
      keys: ['S', 'I'],
      keywords: ['instagram', 'insta', 'ig', 'sosyal', 'fotoğraf', 'glsmsanlli', 'takip'],
      run: () => window.open('https://www.instagram.com/glsmsanlli', '_blank', 'noopener,noreferrer')
    },
    {
      id: 'soc-email',
      category: 'Sosyal Medya',
      title: 'E-posta Gönder',
      desc: 'sanligulsumm1@gmail.com',
      icon: 'send',
      keys: ['S', 'E'],
      keywords: ['e-posta', 'eposta', 'email', 'mail', 'gmail', 'sanligulsumm1', 'gönder', 'mesaj'],
      run: () => { window.location.href = 'mailto:sanligulsumm1@gmail.com'; }
    }
  ];
}

function cmdScoreItem(item, normQuery) {
  if (!normQuery) return 1;
  const titleN = cmdNormalizeTr(item.title);
  const descN = cmdNormalizeTr(item.desc);
  const catN = cmdNormalizeTr(item.category);
  const kwN = (item.keywords || []).map(cmdNormalizeTr);

  if (titleN === normQuery) return 120;
  if (titleN.startsWith(normQuery)) return 95;
  if (kwN.some((k) => k === normQuery)) return 90;
  if (kwN.some((k) => k.startsWith(normQuery))) return 75;
  if (titleN.includes(normQuery)) return 65;
  if (kwN.some((k) => k.includes(normQuery))) return 55;
  if (descN.includes(normQuery) || catN.includes(normQuery)) return 35;

  // Çok kelimeli arama desteği ("koyu tema", "projelerim git" vb.)
  const tokens = normQuery.split(/\s+/).filter(Boolean);
  if (tokens.length > 1) {
    const haystack = [titleN, descN, catN].concat(kwN).join(' ');
    if (tokens.every((t) => haystack.includes(t))) return 45;
  }
  return 0;
}

function renderCommandList(query) {
  const listEl = document.getElementById('cmd-listbox');
  const countEl = document.getElementById('cmd-result-count');
  const liveEl = document.getElementById('cmd-live-region');
  const inputEl = document.getElementById('cmd-input');
  if (!listEl) return;

  const registry = getCommandRegistry();
  const byId = {};
  registry.forEach((c) => { byId[c.id] = c; });

  const normQuery = cmdNormalizeTr(query);
  const sections = [];

  if (!normQuery) {
    const recentIds = cmdLoadRecent();
    const recentItems = recentIds.map((id) => byId[id]).filter(Boolean);
    if (recentItems.length > 0) {
      sections.push({ label: 'Son Kullanılanlar', icon: 'clock', items: recentItems, isRecent: true });
    }
    const order = ['Navigasyon', 'Site İşlemleri', 'Eğlence', 'Sosyal Medya'];
    order.forEach((cat) => {
      const items = registry.filter((c) => c.category === cat);
      if (items.length > 0) sections.push({ label: cat, items });
    });
  } else {
    const scored = registry
      .map((item) => ({ item, score: cmdScoreItem(item, normQuery) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score);

    const order = ['Navigasyon', 'Site İşlemleri', 'Eğlence', 'Sosyal Medya'];
    order.forEach((cat) => {
      const items = scored.filter((x) => x.item.category === cat).map((x) => x.item);
      if (items.length > 0) sections.push({ label: cat, items });
    });
  }

  cmdFlatItems = [];
  if (sections.length === 0) {
    listEl.innerHTML = `
      <div class="cmd-empty" role="status">
        <div class="cmd-empty-icon">${cmdIconSvg('inbox')}</div>
        <div class="cmd-empty-title">Aradığın komut bulunamadı.</div>
        <div class="cmd-empty-hint">Örnek: “projeler”, “çalışmalarım”, “tema”, “oyun”, “ai”</div>
      </div>`;
    if (countEl) countEl.textContent = '0 komut';
    if (liveEl) liveEl.textContent = 'Aradığın komut bulunamadı.';
    if (inputEl) inputEl.removeAttribute('aria-activedescendant');
    cmdActiveIndex = 0;
    return;
  }

  let html = '';
  let idx = 0;
  sections.forEach((sec) => {
    html += `<div class="cmd-group-label" role="presentation">${sec.icon ? cmdIconSvg(sec.icon, 'w-3 h-3') : ''}<span>${sec.label}</span></div>`;
    sec.items.forEach((item) => {
      const optId = 'cmd-opt-' + idx;
      const shortcutHtml = (item.keys || [])
        .map((k) => `<kbd class="cmd-kbd">${k}</kbd>`)
        .join('');
      html += `
        <button type="button" id="${optId}" class="cmd-item" role="option" aria-selected="false" data-cmd-idx="${idx}">
          <span class="cmd-item-icon">${cmdIconSvg(item.icon)}</span>
          <span class="cmd-item-text">
            <span class="cmd-item-title">${item.title}</span>
            <span class="cmd-item-desc">${item.desc}</span>
          </span>
          ${shortcutHtml ? `<span class="cmd-item-shortcuts" aria-hidden="true">${shortcutHtml}</span>` : ''}
        </button>`;
      cmdFlatItems.push(item);
      idx++;
    });
  });

  listEl.innerHTML = html;
  cmdActiveIndex = 0;
  updateActiveCommandOption(false);

  const uniqueCount = normQuery ? cmdFlatItems.length : registry.length;
  if (countEl) countEl.textContent = `${uniqueCount} komut`;
  if (liveEl) liveEl.textContent = `${cmdFlatItems.length} sonuç listelendi.`;
}

function updateActiveCommandOption(scrollIntoView) {
  const listEl = document.getElementById('cmd-listbox');
  const inputEl = document.getElementById('cmd-input');
  if (!listEl || cmdFlatItems.length === 0) return;

  if (cmdActiveIndex < 0) cmdActiveIndex = cmdFlatItems.length - 1;
  if (cmdActiveIndex >= cmdFlatItems.length) cmdActiveIndex = 0;

  const buttons = listEl.querySelectorAll('.cmd-item');
  buttons.forEach((btn, i) => {
    const active = i === cmdActiveIndex;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
    if (active && scrollIntoView) {
      btn.scrollIntoView({ block: 'nearest' });
    }
  });
  if (inputEl) {
    inputEl.setAttribute('aria-activedescendant', 'cmd-opt-' + cmdActiveIndex);
  }
}

function executeCommandAt(index) {
  const item = cmdFlatItems[index];
  if (!item) return;
  cmdSaveRecent(item.id);
  closeCommandCenter(false);
  try {
    item.run();
  } catch (err) {
    console.warn('Komut çalıştırılamadı:', err);
  }
}

function isCommandCenterOpen() {
  return cmdIsOpen;
}

function openCommandCenter() {
  if (!cmdInitialized) initCommandCenter();
  const overlay = document.getElementById('cmd-overlay');
  const input = document.getElementById('cmd-input');
  if (!overlay || !input) return;

  if (!cmdIsOpen) {
    cmdLastFocusEl = document.activeElement;
    cmdIsOpen = true;
    input.value = '';
    renderCommandList('');
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  setTimeout(() => {
    input.focus();
    input.select();
  }, 20);
}

function closeCommandCenter(restoreFocus) {
  const overlay = document.getElementById('cmd-overlay');
  if (!overlay || !cmdIsOpen) return;
  cmdIsOpen = false;
  overlay.classList.remove('is-open');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (restoreFocus !== false && cmdLastFocusEl && typeof cmdLastFocusEl.focus === 'function') {
    try { cmdLastFocusEl.focus(); } catch (e) {}
  }
  cmdLastFocusEl = null;
}

function toggleCommandCenter() {
  if (cmdIsOpen) closeCommandCenter(true);
  else openCommandCenter();
}

function initCommandCenter() {
  if (cmdInitialized) return;
  cmdInitialized = true;

  // Oturum içinde Hacker Modu aktifse sayfalar arası koru
  try {
    if (sessionStorage.getItem(CMD_HACKER_KEY) === '1') {
      document.documentElement.classList.add('hacker-mode');
    }
  } catch (e) {}

  // Mac cihazlarda tetikleyici kısayol etiketini ⌘K yap
  const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || '');
  const kbdBadge = document.querySelector('#cmd-trigger-btn .cmd-trigger-kbd');
  if (kbdBadge && isMac) kbdBadge.textContent = '⌘K';
  const trigBtn = document.getElementById('cmd-trigger-btn');
  if (trigBtn && isMac) trigBtn.setAttribute('title', 'Komut Merkezi (⌘K)');

  // Command Center overlay DOM (tüm sayfalarda ortak)
  if (!document.getElementById('cmd-overlay')) {
    const wrap = document.createElement('div');
    wrap.innerHTML = `
      <div id="cmd-overlay" class="cmd-overlay" aria-hidden="true">
        <div class="cmd-dialog" role="dialog" aria-modal="true" aria-label="Komut Merkezi">
          <div class="cmd-header">
            ${cmdIconSvg('search', 'cmd-search-icon')}
            <input
              id="cmd-input"
              class="cmd-input"
              type="text"
              role="combobox"
              aria-expanded="true"
              aria-controls="cmd-listbox"
              aria-autocomplete="list"
              aria-label="Komut ara"
              autocomplete="off"
              autocorrect="off"
              spellcheck="false"
              placeholder="Komut veya bölüm ara… (ör. projeler, tema, oyun, ai)"
            />
            <button type="button" id="cmd-close-btn" class="cmd-close-btn" aria-label="Komut Merkezini kapat">ESC</button>
          </div>
          <div id="cmd-listbox" class="cmd-body" role="listbox" aria-label="Komut listesi"></div>
          <div id="cmd-live-region" class="cmd-sr-only" aria-live="polite"></div>
          <div class="cmd-footer">
            <span class="cmd-footer-hints">↑↓ Gezin · ↵ Seç · ESC Kapat</span>
            <span id="cmd-result-count" class="cmd-footer-count"></span>
          </div>
        </div>
      </div>
      <div id="cmd-toast" class="cmd-toast" role="status" aria-live="polite">
        <span class="cmd-toast-ico"></span>
        <div class="cmd-toast-content">
          <div class="cmd-toast-title"></div>
          <div class="cmd-toast-text"></div>
          <div class="cmd-toast-author"></div>
        </div>
        <div class="cmd-toast-actions">
          <button type="button" class="cmd-toast-btn" data-toast-next title="Başka bir söz göster" aria-label="Başka bir söz göster">↻</button>
          <button type="button" class="cmd-toast-btn" data-toast-close title="Kapat" aria-label="Bildirimi kapat">✕</button>
        </div>
      </div>`;
    while (wrap.firstElementChild) {
      document.body.appendChild(wrap.firstElementChild);
    }
  }

  const overlay = document.getElementById('cmd-overlay');
  const input = document.getElementById('cmd-input');
  const listEl = document.getElementById('cmd-listbox');
  const closeBtn = document.getElementById('cmd-close-btn');
  const toastEl = document.getElementById('cmd-toast');

  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeCommandCenter(true);
    });
  }
  if (closeBtn) {
    closeBtn.addEventListener('click', () => closeCommandCenter(true));
  }
  if (input) {
    input.addEventListener('input', () => renderCommandList(input.value));
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (cmdFlatItems.length === 0) return;
        cmdActiveIndex = (cmdActiveIndex + 1) % cmdFlatItems.length;
        updateActiveCommandOption(true);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (cmdFlatItems.length === 0) return;
        cmdActiveIndex = (cmdActiveIndex - 1 + cmdFlatItems.length) % cmdFlatItems.length;
        updateActiveCommandOption(true);
      } else if (e.key === 'Home') {
        e.preventDefault();
        cmdActiveIndex = 0;
        updateActiveCommandOption(true);
      } else if (e.key === 'End') {
        e.preventDefault();
        cmdActiveIndex = Math.max(0, cmdFlatItems.length - 1);
        updateActiveCommandOption(true);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        executeCommandAt(cmdActiveIndex);
      } else if (e.key === 'Tab') {
        // Odak panel içinde kalsın
        e.preventDefault();
        if (document.activeElement === input && closeBtn) closeBtn.focus();
        else input.focus();
      }
    });
  }
  if (listEl) {
    listEl.addEventListener('mousemove', (e) => {
      const btn = e.target.closest('.cmd-item');
      if (!btn) return;
      const idx = Number(btn.getAttribute('data-cmd-idx'));
      if (!Number.isNaN(idx) && idx !== cmdActiveIndex) {
        cmdActiveIndex = idx;
        updateActiveCommandOption(false);
      }
    });
    listEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.cmd-item');
      if (!btn) return;
      const idx = Number(btn.getAttribute('data-cmd-idx'));
      if (!Number.isNaN(idx)) executeCommandAt(idx);
    });
  }
  if (toastEl) {
    const nextBtn = toastEl.querySelector('[data-toast-next]');
    const dismissBtn = toastEl.querySelector('[data-toast-close]');
    if (nextBtn) nextBtn.addEventListener('click', () => { if (toastEl._onNext) toastEl._onNext(); });
    if (dismissBtn) dismissBtn.addEventListener('click', hideCmdToast);
  }

  // Global klavye kısayolları: Ctrl+K / Cmd+K, ESC ve tekil/ikili kısayol tuşları
  document.addEventListener('keydown', (e) => {
    const keyLower = (e.key || '').toLowerCase();

    // CTRL + K veya CMD + K her yerde öncelikli çalışsın
    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && keyLower === 'k') {
      e.preventDefault();
      e.stopPropagation();
      toggleCommandCenter();
      return;
    }

    // Panel açıkken ESC kapatır
    if (cmdIsOpen && e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      closeCommandCenter(true);
      return;
    }

    if (cmdIsOpen || e.ctrlKey || e.metaKey || e.altKey) return;

    // Form alanı veya modal açıksa tekil kısayolları devre dışı bırak
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' ||
      (document.activeElement && document.activeElement.isContentEditable);
    if (isTyping || isAdminOpen()) return;
    const candyModal = document.getElementById('candy-game-modal');
    if (candyModal && candyModal.style.display !== 'none' && !candyModal.classList.contains('hidden')) return;

    // İkili kısayollar (ör. G + P, T + D, S + G)
    if (cmdChordKey) {
      const chord = cmdChordKey + ' ' + keyLower;
      clearTimeout(cmdChordTimer);
      cmdChordKey = null;
      const chordMap = {
        'g h': 'nav-home',
        'g a': 'nav-about',
        'g y': 'nav-skills',
        'g p': 'nav-projects',
        'g f': 'nav-gallery',
        'g e': 'nav-education',
        'g i': 'nav-contact',
        't d': 'act-dark',
        't l': 'act-light',
        's g': 'soc-github',
        's i': 'soc-instagram',
        's e': 'soc-email'
      };
      if (chordMap[chord]) {
        e.preventDefault();
        const found = getCommandRegistry().find((c) => c.id === chordMap[chord]);
        if (found) {
          cmdSaveRecent(found.id);
          found.run();
        }
        return;
      }
    }

    if (keyLower === 'g' || keyLower === 's') {
      cmdChordKey = keyLower;
      cmdChordTimer = setTimeout(() => { cmdChordKey = null; }, 900);
      return;
    }
    if (keyLower === 't') {
      // T tek başına basılırsa hemen bekleyip D/L gelmezse tema değiştirir
      cmdChordKey = 't';
      cmdChordTimer = setTimeout(() => {
        if (cmdChordKey === 't') {
          cmdChordKey = null;
          const found = getCommandRegistry().find((c) => c.id === 'act-toggle-theme');
          if (found) { cmdSaveRecent(found.id); found.run(); }
        }
      }, 320);
      return;
    }

    const singleMap = {
      o: 'fun-game',
      a: 'fun-ai',
      m: 'fun-quote',
      h: 'fun-hacker',
      r: 'act-reload'
    };
    if (singleMap[keyLower]) {
      e.preventDefault();
      const found = getCommandRegistry().find((c) => c.id === singleMap[keyLower]);
      if (found) {
        cmdSaveRecent(found.id);
        found.run();
      }
    }
  }, true);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPortfolioApp);
} else {
  initPortfolioApp();
}