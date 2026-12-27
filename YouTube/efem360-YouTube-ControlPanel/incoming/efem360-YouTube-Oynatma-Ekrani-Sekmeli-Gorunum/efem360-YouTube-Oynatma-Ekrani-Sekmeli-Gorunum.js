// ==UserScript==
// @name         efem360 YouTube Sekmeli Görünüm (Bağımsız)
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  Dış kaynak gerektirmeden YouTube videolarında açıklama, yorumlar ve önerilen videoları sağ panel sekmelerinde sunar ve durum penceresi sağlar.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Oynatma-Ekrani-Sekmeli-Gorunum
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Oynatma-Ekrani-Sekmeli-Gorunum/efem360-YouTube-Oynatma-Ekrani-Sekmeli-Gorunum.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360-YouTube-ControlPanel/incoming/efem360-YouTube-Oynatma-Ekrani-Sekmeli-Gorunum/efem360-YouTube-Oynatma-Ekrani-Sekmeli-Gorunum.js
// @match        https://www.youtube.com/*
// @match        https://www.youtube.com/embed/*
// @match        https://www.youtube-nocookie.com/embed/*
// @match        https://m.youtube.com/*
// @exclude      https://www.youtube.com/live_chat*
// @exclude      https://www.youtube.com/live_chat_replay*
// @exclude      https://www.youtube.com/persist_identity*
// @exclude      /^https?://\S+\.(txt|png|jpg|jpeg|gif|xml|svg|manifest|log|ini)[^\/]*$/
// @icon         https://www.youtube.com/favicon.ico
// @license      GPL 3.0
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        GM_listValues
// @grant        GM_addValueChangeListener
// @run-at       document-start
// @inject-into  page
// @unwrap       
// @allFrames    true
// ==/UserScript==

