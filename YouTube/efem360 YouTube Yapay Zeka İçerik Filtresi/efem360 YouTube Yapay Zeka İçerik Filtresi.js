// ==UserScript==
// @name         efem360 YouTube Yapay Zeka İçerik Filtresi
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  YouTube videolarını ve Shorts içeriklerini "Yapay zeka ile oluşturuldu" (Made with AI) etiketine göre gizler, soluklaştırır veya yalnızca bu içerikleri gösterir.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360%20YouTube%20Yapay%20Zeka%20%C4%B0%C3%A7erik%20Filtresi
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://www.youtube.com/*
// @match        https://m.youtube.com/*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_addStyle
// @run-at       document-start
// @noframes
// @license      GPL 3.0
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360%20YouTube%20Yapay%20Zeka%20%C4%B0%C3%A7erik%20Filtresi/efem360%20YouTube%20Yapay%20Zeka%20%C4%B0%C3%A7erik%20Filtresi.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360%20YouTube%20Yapay%20Zeka%20%C4%B0%C3%A7erik%20Filtresi/efem360%20YouTube%20Yapay%20Zeka%20%C4%B0%C3%A7erik%20Filtresi.js
// ==/UserScript==

/* Slopout for YouTube — silently filters videos YouTube doesn't label as "Made with AI".
 *
 * Fork of Weedout for YouTube (MIT, masteranza/weedout-for-youtube), converted
 * from a Safari extension to a Tampermonkey userscript, with an added
 * "invert" direction that shows only AI-labeled content.
 *
 * How it works:
 *   YouTube only ships the AI-disclosure badge in *watch-page* data
 *   (videoPrimaryInfoRenderer.badges → metadataBadgeRenderer{icon:INFO, label:"AI"}).
 *   Feed/search/related list renderers carry no badge data at all, so for every
 *   video that shows up in a list we make one tiny lookup against YouTube's own
 *   InnerTube `next` endpoint with a `fields` mask (~0.4–1 KB per video, same
 *   origin, no API key needed), cache the verdict in userscript-manager storage,
 *   and collapse flagged items via CSS. Works for regular videos and Shorts alike.
 */
