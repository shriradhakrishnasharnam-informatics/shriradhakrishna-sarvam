/*
 * Shriradhakrishnasharnam Informatics — Shriradhakrishna Software Ecosystem
 * Copyright (C) 2026 Shriradhakrishnasharnam Informatics
 * Founder: B. R. Shriradhakrishnasharnam
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * See LICENSE for full AGPLv3 terms and NOTICE for trademark & commercial licensing.
 */

window.ShriradhakrishnaClips = (() => {
  const SPEED_STEPS = [1, 1.25, 1.5, 2, 0.75];
  let clipMode = 'official'; // official | local
  let muted = true;
  let speedIdx = 0;
  let clipsList = [];
  let officialShorts = [];
  let activeOfficialIdx = 0;
  let officialPlaylistMode = false;
  let cachedFeeds = null;
  let players = new Map(); // clipId -> canvasPlayer
  let blobUrls = [];
  let observer = null;
  let keyHandler = null;
  let activeIndex = 0;

  function onLeave() {
    players.forEach((p) => p.destroy());
    players.clear();
    blobUrls.forEach((u) => URL.revokeObjectURL(u));
    blobUrls = [];
    if (observer) {
      observer.disconnect();
      observer = null;
    }
    if (keyHandler) {
      document.removeEventListener('keydown', keyHandler);
      keyHandler = null;
    }
    const iframe = document.getElementById('officialShortIframe');
    if (iframe) iframe.src = 'about:blank';
  }

  function linkifyCaption(text) {
    const esc = window.ShriradhakrishnaApp.esc;
    return esc(text).replace(/(#[\p{L}\p{N}_]+)/gu, (tag) =>
      `<button type="button" class="hashtag-link" data-clip-tag="${esc(tag)}">${esc(tag)}</button>`
    );
  }

  function selectOfficialClipByIndex(idx) {
    if (!officialShorts.length) return -1;
    const clamped = Math.max(0, Math.min(officialShorts.length - 1, Number(idx) || 0));
    activeOfficialIdx = clamped;
    officialPlaylistMode = false;
    return clamped;
  }

  function getOfficialClipState() {
    return {
      clipMode,
      activeOfficialIdx,
      activeClipId: officialShorts[activeOfficialIdx]?.id || '',
      officialPlaylistMode
    };
  }

  async function renderOfficialShorts(panel, forceRefresh = false) {
    onLeave();
    const OM = window.ShriradhakrishnaOfficialMedia;
    const t = window.ShriradhakrishnaI18n.t;
    const esc = window.ShriradhakrishnaApp.esc;
    const formatDate = window.ShriradhakrishnaI18n.formatDate;

    if (!cachedFeeds || forceRefresh) {
      cachedFeeds = OM ? await OM.loadOfficialMediaFeeds(forceRefresh) : { channels: { shorts: { items: [] } } };
    }
    const ch = (cachedFeeds && cachedFeeds.channels && cachedFeeds.channels.shorts)
      ? cachedFeeds.channels.shorts
      : (OM ? OM.OFFICIAL_CHANNELS.shorts : { name: 'Shriradhakrishnasharnam Shorts', handle: '@ShriradhakrishnasharnamShorts', items: [] });
    officialShorts = Array.isArray(ch.items) ? ch.items : [];
    if (activeOfficialIdx >= officialShorts.length) activeOfficialIdx = 0;

    const online = typeof navigator === 'undefined' ? true : navigator.onLine !== false;
    const activeClip = officialShorts[activeOfficialIdx] || null;
    const usePlaylist = officialPlaylistMode || !activeClip;
    const embedUrl = OM
      ? (usePlaylist
          ? OM.buildYouTubePlaylistEmbedUrl(ch.uploadsPlaylistId || ch.shortsPlaylistId)
          : OM.buildYouTubeEmbedUrl(activeClip.id, { loop: true }))
      : '';
    const watchUrl = activeClip && OM ? OM.buildYouTubeWatchUrl(activeClip.id, true) : (ch.channelUrl || 'https://www.youtube.com/@ShriradhakrishnasharnamShorts');
    const subscribeUrl = ch.subscribeUrl || 'https://www.youtube.com/@ShriradhakrishnasharnamShorts?sub_confirmation=1';

    const stageContent = !online
      ? `<div class="offline-embed-card">
           ${activeClip?.thumbnailUrl ? `<img class="offline-thumb-bg" src="${esc(activeClip.thumbnailUrl)}" alt="" loading="lazy">` : ''}
           ${OM ? OM.ICONS.wifiOff : ''}
           <strong>${esc(t('offlineEmbedTitle'))}</strong>
           <p class="field-hint">${esc(t('offlineEmbedDesc'))}</p>
           ${activeClip ? `<strong style="font-size:var(--fs-sm);">${esc(activeClip.title)}</strong>` : ''}
         </div>`
      : (embedUrl
          ? `<iframe id="officialShortIframe" src="${esc(embedUrl)}" title="${esc(activeClip ? activeClip.title : ch.name)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`
          : `<div class="offline-embed-card"><strong>${esc(t('clipEmpty'))}</strong></div>`);

    panel.innerHTML = `
      <div class="view-header" style="width:100%;max-width:1120px;margin:0 auto 0.75rem;">
        <div>
          <h1 style="font-size:var(--fs-lg);">${esc(t('clipsTitle'))}</h1>
          <p class="view-subtitle">${esc(t('clipsSubtitle'))}</p>
        </div>
        <div class="view-header-actions">
          <button type="button" class="btn btn-primary btn-sm" id="clipsAddStudioBtn">+ ${esc(t('clipAddBtn'))}</button>
        </div>
      </div>

      <div class="video-subtabs" role="tablist" style="width:100%;max-width:1120px;margin:0 auto 0.85rem;">
        <button type="button" class="chip active" data-clip-mode="official">${esc(t('clipTabOfficial'))}</button>
        <button type="button" class="chip" data-clip-mode="local">${esc(t('clipTabLocal'))}</button>
      </div>

      <div class="official-channel-header" style="width:100%;max-width:1120px;margin:0 auto 0.9rem;">
        <div class="official-channel-id">
          <span class="official-brand-badge shorts-badge">${OM ? OM.ICONS.shortsMark : ''}</span>
          <div class="official-channel-meta">
            <h2>
              <span>${esc(ch.name || t('officialShortsName'))}</span>
              <span class="official-verified-icon" title="Official">${OM ? OM.ICONS.verified : ''}</span>
            </h2>
            <p>${esc(ch.handle || '@ShriradhakrishnasharnamShorts')} · ${officialShorts.length} ${esc(t('clipsCountSuffix'))}</p>
          </div>
        </div>
        <div class="official-channel-actions">
          <button type="button" class="btn btn-sm ${usePlaylist && officialShorts.length ? 'btn-primary' : ''}" id="shortsTogglePlaylistBtn" style="min-height:44px;">
            ${OM ? OM.ICONS.playlist : ''} <span>${esc(t(usePlaylist && officialShorts.length ? 'allClipsGrid' : 'continuousShortsPlaylist'))}</span>
          </button>
          <a class="social-cta-btn social-cta-outline ${!online ? 'is-offline' : ''}" href="${esc(ch.channelUrl || 'https://www.youtube.com/@ShriradhakrishnasharnamShorts')}" target="_blank" rel="noopener noreferrer" data-outbound-social="1">
            ${window.ShriradhakrishnaApp.ICONS.external} <span>${esc(t('openOnYouTube'))}</span>
          </a>
          <a class="social-cta-btn social-cta-yt ${!online ? 'is-offline' : ''}" href="${esc(subscribeUrl)}" target="_blank" rel="noopener noreferrer" data-outbound-social="1" aria-label="${esc(t('subscribeShortsBtn'))} — ${esc(ch.handle)}">
            ${OM ? OM.ICONS.ytBell : ''} <span>${esc(t('subscribeShortsBtn'))}</span>
          </a>
        </div>
      </div>

      <p class="in-app-note-line" style="width:100%;max-width:1120px;margin:0 auto 0.75rem;">${esc(t('inAppPlaybackNote'))}</p>

      <div class="official-shorts-layout" style="max-width:1120px;margin:0 auto;">
        <div class="official-shorts-stage-col">
          <div class="official-shorts-frame-wrap" id="officialShortsStage">
            ${stageContent}
          </div>

          <div class="official-shorts-controls">
            <div class="official-shorts-nav">
              <button type="button" class="btn btn-sm btn-icon" id="shortPrevBtn" ${officialShorts.length <= 1 || activeOfficialIdx === 0 ? 'disabled' : ''} title="${esc(t('clipPrev'))}" aria-label="${esc(t('clipPrev'))}">
                ${OM ? OM.ICONS.arrowUp : '↑'}
              </button>
              <button type="button" class="btn btn-sm btn-icon" id="shortNextBtn" ${officialShorts.length <= 1 || activeOfficialIdx >= officialShorts.length - 1 ? 'disabled' : ''} title="${esc(t('clipNext'))}" aria-label="${esc(t('clipNext'))}">
                ${OM ? OM.ICONS.arrowDown : '↓'}
              </button>
              <span class="field-hint" style="font-variant-numeric:tabular-nums;margin-left:0.25rem;">
                ${officialShorts.length ? `${activeOfficialIdx + 1} / ${officialShorts.length}` : '—'}
              </span>
            </div>
            <a class="social-cta-btn social-cta-yt ${!online ? 'is-offline' : ''}" href="${esc(subscribeUrl)}" target="_blank" rel="noopener noreferrer" data-outbound-social="1" style="padding:0.4rem 0.9rem;font-size:var(--fs-xs);">
              ${OM ? OM.ICONS.ytBell : ''} <span>${esc(t('subscribeBtn'))}</span>
            </a>
          </div>

          ${activeClip && !usePlaylist ? `
            <div class="official-shorts-meta">
              <div style="font-weight:700;font-size:var(--fs-sm);line-height:1.4;">${esc(activeClip.title)}</div>
              <div class="field-hint" style="margin-top:0.25rem;">
                ${esc(formatDate(activeClip.publishedAt))}
                ${activeClip.views ? ` · ${window.ShriradhakrishnaI18n.formatCount(activeClip.views)} ${esc(t('views'))}` : ''}
              </div>
              ${activeClip.descriptionExcerpt ? `<p class="field-hint" style="margin-top:0.45rem;line-height:1.5;">${esc(activeClip.descriptionExcerpt)}</p>` : ''}
              <div style="margin-top:0.55rem;">
                <a class="btn btn-sm" href="${esc(watchUrl)}" target="_blank" rel="noopener noreferrer" data-outbound-social="1">
                  ${window.ShriradhakrishnaApp.ICONS.external} <span>${esc(t('openOnYouTube'))}</span>
                </a>
              </div>
            </div>
          ` : ''}
        </div>

        <div>
          <h2 style="font-size:var(--fs-md);margin-bottom:0.65rem;display:flex;align-items:center;gap:0.4rem;">
            ${OM ? OM.ICONS.grid : ''} <span>${esc(t('allClipsGrid'))} (${officialShorts.length})</span>
          </h2>
          ${officialShorts.length ? `
            <div class="official-shorts-grid">
              ${officialShorts.map((item, idx) => {
                const isActive = !usePlaylist && idx === activeOfficialIdx;
                return `
                  <button type="button" class="short-thumb-card ${isActive ? 'is-playing' : ''}" data-official-short-idx="${idx}" aria-pressed="${isActive ? 'true' : 'false'}">
                    <div class="short-thumb-media">
                      <img src="${esc(item.thumbnailUrl || (OM ? OM.buildThumbnailUrl(item.id) : ''))}" alt="${esc(item.title)}" loading="lazy">
                      <div class="video-play-overlay"><span class="video-play-circle">${window.ShriradhakrishnaApp.ICONS.play}</span></div>
                    </div>
                    <div class="short-thumb-title">${esc(item.title)}</div>
                  </button>`;
              }).join('')}
            </div>
          ` : `<div class="empty-state"><p>${esc(t('clipEmpty'))}</p></div>`}
        </div>
      </div>
    `;

    if (OM) OM.bindOutboundOfflineGuard(panel);

    panel.querySelectorAll('[data-clip-mode]').forEach((b) => {
      b.addEventListener('click', () => {
        clipMode = b.dataset.clipMode;
        render();
      });
    });

    const addBtn = document.getElementById('clipsAddStudioBtn');
    if (addBtn) addBtn.addEventListener('click', () => window.ShriradhakrishnaApp.navigate('studio', { tab: 'clip' }));

    const plBtn = document.getElementById('shortsTogglePlaylistBtn');
    if (plBtn) {
      plBtn.addEventListener('click', () => {
        if (!officialShorts.length) return;
        officialPlaylistMode = !officialPlaylistMode;
        renderOfficialShorts(panel);
      });
    }

    const prevBtn = document.getElementById('shortPrevBtn');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (activeOfficialIdx > 0) {
          selectOfficialClipByIndex(activeOfficialIdx - 1);
          renderOfficialShorts(panel);
        }
      });
    }

    const nextBtn = document.getElementById('shortNextBtn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (activeOfficialIdx < officialShorts.length - 1) {
          selectOfficialClipByIndex(activeOfficialIdx + 1);
          renderOfficialShorts(panel);
        }
      });
    }

    panel.querySelectorAll('[data-official-short-idx]').forEach((card) => {
      card.addEventListener('click', () => {
        selectOfficialClipByIndex(Number(card.dataset.officialShortIdx));
        renderOfficialShorts(panel).then(() => {
          const stEl = document.getElementById('officialShortsStage');
          if (stEl) stEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
      });
    });

    keyHandler = (e) => {
      if (window.ShriradhakrishnaApp.getCurrentRoute() !== 'clips' || clipMode !== 'official') return;
      if (e.target.matches('input, textarea, select')) return;
      if (e.key === 'ArrowDown' && activeOfficialIdx < officialShorts.length - 1) {
        e.preventDefault();
        selectOfficialClipByIndex(activeOfficialIdx + 1);
        renderOfficialShorts(panel);
      } else if (e.key === 'ArrowUp' && activeOfficialIdx > 0) {
        e.preventDefault();
        selectOfficialClipByIndex(activeOfficialIdx - 1);
        renderOfficialShorts(panel);
      }
    };
    document.addEventListener('keydown', keyHandler);
  }

  async function openClipComments(clip) {
    const t = window.ShriradhakrishnaI18n.t;
    const pick = window.ShriradhakrishnaI18n.pick;
    const esc = window.ShriradhakrishnaApp.esc;
    const all = (await window.ShriradhakrishnaDB.getAll('comments'))
      .filter((c) => c.targetType === 'clip' && c.targetId === clip.id)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    const bodyHtml = `
      <div class="comments-section">
        <form id="clipCmtForm" style="display:flex;gap:0.5rem;">
          <input class="input" id="clipCmtInput" placeholder="${esc(t('commentPlaceholder'))}" required>
          <button type="submit" class="btn btn-primary btn-sm">${esc(t('postComment'))}</button>
        </form>
        ${all.length ? all.map((c) => `
          <div class="comment-item">
            <strong style="font-size:var(--fs-sm);">${esc(c.authorName)} <span class="field-hint">${esc(c.authorHandle)} · ${esc(window.ShriradhakrishnaI18n.formatRelative(c.createdAt))}</span></strong>
            <div style="font-size:var(--fs-sm);">${esc(pick(c.text))}</div>
          </div>
        `).join('') : `<p class="field-hint">${esc(t('searchNoResults'))}</p>`}
      </div>`;

    window.ShriradhakrishnaApp.openModal({
      title: `${t('clipCommentDrawer')} (${all.length})`,
      bodyHtml,
      onMount: (bodyEl) => {
        bodyEl.querySelector('#clipCmtForm').addEventListener('submit', async (e) => {
          e.preventDefault();
          const val = bodyEl.querySelector('#clipCmtInput').value.trim();
          if (!val) return;
          const p = window.ShriradhakrishnaDB.getPrefs().profile;
          await window.ShriradhakrishnaDB.put('comments', {
            id: window.ShriradhakrishnaDB.uid('cmt'),
            targetType: 'clip',
            targetId: clip.id,
            parentId: null,
            authorName: p.name,
            authorHandle: p.handle,
            text: val,
            isDemo: false,
            createdAt: new Date().toISOString()
          });
          openClipComments(clip);
        });
      }
    });
  }

  function scrollToClip(index) {
    const scroller = document.getElementById('clipsScroller');
    if (!scroller || !clipsList.length) return;
    const clamped = Math.max(0, Math.min(clipsList.length - 1, index));
    activeIndex = clamped;
    scroller.scrollTo({ top: clamped * scroller.clientHeight, behavior: 'smooth' });
  }

  async function renderLocalClips(panel, opts = {}) {
    onLeave();
    const t = window.ShriradhakrishnaI18n.t;
    const pick = window.ShriradhakrishnaI18n.pick;
    const esc = window.ShriradhakrishnaApp.esc;
    const prefs = window.ShriradhakrishnaDB.getPrefs();
    const currentSpeed = SPEED_STEPS[speedIdx];

    clipsList = (await window.ShriradhakrishnaDB.getAll('clips'))
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    const tabsHtml = `
      <div class="video-subtabs" role="tablist" style="width:100%;max-width:440px;margin-bottom:0.55rem;">
        <button type="button" class="chip" data-clip-mode="official">${esc(t('clipTabOfficial'))}</button>
        <button type="button" class="chip active" data-clip-mode="local">${esc(t('clipTabLocal'))}</button>
      </div>`;

    if (!clipsList.length) {
      panel.innerHTML = `
        <div class="clips-shell">
          ${tabsHtml}
          <div class="empty-state" style="margin:2rem auto;max-width:520px;">
            <h3>${esc(t('clipEmpty'))}</h3>
            <button type="button" class="btn btn-primary btn-sm" id="clipEmptyAddBtn">+ ${esc(t('clipAddBtn'))}</button>
          </div>
        </div>`;
      panel.querySelectorAll('[data-clip-mode]').forEach((b) => b.addEventListener('click', () => { clipMode = b.dataset.clipMode; render(); }));
      document.getElementById('clipEmptyAddBtn').addEventListener('click', () => window.ShriradhakrishnaApp.navigate('studio', { tab: 'clip' }));
      return;
    }

    const likedSet = new Set(prefs.likedClips || []);
    const savedSet = new Set(prefs.bookmarkedClips || []);
    const allComments = await window.ShriradhakrishnaDB.getAll('comments');

    const slidesHtml = [];
    for (const c of clipsList) {
      let src = c.mediaUrl || '';
      if (!src && c.blobId) {
        const u = await window.ShriAdapter.getMediaBlobUrl(c.blobId);
        if (u) {
          blobUrls.push(u);
          src = u;
        }
      }

      const isLiked = likedSet.has(c.id);
      const isSaved = savedSet.has(c.id);
      const cmtCount = allComments.filter((cm) => cm.targetType === 'clip' && cm.targetId === c.id).length;

      slidesHtml.push(`
        <article class="clip-slide" data-clip-id="${esc(c.id)}" data-clip-index="${slidesHtml.length}">
          ${src
            ? `<video class="clip-media" src="${esc(src)}" playsinline ${prefs.autoLoopClips !== false ? 'loop' : ''} ${muted ? 'muted' : ''}></video>`
            : `<canvas class="clip-media" width="540" height="960" data-clip-canvas="${esc(c.id)}"></canvas>`}
          <div class="clip-gradient-scrim"></div>
          <div class="clip-pause-indicator">${window.ShriradhakrishnaApp.ICONS.play}</div>

          <div class="clip-action-rail">
            <button type="button" class="clip-rail-btn ${isLiked ? 'active' : ''}" data-clip-like="${esc(c.id)}" aria-label="${esc(t('like'))}">
              <span class="clip-rail-circle">${window.ShriradhakrishnaApp.ICONS.heart}</span>
              <span>${(c.likes || 0) + (isLiked ? 1 : 0)}</span>
            </button>
            <button type="button" class="clip-rail-btn" data-clip-cmt="${esc(c.id)}" aria-label="${esc(t('clipComments'))}">
              <span class="clip-rail-circle">${window.ShriradhakrishnaApp.ICONS.comment}</span>
              <span>${cmtCount}</span>
            </button>
            <button type="button" class="clip-rail-btn ${isSaved ? 'active' : ''}" data-clip-save="${esc(c.id)}" aria-label="${esc(t('clipBookmark'))}">
              <span class="clip-rail-circle">${window.ShriradhakrishnaApp.ICONS.bookmark}</span>
              <span>${esc(t(isSaved ? 'clipSaved' : 'clipBookmark'))}</span>
            </button>
            <button type="button" class="clip-rail-btn" data-clip-mute="1" aria-label="${esc(t(muted ? 'clipUnmute' : 'clipMute'))}">
              <span class="clip-rail-circle">${muted ? window.ShriradhakrishnaApp.ICONS.volumeOff : window.ShriradhakrishnaApp.ICONS.volumeOn}</span>
              <span>${esc(t(muted ? 'clipUnmute' : 'clipMute'))}</span>
            </button>
            <button type="button" class="clip-rail-btn" data-clip-speed="1" aria-label="${esc(t('clipSpeed'))}">
              <span class="clip-rail-circle" style="font-size:0.78rem;font-weight:700;">${currentSpeed}x</span>
              <span>${esc(t('clipSpeed'))}</span>
            </button>
            <button type="button" class="clip-rail-btn" data-clip-share="${esc(c.id)}" aria-label="${esc(t('clipShareCard'))}">
              <span class="clip-rail-circle">${window.ShriradhakrishnaApp.ICONS.share}</span>
              <span>${esc(t('clipShareCard'))}</span>
            </button>
          </div>

          <div class="clip-overlay-info">
            <div class="clip-creator-row">
              ${window.ShriradhakrishnaApp.avatarHtml(c.channelName, c.channelHandle === '@shri_informatics' ? './assets/icons/shriradhakrishnasharnam-informatics-logo.svg' : '', 'avatar-sm')}
              <span class="clip-handle">${esc(c.channelHandle)}</span>
            </div>
            <div class="clip-caption" title="${esc(t('clipExpandedHint'))}">${linkifyCaption(pick(c.caption))}</div>
          </div>

          <div class="clip-scrubber" data-clip-scrub="${esc(c.id)}">
            <div class="clip-scrubber-fill" id="clipFill-${esc(c.id)}"></div>
          </div>
        </article>
      `);
    }

    panel.innerHTML = `
      <div class="clips-shell">
        ${tabsHtml}
        <div class="clips-toolbar">
          <div style="display:flex;align-items:center;gap:0.5rem;">
            <h1 style="font-size:var(--fs-lg);">${esc(t('clipsTitle'))}</h1>
            <span class="badge">${esc(t('clipSwipeHint'))}</span>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="clipsAddStudioBtn">+ ${esc(t('clipAddBtn'))}</button>
        </div>

        <div class="clips-scroller" id="clipsScroller">
          ${slidesHtml.join('')}
        </div>

        <div class="clips-nav-arrows">
          <button type="button" class="btn btn-icon" id="clipPrevBtn" title="${esc(t('clipPrev'))}" aria-label="${esc(t('clipPrev'))}">↑</button>
          <button type="button" class="btn btn-icon" id="clipNextBtn" title="${esc(t('clipNext'))}" aria-label="${esc(t('clipNext'))}">↓</button>
        </div>
      </div>
    `;

    panel.querySelectorAll('[data-clip-mode]').forEach((b) => {
      b.addEventListener('click', () => {
        clipMode = b.dataset.clipMode;
        render();
      });
    });

    document.getElementById('clipsAddStudioBtn').addEventListener('click', () => window.ShriradhakrishnaApp.navigate('studio', { tab: 'clip' }));
    document.getElementById('clipPrevBtn').addEventListener('click', () => scrollToClip(activeIndex - 1));
    document.getElementById('clipNextBtn').addEventListener('click', () => scrollToClip(activeIndex + 1));

    clipsList.forEach((c) => {
      const slide = panel.querySelector(`[data-clip-id="${c.id}"]`);
      const fill = document.getElementById(`clipFill-${c.id}`);
      const videoEl = slide.querySelector('video');
      const canvasEl = slide.querySelector('canvas');

      if (canvasEl) {
        const cp = window.ShriDemo.createCanvasPlayer(canvasEl, {
          title: '',
          symbol: c.symbol || 'श्री',
          palette: c.palette || ['#D84315', '#5D1032'],
          durationSec: c.durationSec || 18,
          speed: currentSpeed,
          loop: prefs.autoLoopClips !== false,
          onTimeUpdate: (cur, dur) => {
            if (fill) fill.style.width = `${(cur / Math.max(1, dur)) * 100}%`;
          }
        });
        players.set(c.id, cp);
      } else if (videoEl) {
        videoEl.playbackRate = currentSpeed;
        videoEl.addEventListener('timeupdate', () => {
          if (fill && videoEl.duration) {
            fill.style.width = `${(videoEl.currentTime / videoEl.duration) * 100}%`;
          }
        });
      }

      slide.addEventListener('click', (e) => {
        if (e.target.closest('.clip-action-rail, .clip-caption, .clip-scrubber, button')) return;
        if (videoEl) {
          if (videoEl.paused) {
            videoEl.play().catch(() => {});
            slide.classList.remove('paused');
          } else {
            videoEl.pause();
            slide.classList.add('paused');
          }
        } else if (players.has(c.id)) {
          const isNowPlaying = players.get(c.id).toggle();
          slide.classList.toggle('paused', !isNowPlaying);
        }
      });

      slide.querySelector('.clip-caption').addEventListener('click', (e) => {
        if (e.target.closest('[data-clip-tag]')) return;
        e.currentTarget.classList.toggle('expanded');
      });

      slide.querySelectorAll('[data-clip-tag]').forEach((tagBtn) => {
        tagBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          window.ShriradhakrishnaApp.navigate('microblog', { tag: tagBtn.dataset.clipTag });
        });
      });

      slide.querySelector('[data-clip-scrub]').addEventListener('click', (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const frac = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        if (videoEl && videoEl.duration) {
          videoEl.currentTime = frac * videoEl.duration;
        } else if (players.has(c.id)) {
          const p = players.get(c.id);
          p.seek(frac * p.getDuration());
        }
      });
    });

    panel.querySelectorAll('[data-clip-like]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.clipLike;
        const cur = window.ShriradhakrishnaDB.getPrefs().likedClips || [];
        const has = cur.includes(id);
        window.ShriradhakrishnaDB.savePrefs({ likedClips: has ? cur.filter((x) => x !== id) : [...cur, id] });
        btn.classList.toggle('active', !has);
        const clip = clipsList.find((x) => x.id === id);
        btn.querySelector('span:last-child').textContent = (clip?.likes || 0) + (!has ? 1 : 0);
      });
    });

    panel.querySelectorAll('[data-clip-save]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.clipSave;
        const cur = window.ShriradhakrishnaDB.getPrefs().bookmarkedClips || [];
        const has = cur.includes(id);
        window.ShriradhakrishnaDB.savePrefs({ bookmarkedClips: has ? cur.filter((x) => x !== id) : [...cur, id] });
        btn.classList.toggle('active', !has);
        btn.querySelector('span:last-child').textContent = t(!has ? 'clipSaved' : 'clipBookmark');
      });
    });

    panel.querySelectorAll('[data-clip-cmt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const clip = clipsList.find((x) => x.id === btn.dataset.clipCmt);
        if (clip) openClipComments(clip);
      });
    });

    panel.querySelectorAll('[data-clip-mute]').forEach((btn) => {
      btn.addEventListener('click', () => {
        muted = !muted;
        panel.querySelectorAll('video').forEach((v) => { v.muted = muted; });
        panel.querySelectorAll('[data-clip-mute]').forEach((b) => {
          b.querySelector('.clip-rail-circle').innerHTML = muted ? window.ShriradhakrishnaApp.ICONS.volumeOff : window.ShriradhakrishnaApp.ICONS.volumeOn;
          b.querySelector('span:last-child').textContent = t(muted ? 'clipUnmute' : 'clipMute');
        });
      });
    });

    panel.querySelectorAll('[data-clip-speed]').forEach((btn) => {
      btn.addEventListener('click', () => {
        speedIdx = (speedIdx + 1) % SPEED_STEPS.length;
        const sp = SPEED_STEPS[speedIdx];
        panel.querySelectorAll('video').forEach((v) => { v.playbackRate = sp; });
        players.forEach((p) => p.setSpeed(sp));
        panel.querySelectorAll('[data-clip-speed]').forEach((b) => {
          b.querySelector('.clip-rail-circle').textContent = `${sp}x`;
        });
      });
    });

    panel.querySelectorAll('[data-clip-share]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const clip = clipsList.find((x) => x.id === btn.dataset.clipShare);
        if (!clip) return;
        window.ShriradhakrishnaApp.generateShareCardPng({
          author: clip.channelName,
          handle: clip.channelHandle,
          body: pick(clip.caption),
          subtitle: t('clipsTitle'),
          filename: `shriradhakrishna-clip-${clip.id}.png`
        });
      });
    });

    const scroller = document.getElementById('clipsScroller');
    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const slide = entry.target;
        const cid = slide.dataset.clipId;
        const vEl = slide.querySelector('video');
        const cp = players.get(cid);
        if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
          activeIndex = Number(slide.dataset.clipIndex) || 0;
          if (vEl && !slide.classList.contains('paused')) vEl.play().catch(() => {});
          if (cp && !slide.classList.contains('paused')) cp.play();
        } else {
          if (vEl) vEl.pause();
          if (cp) cp.pause();
        }
      });
    }, { root: scroller, threshold: [0.6] });

    panel.querySelectorAll('.clip-slide').forEach((sl) => observer.observe(sl));

    if (opts.focusClipId) {
      const idx = clipsList.findIndex((c) => c.id === opts.focusClipId);
      if (idx >= 0) setTimeout(() => scrollToClip(idx), 80);
    }

    keyHandler = (e) => {
      if (window.ShriradhakrishnaApp.getCurrentRoute() !== 'clips' || clipMode !== 'local') return;
      if (e.target.matches('input, textarea, select')) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        scrollToClip(activeIndex + 1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        scrollToClip(activeIndex - 1);
      }
    };
    document.addEventListener('keydown', keyHandler);
  }

  async function render(opts = {}) {
    const panel = document.getElementById('view-clips');
    if (!panel) return;
    if (opts.focusClipId) clipMode = 'local';
    if (opts.mode === 'official' || opts.mode === 'local') clipMode = opts.mode;
    if (clipMode === 'official') {
      return renderOfficialShorts(panel, Boolean(opts.forceRefresh));
    }
    return renderLocalClips(panel, opts);
  }

  return { render, onLeave, selectOfficialClipByIndex, getOfficialClipState };
})();
