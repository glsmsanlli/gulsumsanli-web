/* ==========================================================================
   GÜLSÜM ŞANLI — MERKEZİ CMS & GALERİ SENKRONİZASYONU (site-cms.js)
   Supabase'ten güncel profil, projeler, galeri, oyunlar ve bakım modunu çeker.
   Hiçbir statik içerik bozulmaz; tablo henüz kurulmadıysa varsayılan HTML kalır.
   ========================================================================== */

(function () {
  'use strict';

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function getClient() {
    if (typeof sb !== 'undefined' && sb) return sb;
    if (window.supabase && typeof BACKEND !== 'undefined') {
      return window.supabase.createClient(BACKEND.supabaseUrl, BACKEND.supabaseKey);
    }
    return null;
  }

  async function hydrateSite() {
    const client = getClient();
    const isGalleryPage = document.body.dataset.page === 'galeri';
    if (!client) {
      if (isGalleryPage) renderGalleryEmpty('Supabase bağlantısı kurulamadı.');
      return;
    }

    let isAdminSession = false;
    try {
      const sRes = await client.auth.getSession();
      if (sRes.data && sRes.data.session) {
        const chk = await client.from('admin_users').select('user_id').eq('user_id', sRes.data.session.user.id).maybeSingle();
        isAdminSession = Boolean(chk.data);
      }
    } catch (e) {}

    // 1. Site Content (Profil, Hero, Projeler, Yetenekler, İletişim, Ayarlar)
    try {
      const { data, error } = await client.from('site_content').select('key, data');
      if (!error && Array.isArray(data)) {
        const map = {};
        data.forEach((r) => { map[r.key] = r.data; });
        applySettings(map.settings, isAdminSession);
        applyProfileAndHero(map.profile, map.hero, map.contact);
        applyProjects(map.projects);
        applySkills(map.skills);
      }
    } catch (e) {}

    // 2. Oyun Görünürlüğü (Şeker Patlatma + yeni oyunlar)
    try {
      const { data, error } = await client.from('games').select('*').order('sort_order', { ascending: true });
      if (!error && Array.isArray(data)) applyGames(data);
    } catch (e) {}

    // 3. Dinamik Fotoğraf Galerisi
    if (isGalleryPage) {
      try {
        const { data, error } = await client.from('gallery_photos')
          .select('*')
          .order('featured', { ascending: false })
          .order('sort_order', { ascending: true })
          .order('created_at', { ascending: false });
        if (error) throw error;
        initPublicGallery(data || []);
      } catch (err) {
        renderGalleryEmpty('Galeri henüz kurulmadı veya fotoğraflara erişilemiyor.');
      }
    }
  }

  function applySettings(settings, isAdmin) {
    if (!settings) return;
    if (settings.defaultTheme && !localStorage.getItem('siteTheme')) {
      if (typeof applyTheme === 'function') applyTheme(settings.defaultTheme !== 'light');
    }
    if (settings.maintenanceMode && !isAdmin) {
      const ov = document.createElement('div');
      ov.id = 'maintenance-overlay';
      ov.innerHTML = `
        <div class="glass-card" style="max-width:460px;padding:34px 28px;text-align:center;">
          <div style="font-size:2.4rem;margin-bottom:10px;">🛠️</div>
          <h2 style="font-size:1.4rem;font-weight:800;margin:0 0 10px;">Bakım Modu</h2>
          <p style="font-size:.9rem;line-height:1.6;opacity:.85;margin:0 0 18px;">${esc(settings.maintenanceMessage || 'Sitemiz şu anda güncelleniyor. Çok yakında tekrar yayındayız!')}</p>
          <a href="admin.html" class="cta-secondary" style="font-size:.78rem;padding:8px 16px;">Yönetici Girişi</a>
        </div>`;
      document.body.appendChild(ov);
    }
  }

  function applyProfileAndHero(profile, hero, contact) {
    const p = profile || {};
    const h = hero || {};
    const c = contact || {};

    // Profil fotoğrafı
    if (p.avatarUrl) {
      const img = document.getElementById('profile-img');
      if (img) img.src = p.avatarUrl;
    }

    // Kapak görseli (Hero kartında zarif arka kapak olarak görünür)
    if (p.coverUrl) {
      const card = document.querySelector('.profile-showcase-card');
      if (card && !card.querySelector('.profile-cover-bg')) {
        const cov = document.createElement('div');
        cov.className = 'profile-cover-bg';
        cov.style.backgroundImage = `url("${p.coverUrl.replace(/"/g, '%22')}")`;
        card.prepend(cov);
      }
    }

    // İsim & Hero metinleri
    const fullName = h.headline || p.fullName;
    if (fullName) {
      const heroH2 = document.querySelector('#hero h2');
      if (heroH2) heroH2.textContent = fullName;
      const navH1 = document.querySelector('#main-nav .nav-brand-text h1');
      if (navH1) navH1.textContent = fullName;
      const footName = document.getElementById('footer-owner-name');
      if (footName) footName.textContent = fullName;
    }
    const badge = h.badge || p.badge;
    if (badge) {
      const bEl = document.querySelector('.hero-badge span:last-child');
      if (bEl) bEl.textContent = badge;
    }
    const sub = h.subheadline || p.subtitle;
    if (sub) {
      const sEl = document.querySelector('#hero .hero-copy p.text-lg');
      if (sEl) sEl.textContent = sub;
    }
    const intro = h.introText || p.shortIntro;
    if (intro) {
      const iEl = document.querySelector('#hero .hero-copy > p.text-sm');
      if (iEl) iEl.textContent = intro;
    }
    if (p.nowStatus) {
      const nEl = document.querySelector('.now-status-pill p');
      if (nEl) nEl.textContent = p.nowStatus;
    }

    // Hakkımda biyografi
    if (p.bio && document.body.dataset.page === 'hakkimda') {
      const bioP = document.querySelector('#hakkimda .about-two-col .space-y-4 p');
      if (bioP) bioP.textContent = p.bio;
    }

    // Eğitim zaman çizelgesi
    if (Array.isArray(p.education) && p.education.length && document.querySelector('.timeline-list')) {
      document.querySelector('.timeline-list').innerHTML = p.education.map((e) => `
        <article class="timeline-item">
          <span class="timeline-dot" aria-hidden="true"></span>
          <div class="flex flex-wrap items-center justify-between gap-2 mb-1">
            <span class="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-purple-600/15 text-[#7e22ce] dark:text-[#d8b4fe] border border-purple-500/30">${esc(e.period)}</span>
            <span class="text-xs font-semibold text-[#4b3869] dark:text-[#cbbbe6]">${esc(e.level)}</span>
          </div>
          <h4 class="text-base font-bold text-[#140c24] dark:text-[#f8f5ff]">${esc(e.school)}</h4>
          <p class="text-xs font-semibold text-[#7e22ce] dark:text-[#d8b4fe] mt-0.5">${esc(e.program)}</p>
          <p class="text-xs leading-relaxed text-[#4b3869] dark:text-[#cbbbe6] mt-1.5">${esc(e.details)}</p>
        </article>`).join('');
    }

    // Sosyal medya & e-posta bağlantıları
    const gh = c.github || p.github;
    const ig = c.instagram || p.instagram;
    const em = c.email || p.email;
    if (gh) document.querySelectorAll('a[href*="github.com/glsmsanlli"]').forEach((a) => { a.href = gh; });
    if (ig) document.querySelectorAll('a[href*="instagram.com/glsmsanlli"]').forEach((a) => { a.href = ig; });
    if (em) document.querySelectorAll('a[href^="mailto:"]').forEach((a) => { a.href = 'mailto:' + em; a.textContent = a.textContent.includes('@') ? em : a.textContent; });
  }

  function applyProjects(projects) {
    if (!Array.isArray(projects) || !projects.length) return;
    const grid = document.querySelector('#projeler .projects-grid');
    if (!grid) return;
    const cardsHtml = projects.map((p) => `
      <article class="glass-card tilt-card project-card" data-category="${esc((p.category || 'web').toLowerCase())}">
        <div class="flex items-center justify-between gap-2 mb-2">
          <span class="text-[11px] font-mono font-bold uppercase tracking-wider text-[#7e22ce] dark:text-[#d8b4fe]">${esc(p.category || 'Proje')}</span>
          <span class="text-xs font-mono text-[#4b3869] dark:text-[#cbbbe6]">${esc(p.tag || '')}</span>
        </div>
        <h3 class="text-xl font-bold text-[#140c24] dark:text-[#f8f5ff] mb-2">${esc(p.title)}</h3>
        <p class="text-xs sm:text-sm leading-relaxed text-[#4b3869] dark:text-[#cbbbe6] mb-4 flex-1">${esc(p.description || '')}</p>
        <div class="flex flex-wrap gap-1.5 mb-5">
          ${(p.tech || []).map((t) => `<span class="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-purple-500/10 border border-purple-400/30 text-[#140c24] dark:text-[#f8f5ff]">${esc(t)}</span>`).join('')}
        </div>
        ${p.url ? `<div class="pt-4 border-t border-purple-500/20"><a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" class="text-xs font-bold text-[#7e22ce] dark:text-[#d8b4fe] hover:underline">İncele →</a></div>` : ''}
      </article>`).join('');
    grid.innerHTML = cardsHtml;
    if (typeof initTiltCards === 'function') initTiltCards();
    if (typeof initProjectFilters === 'function') initProjectFilters();
  }

  function applySkills(skills) {
    if (!skills || !document.querySelector('#teknolojiler .tech-categories-grid')) return;
    const grids = document.querySelectorAll('#teknolojiler .tech-chip-grid');
    const sets = [skills.frontend, skills.backend, skills.tools];
    grids.forEach((el, i) => {
      if (Array.isArray(sets[i]) && sets[i].length) {
        el.innerHTML = sets[i].map((t) => `<span class="tech-chip"><span class="tech-chip-dot" aria-hidden="true"></span><span>${esc(t)}</span></span>`).join('');
      }
    });
  }

  function applyGames(games) {
    const match3 = games.find((g) => g.kind === 'builtin-match3');
    if (match3 && (!match3.is_active || !match3.is_visible)) {
      document.querySelectorAll('button[onclick*="openCandyGame"]').forEach((b) => { b.style.display = 'none'; });
    }
    const showcase = document.getElementById('oyunlar-vitrin');
    const grid = document.getElementById('dynamic-games-grid');
    if (showcase && grid) {
      const visible = games.filter((g) => g.is_active && g.is_visible);
      if (visible.length) {
        showcase.classList.remove('hidden');
        grid.innerHTML = visible.map((g) => `
          <article class="glass-card tilt-card project-card">
            ${g.cover_url ? `<img src="${esc(g.cover_url)}" alt="${esc(g.name)}" style="width:100%;height:152px;object-fit:cover;border-radius:14px;margin-bottom:14px;">` : ''}
            <h3 class="text-lg font-bold text-[#140c24] dark:text-[#f8f5ff] mb-2">${esc(g.name)}</h3>
            <p class="text-xs sm:text-sm text-[#4b3869] dark:text-[#cbbbe6] mb-4 flex-1">${esc(g.description || '')}</p>
            ${g.kind === 'builtin-match3'
              ? '<button type="button" onclick="openCandyGame()" class="cta-primary" style="width:fit-content;">Oyna →</button>'
              : g.target_url ? `<a href="${esc(g.target_url)}" target="_blank" rel="noopener noreferrer" class="cta-primary" style="width:fit-content;">Oyna ↗</a>` : ''}
          </article>`).join('');
      }
    }
  }

  // ---------------- Public Galeri & Lightbox ----------------
  let galPhotos = [];
  let lbFiltered = [];
  let lbIdx = 0;

  function renderGalleryEmpty(msg) {
    const grid = document.getElementById('dynamic-gallery-grid');
    if (grid) {
      grid.innerHTML = `<div class="glass-card p-10 text-center" style="grid-column:1/-1;">
        <div style="font-size:2rem;margin-bottom:8px;">🖼️</div>
        <p class="text-sm text-[#4b3869] dark:text-[#cbbbe6]">${esc(msg || 'Galeride henüz fotoğraf bulunmuyor. Admin panelinden fotoğraf yükleyebilirsin.')}</p>
      </div>`;
    }
  }

  function initPublicGallery(photos) {
    galPhotos = photos;
    if (!photos.length) { renderGalleryEmpty(); return; }

    const cats = ['all'];
    photos.forEach((p) => { const c = p.category || 'Genel'; if (!cats.includes(c)) cats.push(c); });
    const pills = document.getElementById('gallery-filter-pills');
    if (pills) {
      pills.innerHTML = cats.map((c) => `<button type="button" class="filter-btn${c === 'all' ? ' active' : ''}" data-gal-filter="${esc(c)}">${c === 'all' ? 'Tümü' : esc(c)}</button>`).join('');
      pills.querySelectorAll('button').forEach((b) => {
        b.addEventListener('click', () => {
          pills.querySelectorAll('button').forEach((x) => x.classList.toggle('active', x === b));
          renderGalleryGrid(b.dataset.galFilter);
        });
      });
    }
    bindLightbox();
    renderGalleryGrid('all');
  }

  function renderGalleryGrid(filter) {
    const grid = document.getElementById('dynamic-gallery-grid');
    if (!grid) return;
    lbFiltered = filter === 'all' ? galPhotos : galPhotos.filter((p) => (p.category || 'Genel') === filter);
    grid.innerHTML = lbFiltered.map((p, i) => `
      <article class="glass-card gallery-item-card" data-lb-idx="${i}" tabindex="0" role="button" aria-label="${esc(p.title || 'Fotoğrafı büyüt')}">
        <div class="gallery-item-media">
          <img src="${esc(p.image_url)}" alt="${esc(p.title || 'Galeri fotoğrafı')}" loading="lazy">
          ${p.featured ? '<span class="gallery-featured-badge">★ Öne Çıkan</span>' : ''}
        </div>
        <div class="gallery-item-info">
          <span class="gallery-item-cat">${esc(p.category || 'Genel')}</span>
          ${p.title ? `<h3>${esc(p.title)}</h3>` : ''}
          ${p.description ? `<p>${esc(p.description)}</p>` : ''}
        </div>
      </article>`).join('');
    grid.querySelectorAll('.gallery-item-card').forEach((card) => {
      const open = () => openLightbox(Number(card.dataset.lbIdx));
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });
  }

  function openLightbox(idx) {
    const lb = document.getElementById('gallery-lightbox');
    if (!lb || !lbFiltered.length) return;
    lbIdx = (idx + lbFiltered.length) % lbFiltered.length;
    const p = lbFiltered[lbIdx];
    document.getElementById('lb-img').src = p.image_url;
    document.getElementById('lb-img').alt = p.title || '';
    document.getElementById('lb-cat').textContent = p.category || 'Genel';
    document.getElementById('lb-title').textContent = p.title || '';
    document.getElementById('lb-desc').textContent = p.description || '';
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    const lb = document.getElementById('gallery-lightbox');
    if (!lb) return;
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  let lbBound = false;
  function bindLightbox() {
    if (lbBound) return; lbBound = true;
    const lb = document.getElementById('gallery-lightbox');
    if (!lb) return;
    document.getElementById('lb-close').addEventListener('click', closeLightbox);
    document.getElementById('lb-prev').addEventListener('click', () => openLightbox(lbIdx - 1));
    document.getElementById('lb-next').addEventListener('click', () => openLightbox(lbIdx + 1));
    lb.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });
    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') openLightbox(lbIdx - 1);
      if (e.key === 'ArrowRight') openLightbox(lbIdx + 1);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', hydrateSite);
  else hydrateSite();
})();