(async function () {
  'use strict';

  const win = this instanceof Window ? this : window;
  const hKey = 'h95248312';

  if (win[hKey]) return;
  win[hKey] = true;

  const isEmbed = location.pathname.startsWith('/embed/');
  const isMobile = location.hostname === 'm.youtube.com';
  if (isEmbed || isMobile) return;

  const EMBEDDED_CSS = `
    #right-tabs {
      display: flex;
      flex-direction: column;
      width: 100%;
      margin-bottom: 12px;
      border-radius: 12px;
      overflow: hidden;
      background: var(--yt-spec-badge-chip-background, rgba(255,255,255,0.08));
      border: 1px solid var(--yt-spec-10-percent-layer, rgba(255,255,255,0.12));
      box-sizing: border-box;
      contain: layout style;
    }
    #right-tabs-header {
      display: flex;
      flex-direction: row;
      gap: 4px;
      padding: 6px;
      background: var(--yt-spec-additive-background, rgba(255,255,255,0.04));
      border-bottom: 1px solid var(--yt-spec-10-percent-layer, rgba(255,255,255,0.12));
      user-select: none;
    }
    .tyt-tab-btn {
      flex: 1 1 0;
      padding: 8px 12px;
      border: none;
      border-radius: 8px;
      background: transparent;
      color: var(--yt-spec-text-secondary, #aaa);
      font-family: "YouTube Sans", "Roboto", Arial, sans-serif;
      font-size: 13px;
      font-weight: 500;
      line-height: 18px;
      cursor: pointer;
      white-space: nowrap;
      transition: background 0.15s ease, color 0.15s ease;
    }
    .tyt-tab-btn:hover {
      background: var(--yt-spec-10-percent-layer, rgba(255,255,255,0.1));
      color: var(--yt-spec-text-primary, #fff);
    }
    .tyt-tab-btn.active {
      background: var(--yt-spec-text-primary, #fff);
      color: var(--yt-spec-base-background, #0f0f0f);
      font-weight: 600;
    }
    #right-tabs-body {
      max-height: 75vh;
      overflow-y: auto;
      overflow-x: hidden;
      padding: 10px;
      scrollbar-width: thin;
    }
    .tyt-panel {
      display: none;
    }
    .tyt-panel.active {
      display: block;
    }
    ytd-watch-flexy[tyt-tabview-active="1"] #right-tabs .tyt-panel > * {
      max-width: 100% !important;
      margin-top: 0 !important;
      margin-bottom: 0 !important;
    }
    ytd-watch-flexy[tyt-tabview-active="1"] #below > ytd-comments {
      display: block !important;
    }
    .tyt-dialog-backdrop {
      position: fixed;
      inset: 0;
      z-index: 9999;
      display: none;
      align-items: center;
      justify-content: center;
      background: rgba(0, 0, 0, 0.65);
    }
    .tyt-dialog-backdrop.open {
      display: flex;
    }
    .tyt-dialog-box {
      min-width: 280px;
      max-width: 440px;
      padding: 18px 20px;
      border-radius: 12px;
      background: var(--yt-spec-base-background, #181818);
      color: var(--yt-spec-text-primary, #f1f1f1);
      border: 1px solid var(--yt-spec-10-percent-layer, rgba(255,255,255,0.16));
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.5);
      font-family: "YouTube Sans", "Roboto", Arial, sans-serif;
    }
    .tyt-dialog-title {
      font-size: 16px;
      font-weight: 600;
      margin: 0 0 10px 0;
    }
    .tyt-dialog-content {
      font-size: 14px;
      line-height: 1.45;
      margin: 0 0 16px 0;
    }
    .tyt-dialog-actions {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
    }
    .tyt-dialog-btn {
      padding: 7px 14px;
      border-radius: 8px;
      border: 1px solid var(--yt-spec-10-percent-layer, rgba(255,255,255,0.2));
      background: var(--yt-spec-badge-chip-background, rgba(255,255,255,0.12));
      color: var(--yt-spec-text-primary, #fff);
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
    }
  `;

  function createTrustedPolicy() {
    try {
      if (!win.trustedTypes || typeof win.trustedTypes.createPolicy !== 'function') return null;
      if (win.trustedTypes.defaultPolicy) return win.trustedTypes.defaultPolicy;
      return win.trustedTypes.createPolicy('tabview-yt-policy', {
        createHTML: (s) => s,
        createScript: (s) => s,
        createScriptURL: (s) => s
      });
    } catch (_) {
      return null;
    }
  }

  const ttPolicy = createTrustedPolicy();

  function setSafeHTML(el, html) {
    if (!el) return;
    try {
      el.innerHTML = ttPolicy ? ttPolicy.createHTML(html) : html;
    } catch (_) {
      while (el.firstChild) el.removeChild(el.firstChild);
    }
  }

  const VanillaDialog = (function () {
    let backdrop = null;
    let titleEl = null;
    let contentEl = null;
    let closeBtn = null;

    function ensureDialog() {
      if (backdrop && backdrop.isConnected) return;
      backdrop = document.createElement('div');
      backdrop.className = 'tyt-dialog-backdrop';

      const box = document.createElement('div');
      box.className = 'tyt-dialog-box';

      titleEl = document.createElement('h3');
      titleEl.className = 'tyt-dialog-title';

      contentEl = document.createElement('div');
      contentEl.className = 'tyt-dialog-content';

      const actions = document.createElement('div');
      actions.className = 'tyt-dialog-actions';

      closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'tyt-dialog-btn';
      closeBtn.textContent = 'Tamam';
      closeBtn.addEventListener('click', () => hide());

      actions.appendChild(closeBtn);
      box.appendChild(titleEl);
      box.appendChild(contentEl);
      box.appendChild(actions);
      backdrop.appendChild(box);

      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) hide();
      });

      (document.body || document.documentElement).appendChild(backdrop);
    }

    function show(title, htmlOrText) {
      ensureDialog();
      titleEl.textContent = title || 'Tabview Youtube';
      setSafeHTML(contentEl, String(htmlOrText || ''));
      backdrop.classList.add('open');
    }

    function hide() {
      if (backdrop) backdrop.classList.remove('open');
    }

    return { show, hide };
  })();

  win.VanillaDialog = win.VanillaDialog || VanillaDialog;

  function injectStyles() {
    if (document.getElementById('tabview-yt-styles')) return;
    const style = document.createElement('style');
    style.id = 'tabview-yt-styles';
    style.textContent = EMBEDDED_CSS;
    (document.head || document.documentElement).appendChild(style);
  }

  const STORAGE_KEY = 'tabview_yt_active_tab';
  let activeTab = 'comments';
  try {
    activeTab = (typeof GM_getValue === 'function' ? GM_getValue(STORAGE_KEY, 'comments') : localStorage.getItem(STORAGE_KEY)) || 'comments';
  } catch (_) {}

  function saveActiveTab(tabId) {
    activeTab = tabId;
    try {
      if (typeof GM_setValue === 'function') GM_setValue(STORAGE_KEY, tabId);
      else localStorage.setItem(STORAGE_KEY, tabId);
    } catch (_) {}
  }

  if (typeof GM_addValueChangeListener === 'function') {
    try {
      GM_addValueChangeListener(STORAGE_KEY, (_k, _o, nv, remote) => {
        if (!remote || !nv) return;
        const container = document.getElementById('right-tabs');
        switchTab(String(nv), container, false);
      });
    } catch (_) {}
  }

  const originalParents = new WeakMap();

  function moveElementToPanel(el, panel) {
    if (!el || !panel || el.parentElement === panel) return;
    if (!originalParents.has(el) && el.parentElement) {
      originalParents.set(el, { parent: el.parentElement, next: el.nextSibling });
    }
    panel.appendChild(el);
  }

  function restoreElement(el) {
    if (!el || !originalParents.has(el)) return;
    const { parent, next } = originalParents.get(el);
    if (parent && parent.isConnected) {
      if (next && next.parentElement === parent) parent.insertBefore(el, next);
      else parent.appendChild(el);
    }
  }

  function switchTab(tabId, container, persist = true) {
    if (persist) saveActiveTab(tabId);
    if (!container) return;
    const buttons = container.querySelectorAll('.tyt-tab-btn');
    const panels = container.querySelectorAll('.tyt-panel');
    buttons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabId);
    });
    panels.forEach((panel) => {
      panel.classList.toggle('active', panel.dataset.tab === tabId);
    });
  }

  function buildTabContainer() {
    let container = document.getElementById('right-tabs');
    if (container) return container;

    container = document.createElement('div');
    container.id = 'right-tabs';

    const header = document.createElement('div');
    header.id = 'right-tabs-header';

    const body = document.createElement('div');
    body.id = 'right-tabs-body';

    const tabs = [
      { id: 'info', label: 'Açıklama' },
      { id: 'comments', label: 'Yorumlar' },
      { id: 'related', label: 'Videolar' }
    ];

    tabs.forEach((t) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tyt-tab-btn';
      btn.dataset.tab = t.id;
      btn.textContent = t.label;
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        switchTab(t.id, container, true);
      });
      header.appendChild(btn);

      const panel = document.createElement('div');
      panel.className = 'tyt-panel';
      panel.dataset.tab = t.id;
      panel.id = `tyt-panel-${t.id}`;
      body.appendChild(panel);
    });

    container.appendChild(header);
    container.appendChild(body);
    switchTab(activeTab, container, false);
    return container;
  }

  function syncWatchLayout() {
    if (!location.pathname.startsWith('/watch')) return;

    const flexy = document.querySelector('ytd-watch-flexy');
    if (!flexy) return;
    flexy.setAttribute('tyt-tabview-active', '1');

    const secondaryInner = flexy.querySelector('#secondary-inner') || flexy.querySelector('#secondary');
    if (!secondaryInner) return;

    const container = buildTabContainer();
    if (container.parentElement !== secondaryInner) {
      secondaryInner.insertBefore(container, secondaryInner.firstChild);
    }

    const infoPanel = container.querySelector('#tyt-panel-info');
    const commentsPanel = container.querySelector('#tyt-panel-comments');
    const relatedPanel = container.querySelector('#tyt-panel-related');

    const descEl = flexy.querySelector('#description-inner') || flexy.querySelector('ytd-watch-metadata #description');
    const commentsEl = flexy.querySelector('ytd-comments#comments');
    const relatedEl = secondaryInner.querySelector('#related') || flexy.querySelector('ytd-watch-next-secondary-results-renderer');

    if (descEl && infoPanel) moveElementToPanel(descEl, infoPanel);
    if (commentsEl && commentsPanel) moveElementToPanel(commentsEl, commentsPanel);
    if (relatedEl && relatedPanel) moveElementToPanel(relatedEl, relatedPanel);
  }

  function cleanupNonWatch() {
    const flexy = document.querySelector('ytd-watch-flexy');
    if (flexy && flexy.hasAttribute('tyt-tabview-active')) {
      flexy.removeAttribute('tyt-tabview-active');
    }
    if (location.pathname.startsWith('/watch')) return;
    const container = document.getElementById('right-tabs');
    if (!container) return;
    const infoEl = container.querySelector('#tyt-panel-info')?.firstElementChild;
    const commentsEl = container.querySelector('#tyt-panel-comments')?.firstElementChild;
    const relatedEl = container.querySelector('#tyt-panel-related')?.firstElementChild;
    restoreElement(infoEl);
    restoreElement(commentsEl);
    restoreElement(relatedEl);
    container.remove();
  }

  let syncTimer = null;
  function scheduleSync() {
    if (syncTimer) return;
    syncTimer = requestAnimationFrame(() => {
      syncTimer = null;
      try {
        injectStyles();
        if (location.pathname.startsWith('/watch')) syncWatchLayout();
        else cleanupNonWatch();
      } catch (_) {}
    });
  }

  function registerMenus() {
    try {
      if (typeof GM_registerMenuCommand !== 'function') return;
      GM_registerMenuCommand('Tabview: Açıklama', () => {
        const c = document.getElementById('right-tabs');
        switchTab('info', c, true);
      });
      GM_registerMenuCommand('Tabview: Yorumlar', () => {
        const c = document.getElementById('right-tabs');
        switchTab('comments', c, true);
      });
      GM_registerMenuCommand('Tabview: Videolar', () => {
        const c = document.getElementById('right-tabs');
        switchTab('related', c, true);
      });
      GM_registerMenuCommand('Tabview: Durum Bilgisi', () => {
        VanillaDialog.show('Tabview Youtube Durumu', 'Aktif sekme: <b>' + activeTab + '</b><br>Mod: Tam Bağımsız (Dış kaynak gerektirmez).');
      });
    } catch (_) {}
  }

  function init() {
    injectStyles();
    registerMenus();

    const observer = new MutationObserver((mutations) => {
      for (let i = 0; i < mutations.length; i++) {
        const m = mutations[i];
        const t = m.target;
        if (t && (t.id === 'right-tabs' || (t.closest && t.closest('#right-tabs')))) continue;
        if (m.addedNodes && m.addedNodes.length > 0) {
          scheduleSync();
          break;
        }
      }
    });

    const startObserve = () => {
      if (document.body) {
        observer.observe(document.body, { childList: true, subtree: true });
        scheduleSync();
      } else {
        setTimeout(startObserve, 50);
      }
    };

    startObserve();
    win.addEventListener('yt-navigate-finish', scheduleSync, { passive: true });
    win.addEventListener('yt-page-data-updated', scheduleSync, { passive: true });
    win.addEventListener('resize', scheduleSync, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