(() => {
  'use strict';

  // ----------------------------------------------------------- storage layer
  // Prefer the userscript-manager API; fall back to localStorage so the script
  // still degrades gracefully if run outside a GM-compatible manager.
  const useGM = typeof GM_getValue === 'function' && typeof GM_setValue === 'function';
  const useLS = !useGM && typeof localStorage !== 'undefined';
  const store = useGM
    ? { get: (k, d) => GM_getValue(k, d), set: (k, v) => GM_setValue(k, v) }
    : useLS
    ? {
        get(k, d) {
          try {
            const s = localStorage.getItem('slopout_' + k);
            return s == null ? d : JSON.parse(s);
          } catch (e) { return d; }
        },
        set(k, v) {
          try { localStorage.setItem('slopout_' + k, JSON.stringify(v)); } catch (e) { /* ignore */ }
        },
      }
    : null;
  if (!store) return; // nowhere to persist verdicts; refuse to run

  const KEY_SETTINGS = 'settings';
  const KEY_CACHE = 'cache_v1';
  const KEY_PULLED = 'totalPulled';
  const KEY_EPOCH = 'cacheEpoch';

  // ------------------------------------------------------------------ config
  const CONTAINERS = [
    'ytd-rich-item-renderer',            // home / subscriptions / channel grid
    'ytd-video-renderer',                // search results, history
    'ytd-compact-video-renderer',        // legacy related sidebar
    'ytd-grid-video-renderer',           // legacy channel grid
    'ytd-playlist-video-renderer',       // playlist page
    'ytd-playlist-panel-video-renderer', // queue / playlist panel on watch
    'ytd-reel-item-renderer',            // legacy Shorts shelf
    'yt-lockup-view-model',              // new related sidebar, grid lockups
    'ytm-shorts-lockup-view-model',      // Shorts shelves
    'ytm-shorts-lockup-view-model-v2',
    'ytm-video-with-context-renderer',   // m.youtube.com
    'ytm-compact-video-renderer',
    'ytm-rich-item-renderer'
  ];
  const CONTAINER_SEL = CONTAINERS.join(',');
  const FIELDS =
    'contents.twoColumnWatchNextResults.results.results.contents.videoPrimaryInfoRenderer.badges';
  const CONCURRENCY = 4;
  const CLEAN_TTL_DAYS = 30;    // re-check "clean" verdicts after this many days
  const FLAGGED_TTL_DAYS = 180; // re-check "AI" verdicts after this many days
  const CACHE_MAX = 30000;
  const DEFAULTS = { enabled: true, mode: 'hide', invert: true, skipShorts: true, v: 0 };

  // AI-badge test, locale-independent first (icon), label text as backup.
  const AI_LABEL_RE = /(^|\s)(AI|IA|KI|ИИ)(:|\s|$)|made with AI|synthetic|altered|generat|sztuczn|künstlich|generiert|génér|sintéti|sintetiz|yapay|生成|생성|人工知能/i;

  // --------------------------------------------------------------- css text
  // Items are marked by the script: [data-aib] = AI-labeled, [data-aib-clean] =
  // checked and *not* labeled. The root carries data-aib-on (master switch),
  // data-aib-mode (hide|dim) and, when inverted, data-aib-invert.
  const CONTENT_CSS = `
/* normal — remove mode: collapse AI-labeled items so the grid/list reflows */
html[data-aib-on][data-aib-mode="hide"]:not([data-aib-invert]) [data-aib] {
  display: none !important;
}

/* normal — dim mode: keep AI-labeled items visible but faded, tagged "AI" */
html[data-aib-on][data-aib-mode="dim"]:not([data-aib-invert]) [data-aib] {
  opacity: 0.15 !important;
  filter: grayscale(1);
  position: relative;
}
html[data-aib-on][data-aib-mode="dim"]:not([data-aib-invert]) [data-aib]:hover {
  opacity: 0.6 !important;
}

/* invert — remove mode: collapse non-AI items, keeping only labeled ones */
html[data-aib-on][data-aib-mode="hide"][data-aib-invert] [data-aib-clean] {
  display: none !important;
}

/* invert — dim mode: fade non-AI items, keep AI-labeled items at full strength */
html[data-aib-on][data-aib-mode="dim"][data-aib-invert] [data-aib-clean] {
  opacity: 0.15 !important;
  filter: grayscale(1);
  position: relative;
}
html[data-aib-on][data-aib-mode="dim"][data-aib-invert] [data-aib-clean]:hover {
  opacity: 0.6 !important;
}

/* dim mode (either direction): tag the AI-labeled items that stay prominent */
html[data-aib-on][data-aib-mode="dim"] [data-aib] { position: relative; }
html[data-aib-on][data-aib-mode="dim"] [data-aib]::after {
  content: "AI";
  position: absolute;
  top: 4px;
  left: 4px;
  z-index: 10;
  padding: 1px 5px;
  border-radius: 4px;
  background: #b91c1c;
  color: #fff;
  font: 700 11px/16px "Roboto", "Helvetica Neue", Arial, sans-serif;
  letter-spacing: 0.4px;
  pointer-events: none;
}
`;

  const PANEL_CSS = `
#slopout-fab {
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 2147483647;
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 7px 12px;
  border: 1px solid rgba(128, 128, 128, 0.4);
  border-radius: 999px;
  background: rgba(28, 28, 28, 0.92);
  color: #f3f4f6;
  font: 600 12px/1 -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
  cursor: pointer;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.35);
}
#slopout-fab:hover { background: rgba(44, 44, 44, 0.95); }
#slopout-fab .slopout-dot { width: 8px; height: 8px; border-radius: 50%; background: #6b7280; }
#slopout-fab.on .slopout-dot { background: #4ade80; }

#slopout-panel {
  --so-bg: #ffffff; --so-fg: #111827; --so-muted: #6b7280; --so-line: #e5e7eb;
  --so-accent: #16a34a; --so-accent-weak: #dcfce7; --so-danger: #b91c1c;
  position: fixed;
  right: 16px;
  bottom: 60px;
  z-index: 2147483647;
  width: 280px;
  border-radius: 12px;
  background: var(--so-bg);
  color: var(--so-fg);
  border: 1px solid var(--so-line);
  box-shadow: 0 10px 32px rgba(0, 0, 0, 0.3);
  font: 13px/1.45 -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
  user-select: none;
}
#slopout-panel[hidden] { display: none !important; }
@media (prefers-color-scheme: dark) {
  #slopout-panel {
    --so-bg: #171c19; --so-fg: #f3f4f6; --so-muted: #9ca3af; --so-line: #2b332e;
    --so-accent: #4ade80; --so-accent-weak: #14331f;
  }
}
@media (max-width: 700px) {
  #slopout-fab { bottom: 56px; }
  #slopout-panel { bottom: 100px; }
}
#slopout-panel .slopout-head,
#slopout-panel .slopout-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  border-bottom: 1px solid var(--so-line);
}
#slopout-panel .slopout-title { font-size: 14px; font-weight: 700; }
#slopout-panel .slopout-label { color: var(--so-fg); }
#slopout-panel .slopout-seg {
  display: flex;
  border: 1px solid var(--so-line);
  border-radius: 7px;
  overflow: hidden;
}
#slopout-panel .slopout-seg button {
  border: 0;
  background: transparent;
  color: var(--so-muted);
  font: inherit;
  font-size: 12px;
  padding: 4px 10px;
  cursor: pointer;
}
#slopout-panel .slopout-seg button.active {
  background: var(--so-accent-weak);
  color: var(--so-accent);
  font-weight: 600;
}
#slopout-panel .slopout-switch { position: relative; display: inline-block; width: 40px; height: 24px; }
#slopout-panel .slopout-switch.small { width: 36px; height: 21px; }
#slopout-panel .slopout-switch input { opacity: 0; width: 0; height: 0; position: absolute; }
#slopout-panel .slopout-slider {
  position: absolute; inset: 0;
  background: var(--so-line);
  border-radius: 999px;
  transition: background 0.15s;
}
#slopout-panel .slopout-slider::before {
  content: "";
  position: absolute;
  height: 18px; width: 18px;
  left: 3px; top: 3px;
  background: #fff;
  border-radius: 50%;
  transition: transform 0.15s;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
}
#slopout-panel .slopout-switch.small .slopout-slider::before { height: 15px; width: 15px; }
#slopout-panel .slopout-switch input:checked + .slopout-slider { background: var(--so-accent); }
#slopout-panel .slopout-switch input:checked + .slopout-slider::before { transform: translateX(16px); }
#slopout-panel .slopout-switch.small input:checked + .slopout-slider::before { transform: translateX(15px); }
#slopout-panel .slopout-stats {
  display: flex;
  text-align: center;
  padding: 12px 8px;
  border-bottom: 1px solid var(--so-line);
}
#slopout-panel .slopout-stats > div { flex: 1; }
#slopout-panel .slopout-stats b { display: block; font-size: 17px; color: var(--so-accent); }
#slopout-panel .slopout-stats span {
  color: var(--so-muted);
  font-size: 10.5px;
  line-height: 1.3;
  display: inline-block;
  margin-top: 2px;
}
#slopout-panel .slopout-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  gap: 8px;
}
#slopout-panel .slopout-hint { color: var(--so-muted); font-size: 10.5px; }
#slopout-panel .slopout-clear {
  border: 1px solid var(--so-line);
  background: transparent;
  color: var(--so-danger);
  font: inherit;
  font-size: 11px;
  border-radius: 6px;
  padding: 3px 8px;
  cursor: pointer;
  white-space: nowrap;
}
#slopout-panel .slopout-clear:hover { border-color: var(--so-danger); }
`;

  // ------------------------------------------------------------------- state
  let settings = { ...DEFAULTS };
  let cache = Object.create(null); // videoId -> [flag(0|1), dayStamp]
  let epoch = 0;                   // shared stamp bumped when the cache is cleared
  let storageReady = false;
  const elsById = new Map();       // videoId -> Set<Element> seen on this page
  const hiddenIds = new Set();     // unique filtered ids encountered this tab session
  const queued = new Set();
  const failed = new Map();        // videoId -> attempts (give up after 2)
  const queue = [];
  let running = 0;
  let backoffUntil = 0;
  let clientVersion = null;
  let scanScheduled = false;
  let saveTimer = null;
  let newPulled = 0;               // not-yet-persisted increment of the lifetime counter
  let lastShortsSkip = { id: null, t: 0 };
  let lastHref = location.href;

  const today = () => Math.floor(Date.now() / 86400000);
  // Does a verdict (0 = clean, 1 = AI) match what the current filter removes?
  const matchesHidden = (flag) => (settings.invert ? flag === 0 : flag === 1);

  // -------------------------------------------------------------- root attrs
  const applyRootAttrs = () => {
    const de = document.documentElement;
    if (!de) return;
    if (settings.enabled) de.setAttribute('data-aib-on', '');
    else de.removeAttribute('data-aib-on');
    de.setAttribute('data-aib-mode', settings.mode === 'dim' ? 'dim' : 'hide');
    if (settings.invert) de.setAttribute('data-aib-invert', '');
    else de.removeAttribute('data-aib-invert');
  };

  // ----------------------------------------------------------------- storage
  const loadStorage = async () => {
    settings = { ...DEFAULTS, ...(store.get(KEY_SETTINGS, null) || {}) };
    cache = store.get(KEY_CACHE, null) || Object.create(null);
    epoch = store.get(KEY_EPOCH, 0) || 0;
    storageReady = true;
    applyRootAttrs();
    ui.render();
    onNavigate(); // also schedules a scan; covers the initial page before any yt-navigate-finish
  };

  const pruneCache = () => {
    const ids = Object.keys(cache);
    if (ids.length <= CACHE_MAX) return;
    ids.sort((a, b) => (cache[a][1] || 0) - (cache[b][1] || 0)); // oldest first
    const drop = ids.length - Math.floor(CACHE_MAX * 0.8);
    for (let i = 0; i < drop; i++) delete cache[ids[i]];
  };

  const scheduleSave = () => {
    if (saveTimer) return;
    saveTimer = setTimeout(async () => {
      saveTimer = null;
      pruneCache();
      try {
        store.set(KEY_CACHE, cache);
        if (newPulled > 0) {
          const n = newPulled; newPulled = 0;
          const got = store.get(KEY_PULLED, 0);
          store.set(KEY_PULLED, (got || 0) + n);
        }
      } catch (e) { /* storage full or gone; try again next time */ }
    }, 2500);
  };

  // ------------------------------------------------------------ id extraction
  const idFromHref = (h) => {
    if (!h) return null;
    let m = h.match(/[?&]v=([A-Za-z0-9_-]{11})/);
    if (m) return m[1];
    m = h.match(/\/shorts\/([A-Za-z0-9_-]{11})/);
    return m ? m[1] : null;
  };

  const idOf = (el) => {
    const a = el.querySelector('a[href*="/watch?v="], a[href*="/shorts/"]');
    return a ? idFromHref(a.getAttribute('href')) : null;
  };

  // ------------------------------------------------------------------ marking
  // flag: 1 = AI-labeled, 0 = checked clean, null = unknown (strip both marks)
  const mark = (el, flag) => {
    if (flag === 1) { el.setAttribute('data-aib', ''); el.removeAttribute('data-aib-clean'); }
    else if (flag === 0) { el.removeAttribute('data-aib'); el.setAttribute('data-aib-clean', ''); }
    else { el.removeAttribute('data-aib'); el.removeAttribute('data-aib-clean'); }
  };

  const applyVerdict = (id, flag) => {
    const set = elsById.get(id);
    if (set) {
      for (const el of set) {
        if (el.isConnected) mark(el, flag);
        else set.delete(el);
      }
      if (matchesHidden(flag) && set.size > 0 && !hiddenIds.has(id)) {
        hiddenIds.add(id);
        newPulled++;
        scheduleSave();
      }
    }
  };

  const setVerdict = (id, flag) => {
    cache[id] = [flag ? 1 : 0, today()];
    scheduleSave();
    applyVerdict(id, flag ? 1 : 0);
  };

  // ------------------------------------------------------------------ lookups
  const scrapeClientVersion = () => {
    if (clientVersion) return clientVersion;
    try {
      for (const s of document.scripts) {
        const m = (s.textContent || '').match(/"INNERTUBE_CONTEXT_CLIENT_VERSION":"([^"]+)"/);
        if (m) { clientVersion = m[1]; break; }
      }
    } catch (e) { /* ignore */ }
    if (!clientVersion) clientVersion = '2.20250601.01.00'; // fallback; InnerTube accepts older versions
    return clientVersion;
  };

  const isAIResponse = (json) => {
    const cs = json?.contents?.twoColumnWatchNextResults?.results?.results?.contents;
    if (!Array.isArray(cs)) return false;
    for (const c of cs) {
      const badges = c?.videoPrimaryInfoRenderer?.badges;
      if (!Array.isArray(badges)) continue;
      for (const b of badges) {
        const mb = b?.metadataBadgeRenderer;
        if (!mb) continue;
        const label = (mb.label || '') + ' ' + (mb.accessibilityData?.label || '');
        if (mb.icon?.iconType === 'INFO') return true;
        if (AI_LABEL_RE.test(label)) return true;
      }
    }
    return false;
  };

  const fetchVerdict = async (id, useFields = true) => {
    const url = '/youtubei/v1/next?prettyPrint=false' +
      (useFields ? '&fields=' + encodeURIComponent(FIELDS) : '');
    const r = await fetch(url, {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        context: { client: { clientName: 'WEB', clientVersion: scrapeClientVersion() } },
        videoId: id
      })
    });
    if (r.status === 400 && useFields) return fetchVerdict(id, false); // mask rejected → full response works too
    if (!r.ok) { const e = new Error('http ' + r.status); e.status = r.status; throw e; }
    return isAIResponse(await r.json());
  };

  const pump = () => {
    if (!settings.enabled) return;
    const now = Date.now();
    if (now < backoffUntil) {
      setTimeout(pump, backoffUntil - now + 50);
      return;
    }
    while (running < CONCURRENCY && queue.length > 0) {
      const id = queue.shift();
      queued.delete(id);
      running++;
      fetchVerdict(id)
        .then((flagged) => setVerdict(id, flagged))
        .catch((e) => {
          const attempts = (failed.get(id) || 0) + 1;
          failed.set(id, attempts);
          if (e.status === 429 || e.status >= 500) backoffUntil = Date.now() + 30000;
          if (attempts < 2 && !queued.has(id)) { queued.add(id); queue.push(id); }
        })
        .finally(() => { running--; pump(); });
    }
  };

  const enqueue = (id) => {
    if (queued.has(id) || (failed.get(id) || 0) >= 2) return;
    queued.add(id);
    queue.push(id);
    pump();
  };

  // ------------------------------------------------------------------- verdict
  // Returns 0/1 if known (and possibly schedules a background re-check), null if unknown.
  const cachedVerdict = (id) => {
    const entry = cache[id];
    if (!entry) return null;
    const [flag, ts] = entry;
    const age = today() - (ts || 0);
    if (age > (flag ? FLAGGED_TTL_DAYS : CLEAN_TTL_DAYS)) enqueue(id); // stale → re-check, keep old verdict meanwhile
    return flag;
  };

  // -------------------------------------------------------------------- scan
  const processElement = (el) => {
    const id = idOf(el);
    if (el.__aibId && el.__aibId !== id) {
      // recycled component now shows a different video
      const old = elsById.get(el.__aibId);
      if (old) old.delete(el);
      mark(el, null);
      el.__aibId = null;
    }
    if (!id) return;
    el.__aibId = id;
    let set = elsById.get(id);
    if (!set) { set = new Set(); elsById.set(id, set); }
    set.add(el);
    const v = cachedVerdict(id);
    if (v === null) enqueue(id);
    else mark(el, v);
  };

  const scan = () => {
    if (!storageReady || !settings.enabled || !document.body) return;
    for (const el of document.querySelectorAll(CONTAINER_SEL)) processElement(el);
    ui.refreshStats(); // keep an open panel live while verdicts resolve
  };

  const scheduleScan = () => {
    if (scanScheduled) return;
    scanScheduled = true;
    setTimeout(() => { scanScheduled = false; scan(); }, 250);
  };

  // -------------------------------------------------------------- navigation
  const currentWatchId = () => {
    if (location.pathname === '/watch') {
      return idFromHref(location.search);
    }
    const m = location.pathname.match(/^\/shorts\/([A-Za-z0-9_-]{11})/);
    return m ? m[1] : null;
  };

  // Click the Shorts down-navigation button to move past a short the filter removes.
  const maybeSkipShort = (id) => {
    if (!settings.enabled || !settings.skipShorts) return;
    const now = Date.now();
    if (lastShortsSkip.id === id && now - lastShortsSkip.t < 2500) return;
    lastShortsSkip = { id, t: now };
    // stable, non-localized hook: the down-navigation button of the Shorts player
    const btn = document.querySelector('#navigation-button-down button, [id="navigation-button-down"] yt-button-shape button');
    if (btn) btn.click();
  };

  const onNavigate = () => {
    if (!storageReady) return;
    clientVersion = null; // page scripts may have been replaced; re-scrape lazily
    const id = currentWatchId();
    if (id && settings.enabled) {
      // Warm the cache for the video being watched; skip Shorts the filter removes.
      const v = cachedVerdict(id);
      const isShort = location.pathname.startsWith('/shorts/');
      if (v != null) {
        if (isShort && matchesHidden(v)) maybeSkipShort(id);
      } else {
        fetchVerdict(id)
          .then((flagged) => {
            const f = flagged ? 1 : 0;
            setVerdict(id, f);
            if (f && isShort && matchesHidden(f) && currentWatchId() === id) maybeSkipShort(id);
          })
          .catch(() => { /* leave unknown */ });
      }
    }
    scheduleScan();
  };

  // --------------------------------------------------- cross-tab settings sync
  // Userscript managers expose no storage-change events, so poll a version stamp
  // (bumped on every save) and a cache-clear epoch.
  const syncSettings = () => {
    const got = store.get(KEY_SETTINGS, null);
    if (got && got.v !== settings.v) {
      const wasEnabled = settings.enabled;
      settings = { ...DEFAULTS, ...got };
      applyRootAttrs();
      if (settings.enabled && !wasEnabled) scheduleScan();
      ui.render();
    }
    const e = store.get(KEY_EPOCH, 0) || 0;
    if (e !== epoch) {
      epoch = e;
      cache = store.get(KEY_CACHE, null) || Object.create(null);
      hiddenIds.clear();
      failed.clear();
      for (const set of elsById.values()) for (const el of set) mark(el, null);
      if (settings.enabled) scheduleScan();
      ui.render();
    }
  };

  // --------------------------------------------------------------- settings UI
  // A floating pill + panel replaces the extension popup. Menu commands provide
  // quick toggles from the Tampermonkey menu.
  const ui = { built: false, render() {}, refreshStats() {} };

  let lastInvert = DEFAULTS.invert;
  const saveSettings = () => {
    if (lastInvert !== settings.invert) {
      // Direction flipped: count items already on the page that the new direction hides,
      // so the filtered counters stay honest without re-fetching known verdicts.
      for (const id of elsById.keys()) {
        const entry = cache[id];
        if (entry && matchesHidden(entry[0]) && !hiddenIds.has(id)) {
          hiddenIds.add(id);
          newPulled++;
        }
      }
      if (newPulled > 0) scheduleSave();
      lastInvert = settings.invert;
    }
    settings.v = (settings.v || 0) + 1;
    store.set(KEY_SETTINGS, settings);
    applyRootAttrs();
    ui.render();
    if (settings.enabled) scheduleScan();
  };

  const buildUI = () => {
    if (ui.built) return;
    ui.built = true;

    const $ = (id) => document.getElementById(id);

    const fab = document.createElement('button');
    fab.id = 'slopout-fab';
    fab.title = 'Slopout settings';
    fab.innerHTML = '<span class="slopout-dot"></span><span>Slopout</span>';
    fab.addEventListener('click', (e) => {
      e.stopPropagation();
      const p = $('slopout-panel');
      if (p) { p.hidden = !p.hidden; if (!p.hidden) ui.render(); }
    });

    const panel = document.createElement('div');
    panel.id = 'slopout-panel';
    panel.hidden = true;
    panel.innerHTML = `
      <div class="slopout-head">
        <span class="slopout-title">Slopout</span>
        <label class="slopout-switch" title="Enable / disable filtering">
          <input type="checkbox" id="slopout-enabled"><span class="slopout-slider"></span>
        </label>
      </div>
      <div class="slopout-row">
        <span class="slopout-label">Direction</span>
        <div class="slopout-seg">
          <button id="slopout-dir-normal">Hide AI</button>
          <button id="slopout-dir-invert">AI only</button>
        </div>
      </div>
      <div class="slopout-row">
        <span class="slopout-label">Style</span>
        <div class="slopout-seg">
          <button id="slopout-style-hide">Remove</button>
          <button id="slopout-style-dim">Dim</button>
        </div>
      </div>
      <div class="slopout-row">
        <span class="slopout-label" id="slopout-skip-label">Auto-skip AI Shorts</span>
        <label class="slopout-switch small">
          <input type="checkbox" id="slopout-skipShorts"><span class="slopout-slider"></span>
        </label>
      </div>
      <div class="slopout-stats">
        <div><b id="slopout-stat-session">–</b><span>filtered<br>this page</span></div>
        <div><b id="slopout-stat-total">–</b><span>filtered<br>all-time</span></div>
        <div><b id="slopout-stat-cache">–</b><span>videos<br>checked</span></div>
      </div>
      <div class="slopout-foot">
        <span class="slopout-hint" id="slopout-hint">Hides YouTube&rsquo;s &ldquo;Made&nbsp;with&nbsp;AI&rdquo; videos</span>
        <button class="slopout-clear" id="slopout-clear" title="Forget all cached verdicts">Reset cache</button>
      </div>`;

    document.body.appendChild(fab);
    document.body.appendChild(panel);
    document.addEventListener('click', (e) => {
      const p = $('slopout-panel');
      const f = $('slopout-fab');
      if (!p || p.hidden) return;
      if (p.contains(e.target) || (f && f.contains(e.target))) return;
      p.hidden = true;
    });

    ui.render = () => {
      if (!ui.built) return;
      $('slopout-enabled').checked = settings.enabled;
      $('slopout-dir-normal').classList.toggle('active', !settings.invert);
      $('slopout-dir-invert').classList.toggle('active', settings.invert);
      $('slopout-style-hide').classList.toggle('active', settings.mode !== 'dim');
      $('slopout-style-dim').classList.toggle('active', settings.mode === 'dim');
      $('slopout-skipShorts').checked = settings.skipShorts;
      $('slopout-skip-label').textContent = settings.invert
        ? 'Auto-skip non-AI Shorts'
        : 'Auto-skip AI Shorts';
      $('slopout-hint').textContent = settings.invert
        ? 'Shows only YouTube’s “Made with AI” videos'
        : 'Hides YouTube’s “Made with AI” videos';
      const f = $('slopout-fab');
      if (f) f.classList.toggle('on', settings.enabled);
      ui.refreshStats();
    };

    ui.refreshStats = () => {
      if (!ui.built) return;
      $('slopout-stat-session').textContent = String(hiddenIds.size);
      $('slopout-stat-total').textContent = String((store.get(KEY_PULLED, 0) || 0) + newPulled);
      $('slopout-stat-cache').textContent = String(Object.keys(cache).length);
    };

    $('slopout-enabled').addEventListener('change', (e) => { settings.enabled = e.target.checked; saveSettings(); });
    $('slopout-dir-normal').addEventListener('click', () => { if (settings.invert) { settings.invert = false; saveSettings(); } });
    $('slopout-dir-invert').addEventListener('click', () => { if (!settings.invert) { settings.invert = true; saveSettings(); } });
    $('slopout-style-hide').addEventListener('click', () => { if (settings.mode !== 'hide') { settings.mode = 'hide'; saveSettings(); } });
    $('slopout-style-dim').addEventListener('click', () => { if (settings.mode !== 'dim') { settings.mode = 'dim'; saveSettings(); } });
    $('slopout-skipShorts').addEventListener('change', (e) => { settings.skipShorts = e.target.checked; saveSettings(); });
    $('slopout-clear').addEventListener('click', () => {
      epoch = (store.get(KEY_EPOCH, 0) || 0) + 1;
      store.set(KEY_EPOCH, epoch);
      store.set(KEY_CACHE, Object.create(null));
      store.set(KEY_PULLED, 0);
      cache = Object.create(null);
      hiddenIds.clear();
      failed.clear();
      newPulled = 0;
      for (const set of elsById.values()) for (const el of set) mark(el, null);
      scheduleScan();
      ui.render();
    });

    ui.render();
  };

  // // ------------------------------------------------------------- menu commands
  // if (typeof GM_registerMenuCommand === 'function') {
  //   GM_registerMenuCommand('Slopout: enable / disable', () => {
  //     settings.enabled = !settings.enabled;
  //     saveSettings();
  //   });
  //   GM_registerMenuCommand('Slopout: invert (AI only)', () => {
  //     settings.invert = !settings.invert;
  //     saveSettings();
  //   });
  // }

  // -------------------------------------------------------------------- boot
  const injectCss = (text) => {
    if (typeof GM_addStyle === 'function') { GM_addStyle(text); return; }
    const s = document.createElement('style');
    s.textContent = text;
    document.documentElement.appendChild(s);
  };
  injectCss(CONTENT_CSS);
  injectCss(PANEL_CSS);

  applyRootAttrs(); // defaults immediately, real settings right after storage read
  loadStorage();

  const observer = new MutationObserver(scheduleScan);
  const startObserver = () => {
    observer.observe(document.documentElement, { childList: true, subtree: true });
    buildUI();
    onNavigate();
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startObserver, { once: true });
  } else {
    startObserver();
  }

  // YouTube SPA navigation + safety-net polling (href watcher covers Shorts swipes)
  document.addEventListener('yt-navigate-finish', onNavigate);
  document.addEventListener('yt-page-data-updated', scheduleScan);
  setInterval(() => {
    if (storageReady) syncSettings();
    if (location.href !== lastHref) {
      lastHref = location.href;
      onNavigate();
    }
    scheduleScan();
  }, 1500);
})();
