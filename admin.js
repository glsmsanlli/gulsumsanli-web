/* ==========================================================================
   GÜLSÜM ŞANLI — MERKEZİ ADMİN DASHBOARD (admin.js)
   Supabase Auth + PostgreSQL RLS + Supabase Storage + Canvas Image Cropper
   ========================================================================== */

(function () {
  'use strict';

  const SUPABASE_URL = 'https://tqfosmfmorswwkpinbgo.supabase.co';
  const SUPABASE_KEY = 'sb_publishable_BI8RpbNf8xEBeTQWxKN92g_0s93y_pR';
  const MEDIA_BUCKET = 'site-media';

  let sb = null;
  try {
    if (window.supabase && typeof window.supabase.createClient === 'function') {
      sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
    }
  } catch (e) { console.warn('Supabase init error:', e); }

  const state = {
    user: null,
    isAdmin: false,
    profile: {},
    hero: {},
    skills: { frontend: [], backend: [], tools: [] },
    projects: [],
    contact: {},
    settings: { defaultTheme: 'dark', maintenanceMode: false, maintenanceMessage: '' },
    gallery: [],
    games: [],
    scores: [],
    audits: [],
    visitors: { total: '-', today: '-' }
  };

  const SECTION_META = {
    overview: ['Genel Bakış', 'İstatistikler, son yüklemeler ve hızlı işlemler'],
    profile:  ['Profil Yönetimi', 'Kişisel bilgiler, kapak ve kırpılabilir profil fotoğrafı'],
    gallery:  ['Fotoğraf Galerisi', 'Çoklu yükleme, kategori, öne çıkarma ve sıralama'],
    games:    ['Oyun Yönetimi', 'Aktif oyunlar, görünürlük ve Match-3 skor kayıtları'],
    content:  ['Site İçeriği', 'Ana sayfa, projeler, yetenekler, eğitim ve iletişim'],
    settings: ['Ayarlar', 'Tema, bakım modu, güvenlik ve şifre güncelleme']
  };

  // ---------------- Yardımcılar ----------------
  const $ = (id) => document.getElementById(id);
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function toast(msg, type) {
    const wrap = $('adm-toast-wrap');
    if (!wrap) return;
    const el = document.createElement('div');
    el.className = 'adm-toast' + (type === 'success' ? ' is-success' : type === 'error' ? ' is-error' : '');
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 220); }, 3800);
  }
  function splitCsv(str) {
    return String(str || '').split(',').map((s) => s.trim()).filter(Boolean);
  }
  function safeFileName(name) {
    return String(name || 'image').toLowerCase()
      .replace(/[^a-z0-9._-]+/g, '-').replace(/-+/g, '-').slice(0, 48);
  }
  function formatDateTr(iso) {
    try { return new Date(iso).toLocaleString('tr-TR', { dateStyle: 'short', timeStyle: 'short' }); }
    catch (e) { return ''; }
  }
  function slugify(str) {
    return String(str || 'oyun').toLocaleLowerCase('tr-TR')
      .replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u')
      .replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || ('oyun-' + Date.now());
  }

  function applyLocalTheme(dark) {
    document.documentElement.classList.toggle('dark', Boolean(dark));
    try { localStorage.setItem('siteTheme', dark ? 'dark' : 'light'); } catch (e) {}
  }
  function toggleLocalTheme() {
    applyLocalTheme(!document.documentElement.classList.contains('dark'));
  }

  // ---------------- Audit Log ----------------
  async function logAudit(section, action, summary) {
    if (!sb || !state.user) return;
    try {
      await sb.from('audit_logs').insert({ admin_id: state.user.id, section, action, summary });
    } catch (e) {}
  }

  // ---------------- Supabase Storage Helpers ----------------
  async function uploadToStorage(folder, blob, filename) {
    if (!sb) throw new Error('Supabase bağlantısı yok.');
    const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 7)}-${safeFileName(filename)}`;
    const { error } = await sb.storage.from(MEDIA_BUCKET).upload(path, blob, {
      cacheControl: '3600',
      upsert: false,
      contentType: blob.type || 'image/webp'
    });
    if (error) throw error;
    const { data } = sb.storage.from(MEDIA_BUCKET).getPublicUrl(path);
    return { path, url: data.publicUrl };
  }

  async function removeFromStorage(path) {
    if (!sb || !path) return;
    try { await sb.storage.from(MEDIA_BUCKET).remove([path]); } catch (e) {}
  }

  // ---------------- Auth ----------------
  function showAuthError(msg) {
    const el = $('adm-auth-alert');
    if (!el) return;
    if (!msg) { el.classList.add('hidden'); el.textContent = ''; return; }
    el.textContent = msg;
    el.classList.remove('hidden');
  }

  function setLoggedInUI(loggedIn) {
    $('adm-auth-screen').classList.toggle('hidden', loggedIn);
    $('adm-shell').classList.toggle('hidden', !loggedIn);
    if (loggedIn && state.user) {
      $('adm-user-email').textContent = state.user.email || 'Admin';
    }
  }

  async function verifyAdminAccess(user) {
    if (!sb || !user) return false;
    const { data, error } = await sb.from('admin_users').select('user_id').eq('user_id', user.id).maybeSingle();
    if (error) {
      // Tablo henüz oluşturulmamışsa kullanıcıyı açıkça bilgilendir
      if (error.code === '42P01' || /relation .* does not exist/i.test(error.message || '')) {
        showSetupBanner('Supabase şeması henüz kurulmamış görünüyor. Lütfen supabase/schema.sql dosyasını SQL Editor içinde çalıştır ve admin_users tablosuna kullanıcı UUID değerini ekle.');
        return { ok: false, missingSchema: true };
      }
      throw error;
    }
    return { ok: Boolean(data), missingSchema: false };
  }

  function showSetupBanner(msg) {
    const el = $('adm-setup-banner');
    if (!el) return;
    if (!msg) { el.classList.add('hidden'); el.textContent = ''; return; }
    el.textContent = msg;
    el.classList.remove('hidden');
  }

  async function handleLogin(e) {
    e.preventDefault();
    if (!sb) { showAuthError('Supabase istemcisi yüklenemedi. İnternet bağlantını kontrol et.'); return; }
    showAuthError('');
    const btn = $('adm-login-btn');
    const email = $('adm-login-email').value.trim();
    const password = $('adm-login-password').value;
    btn.disabled = true; btn.textContent = 'Doğrulanıyor…';

    try {
      const { data, error } = await sb.auth.signInWithPassword({ email, password });
      if (error) throw error;
      const check = await verifyAdminAccess(data.user);
      if (check.missingSchema) {
        await sb.auth.signOut();
        showAuthError('Veritabanı kurulumu eksik: supabase/schema.sql dosyasını Supabase SQL Editor’de çalıştırıp admin_users tablosuna kendi UID değerini ekle.');
        return;
      }
      if (!check.ok) {
        await sb.auth.signOut();
        showAuthError('Bu hesabın yönetici yetkisi bulunmuyor (admin_users listesinde kayıtlı değil).');
        return;
      }
      state.user = data.user;
      state.isAdmin = true;
      $('adm-login-password').value = '';
      setLoggedInUI(true);
      toast('Hoş geldin! Yönetim paneli hazır.', 'success');
      await loadAllData();
    } catch (err) {
      showAuthError(err && err.message ? 'Giriş başarısız: ' + err.message : 'E-posta veya şifre hatalı.');
    } finally {
      btn.disabled = false; btn.textContent = 'Güvenli Giriş Yap';
    }
  }

  async function handleLogout() {
    if (sb) { try { await sb.auth.signOut(); } catch (e) {} }
    state.user = null;
    state.isAdmin = false;
    setLoggedInUI(false);
    toast('Güvenli çıkış yapıldı.', 'success');
  }

  // ---------------- Navigasyon ----------------
  function openSection(name) {
    document.querySelectorAll('.adm-nav-item').forEach((b) => b.classList.toggle('is-active', b.dataset.section === name));
    document.querySelectorAll('.adm-section').forEach((s) => s.classList.toggle('is-active', s.id === 'sec-' + name));
    const meta = SECTION_META[name] || ['Admin', ''];
    $('adm-page-title').textContent = meta[0];
    $('adm-page-sub').textContent = meta[1];
    closeMobileSidebar();
    if (name === 'games') loadScores();
  }
  function closeMobileSidebar() {
    $('adm-sidebar').classList.remove('is-open');
    $('adm-backdrop').classList.remove('is-open');
  }

  // ---------------- Veri Yükleme ----------------
  async function loadAllData() {
    if (!sb) return;
    const badge = $('adm-schema-status');
    try {
      const [contentRes, galRes, gamesRes, auditRes] = await Promise.all([
        sb.from('site_content').select('key, data'),
        sb.from('gallery_photos').select('*').order('featured', { ascending: false }).order('sort_order', { ascending: true }).order('created_at', { ascending: false }),
        sb.from('games').select('*').order('sort_order', { ascending: true }).order('created_at', { ascending: true }),
        sb.from('audit_logs').select('*').order('created_at', { ascending: false }).limit(12)
      ]);

      if (contentRes.error) throw contentRes.error;
      (contentRes.data || []).forEach((row) => {
        if (row.key === 'profile') state.profile = row.data || {};
        if (row.key === 'hero') state.hero = row.data || {};
        if (row.key === 'skills') state.skills = row.data || state.skills;
        if (row.key === 'projects') state.projects = Array.isArray(row.data) ? row.data : (row.data && row.data.items ? row.data.items : []);
        if (row.key === 'contact') state.contact = row.data || {};
        if (row.key === 'settings') state.settings = Object.assign(state.settings, row.data || {});
      });

      state.gallery = galRes.data || [];
      state.games = gamesRes.data || [];
      state.audits = auditRes.data || [];

      showSetupBanner('');
      if (badge) { badge.textContent = 'Supabase Bağlı'; badge.className = 'adm-badge adm-badge-green'; }
    } catch (err) {
      if (badge) { badge.textContent = 'Kurulum Gerekli'; badge.className = 'adm-badge adm-badge-red'; }
      showSetupBanner('Supabase tablolarına erişilemedi: ' + (err.message || err));
    }

    await Promise.all([loadVisitorStats(), loadScores()]);
    renderAll();
  }

  async function loadVisitorStats() {
    if (!sb) return;
    try {
      const start = new Date(); start.setHours(0, 0, 0, 0);
      const [t, d] = await Promise.all([
        sb.from('site_visits').select('id', { count: 'exact', head: true }),
        sb.from('site_visits').select('id', { count: 'exact', head: true }).gte('created_at', start.toISOString())
      ]);
      state.visitors.total = t.error ? '-' : String(t.count || 0);
      state.visitors.today = d.error ? '-' : String(d.count || 0);
    } catch (e) {
      state.visitors = { total: '-', today: '-' };
    }
    $('stat-visitors').textContent = `${state.visitors.total} / ${state.visitors.today}`;
  }

  async function loadScores() {
    const tbody = $('adm-scores-tbody');
    const summary = $('scores-summary');
    if (!sb || !tbody) return;
    try {
      const { data, error } = await sb.from('candy_scores').select('*').order('score', { ascending: false }).limit(200);
      if (error) throw error;
      state.scores = data || [];
      if (summary) summary.textContent = `Toplam ${state.scores.length} skor kaydı`;
      renderScores();
    } catch (err) {
      if (summary) summary.textContent = 'Skorlar alınamadı: ' + (err.message || '');
      tbody.innerHTML = '<tr><td colspan="5" class="muted">Skor tablosu yüklenemedi.</td></tr>';
    }
  }

  // ---------------- Render ----------------
  function renderAll() {
    renderOverview();
    renderProfileForm();
    renderGallery();
    renderGames();
    renderScores();
    renderCmsForms();
    renderSettingsForm();
  }

  function renderOverview() {
    $('stat-total-photos').textContent = String(state.gallery.length);
    $('stat-featured-photos').textContent = String(state.gallery.filter((p) => p.featured).length);
    $('stat-active-games').textContent = String(state.games.filter((g) => g.is_active && g.is_visible).length);
    $('stat-visitors').textContent = `${state.visitors.total} / ${state.visitors.today}`;

    const recentBox = $('overview-recent-photos');
    const recent = state.gallery.slice(0, 6);
    recentBox.innerHTML = recent.length
      ? recent.map((p) => `<div class="adm-photo-thumb" style="border-radius:12px;"><img src="${esc(p.image_url)}" alt="${esc(p.title)}" loading="lazy"></div>`).join('')
      : '<p class="muted" style="grid-column:1/-1;">Henüz galeri fotoğrafı yüklenmedi.</p>';

    const logBox = $('overview-audit-logs');
    logBox.innerHTML = state.audits.length
      ? state.audits.slice(0, 6).map((a) => `
          <div class="adm-row" style="padding:9px 12px; justify-content:space-between;">
            <div style="min-width:0; flex:1;">
              <span class="adm-badge" style="margin-right:6px;">${esc(a.section)}</span>
              <span style="font-size:.82rem; font-weight:600;">${esc(a.summary)}</span>
            </div>
            <span class="muted" style="font-size:.7rem;">${esc(formatDateTr(a.created_at))}</span>
          </div>`).join('')
      : '<p class="muted">Henüz düzenleme kaydı yok.</p>';
  }

  function renderProfileForm() {
    const p = state.profile || {};
    $('prof-avatar-preview').src = p.avatarUrl || 'gulsum-sanli.webp';
    const coverPrev = $('prof-cover-preview');
    if (p.coverUrl) { coverPrev.src = p.coverUrl; coverPrev.style.display = 'block'; }
    else { coverPrev.removeAttribute('src'); coverPrev.style.display = 'block'; }
    $('prof-name').value = p.fullName || 'Gülsüm ŞANLI';
    $('prof-subtitle').value = p.subtitle || '';
    $('prof-badge').value = p.badge || '';
    $('prof-now').value = p.nowStatus || '';
    $('prof-short-intro').value = p.shortIntro || '';
    $('prof-bio').value = p.bio || '';
    $('prof-techs').value = Array.isArray(p.learningTechs) ? p.learningTechs.join(', ') : (p.learningTechs || '');
    $('prof-github').value = p.github || 'https://github.com/glsmsanlli';
    $('prof-instagram').value = p.instagram || 'https://www.instagram.com/glsmsanlli';
    $('prof-email').value = p.email || 'sanligulsumm1@gmail.com';
  }

  const galleryUi = {
    search: '',
    category: 'all',
    editingId: null,
    pendingFile: null,
    previewObjectUrl: null,
    saving: false
  };

  function revokeEditPreviewUrl() {
    if (galleryUi.previewObjectUrl) {
      try { URL.revokeObjectURL(galleryUi.previewObjectUrl); } catch (e) {}
      galleryUi.previewObjectUrl = null;
    }
  }

  function formatFileSize(bytes) {
    if (!bytes) return '';
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  }

  function refreshGalleryCategoryOptions() {
    const cats = [];
    state.gallery.forEach((p) => {
      const c = (p.category || 'Genel').trim() || 'Genel';
      if (!cats.includes(c)) cats.push(c);
    });
    cats.sort((a, b) => a.localeCompare(b, 'tr'));

    const dl = $('gal-category-list');
    if (dl) {
      const defaults = ['Genel', 'Etkinlik', 'Kampüs', 'Projeler', 'Anılar'];
      const all = Array.from(new Set(defaults.concat(cats)));
      dl.innerHTML = all.map((c) => `<option value="${esc(c)}"></option>`).join('');
    }

    const sel = $('gal-filter-category');
    if (sel) {
      const prev = galleryUi.category;
      sel.innerHTML = '<option value="all">Tüm Kategoriler</option>' +
        cats.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
      if (prev !== 'all' && !cats.includes(prev)) galleryUi.category = 'all';
      sel.value = galleryUi.category;
    }
  }

  function getFilteredGallery() {
    const q = galleryUi.search.trim().toLocaleLowerCase('tr-TR');
    return state.gallery.filter((p) => {
      const cat = (p.category || 'Genel').trim() || 'Genel';
      if (galleryUi.category !== 'all' && cat !== galleryUi.category) return false;
      if (!q) return true;
      const hay = [p.title, p.description, cat].join(' ').toLocaleLowerCase('tr-TR');
      return hay.includes(q);
    });
  }

  function renderGallery() {
    const grid = $('adm-gallery-grid');
    if (!grid) return;
    refreshGalleryCategoryOptions();

    const featuredCount = state.gallery.filter((p) => p.featured).length;
    const isFiltering = Boolean(galleryUi.search.trim()) || galleryUi.category !== 'all';
    const items = getFilteredGallery();

    $('gal-count-badge').textContent = isFiltering
      ? `${items.length} / ${state.gallery.length} fotoğraf`
      : `${state.gallery.length} fotoğraf${featuredCount ? ' • ' + featuredCount + ' öne çıkan' : ''}`;

    if (!state.gallery.length) {
      grid.innerHTML = '<p class="muted" style="grid-column:1/-1; padding:18px 0; text-align:center;">Galeride henüz fotoğraf yok. Yukarıdaki alandan çoklu fotoğraf yükleyebilirsin.</p>';
      return;
    }
    if (!items.length) {
      grid.innerHTML = '<p class="muted" style="grid-column:1/-1; padding:18px 0; text-align:center;">Arama veya kategori filtresine uyan fotoğraf bulunamadı.</p>';
      return;
    }

    // Grup içi sıralama sınırlarını hesapla (öne çıkanlar ve normal fotoğraflar ayrı gruplardır)
    const featuredIds = state.gallery.filter((p) => p.featured).map((p) => p.id);
    const normalIds = state.gallery.filter((p) => !p.featured).map((p) => p.id);

    grid.innerHTML = items.map((p) => {
      const group = p.featured ? featuredIds : normalIds;
      const groupPos = group.indexOf(p.id);
      const globalPos = state.gallery.findIndex((x) => x.id === p.id);
      const canUp = !isFiltering && groupPos > 0;
      const canDown = !isFiltering && groupPos >= 0 && groupPos < group.length - 1;
      const titleText = (p.title || '').trim() || 'Başlıksız Fotoğraf';
      const descText = (p.description || '').trim();
      const catText = (p.category || 'Genel').trim() || 'Genel';

      return `
      <article class="adm-photo-card${p.featured ? ' is-featured' : ''}" data-photo-id="${esc(p.id)}">
        <div class="adm-photo-thumb">
          <img src="${esc(p.image_url)}" alt="${esc(titleText)}" loading="lazy">
          <div class="adm-photo-badges">
            <span class="adm-order-pill">#${globalPos + 1}</span>
            ${p.featured ? '<span class="adm-badge adm-badge-green" style="backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);">★ Öne Çıkan</span>' : ''}
          </div>
          <div class="adm-order-controls" aria-label="Sıralama kontrolleri">
            <button type="button" class="adm-order-btn" data-act="up" ${canUp ? '' : 'disabled'} title="${isFiltering ? 'Sıralama için filtreyi temizle' : 'Yukarı taşı'}" aria-label="Yukarı taşı">↑</button>
            <button type="button" class="adm-order-btn" data-act="down" ${canDown ? '' : 'disabled'} title="${isFiltering ? 'Sıralama için filtreyi temizle' : 'Aşağı taşı'}" aria-label="Aşağı taşı">↓</button>
          </div>
        </div>
        <div class="adm-photo-body">
          <div class="adm-photo-meta-row">
            <span class="adm-badge">${esc(catText)}</span>
            <span class="muted" style="font-size:.7rem;">${esc(formatDateTr(p.updated_at || p.created_at))}</span>
          </div>
          <h4 class="adm-photo-title" title="${esc(titleText)}">${esc(titleText)}</h4>
          <p class="adm-photo-desc${descText ? '' : ' is-empty'}">${descText ? esc(descText) : 'Açıklama eklenmemiş.'}</p>
          <div class="adm-photo-actions">
            <button type="button" class="adm-btn adm-btn-sm adm-btn-star${p.featured ? ' is-active' : ''}" data-act="feature" title="${p.featured ? 'Öne çıkarmayı kaldır' : 'Öne çıkar'}" aria-pressed="${p.featured ? 'true' : 'false'}">
              ${p.featured ? '★ Öne Çıkan' : '☆ Öne Çıkar'}
            </button>
            <button type="button" class="adm-btn adm-btn-sm adm-btn-primary adm-btn-edit" data-act="edit">Düzenle</button>
            <button type="button" class="adm-btn adm-btn-sm adm-btn-danger" data-act="delete" aria-label="Fotoğrafı sil">Sil</button>
          </div>
        </div>
      </article>`;
    }).join('');

    grid.querySelectorAll('.adm-photo-card').forEach((card) => {
      const id = card.getAttribute('data-photo-id');
      const photo = state.gallery.find((p) => String(p.id) === String(id));
      if (!photo) return;
      card.querySelector('[data-act="edit"]').addEventListener('click', () => openPhotoEditModal(photo));
      card.querySelector('[data-act="feature"]').addEventListener('click', (e) => togglePhotoFeatured(photo, e.currentTarget));
      card.querySelector('[data-act="delete"]').addEventListener('click', (e) => deletePhoto(photo, e.currentTarget));
      card.querySelector('[data-act="up"]').addEventListener('click', () => movePhoto(photo.id, -1));
      card.querySelector('[data-act="down"]').addEventListener('click', () => movePhoto(photo.id, 1));
    });
  }

  function showPhotoEditError(msg) {
    const el = $('photo-edit-error');
    if (!el) return;
    if (!msg) { el.classList.add('hidden'); el.textContent = ''; return; }
    el.textContent = msg;
    el.classList.remove('hidden');
  }

  function updateEditDescCount() {
    const ta = $('photo-edit-desc');
    const c = $('photo-edit-desc-count');
    if (ta && c) c.textContent = ta.value.length + ' karakter';
  }

  function setEditReplacementFile(file) {
    if (!file) return;
    if (!file.type || !file.type.startsWith('image/')) {
      showPhotoEditError('Lütfen geçerli bir görsel dosyası seç (JPG, PNG, WebP, GIF).');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      showPhotoEditError('Dosya boyutu 10 MB sınırını aşıyor.');
      return;
    }
    showPhotoEditError('');
    revokeEditPreviewUrl();
    galleryUi.pendingFile = file;
    galleryUi.previewObjectUrl = URL.createObjectURL(file);

    $('photo-edit-preview-img').src = galleryUi.previewObjectUrl;
    const badge = $('photo-edit-preview-badge');
    badge.textContent = 'Yeni önizleme hazır';
    badge.classList.add('is-new');
    $('photo-edit-new-name').textContent = `${file.name} (${formatFileSize(file.size)})`;
    $('photo-edit-new-meta').classList.remove('hidden');
  }

  function clearEditReplacementFile() {
    const photo = state.gallery.find((p) => String(p.id) === String(galleryUi.editingId));
    revokeEditPreviewUrl();
    galleryUi.pendingFile = null;
    $('photo-edit-file').value = '';
    $('photo-edit-preview-img').src = photo ? photo.image_url : '';
    const badge = $('photo-edit-preview-badge');
    badge.textContent = 'Mevcut fotoğraf';
    badge.classList.remove('is-new');
    $('photo-edit-new-meta').classList.add('hidden');
    showPhotoEditError('');
  }

  function openPhotoEditModal(photo) {
    if (!photo) return;
    revokeEditPreviewUrl();
    galleryUi.editingId = photo.id;
    galleryUi.pendingFile = null;
    galleryUi.saving = false;

    $('photo-edit-file').value = '';
    $('photo-edit-preview-img').src = photo.image_url;
    const badge = $('photo-edit-preview-badge');
    badge.textContent = 'Mevcut fotoğraf';
    badge.classList.remove('is-new');
    $('photo-edit-new-meta').classList.add('hidden');

    $('photo-edit-title').value = photo.title || '';
    $('photo-edit-category').value = photo.category || 'Genel';
    $('photo-edit-desc').value = photo.description || '';
    $('photo-edit-featured').checked = Boolean(photo.featured);
    updateEditDescCount();
    showPhotoEditError('');

    const saveBtn = $('photo-edit-save-btn');
    saveBtn.disabled = false;
    saveBtn.textContent = 'Değişiklikleri Kaydet';

    $('adm-photo-edit-modal').hidden = false;
    setTimeout(() => $('photo-edit-title').focus(), 40);
  }

  function closePhotoEditModal(force) {
    if (galleryUi.saving && !force) return;
    revokeEditPreviewUrl();
    galleryUi.editingId = null;
    galleryUi.pendingFile = null;
    $('photo-edit-file').value = '';
    $('adm-photo-edit-modal').hidden = true;
    showPhotoEditError('');
  }

  function renderGames() {
    const list = $('adm-games-list');
    if (!state.games.length) {
      list.innerHTML = '<p class="muted">Henüz oyun kaydı yok.</p>';
      return;
    }
    list.innerHTML = state.games.map((g, idx) => `
      <div class="adm-card" data-game-id="${esc(g.id)}" style="padding:14px;">
        <div class="adm-grid-2" style="align-items:center;">
          <div class="flex-row" style="align-items:flex-start; flex-wrap:nowrap;">
            <img src="${esc(g.cover_url || 'favicon.webp')}" alt="" style="width:72px;height:72px;border-radius:14px;object-fit:cover;border:1px solid var(--adm-border);flex-shrink:0;background:#1e1236;">
            <div style="flex:1; min-width:0;">
              <input class="adm-input" data-gf="name" value="${esc(g.name)}" style="margin-bottom:6px; font-weight:700;">
              <input class="adm-input" data-gf="description" value="${esc(g.description)}" placeholder="Açıklama">
            </div>
          </div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            ${g.kind === 'builtin-match3'
              ? '<span class="adm-badge">Yerleşik Oyun (Şeker Patlatma Match-3)</span>'
              : `<input class="adm-input" data-gf="target_url" value="${esc(g.target_url)}" placeholder="Oyun URL">`}
            <div class="flex-row">
              <label class="adm-switch"><input type="checkbox" data-gf="is_active" ${g.is_active ? 'checked' : ''}><span class="adm-switch-track"></span><span>Aktif</span></label>
              <label class="adm-switch"><input type="checkbox" data-gf="is_visible" ${g.is_visible ? 'checked' : ''}><span class="adm-switch-track"></span><span>Görünür</span></label>
            </div>
            <div class="flex-row" style="gap:6px;">
              <button type="button" class="adm-btn adm-btn-sm adm-btn-primary" data-gact="save">Kaydet</button>
              <label class="adm-btn adm-btn-sm" style="cursor:pointer;">Kapak<input type="file" accept="image/*" data-gact="cover" hidden></label>
              <button type="button" class="adm-btn adm-btn-sm" data-gact="up" ${idx === 0 ? 'disabled' : ''}>↑</button>
              <button type="button" class="adm-btn adm-btn-sm" data-gact="down" ${idx === state.games.length - 1 ? 'disabled' : ''}>↓</button>
              ${g.kind === 'builtin-match3' ? '' : '<button type="button" class="adm-btn adm-btn-sm adm-btn-danger" data-gact="delete">Sil</button>'}
            </div>
          </div>
        </div>
      </div>`).join('');

    list.querySelectorAll('[data-game-id]').forEach((card, idx) => {
      const game = state.games[idx];
      card.querySelector('[data-gact="save"]').addEventListener('click', () => saveGame(game, card));
      card.querySelector('[data-gact="up"]').addEventListener('click', () => moveGame(idx, -1));
      card.querySelector('[data-gact="down"]').addEventListener('click', () => moveGame(idx, 1));
      card.querySelector('[data-gact="cover"]').addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0]) uploadGameCover(game, e.target.files[0]);
      });
      const delBtn = card.querySelector('[data-gact="delete"]');
      if (delBtn) delBtn.addEventListener('click', () => deleteGame(game));
    });
  }

  function renderScores() {
    const tbody = $('adm-scores-tbody');
    if (!tbody) return;
    if (!state.scores.length) {
      tbody.innerHTML = '<tr><td colspan="5" class="muted">Skor kaydı bulunamadı.</td></tr>';
      return;
    }
    tbody.innerHTML = state.scores.map((r, i) => `
      <tr>
        <td>${i + 1}</td>
        <td style="font-weight:700;">${esc(r.name)}</td>
        <td><span class="adm-badge">Sv. ${esc(r.level != null ? r.level : '-')}</span></td>
        <td style="font-weight:800;font-variant-numeric:tabular-nums;">${esc(r.score)}</td>
        <td style="text-align:right;"><button type="button" class="adm-btn adm-btn-danger adm-btn-sm" data-del-score="${esc(r.id)}">Sil</button></td>
      </tr>`).join('');
    tbody.querySelectorAll('[data-del-score]').forEach((btn) => {
      btn.addEventListener('click', () => deleteScore(btn.dataset.delScore, btn));
    });
  }

  function renderCmsForms() {
    const h = state.hero || {};
    $('hero-badge').value = h.badge || state.profile.badge || '';
    $('hero-headline').value = h.headline || state.profile.fullName || 'Gülsüm ŞANLI';
    $('hero-subheadline').value = h.subheadline || state.profile.subtitle || '';
    $('hero-intro').value = h.introText || state.profile.shortIntro || '';

    const s = state.skills || {};
    $('skills-frontend').value = (s.frontend || []).join(', ');
    $('skills-backend').value = (s.backend || []).join(', ');
    $('skills-tools').value = (s.tools || []).join(', ');

    const c = state.contact || {};
    $('cnt-email').value = c.email || state.profile.email || 'sanligulsumm1@gmail.com';
    $('cnt-github').value = c.github || state.profile.github || 'https://github.com/glsmsanlli';
    $('cnt-instagram').value = c.instagram || state.profile.instagram || 'https://www.instagram.com/glsmsanlli';

    renderProjectsList();
    renderEducationList();
  }

  function renderProjectsList() {
    const box = $('adm-projects-list');
    if (!state.projects.length) {
      box.innerHTML = '<p class="muted">Henüz dinamik proje eklenmedi (eklediğinde Projelerim sayfasında otomatik görünür).</p>';
      return;
    }
    box.innerHTML = state.projects.map((p, i) => `
      <div class="adm-row" data-pidx="${i}" style="align-items:flex-start;">
        <div style="flex:1; min-width:220px;" class="adm-grid-2">
          <input class="adm-input" data-pf="title" value="${esc(p.title)}" placeholder="Başlık">
          <input class="adm-input" data-pf="url" value="${esc(p.url || '')}" placeholder="GitHub / Canlı URL">
          <input class="adm-input" data-pf="category" value="${esc(p.category || 'web')}" placeholder="web / python">
          <input class="adm-input" data-pf="tech" value="${esc((p.tech || []).join(', '))}" placeholder="Teknolojiler">
          <textarea class="adm-textarea" data-pf="description" style="grid-column:1/-1; min-height:58px;">${esc(p.description || '')}</textarea>
        </div>
        <button type="button" class="adm-btn adm-btn-danger adm-btn-sm" data-pdel="${i}">Sil</button>
      </div>`).join('');
    box.querySelectorAll('[data-pdel]').forEach((b) => {
      b.addEventListener('click', () => {
        state.projects.splice(Number(b.dataset.pdel), 1);
        renderProjectsList();
      });
    });
  }

  function renderEducationList() {
    const box = $('adm-education-list');
    const list = Array.isArray(state.profile.education) ? state.profile.education : [];
    if (!list.length) {
      box.innerHTML = '<p class="muted">Henüz eğitim satırı yok.</p>';
      return;
    }
    box.innerHTML = list.map((e, i) => `
      <div class="adm-row" data-eidx="${i}" style="align-items:flex-start;">
        <div style="flex:1;" class="adm-grid-2">
          <input class="adm-input" data-ef="period" value="${esc(e.period)}" placeholder="2026 – Günümüz">
          <input class="adm-input" data-ef="level" value="${esc(e.level)}" placeholder="Lisans • 1. Sınıf">
          <input class="adm-input" data-ef="school" value="${esc(e.school)}" placeholder="Okul Adı">
          <input class="adm-input" data-ef="program" value="${esc(e.program)}" placeholder="Bölüm / Program">
          <textarea class="adm-textarea" data-ef="details" style="grid-column:1/-1; min-height:56px;">${esc(e.details)}</textarea>
        </div>
        <button type="button" class="adm-btn adm-btn-danger adm-btn-sm" data-edel="${i}">Sil</button>
      </div>`).join('');
    box.querySelectorAll('[data-edel]').forEach((b) => {
      b.addEventListener('click', () => {
        state.profile.education.splice(Number(b.dataset.edel), 1);
        renderEducationList();
      });
    });
  }

  function renderSettingsForm() {
    const s = state.settings || {};
    $('set-default-theme').value = s.defaultTheme === 'light' ? 'light' : 'dark';
    $('set-maintenance').checked = Boolean(s.maintenanceMode);
    $('set-maintenance-msg').value = s.maintenanceMessage || '';
  }

  // ---------------- Kaydetme İşlemleri ----------------
  async function upsertContent(key, data, summary) {
    if (!sb) throw new Error('Supabase bağlantısı yok.');
    const { error } = await sb.from('site_content').upsert({
      key,
      data,
      updated_at: new Date().toISOString(),
      updated_by: state.user ? state.user.id : null
    }, { onConflict: 'key' });
    if (error) throw error;
    await logAudit(key, 'update', summary);
  }

  async function saveProfile(e) {
    e.preventDefault();
    try {
      const next = Object.assign({}, state.profile, {
        fullName: $('prof-name').value.trim(),
        subtitle: $('prof-subtitle').value.trim(),
        badge: $('prof-badge').value.trim(),
        nowStatus: $('prof-now').value.trim(),
        shortIntro: $('prof-short-intro').value.trim(),
        bio: $('prof-bio').value.trim(),
        learningTechs: splitCsv($('prof-techs').value),
        github: $('prof-github').value.trim(),
        instagram: $('prof-instagram').value.trim(),
        email: $('prof-email').value.trim()
      });
      await upsertContent('profile', next, 'Profil bilgileri güncellendi');
      state.profile = next;
      toast('Profil kaydedildi ve ana siteye yansıdı!', 'success');
    } catch (err) { toast('Profil kaydedilemedi: ' + err.message, 'error'); }
  }

  async function uploadGalleryFiles(files) {
    const arr = Array.from(files || []).filter((f) => f.type.startsWith('image/'));
    if (!arr.length) return;
    const category = $('gal-upload-category').value.trim() || 'Genel';
    const featured = $('gal-upload-featured').checked;
    const wrap = $('gal-progress-wrap'), bar = $('gal-progress-bar'), label = $('gal-progress-label'), pct = $('gal-progress-pct');
    wrap.classList.remove('hidden');

    let done = 0;
    const baseOrder = state.gallery.reduce((m, p) => Math.max(m, Number(p.sort_order) || 0), -1) + 1;
    try {
      for (const file of arr) {
        label.textContent = `Yükleniyor (${done + 1}/${arr.length}): ${file.name}`;
        const blob = await compressImageIfNeeded(file, 1600, 0.86);
        const uploaded = await uploadToStorage('gallery', blob, file.name);
        const title = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
        const { error } = await sb.from('gallery_photos').insert({
          title,
          description: '',
          category,
          image_url: uploaded.url,
          storage_path: uploaded.path,
          featured,
          sort_order: baseOrder + done
        });
        if (error) { await removeFromStorage(uploaded.path); throw error; }
        done++;
        const p = Math.round((done / arr.length) * 100);
        bar.style.width = p + '%'; pct.textContent = p + '%';
      }
      await logAudit('gallery', 'upload', `${done} fotoğraf galeriye yüklendi`);
      toast(`${done} fotoğraf başarıyla yüklendi!`, 'success');
      await loadAllData();
    } catch (err) {
      toast('Yükleme hatası: ' + err.message, 'error');
    } finally {
      setTimeout(() => { wrap.classList.add('hidden'); bar.style.width = '0%'; }, 900);
      $('gal-file-input').value = '';
    }
  }

  async function compressImageIfNeeded(file, maxW, quality) {
    if (file.type === 'image/gif') return file;
    return new Promise((resolve) => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(url);
        const scale = img.width > maxW ? maxW / img.width : 1;
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * scale);
        c.height = Math.round(img.height * scale);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        c.toBlob((blob) => resolve(blob || file), 'image/webp', quality || 0.86);
      };
      img.onerror = () => { URL.revokeObjectURL(url); resolve(file); };
      img.src = url;
    });
  }

  async function savePhotoFromModal(e) {
    e.preventDefault();
    if (galleryUi.saving) return;
    const photo = state.gallery.find((p) => String(p.id) === String(galleryUi.editingId));
    if (!photo) { closePhotoEditModal(true); return; }

    const saveBtn = $('photo-edit-save-btn');
    const title = $('photo-edit-title').value.trim();
    const category = $('photo-edit-category').value.trim() || 'Genel';
    const description = $('photo-edit-desc').value.trim();
    const featured = $('photo-edit-featured').checked;

    showPhotoEditError('');
    galleryUi.saving = true;
    saveBtn.disabled = true;
    saveBtn.textContent = galleryUi.pendingFile ? 'Görsel yükleniyor…' : 'Kaydediliyor…';

    let uploaded = null;
    try {
      const patch = {
        title,
        category,
        description,
        featured,
        updated_at: new Date().toISOString()
      };

      if (galleryUi.pendingFile) {
        const blob = await compressImageIfNeeded(galleryUi.pendingFile, 1600, 0.86);
        uploaded = await uploadToStorage('gallery', blob, galleryUi.pendingFile.name);
        patch.image_url = uploaded.url;
        patch.storage_path = uploaded.path;
        saveBtn.textContent = 'Kaydediliyor…';
      }

      const { data, error } = await sb
        .from('gallery_photos')
        .update(patch)
        .eq('id', photo.id)
        .select('id');

      if (error) throw error;
      if (!data || !data.length) {
        throw new Error('Kayıt güncellenemedi (yetki kontrolünü veya kayıt durumunu kontrol et).');
      }

      // Eski Storage dosyasını yalnızca veritabanı güncellemesi başarılı olduktan sonra sil
      if (uploaded && photo.storage_path && photo.storage_path !== uploaded.path) {
        await removeFromStorage(photo.storage_path);
      }

      await logAudit('gallery', uploaded ? 'replace' : 'update', `"${title || 'Fotoğraf'}" ${uploaded ? 'görseli değiştirildi ve ' : ''}güncellendi`);
      toast(uploaded ? 'Yeni fotoğraf ve bilgiler kaydedildi!' : 'Fotoğraf bilgileri güncellendi!', 'success');
      closePhotoEditModal(true);
      await loadAllData();
    } catch (err) {
      if (uploaded && uploaded.path) await removeFromStorage(uploaded.path);
      showPhotoEditError('Kaydedilemedi: ' + (err && err.message ? err.message : 'bilinmeyen hata'));
      toast('Güncellenemedi: ' + (err && err.message ? err.message : ''), 'error');
    } finally {
      galleryUi.saving = false;
      saveBtn.disabled = false;
      saveBtn.textContent = 'Değişiklikleri Kaydet';
    }
  }

  async function togglePhotoFeatured(photo, btn) {
    if (!photo) return;
    const nextVal = !photo.featured;
    if (btn) btn.disabled = true;
    try {
      const { data, error } = await sb
        .from('gallery_photos')
        .update({ featured: nextVal, updated_at: new Date().toISOString() })
        .eq('id', photo.id)
        .select('id');
      if (error) throw error;
      if (!data || !data.length) throw new Error('Öne çıkarma izni yok veya kayıt bulunamadı.');
      await logAudit('gallery', 'feature', `"${photo.title || 'Fotoğraf'}" ${nextVal ? 'öne çıkarıldı' : 'öne çıkarmadan kaldırıldı'}`);
      toast(nextVal ? 'Fotoğraf öne çıkarıldı ★' : 'Öne çıkarma kaldırıldı.', 'success');
      await loadAllData();
    } catch (err) {
      toast('İşlem başarısız: ' + (err && err.message ? err.message : ''), 'error');
      if (btn) btn.disabled = false;
    }
  }

  async function deletePhoto(photo, btn) {
    if (!photo) return;
    if (!window.confirm(`"${photo.title || 'Bu fotoğraf'}" galeriden kalıcı olarak silinsin mi?`)) return;
    if (btn) { btn.disabled = true; btn.textContent = '…'; }
    try {
      const { data, error } = await sb
        .from('gallery_photos')
        .delete()
        .eq('id', photo.id)
        .select('id');
      if (error) throw error;
      if (!data || !data.length) throw new Error('Silme izni yok veya kayıt bulunamadı.');
      if (photo.storage_path) await removeFromStorage(photo.storage_path);
      if (String(galleryUi.editingId) === String(photo.id)) closePhotoEditModal(true);
      await logAudit('gallery', 'delete', `"${photo.title || 'Fotoğraf'}" silindi`);
      toast('Fotoğraf kalıcı olarak silindi.', 'success');
      await loadAllData();
    } catch (err) {
      if (btn) { btn.disabled = false; btn.textContent = 'Sil'; }
      toast('Silinemedi: ' + (err && err.message ? err.message : ''), 'error');
    }
  }

  async function movePhoto(photoId, dir) {
    const target = state.gallery.find((p) => String(p.id) === String(photoId));
    if (!target) return;

    // Aynı gruptaki (featured / normal) fotoğrafları sırala ve sort_order değerlerini 0,1,2... olarak normalize et
    const group = state.gallery.filter((p) => Boolean(p.featured) === Boolean(target.featured));
    const pos = group.findIndex((p) => String(p.id) === String(photoId));
    const swapPos = pos + dir;
    if (pos < 0 || swapPos < 0 || swapPos >= group.length) return;

    const reordered = group.slice();
    const tmp = reordered[pos];
    reordered[pos] = reordered[swapPos];
    reordered[swapPos] = tmp;

    try {
      const results = await Promise.all(
        reordered.map((item, newOrder) =>
          sb.from('gallery_photos')
            .update({ sort_order: newOrder, updated_at: new Date().toISOString() })
            .eq('id', item.id)
            .select('id')
        )
      );
      const failed = results.find((r) => r.error || !r.data || !r.data.length);
      if (failed) {
        throw failed.error || new Error('Sıralama güncellenemedi (yetki veya bağlantı hatası).');
      }
      await logAudit('gallery', 'reorder', `"${target.title || 'Fotoğraf'}" sırası güncellendi`);
      await loadAllData();
      toast('Fotoğraf sırası güncellendi.', 'success');
    } catch (err) {
      toast('Sıralama güncellenemedi: ' + (err && err.message ? err.message : ''), 'error');
    }
  }

  async function addGame(e) {
    e.preventDefault();
    const name = $('new-game-name').value.trim();
    const kind = $('new-game-kind').value;
    const target_url = $('new-game-url').value.trim();
    const description = $('new-game-desc').value.trim();
    try {
      const { error } = await sb.from('games').insert({
        slug: slugify(name) + '-' + Date.now().toString(36),
        name, description, kind, target_url,
        is_active: true, is_visible: true, sort_order: state.games.length
      });
      if (error) throw error;
      await logAudit('games', 'create', `"${name}" oyunu eklendi`);
      e.target.reset();
      toast('Oyun eklendi.', 'success');
      await loadAllData();
    } catch (err) { toast('Oyun eklenemedi: ' + err.message, 'error'); }
  }

  async function saveGame(game, card) {
    try {
      const patch = {
        name: card.querySelector('[data-gf="name"]').value.trim() || game.name,
        description: card.querySelector('[data-gf="description"]').value.trim(),
        is_active: card.querySelector('[data-gf="is_active"]').checked,
        is_visible: card.querySelector('[data-gf="is_visible"]').checked,
        updated_at: new Date().toISOString()
      };
      const urlEl = card.querySelector('[data-gf="target_url"]');
      if (urlEl) patch.target_url = urlEl.value.trim();
      const { error } = await sb.from('games').update(patch).eq('id', game.id);
      if (error) throw error;
      await logAudit('games', 'update', `"${patch.name}" oyunu güncellendi`);
      toast('Oyun ayarları kaydedildi.', 'success');
      await loadAllData();
    } catch (err) { toast('Kaydedilemedi: ' + err.message, 'error'); }
  }

  async function uploadGameCover(game, file) {
    try {
      const blob = await compressImageIfNeeded(file, 960, 0.86);
      const uploaded = await uploadToStorage('games', blob, file.name);
      const { error } = await sb.from('games').update({ cover_url: uploaded.url, storage_path: uploaded.path }).eq('id', game.id);
      if (error) { await removeFromStorage(uploaded.path); throw error; }
      if (game.storage_path) await removeFromStorage(game.storage_path);
      await logAudit('games', 'cover', `"${game.name}" kapağı güncellendi`);
      toast('Oyun kapağı güncellendi.', 'success');
      await loadAllData();
    } catch (err) { toast('Kapak yüklenemedi: ' + err.message, 'error'); }
  }

  async function moveGame(idx, dir) {
    const swapIdx = idx + dir;
    if (swapIdx < 0 || swapIdx >= state.games.length) return;
    const a = state.games[idx], b = state.games[swapIdx];
    try {
      await Promise.all([
        sb.from('games').update({ sort_order: swapIdx }).eq('id', a.id),
        sb.from('games').update({ sort_order: idx }).eq('id', b.id)
      ]);
      await loadAllData();
    } catch (err) { toast('Sıralama hatası: ' + err.message, 'error'); }
  }

  async function deleteGame(game) {
    if (!window.confirm(`"${game.name}" oyunu silinsin mi?`)) return;
    try {
      const { error } = await sb.from('games').delete().eq('id', game.id);
      if (error) throw error;
      if (game.storage_path) await removeFromStorage(game.storage_path);
      await logAudit('games', 'delete', `"${game.name}" oyunu silindi`);
      toast('Oyun silindi.', 'success');
      await loadAllData();
    } catch (err) { toast('Silinemedi: ' + err.message, 'error'); }
  }

  async function deleteScore(id, btn) {
    if (!window.confirm('Bu skor kaydı silinsin mi?')) return;
    btn.disabled = true;
    try {
      const { data, error } = await sb.from('candy_scores').delete().eq('id', id).select('id');
      if (error) throw error;
      if (!data || !data.length) throw new Error('Silme yetkisi yok veya kayıt bulunamadı.');
      state.scores = state.scores.filter((s) => String(s.id) !== String(id));
      renderScores();
      await logAudit('scores', 'delete', 'Bir Match-3 skor kaydı silindi');
      toast('Skor kaydı silindi.', 'success');
    } catch (err) { btn.disabled = false; toast('Silinemedi: ' + err.message, 'error'); }
  }

  // ---------------- Interactive Canvas Cropper / Resizer ----------------
  const crop = { img: null, aspect: 1, zoom: 1, ox: 0, oy: 0, dragging: false, lx: 0, ly: 0, targetKey: null, folder: 'profile' };

  function openCropper(file, opts) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        crop.img = img;
        crop.aspect = opts.aspect || 1;
        crop.zoom = 1;
        crop.ox = 0; crop.oy = 0;
        crop.targetKey = opts.targetKey;
        crop.folder = opts.folder || 'profile';
        $('crop-title').textContent = opts.title || 'Görseli Kırp & Boyutlandır';
        $('crop-zoom').value = '1';
        $('crop-size').value = opts.aspect > 1.5 ? '1280' : '800';
        const c = $('crop-canvas');
        c.width = 480;
        c.height = Math.round(480 / crop.aspect);
        drawCropCanvas();
        $('adm-crop-modal').hidden = false;
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function drawCropCanvas() {
    const c = $('crop-canvas');
    if (!c || !crop.img) return;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, c.width, c.height);
    const scale = Math.max(c.width / crop.img.width, c.height / crop.img.height) * crop.zoom;
    const dw = crop.img.width * scale, dh = crop.img.height * scale;
    const maxOx = Math.max(0, (dw - c.width) / 2);
    const maxOy = Math.max(0, (dh - c.height) / 2);
    crop.ox = Math.max(-maxOx, Math.min(maxOx, crop.ox));
    crop.oy = Math.max(-maxOy, Math.min(maxOy, crop.oy));
    const dx = (c.width - dw) / 2 + crop.ox;
    const dy = (c.height - dh) / 2 + crop.oy;
    ctx.drawImage(crop.img, dx, dy, dw, dh);
    if (crop.aspect === 1) {
      ctx.save();
      ctx.strokeStyle = 'rgba(168,85,247,0.9)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(c.width / 2, c.height / 2, c.width / 2 - 4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  async function applyCropAndUpload() {
    if (!crop.img) return;
    const btn = $('crop-apply-btn');
    btn.disabled = true; btn.textContent = 'Yükleniyor…';
    try {
      const outW = Number($('crop-size').value) || 800;
      const outH = Math.round(outW / crop.aspect);
      const srcC = $('crop-canvas');
      const out = document.createElement('canvas');
      out.width = outW; out.height = outH;
      const octx = out.getContext('2d');
      const scale = Math.max(srcC.width / crop.img.width, srcC.height / crop.img.height) * crop.zoom;
      const ratio = outW / srcC.width;
      const dw = crop.img.width * scale * ratio;
      const dh = crop.img.height * scale * ratio;
      const dx = (outW - dw) / 2 + crop.ox * ratio;
      const dy = (outH - dh) / 2 + crop.oy * ratio;
      octx.drawImage(crop.img, dx, dy, dw, dh);

      const blob = await new Promise((res) => out.toBlob(res, 'image/webp', 0.88));
      const uploaded = await uploadToStorage(crop.folder, blob, crop.targetKey + '.webp');
      const oldPath = state.profile[crop.targetKey + 'Path'];
      state.profile[crop.targetKey] = uploaded.url;
      state.profile[crop.targetKey + 'Path'] = uploaded.path;
      await upsertContent('profile', state.profile, crop.targetKey === 'avatarUrl' ? 'Profil fotoğrafı güncellendi' : 'Kapak görseli güncellendi');
      if (oldPath) await removeFromStorage(oldPath);
      $('adm-crop-modal').hidden = true;
      renderProfileForm();
      toast('Görsel kırpıldı, yüklendi ve kaydedildi!', 'success');
    } catch (err) {
      toast('Görsel yüklenemedi: ' + err.message, 'error');
    } finally {
      btn.disabled = false; btn.textContent = 'Kırp & Yükle';
    }
  }

  // ---------------- Event Bindings ----------------
  function bindEvents() {
    $('adm-login-form').addEventListener('submit', handleLogin);
    $('adm-logout-btn').addEventListener('click', handleLogout);
    $('settings-logout-btn').addEventListener('click', handleLogout);
    $('adm-theme-btn').addEventListener('click', toggleLocalTheme);
    $('adm-auth-theme-btn').addEventListener('click', toggleLocalTheme);
    $('adm-refresh-all-btn').addEventListener('click', loadAllData);
    $('scores-refresh-btn').addEventListener('click', loadScores);

    $('adm-mobile-menu-btn').addEventListener('click', () => {
      $('adm-sidebar').classList.toggle('is-open');
      $('adm-backdrop').classList.toggle('is-open');
    });
    $('adm-backdrop').addEventListener('click', closeMobileSidebar);

    document.querySelectorAll('.adm-nav-item').forEach((b) => b.addEventListener('click', () => openSection(b.dataset.section)));
    document.querySelectorAll('[data-jump]').forEach((b) => b.addEventListener('click', () => openSection(b.dataset.jump)));

    document.querySelectorAll('[data-game-tab]').forEach((t) => {
      t.addEventListener('click', () => {
        document.querySelectorAll('[data-game-tab]').forEach((x) => x.classList.toggle('is-active', x === t));
        $('game-tab-list').classList.toggle('hidden', t.dataset.gameTab !== 'list');
        $('game-tab-scores').classList.toggle('hidden', t.dataset.gameTab !== 'scores');
        if (t.dataset.gameTab === 'scores') loadScores();
      });
    });

    document.querySelectorAll('[data-cms-tab]').forEach((t) => {
      t.addEventListener('click', () => {
        document.querySelectorAll('[data-cms-tab]').forEach((x) => x.classList.toggle('is-active', x === t));
        ['hero', 'projects', 'skills', 'education', 'contact'].forEach((k) => {
          $('cms-tab-' + k).classList.toggle('hidden', t.dataset.cmsTab !== k);
        });
      });
    });

    // Profile
    $('adm-profile-form').addEventListener('submit', saveProfile);
    $('prof-avatar-file').addEventListener('change', (e) => {
      if (e.target.files[0]) openCropper(e.target.files[0], { aspect: 1, targetKey: 'avatarUrl', title: 'Profil Fotoğrafını Kırp (1:1)' });
      e.target.value = '';
    });
    $('prof-cover-file').addEventListener('change', (e) => {
      if (e.target.files[0]) openCropper(e.target.files[0], { aspect: 16 / 6, targetKey: 'coverUrl', title: 'Kapak Görselini Kırp' });
      e.target.value = '';
    });
    $('prof-cover-clear').addEventListener('click', async () => {
      try {
        const old = state.profile.coverUrlPath;
        state.profile.coverUrl = ''; state.profile.coverUrlPath = '';
        await upsertContent('profile', state.profile, 'Kapak görseli kaldırıldı');
        if (old) await removeFromStorage(old);
        renderProfileForm();
        toast('Kapak görseli kaldırıldı.', 'success');
      } catch (err) { toast(err.message, 'error'); }
    });

    // Cropper modal
    const cc = $('crop-canvas');
    cc.addEventListener('pointerdown', (e) => { crop.dragging = true; crop.lx = e.clientX; crop.ly = e.clientY; cc.setPointerCapture(e.pointerId); });
    cc.addEventListener('pointermove', (e) => { if (!crop.dragging) return; crop.ox += e.clientX - crop.lx; crop.oy += e.clientY - crop.ly; crop.lx = e.clientX; crop.ly = e.clientY; drawCropCanvas(); });
    cc.addEventListener('pointerup', () => { crop.dragging = false; });
    $('crop-zoom').addEventListener('input', (e) => { crop.zoom = Number(e.target.value) || 1; drawCropCanvas(); });
    $('crop-cancel-btn').addEventListener('click', () => { $('adm-crop-modal').hidden = true; });
    $('crop-cancel-2').addEventListener('click', () => { $('adm-crop-modal').hidden = true; });
    $('crop-apply-btn').addEventListener('click', applyCropAndUpload);

    // Gallery dropzone + filters + edit modal
    const dz = $('gal-dropzone'), fi = $('gal-file-input');
    dz.addEventListener('click', () => fi.click());
    dz.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fi.click(); } });
    dz.addEventListener('dragover', (e) => { e.preventDefault(); dz.classList.add('is-drag'); });
    dz.addEventListener('dragleave', () => dz.classList.remove('is-drag'));
    dz.addEventListener('drop', (e) => { e.preventDefault(); dz.classList.remove('is-drag'); uploadGalleryFiles(e.dataTransfer.files); });
    fi.addEventListener('change', (e) => uploadGalleryFiles(e.target.files));

    $('gal-search-input').addEventListener('input', (e) => {
      galleryUi.search = e.target.value;
      renderGallery();
    });
    $('gal-filter-category').addEventListener('change', (e) => {
      galleryUi.category = e.target.value;
      renderGallery();
    });

    const peModal = $('adm-photo-edit-modal');
    const peDrop = $('photo-edit-dropzone');
    $('adm-photo-edit-form').addEventListener('submit', savePhotoFromModal);
    $('photo-edit-close').addEventListener('click', () => closePhotoEditModal(false));
    $('photo-edit-cancel-btn').addEventListener('click', () => closePhotoEditModal(false));
    $('photo-edit-desc').addEventListener('input', updateEditDescCount);
    $('photo-edit-file').addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) setEditReplacementFile(e.target.files[0]);
      e.target.value = '';
    });
    $('photo-edit-clear-file').addEventListener('click', clearEditReplacementFile);
    $('photo-edit-delete-btn').addEventListener('click', () => {
      const photo = state.gallery.find((p) => String(p.id) === String(galleryUi.editingId));
      if (photo) deletePhoto(photo);
    });
    peDrop.addEventListener('dragover', (e) => { e.preventDefault(); peDrop.classList.add('is-drag'); });
    peDrop.addEventListener('dragleave', () => peDrop.classList.remove('is-drag'));
    peDrop.addEventListener('drop', (e) => {
      e.preventDefault();
      peDrop.classList.remove('is-drag');
      if (e.dataTransfer.files && e.dataTransfer.files[0]) setEditReplacementFile(e.dataTransfer.files[0]);
    });
    peModal.addEventListener('click', (e) => { if (e.target === peModal) closePhotoEditModal(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !peModal.hidden) closePhotoEditModal(false);
    });

    // Games
    $('adm-add-game-form').addEventListener('submit', addGame);

    // CMS saves
    $('save-hero-btn').addEventListener('click', async () => {
      try {
        state.hero = {
          badge: $('hero-badge').value.trim(),
          headline: $('hero-headline').value.trim(),
          subheadline: $('hero-subheadline').value.trim(),
          introText: $('hero-intro').value.trim()
        };
        await upsertContent('hero', state.hero, 'Ana sayfa tanıtım metni güncellendi');
        toast('Ana sayfa kaydedildi!', 'success');
      } catch (err) { toast(err.message, 'error'); }
    });

    $('adm-add-project-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      state.projects.unshift({
        id: 'p-' + Date.now(),
        title: $('proj-title').value.trim(),
        category: $('proj-cat').value,
        tag: $('proj-tag').value.trim() || '2026',
        description: $('proj-desc').value.trim(),
        tech: splitCsv($('proj-tech').value),
        url: $('proj-url').value.trim()
      });
      e.target.reset();
      renderProjectsList();
      try {
        await upsertContent('projects', state.projects, 'Yeni proje eklendi');
        toast('Proje eklendi ve kaydedildi!', 'success');
      } catch (err) { toast(err.message, 'error'); }
    });

    $('save-projects-btn').addEventListener('click', async () => {
      const updated = [];
      document.querySelectorAll('#adm-projects-list [data-pidx]').forEach((row) => {
        updated.push({
          id: (state.projects[Number(row.dataset.pidx)] || {}).id || ('p-' + Date.now()),
          title: row.querySelector('[data-pf="title"]').value.trim(),
          url: row.querySelector('[data-pf="url"]').value.trim(),
          category: row.querySelector('[data-pf="category"]').value.trim() || 'web',
          tech: splitCsv(row.querySelector('[data-pf="tech"]').value),
          description: row.querySelector('[data-pf="description"]').value.trim()
        });
      });
      state.projects = updated;
      try {
        await upsertContent('projects', state.projects, 'Projeler listesi güncellendi');
        toast('Projeler kaydedildi!', 'success');
      } catch (err) { toast(err.message, 'error'); }
    });

    $('save-skills-btn').addEventListener('click', async () => {
      state.skills = {
        frontend: splitCsv($('skills-frontend').value),
        backend: splitCsv($('skills-backend').value),
        tools: splitCsv($('skills-tools').value)
      };
      try {
        await upsertContent('skills', state.skills, 'Yetenekler güncellendi');
        toast('Yetenekler kaydedildi!', 'success');
      } catch (err) { toast(err.message, 'error'); }
    });

    $('add-edu-btn').addEventListener('click', () => {
      if (!Array.isArray(state.profile.education)) state.profile.education = [];
      state.profile.education.unshift({ period: '', level: '', school: '', program: '', details: '' });
      renderEducationList();
    });

    $('save-education-btn').addEventListener('click', async () => {
      const list = [];
      document.querySelectorAll('#adm-education-list [data-eidx]').forEach((row) => {
        list.push({
          period: row.querySelector('[data-ef="period"]').value.trim(),
          level: row.querySelector('[data-ef="level"]').value.trim(),
          school: row.querySelector('[data-ef="school"]').value.trim(),
          program: row.querySelector('[data-ef="program"]').value.trim(),
          details: row.querySelector('[data-ef="details"]').value.trim()
        });
      });
      state.profile.education = list;
      try {
        await upsertContent('profile', state.profile, 'Eğitim bilgileri güncellendi');
        toast('Eğitim bilgileri kaydedildi!', 'success');
      } catch (err) { toast(err.message, 'error'); }
    });

    $('save-contact-btn').addEventListener('click', async () => {
      state.contact = {
        email: $('cnt-email').value.trim(),
        github: $('cnt-github').value.trim(),
        instagram: $('cnt-instagram').value.trim()
      };
      state.profile.email = state.contact.email;
      state.profile.github = state.contact.github;
      state.profile.instagram = state.contact.instagram;
      try {
        await upsertContent('contact', state.contact, 'İletişim ve sosyal medya güncellendi');
        await upsertContent('profile', state.profile, 'Profil iletişim linkleri eşitlendi');
        toast('İletişim bilgileri kaydedildi!', 'success');
      } catch (err) { toast(err.message, 'error'); }
    });

    // Settings
    $('save-settings-btn').addEventListener('click', async () => {
      state.settings = {
        defaultTheme: $('set-default-theme').value,
        maintenanceMode: $('set-maintenance').checked,
        maintenanceMessage: $('set-maintenance-msg').value.trim()
      };
      try {
        await upsertContent('settings', state.settings, 'Site ayarları güncellendi');
        toast('Ayarlar kaydedildi!', 'success');
      } catch (err) { toast(err.message, 'error'); }
    });

    $('adm-password-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const p1 = $('new-pass-1').value, p2 = $('new-pass-2').value;
      if (p1 !== p2) { toast('Şifreler birbiriyle eşleşmiyor.', 'error'); return; }
      try {
        const { error } = await sb.auth.updateUser({ password: p1 });
        if (error) throw error;
        e.target.reset();
        await logAudit('security', 'password', 'Admin şifresi güncellendi');
        toast('Şifreniz güvenli şekilde güncellendi!', 'success');
      } catch (err) { toast('Şifre değiştirilemedi: ' + err.message, 'error'); }
    });
  }

  // ---------------- Başlatma ----------------
  async function boot() {
    bindEvents();
    if (!sb) { showAuthError('Supabase SDK yüklenemedi.'); return; }
    try {
      const { data } = await sb.auth.getSession();
      if (data && data.session && data.session.user) {
        const check = await verifyAdminAccess(data.session.user);
        if (check.ok) {
          state.user = data.session.user;
          state.isAdmin = true;
          setLoggedInUI(true);
          await loadAllData();
          return;
        }
        await sb.auth.signOut();
      }
    } catch (e) { console.warn('Session check error:', e); }
    setLoggedInUI(false);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
