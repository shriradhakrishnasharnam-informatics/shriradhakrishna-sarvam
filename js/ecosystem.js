/*
 * Shriradhakrishnasharnam Informatics — Shriradhakrishna Software Ecosystem
 * Copyright (C) 2026 Shriradhakrishnasharnam Informatics
 * Founder: B. R. Shriradhakrishnasharnam
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * See LICENSE for full AGPLv3 terms and NOTICE for trademark & commercial licensing.
 */

window.ShriradhakrishnaEcosystem = (() => {
  const APPS = [
    {
      id: 'shriradhakrishna-panchangam',
      glyph: 'प',
      color: '#C2410C',
      category: 'culture',
      url: 'https://shriradhakrishnasharnam-informatics.github.io/shriradhakrishna-panchangam/',
      name: { en: 'Shriradhakrishna Panchangam', hi: 'श्रीराधाकृष्ण पञ्चाङ्गम्', sa: 'श्रीराधाकृष्ण पञ्चाङ्गम्' },
      desc: {
        en: 'Hindu Panchang, Muhurta, Vrat Radar & Sanskrit Sankalpa generation — offline-first.',
        hi: 'हिन्दू पञ्चाङ्ग, मुहूर्त, व्रत रडार एवं 1-टैप संस्कृत संकल्प निर्माण।',
        sa: 'हिन्दू-पञ्चाङ्गम्, मुहूर्तः, व्रत-सूचना तथा संस्कृत-सङ्कल्प-निर्माणम्।'
      }
    },
    {
      id: 'shriradhakrishna-pratispardha',
      glyph: 'प्र',
      color: '#1E3A5F',
      category: 'education',
      url: 'https://shriradhakrishnasharnam-informatics.github.io/shriradhakrishna-pratispardha/',
      name: { en: 'Shriradhakrishna Pratispardha', hi: 'श्रीराधाकृष्ण प्रतिस्पर्धा', sa: 'श्रीराधाकृष्ण प्रतिस्पर्धा' },
      desc: {
        en: 'All-India competitive exams preparation & Shriradhakrishna Form-Setu workspace.',
        hi: 'अखिल भारतीय प्रतियोगी परीक्षाएँ एवं श्रीराधाकृष्ण फ़ॉर्म-सेतु कार्यक्षेत्र।',
        sa: 'अखिलभारतीय-प्रतियोगि-परीक्षाः तथा श्रीराधाकृष्ण-पत्र-सेतु-कार्यक्षेत्रम्।'
      }
    },
    {
      id: 'shriradhakrishna-karyalaya',
      glyph: 'का',
      color: '#0F6D66',
      category: 'productivity',
      url: 'https://shriradhakrishnasharnam-informatics.github.io/shriradhakrishna-karyalaya/',
      name: { en: 'Shriradhakrishna Karyalaya', hi: 'श्रीराधाकृष्ण कार्यालयः', sa: 'श्रीराधाकृष्ण कार्यालयः' },
      desc: {
        en: 'Offline Office Suite, Universal Reader, Media tools & Lipi-Setu script utilities.',
        hi: 'ऑफ़लाइन कार्यालय सुइट, सार्वभौमिक रीडर, मीडिया एवं लिपि-सेतु उपकरण।',
        sa: 'ऑफ़लाइन-कार्यालय-सङ्ग्रहः, सार्वभौम-वाचकः तथा लिपि-सेतु-उपकरणानि।'
      }
    },
    {
      id: 'shriradhakrishna-vittam',
      glyph: 'वि',
      color: '#8C5A08',
      category: 'finance',
      url: 'https://shriradhakrishnasharnam-informatics.github.io/shriradhakrishna-vittam/',
      name: { en: 'Shriradhakrishna Vittam', hi: 'श्रीराधाकृष्ण वित्तम्', sa: 'श्रीराधाकृष्ण वित्तम्' },
      desc: {
        en: 'Personal finance ledger, portfolios & printable A4 Family Legacy Dossier.',
        hi: 'व्यक्तिगत वित्त खाता, पोर्टफोलियो एवं A4 पारिवारिक विरासत दस्तावेज़।',
        sa: 'वैयक्तिक-वित्त-लेखा, निधि-विवरणं तथा A4 पारिवारिक-दाय-दस्तावेज़म्।'
      }
    },
    {
      id: 'shriradhakrishna-aarogyam',
      glyph: 'आ',
      color: '#126E4D',
      category: 'health',
      url: 'https://shriradhakrishnasharnam-informatics.github.io/shriradhakrishna-aarogyam/',
      name: { en: 'Shriradhakrishna Aarogyam', hi: 'श्रीराधाकृष्ण आरोग्यम्', sa: 'श्रीराधाकृष्ण आरोग्यम्' },
      desc: {
        en: 'Family vitals, medication schedules, diet planning & private clinical vault.',
        hi: 'पारिवारिक स्वास्थ्य संकेतक, औषधि समय-सारणी, आहार एवं नैदानिक सुरक्षित कोष।',
        sa: 'पारिवारिक-स्वास्थ्य-सूचकाः, औषधि-क्रमः, आहारः तथा नैदानिक-कोशः।'
      }
    },
    {
      id: 'shriradhakrishna-anveshaka',
      glyph: 'अ',
      color: '#7A1F3D',
      category: 'browser',
      url: 'https://shriradhakrishnasharnam-informatics.github.io/shriradhakrishna-anveshaka/',
      name: { en: 'Shriradhakrishna Anveshaka', hi: 'श्रीराधाकृष्ण अन्वेषक', sa: 'श्रीराधाकृष्ण-अन्वेषकः' },
      desc: {
        en: 'Privacy-hardened Chromium Desktop-Android browser with full Chrome DevTools & Web companion toolkit.',
        hi: 'गोपनीयता-सशक्त Chromium डेस्कटॉप-एंड्रॉइड ब्राउज़र एवं पूर्ण Chrome DevTools सहचर।',
        sa: 'गोपनीयता-दृढः Chromium डेस्कटॉप-एंड्रॉइड-गवेषकः तथा पूर्ण-Chrome-DevTools-सहचरः।'
      }
    },
    {
      id: 'shriradhakrishna-anveshaka-agni',
      glyph: 'अग्नि',
      color: '#B8340B',
      category: 'browser',
      externalOnly: true,
      url: 'https://github.com/shriradhakrishnasharnam-informatics/shriradhakrishna-anveshaka-agni',
      repoUrl: 'https://github.com/shriradhakrishnasharnam-informatics/shriradhakrishna-anveshaka-agni',
      name: { en: 'Shriradhakrishna Anveshaka Agni', hi: 'श्रीराधाकृष्ण अन्वेषक अग्नि', sa: 'श्रीराधाकृष्ण-अन्वेषक-अग्निः' },
      desc: {
        en: 'Privacy-first GeckoView Android/Tablet browser with WebExtensions, VPN routing & on-device DevTools.',
        hi: 'गोपनीयता-प्रथम GeckoView एंड्रॉइड/टैबलेट ब्राउज़र, WebExtensions, VPN रूटिंग एवं ऑन-डिवाइस DevTools सहित।',
        sa: 'गोपनीयता-प्रथमः GeckoView एंड्रॉइड/फलक-गवेषकः, WebExtensions, VPN-मार्गदर्शनं तथा यन्त्रस्थ-DevTools।'
      }
    },
    {
      id: 'shriradhakrishna-srishti-kalachakra',
      glyph: 'काल',
      color: '#2A4365',
      category: 'education',
      url: 'https://shriradhakrishnasharnam-informatics.github.io/shriradhakrishna-srishti-kalachakra/',
      repoUrl: 'https://github.com/shriradhakrishnasharnam-informatics/shriradhakrishna-srishti-kalachakra',
      name: { en: 'Shriradhakrishna Srishti Kalachakra', hi: 'श्रीराधाकृष्ण सृष्टि कालचक्र', sa: 'श्रीराधाकृष्ण-सृष्टि-कालचक्रम्' },
      desc: {
        en: 'Interactive cosmology & astronomical timescale calculator exploring cosmic expansion, redshifts, and CMB.',
        hi: 'ब्रह्माण्ड-विस्तार, रेडशिफ्ट एवं खगोलीय काल-गणना हेतु संवादात्मक वैज्ञानिक सिम्युलेटर।',
        sa: 'ब्रह्माण्ड-विस्तार-रेडशिफ्ट-खगोलीय-कालगणनायै संवादात्मकं वैज्ञानिकं गणकयन्त्रम्।'
      }
    },
    {
      id: 'shriradhakrishna-sanganaka',
      glyph: 'स',
      color: '#3E2E23',
      category: 'computing',
      url: 'https://shriradhakrishnasharnam-informatics.github.io/shriradhakrishna-sanganaka/',
      name: { en: 'Shriradhakrishna Sanganaka', hi: 'श्रीराधाकृष्ण सङ्गणक', sa: 'श्रीराधाकृष्ण-सङ्गणकः' },
      desc: {
        en: 'Offline persistent browser PC (WASM) & user-owned Cloud PC bridge.',
        hi: 'ऑफ़लाइन स्थायी ब्राउज़र संगणक (WASM) एवं स्व-स्वामित्व क्लाउड PC सेतु।',
        sa: 'ऑफ़लाइन-स्थायी-गवेषक-सङ्गणकः (WASM) तथा स्वकीय-मेघ-सङ्गणक-सेतुः।'
      }
    },
    {
      id: 'shriradhakrishna-naam-jaap-sadhana',
      glyph: 'जप',
      color: '#B4341C',
      category: 'culture',
      url: 'https://shriradhakrishnasharnam-informatics.github.io/shriradhakrishna-naam-jaap-sadhana/',
      repoUrl: 'https://github.com/Shriradhakrishnasharnam-Informatics/shriradhakrishna-naam-jaap-sadhana',
      name: {
        en: 'Shriradhakrishna Naam Jaap Sadhana',
        hi: 'श्रीराधाकृष्ण नाम जप साधना',
        sa: 'श्रीराधाकृष्णनामजपसाधना'
      },
      desc: {
        en: 'Offline Naam Jaap counter, Mala tracker, sankalpa goals, and serene daily bhakti sadhana.',
        hi: 'ऑफ़लाइन नाम जप गणक, माला ट्रैकर, संकल्प लक्ष्य एवं शांत दैनिक भक्ति साधना।',
        sa: 'ऑफ़लाइन नामजपगणकम्, माला-अभिलेखः, सङ्कल्पलक्ष्यं च शान्तदैनिकभक्तिसाधनायै।'
      }
    },
    {
      id: 'shriradhakrishna-chaturanga',
      glyph: 'चतु',
      color: '#1E4D57',
      category: 'culture',
      nativeRoute: 'chess',
      url: './index.html#chess',
      repoUrl: 'https://github.com/Shriradhakrishnasharnam-Informatics/shriradhakrishna-sarvam',
      name: {
        en: 'Shriradhakrishna Divya Chaturanga',
        hi: 'श्रीराधाकृष्ण दिव्य चतुरङ्गम्',
        sa: 'श्रीराधाकृष्ण-दिव्य-चतुरङ्गम्'
      },
      desc: {
        en: 'Sacred offline interactive chess with Shriradhakrishna Naam Smarana aura, temple audio, AI levels & Chaturanga guide.',
        hi: 'श्रीराधाकृष्ण नाम-स्मरण आभा, तानपूरा नाद, AI स्तर एवं चतुरङ्ग बोध सहित पावन ऑफ़लाइन शतरञ्ज।',
        sa: 'श्रीराधाकृष्ण-नाम-स्मरण-आभया, तानपूरा-नादेन, AI-स्तरैश्च सह पवित्रं ऑफ़लाइन-चतुरङ्गम्।'
      }
    }
  ];

  const CAT_LABELS = {
    all: 'catAll',
    pinned: 'catPinned',
    culture: 'catCulture',
    education: 'catEducation',
    productivity: 'catProductivity',
    finance: 'catFinance',
    health: 'catHealth',
    browser: 'catBrowser',
    computing: 'catComputing'
  };

  let activeCat = 'all';
  const statusMap = {}; // { appId: 'checking' | 'online' | 'offline' }

  async function pingApp(app) {
    if (app && app.nativeRoute) {
      statusMap[app.id] = 'online';
      updateStatusDom(app.id);
      return;
    }
    statusMap[app.id] = 'checking';
    updateStatusDom(app.id);
    if (!navigator.onLine) {
      statusMap[app.id] = 'offline';
      updateStatusDom(app.id);
      return;
    }
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 3500);
      await fetch(app.url, { mode: 'no-cors', cache: 'no-store', signal: controller.signal });
      clearTimeout(timer);
      statusMap[app.id] = 'online';
    } catch (_) {
      statusMap[app.id] = 'offline';
    }
    updateStatusDom(app.id);
  }

  function pingAll() {
    APPS.forEach((a) => pingApp(a));
  }

  function updateStatusDom(appId) {
    const t = window.ShriradhakrishnaI18n.t;
    const st = statusMap[appId] || (navigator.onLine ? 'online' : 'offline');
    document.querySelectorAll(`[data-ping-app="${appId}"]`).forEach((el) => {
      const dot = el.querySelector('.status-dot');
      const txt = el.querySelector('.status-text');
      if (dot) {
        dot.className = `status-dot ${st}`;
      }
      if (txt) {
        txt.textContent = st === 'checking' ? t('pingChecking') : (st === 'online' ? t('pingReachable') : t('pingOffline'));
      }
    });
  }

  const STAGED_APP_ICONS = new Set([
    'shriradhakrishna-sarvam',
    'shriradhakrishna-chaturanga',
    'shriradhakrishna-panchangam',
    'shriradhakrishna-naam-jaap-sadhana',
    'shriradhakrishna-srishti-kalachakra',
    'shriradhakrishna-pratispardha',
    'shriradhakrishna-karyalaya',
    'shriradhakrishna-vittam',
    'shriradhakrishna-aarogyam',
    'shriradhakrishna-anveshaka',
    'shriradhakrishna-anveshaka-agni',
    'shriradhakrishna-sanganaka'
  ]);

  function getAppIconUrl(appId) {
    return STAGED_APP_ICONS.has(appId)
      ? `./assets/icons/${appId}-icon.svg?v=20261229`
      : '';
  }

  function renderAppIcon(app, baseClass = 'app-icon-tile', inlineStyle = '') {
    const esc = window.ShriradhakrishnaApp.esc;
    const url = getAppIconUrl(app && app.id);
    if (url) {
      return `<span class="${baseClass} has-app-icon" style="${inlineStyle}" data-fallback-glyph="${esc(app.glyph)}" data-fallback-bg="${esc(app.color)}" aria-hidden="true"><img src="${esc(url)}" alt="" loading="lazy" decoding="async" /></span>`;
    }
    const bgStyle = baseClass === 'app-icon-tile'
      ? `--app-accent:${esc(app.color)};${inlineStyle}`
      : `background:${esc(app.color)};${inlineStyle}`;
    return `<span class="${baseClass}" style="${bgStyle}" aria-hidden="true">${esc(app.glyph)}</span>`;
  }

  function bindIconFallbacks(root) {
    if (!root) return;
    root.querySelectorAll('.has-app-icon img').forEach((img) => {
      img.addEventListener('error', () => {
        const box = img.parentElement;
        if (!box) return;
        box.classList.remove('has-app-icon');
        if (box.dataset.fallbackBg) box.style.background = box.dataset.fallbackBg;
        box.textContent = box.dataset.fallbackGlyph || '';
      }, { once: true });
    });
  }

  function renderAppCard(app, pinnedIds, runningIds) {
    const t = window.ShriradhakrishnaI18n.t;
    const pick = window.ShriradhakrishnaI18n.pick;
    const esc = window.ShriradhakrishnaApp.esc;
    const isPinned = pinnedIds.includes(app.id);
    const isRunning = runningIds.includes(app.id);
    const st = statusMap[app.id] || (navigator.onLine ? 'online' : 'offline');
    const stLabel = st === 'checking' ? t('pingChecking') : (st === 'online' ? t('pingReachable') : t('pingOffline'));

    return `<article class="app-card app-card-clickable ${isPinned ? 'pinned' : ''}" data-launch-card="${esc(app.id)}" role="button" tabindex="0" aria-label="${esc(t('openApp'))}: ${esc(pick(app.name))}">
      <div class="app-card-top">
        ${renderAppIcon(app, 'app-icon-tile')}
        <div class="app-card-title-wrap">
          <div class="app-card-title">${esc(pick(app.name))}${isRunning ? `<span class="app-card-running-pill">${esc(t('runningBadge'))}</span>` : ''}</div>
          <div class="app-card-cat">${esc(t(CAT_LABELS[app.category] || 'catAll'))}</div>
        </div>
        <button type="button" class="app-pin-btn ${isPinned ? 'active' : ''}" data-pin-id="${esc(app.id)}" title="${esc(t(isPinned ? 'unpinApp' : 'pinApp'))}" aria-label="${esc(t(isPinned ? 'unpinApp' : 'pinApp'))}">
          ${window.ShriradhakrishnaApp.ICONS.pin}
        </button>
      </div>
      <p class="app-card-desc">${esc(pick(app.desc))}</p>
      <div class="app-card-footer">
        <span class="status-dot-label" data-ping-app="${esc(app.id)}">
          <span class="status-dot ${st}"></span>
          <span class="status-text">${esc(stLabel)}</span>
        </span>
        <button type="button" class="btn btn-primary btn-sm launch-module-btn" data-module-id="${esc(app.id)}">
          ${esc(t('openApp'))} ${window.ShriradhakrishnaApp.ICONS.arrowRight}
        </button>
      </div>
    </article>`;
  }

  async function render() {
    const panel = document.getElementById('view-home');
    if (!panel) return;
    const t = window.ShriradhakrishnaI18n.t;
    const pick = window.ShriradhakrishnaI18n.pick;
    const esc = window.ShriradhakrishnaApp.esc;
    const prefs = window.ShriradhakrishnaDB.getPrefs();
    const pinnedIds = Array.isArray(prefs.pinnedApps) ? prefs.pinnedApps : [];

    const [videos, clips, posts, feeds, history] = await Promise.all([
      window.ShriradhakrishnaDB.getAll('videos'),
      window.ShriradhakrishnaDB.getAll('clips'),
      window.ShriradhakrishnaDB.getAll('posts'),
      window.ShriradhakrishnaDB.getAll('feeds'),
      window.ShriradhakrishnaDB.getAll('history')
    ]);

    const hasDemo = videos.some((v) => v.isDemo) || posts.some((p) => p.isDemo) || clips.some((c) => c.isDemo);
    const installPrompt = window.ShriradhakrishnaApp.getInstallPrompt();

    const filteredApps = APPS.filter((a) => {
      if (activeCat === 'all') return true;
      if (activeCat === 'pinned') return pinnedIds.includes(a.id);
      return a.category === activeCat;
    });

    const pinnedApps = APPS.filter((a) => pinnedIds.includes(a.id));
    const runningIds = window.ShriMiniApps ? window.ShriMiniApps.getRunningIds() : [];

    // Recent activity items (watch history + newest posts)
    const recentItems = [
      ...history.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)).slice(0, 3).map((h) => ({
        type: 'video',
        id: h.videoId || h.id,
        title: pick(h.title),
        meta: `${t('resumeFrom')} ${window.ShriradhakrishnaApp.formatDuration(h.positionSec || 0)}`
      })),
      ...posts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 3).map((p) => ({
        type: 'post',
        id: p.id,
        title: pick(p.text).slice(0, 68),
        meta: `${p.channelHandle} · ${window.ShriradhakrishnaI18n.formatRelative(p.createdAt)}`
      }))
    ].slice(0, 4);

    panel.innerHTML = `
      <div class="view-header">
        <div>
          <h1>${esc(t('homeTitle'))}</h1>
          <p class="view-subtitle">${esc(t('homeSubtitle').replace('{n}', String(APPS.length)))}</p>
        </div>
        <div class="view-header-actions">
          ${hasDemo ? `<button type="button" class="btn btn-sm" id="ecoManageDemoBtn"><span class="status-dot online"></span>${esc(t('demoBadge'))}</button>` : ''}
          <button type="button" class="btn btn-sm" id="ecoPingAllBtn">${esc(t('pingRefresh'))}</button>
          <button type="button" class="btn btn-primary btn-sm" id="ecoOpenStudioBtn">${esc(t('openStudioQuick'))}</button>
        </div>
      </div>

      ${installPrompt ? `
        <div class="pwa-banner">
          <div class="pwa-banner-info">
            <img src="./assets/icons/shriradhakrishna-sarvam-icon.svg?v=20261229" alt="Shriradhakrishna Sarvam" width="40" height="40" style="border-radius:10px;object-fit:cover;">
            <div>
              <strong>${esc(t('installTitle'))}</strong>
              <div class="field-hint">${esc(t('installSubtitle'))}</div>
            </div>
          </div>
          <div class="view-header-actions">
            <button type="button" class="btn btn-ghost btn-sm" id="pwaDismissBtn">${esc(t('dismiss'))}</button>
            <button type="button" class="btn btn-primary btn-sm" id="pwaInstallBtn">${esc(t('installBtn'))}</button>
          </div>
        </div>
      ` : ''}

      <div class="activity-strip">
        <div class="activity-tile">
          <span class="activity-tile-label">${esc(t('statPinned'))}</span>
          <span class="activity-tile-value">${pinnedIds.length}</span>
          <span class="activity-tile-sub">${esc(t('statOfSeven').replace('{n}', String(APPS.length)))}</span>
        </div>
        <div class="activity-tile">
          <span class="activity-tile-label">${esc(t('statVideos'))}</span>
          <span class="activity-tile-value">${videos.length + clips.length}</span>
          <span class="activity-tile-sub">${esc(t('statLocalCatalog'))}</span>
        </div>
        <div class="activity-tile">
          <span class="activity-tile-label">${esc(t('statPosts'))}</span>
          <span class="activity-tile-value">${posts.length}</span>
          <span class="activity-tile-sub">${esc(t('statChronological'))}</span>
        </div>
        <div class="activity-tile">
          <span class="activity-tile-label">${esc(t('statFeeds'))}</span>
          <span class="activity-tile-value">${feeds.length}</span>
          <span class="activity-tile-sub">${esc(t('statDecentralized'))}</span>
        </div>
      </div>

      ${pinnedApps.length ? `
        <div class="section-heading-row">
          <h2>${esc(t('pinnedHeading'))}</h2>
        </div>
        <div class="recent-strip" style="margin-bottom:1.25rem;">
          ${pinnedApps.map((app) => `
            <button type="button" class="recent-item-card launch-module-btn" data-module-id="${esc(app.id)}">
              ${renderAppIcon(app, 'app-icon-tile', 'width:40px;height:40px;font-size:1.1rem;')}
              <span style="min-width:0;flex:1;">
                <strong style="display:block;font-size:var(--fs-sm);color:var(--text-primary);">${esc(pick(app.name))}${runningIds.includes(app.id) ? `<span class="app-card-running-pill">${esc(t('runningBadge'))}</span>` : ''}</strong>
                <span class="field-hint">${esc(t(CAT_LABELS[app.category]))}</span>
              </span>
              ${window.ShriradhakrishnaApp.ICONS.arrowRight}
            </button>
          `).join('')}
        </div>
      ` : ''}

      <div class="section-heading-row">
        <h2>${esc(t('allModulesHeading').replace('{n}', String(APPS.length)))}</h2>
      </div>

      <div class="filter-row-scroll" role="tablist" aria-label="Module categories">
        ${Object.keys(CAT_LABELS).map((cat) => `
          <button type="button" class="chip ${activeCat === cat ? 'active' : ''}" data-eco-cat="${cat}">${esc(t(CAT_LABELS[cat]))}</button>
        `).join('')}
      </div>

      <div class="ecosystem-grid">
        ${filteredApps.map((a) => renderAppCard(a, pinnedIds, runningIds)).join('')}
      </div>

      <div class="section-heading-row" style="margin-top:1.75rem;">
        <h2>${esc(t('recentHeading'))}</h2>
      </div>
      ${recentItems.length ? `
        <div class="recent-strip">
          ${recentItems.map((it) => `
            <button type="button" class="recent-item-card" data-recent-type="${esc(it.type)}" data-recent-id="${esc(it.id)}">
              <span class="avatar avatar-sm">${it.type === 'video' ? '▶' : '✎'}</span>
              <span style="min-width:0;flex:1;">
                <strong style="display:block;font-size:var(--fs-sm);color:var(--text-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(it.title)}</strong>
                <span class="field-hint">${esc(it.meta)}</span>
              </span>
            </button>
          `).join('')}
        </div>
      ` : `<div class="empty-state"><p>${esc(t('recentEmpty'))}</p></div>`}
    `;

    // Bind events
    panel.querySelectorAll('[data-eco-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.ecoCat;
        render();
      });
    });

    panel.querySelectorAll('[data-pin-id]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = btn.dataset.pinId;
        const cur = window.ShriradhakrishnaDB.getPrefs().pinnedApps || [];
        const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id];
        window.ShriradhakrishnaDB.savePrefs({ pinnedApps: next });
        render();
      });
    });

    panel.querySelectorAll('.launch-module-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        window.openModuleInApp(btn.dataset.moduleId);
      });
    });

    panel.querySelectorAll('[data-launch-card]').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-pin-id]')) return;
        window.openModuleInApp(card.dataset.launchCard);
      });
      card.addEventListener('keydown', (e) => {
        if (e.target.closest('[data-pin-id]')) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          window.openModuleInApp(card.dataset.launchCard);
        }
      });
    });

    panel.querySelectorAll('[data-recent-type]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (btn.dataset.recentType === 'video') {
          window.ShriradhakrishnaApp.navigate('videos', { watchId: btn.dataset.recentId });
        } else {
          window.ShriradhakrishnaApp.navigate('microblog');
        }
      });
    });

    const pingBtn = document.getElementById('ecoPingAllBtn');
    if (pingBtn) pingBtn.addEventListener('click', pingAll);

    const studioBtn = document.getElementById('ecoOpenStudioBtn');
    if (studioBtn) studioBtn.addEventListener('click', () => window.ShriradhakrishnaApp.navigate('studio'));

    const demoBtn = document.getElementById('ecoManageDemoBtn');
    if (demoBtn) demoBtn.addEventListener('click', () => window.ShriradhakrishnaApp.navigate('vault'));

    const installBtn = document.getElementById('pwaInstallBtn');
    if (installBtn) {
      installBtn.addEventListener('click', async () => {
        await window.ShriradhakrishnaApp.triggerInstall();
        render();
      });
    }
    const dismissBtn = document.getElementById('pwaDismissBtn');
    if (dismissBtn) dismissBtn.addEventListener('click', () => window.ShriradhakrishnaApp.dismissInstallBanner());

    bindIconFallbacks(panel);

    // Kick off gentle initial ping once per session
    if (Object.keys(statusMap).length === 0) {
      pingAll();
    }
  }

  return { APPS, render, pingAll, renderAppIcon, getAppIconUrl };
})();
