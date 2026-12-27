// ==UserScript==
// @name         efem360 Instagram Sürükleme Çubuğu
// @namespace    https://github.com/efem360
// @version      2.1.11
// @description  Instagram akış ve Reels videolarına sürüklenebilir zaman çubuğu, zaman göstergesi ve 0.5x–2x oynatma hızı seçenekleri ekler.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/Instagram/efem360_Instagram_Surukleme_Cubugu
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Instagram_Surukleme_Cubugu/efem360-Instagram-Surukleme-Cubugu.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Instagram_Surukleme_Cubugu/efem360-Instagram-Surukleme-Cubugu.js
// @match        https://www.instagram.com/*
// @match        https://instagram.com/*
// @icon         https://www.instagram.com/favicon.ico
// @grant        unsafeWindow
// @grant        GM_addStyle
// @run-at       document-start
// @noframes
// ==/UserScript==

(() => {
  'use strict';

  const PAGE_WIN = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
  const VERSION = '2.1.11';
  const STEP_SEC = 2;
  const RATES = [0.5, 0.75, 1, 1.25, 1.5, 2];

  if (PAGE_WIN.__ibInjected && PAGE_WIN.__ibVersion === VERSION) return;
  PAGE_WIN.__ibInjected = true;
  PAGE_WIN.__ibVersion = VERSION;

  const boundVideos = new WeakSet();
  const barMeta = new WeakMap();
  const rafMap = new WeakMap();
  let activeVideo = null;
  let activeHost = null;
  let lastUrl = location.href;
  let isScrubbing = false;
  let targetRate = 1;
  let lastActionTs = 0;

  const fmt = (s) => {
    if (!Number.isFinite(s) || s < 0) return '0:00';
    const t = Math.floor(s);
    return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
  };

  // Anasayfa (/), explore, profil akışları ve video/reel rotalarının tamamı
  const isSupportedRoute = () => {
    const p = location.pathname || '/';
    if (p === '/' || /^\/(explore|reels)\/?/.test(p)) return true;
    if (/^\/([^/]+\/)?(reel|reels|p|tv)\/[^/]+\/?/.test(p)) return true;
    return /^\/[A-Za-z0-9._]+\/?$/.test(p);
  };

  function applyPlaybackRate(video, rate) {
    if (!video) return;
    const val = Number(rate) || 1;
    try { video.defaultPlaybackRate = val; } catch (_) {}
    try { video.playbackRate = val; } catch (_) {}
    try {
      const desc = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, 'playbackRate');
      desc?.set?.call(video, val);
    } catch (_) {}
  }

  function injectCSS() {
    const css = `
      .ib-yt-host {
        position: relative !important;
      }
      .ib-yt-bar {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        z-index: 2147483647;
        isolation: isolate;
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding: 24px 12px 9px;
        background: linear-gradient(to top, rgba(0,0,0,0.92), rgba(0,0,0,0));
        pointer-events: auto !important;
        font: 600 12px/1 system-ui, -apple-system, sans-serif;
        color: #fff;
        user-select: none;
        box-sizing: border-box;
      }
      .ib-yt-scrubber-wrap {
        position: relative;
        height: 22px;
        display: flex;
        align-items: center;
        cursor: ew-resize;
        pointer-events: auto !important;
        touch-action: none;
      }
      .ib-yt-rail {
        position: relative;
        width: 100%;
        height: 4px;
        border-radius: 999px;
        background: rgba(255,255,255,0.24);
        transition: height 0.12s ease;
      }
      .ib-yt-scrubber-wrap:hover .ib-yt-rail,
      .ib-yt-bar.ib-scrubbing .ib-yt-rail {
        height: 6px;
      }
      .ib-yt-buf {
        position: absolute;
        inset: 0 auto 0 0;
        width: 0%;
        border-radius: 999px;
        background: rgba(255,255,255,0.42);
        pointer-events: none;
      }
      .ib-yt-fill {
        position: relative;
        z-index: 1;
        height: 100%;
        width: 0%;
        border-radius: 999px;
        background: linear-gradient(90deg, #ff1e42, #ff0033);
        box-shadow: 0 0 8px rgba(255, 0, 51, 0.55);
        pointer-events: none;
      }
      .ib-yt-thumb {
        position: absolute;
        z-index: 2;
        top: 50%;
        left: 0%;
        width: 14px;
        height: 14px;
        border-radius: 50%;
        background: #ff0033;
        border: 2px solid #fff;
        box-shadow: 0 2px 8px rgba(0,0,0,0.65);
        transform: translate(-50%, -50%) scale(0.8);
        transition: transform 0.12s ease;
        pointer-events: none;
      }
      .ib-yt-scrubber-wrap:hover .ib-yt-thumb,
      .ib-yt-bar.ib-scrubbing .ib-yt-thumb {
        transform: translate(-50%, -50%) scale(1.22);
      }
      .ib-yt-tip {
        position: absolute;
        bottom: 26px;
        transform: translateX(-50%);
        padding: 4px 7px;
        border-radius: 6px;
        background: rgba(12,12,14,0.96);
        border: 1px solid rgba(255,255,255,0.16);
        box-shadow: 0 4px 12px rgba(0,0,0,0.5);
        font-size: 11px;
        font-variant-numeric: tabular-nums;
        pointer-events: none;
        white-space: nowrap;
        display: none;
        z-index: 3;
      }
      .ib-yt-row {
        position: relative;
        display: flex !important;
        align-items: center;
        gap: 6px;
        opacity: 1 !important;
        max-height: 40px !important;
        visibility: visible !important;
      }
      .ib-yt-rate-btn {
        background: rgba(20,20,24,0.95);
        border: 1px solid rgba(255,255,255,0.32);
        color: #fff;
        padding: 5px 10px;
        border-radius: 6px;
        cursor: pointer;
        font: 600 11px/1 system-ui, -apple-system, sans-serif;
        pointer-events: auto !important;
      }
      .ib-yt-rate-btn:hover {
        background: rgba(255,255,255,0.22);
      }
      .ib-yt-rate-menu {
        position: absolute;
        left: 0;
        bottom: 36px;
        display: none;
        flex-direction: row;
        gap: 4px;
        padding: 5px;
        border-radius: 8px;
        background: rgba(14,14,18,0.98);
        border: 1px solid rgba(255,255,255,0.25);
        box-shadow: 0 8px 20px rgba(0,0,0,0.7);
        z-index: 2147483647;
        pointer-events: auto !important;
      }
      .ib-yt-rate-menu.open {
        display: flex;
      }
      .ib-yt-rate-opt {
        background: rgba(255,255,255,0.08);
        border: 1px solid rgba(255,255,255,0.16);
        color: #fff;
        padding: 4px 7px;
        border-radius: 5px;
        cursor: pointer;
        font: 600 11px/1 system-ui, -apple-system, sans-serif;
        pointer-events: auto !important;
      }
      .ib-yt-rate-opt:hover,
      .ib-yt-rate-opt.active {
        background: #ff0033;
        border-color: #ff0033;
      }
    `;
    if (typeof GM_addStyle === 'function') {
      try { GM_addStyle(css); return; } catch (_) {}
    }
    const s = document.createElement('style');
    s.textContent = css;
    (document.head || document.documentElement).appendChild(s);
  }

  function findVideoHost(video) {
    const article = video.closest('article');
    let el = video.parentElement;
    let best = video.parentElement;
    for (let i = 0; i < 6 && el; i++) {
      const r = el.getBoundingClientRect();
      if (r.width >= 180 && r.height >= 160 && el.querySelectorAll('video').length === 1) {
        best = el;
        if (el.parentElement === article) break;
      }
      el = el.parentElement;
    }
    return best;
  }

  function seekSafe(video, sec) {
    if (!video) return;
    const dur = video.duration;
    const target = Number.isFinite(dur) && dur > 0
      ? Math.max(0, Math.min(dur - 0.05, sec))
      : Math.max(0, sec);
    try {
      if (typeof video.fastSeek === 'function' && video.readyState >= 1) {
        video.fastSeek(target);
      } else {
        video.currentTime = target;
      }
    } catch (_) {
      try { video.currentTime = target; } catch (__) {}
    }
  }

  function getBufferedRatio(video) {
    const dur = video.duration;
    if (!Number.isFinite(dur) || dur <= 0 || !video.buffered?.length) return 0;
    const end = video.buffered.end(video.buffered.length - 1);
    return Math.max(0, Math.min(1, end / dur));
  }

  function clearAllBars() {
    document.querySelectorAll('.ib-yt-bar').forEach((el) => el.remove());
    document.querySelectorAll('.ib-yt-host').forEach((el) => el.classList.remove('ib-yt-host'));
  }

  function closeAllRateMenus(exceptMenu) {
    document.querySelectorAll('.ib-yt-rate-menu.open').forEach((m) => {
      if (m !== exceptMenu) m.classList.remove('open');
    });
  }

  function findElementByPoint(selector, x, y) {
    const nodes = document.querySelectorAll(selector);
    for (const el of nodes) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) {
        return el;
      }
    }
    return null;
  }

  function hookWindowControls() {
    const targets = [window];
    if (PAGE_WIN !== window) targets.push(PAGE_WIN);

    const handlePress = (e) => {
      if (typeof e.button === 'number' && e.button !== 0) return;
      const x = e.clientX;
      const y = e.clientY;

      const opt = e.target?.closest?.('.ib-yt-rate-opt') || findElementByPoint('.ib-yt-rate-menu.open .ib-yt-rate-opt', x, y);
      if (opt) {
        const bar = opt.closest('.ib-yt-bar');
        const meta = bar && barMeta.get(bar);
        if (!meta) return;
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation?.();
        const now = performance.now();
        if (now - lastActionTs < 120) return;
        lastActionTs = now;
        activeVideo = meta.video;
        activeHost = meta.host;
        meta.setRate(Number(opt.dataset.rate) || 1);
        meta.rateMenu.classList.remove('open');
        return;
      }

      const rateBtn = e.target?.closest?.('.ib-yt-rate-btn') || findElementByPoint('.ib-yt-rate-btn', x, y);
      if (rateBtn) {
        const bar = rateBtn.closest('.ib-yt-bar');
        const meta = bar && barMeta.get(bar);
        if (!meta) return;
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation?.();
        const now = performance.now();
        if (now - lastActionTs < 120) return;
        lastActionTs = now;
        activeVideo = meta.video;
        activeHost = meta.host;
        const willOpen = !meta.rateMenu.classList.contains('open');
        closeAllRateMenus(meta.rateMenu);
        meta.rateMenu.classList.toggle('open', willOpen);
        rateBtn.setAttribute('aria-expanded', String(willOpen));
        return;
      }

      const bar = e.target?.closest?.('.ib-yt-bar') || findElementByPoint('.ib-yt-bar', x, y);
      if (!bar) {
        closeAllRateMenus(null);
        return;
      }

      closeAllRateMenus(null);
      const meta = barMeta.get(bar);
      if (!meta) return;
      activeVideo = meta.video;
      activeHost = meta.host;

      const sr = meta.scrubWrap.getBoundingClientRect();
      if (x >= sr.left && x <= sr.right && y >= sr.top - 10 && y <= sr.bottom + 6) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation?.();
        meta.startScrubFromPoint(x);
        meta.applyVisualAndSeek(x, true);
      }
    };

    const swallowClick = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      const hit =
        e.target?.closest?.('.ib-yt-bar') ||
        findElementByPoint('.ib-yt-bar', x, y) ||
        findElementByPoint('.ib-yt-rate-menu.open', x, y);
      if (!hit) return;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation?.();
    };

    for (const t of targets) {
      t.addEventListener('pointerdown', handlePress, true);
      t.addEventListener('click', swallowClick, true);
    }
  }

  function buildBar(video, host) {
    const bar = document.createElement('div');
    bar.className = 'ib-yt-bar';

    const tip = document.createElement('div');
    tip.className = 'ib-yt-tip';

    const scrubWrap = document.createElement('div');
    scrubWrap.className = 'ib-yt-scrubber-wrap';
    const rail = document.createElement('div');
    rail.className = 'ib-yt-rail';
    const buf = document.createElement('div');
    buf.className = 'ib-yt-buf';
    const fill = document.createElement('div');
    fill.className = 'ib-yt-fill';
    const thumb = document.createElement('div');
    thumb.className = 'ib-yt-thumb';
    rail.append(buf, fill);
    scrubWrap.append(rail, thumb, tip);

    const positionTip = (ratio, text) => {
      const clampedRatio = Math.max(0.05, Math.min(0.95, ratio));
      tip.textContent = text;
      tip.style.left = `${(clampedRatio * 100).toFixed(2)}%`;
      tip.style.display = 'block';
    };

    let pendingSeekSec = null;

    const applyVisualAndSeek = (clientX, commitNow) => {
      const rect = scrubWrap.getBoundingClientRect();
      const dur = video.duration;
      if (!rect.width || !Number.isFinite(dur) || dur <= 0) return;
      const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const pct = (ratio * 100).toFixed(2) + '%';
      fill.style.width = pct;
      thumb.style.left = pct;
      pendingSeekSec = ratio * dur;
      positionTip(ratio, `${fmt(pendingSeekSec)} / ${fmt(dur)}`);
      if (commitNow) seekSafe(video, pendingSeekSec);
    };

    const onWinMove = (e) => {
      if (!isScrubbing) return;
      e.preventDefault();
      applyVisualAndSeek(e.clientX, true);
    };

    const onWinUp = () => {
      if (!isScrubbing) return;
      isScrubbing = false;
      bar.classList.remove('ib-scrubbing');
      tip.style.display = 'none';
      window.removeEventListener('pointermove', onWinMove, true);
      window.removeEventListener('pointerup', onWinUp, true);
      if (PAGE_WIN !== window) {
        PAGE_WIN.removeEventListener('pointermove', onWinMove, true);
        PAGE_WIN.removeEventListener('pointerup', onWinUp, true);
      }
      if (pendingSeekSec != null) {
        seekSafe(video, pendingSeekSec);
        pendingSeekSec = null;
      }
      if (video.paused) video.play().catch(() => {});
    };

    const startScrubFromPoint = (clientX) => {
      isScrubbing = true;
      bar.classList.add('ib-scrubbing');
      applyVisualAndSeek(clientX, true);
      window.addEventListener('pointermove', onWinMove, true);
      window.addEventListener('pointerup', onWinUp, true);
      if (PAGE_WIN !== window) {
        PAGE_WIN.addEventListener('pointermove', onWinMove, true);
        PAGE_WIN.addEventListener('pointerup', onWinUp, true);
      }
    };

    scrubWrap.addEventListener('mousemove', (e) => {
      if (!isScrubbing) applyVisualAndSeek(e.clientX, false);
    });
    scrubWrap.addEventListener('mouseleave', () => {
      if (!isScrubbing) tip.style.display = 'none';
    });

    const row = document.createElement('div');
    row.className = 'ib-yt-row';

    const rateBtn = document.createElement('button');
    rateBtn.type = 'button';
    rateBtn.className = 'ib-yt-rate-btn';
    rateBtn.title = 'Oynatma Hızı';
    rateBtn.setAttribute('aria-expanded', 'false');
    rateBtn.textContent = `${targetRate}x`;

    const rateMenu = document.createElement('div');
    rateMenu.className = 'ib-yt-rate-menu';

    const optButtons = RATES.map((r) => {
      const opt = document.createElement('button');
      opt.type = 'button';
      opt.className = 'ib-yt-rate-opt' + (r === targetRate ? ' active' : '');
      opt.dataset.rate = String(r);
      opt.textContent = `${r}x`;
      rateMenu.appendChild(opt);
      return opt;
    });

    const paintRateUI = () => {
      rateBtn.textContent = `${targetRate}x`;
      for (const opt of optButtons) {
        opt.classList.toggle('active', Number(opt.dataset.rate) === targetRate);
      }
    };

    const setRate = (r) => {
      targetRate = r;
      paintRateUI();
      applyPlaybackRate(video, targetRate);
      setTimeout(() => applyPlaybackRate(video, targetRate), 60);
    };

    row.append(rateBtn, rateMenu);
    bar.append(scrubWrap, row);

    barMeta.set(bar, { video, host, scrubWrap, rateBtn, rateMenu, setRate, applyVisualAndSeek, startScrubFromPoint });

    const syncRate = () => {
      if (Math.abs(video.playbackRate - targetRate) > 0.01) {
        applyPlaybackRate(video, targetRate);
      }
      paintRateUI();
    };

    const sync = () => {
      buf.style.width = `${(getBufferedRatio(video) * 100).toFixed(2)}%`;
      syncRate();
      const dur = video.duration;
      if (!isScrubbing && Number.isFinite(dur) && dur > 0) {
        const pct = ((video.currentTime / dur) * 100).toFixed(2) + '%';
        fill.style.width = pct;
        thumb.style.left = pct;
      }
    };

    const stopTick = () => {
      const id = rafMap.get(video);
      if (id) {
        cancelAnimationFrame(id);
        rafMap.delete(video);
      }
    };

    const tick = () => {
      sync();
      if (!video.paused && !video.ended) {
        rafMap.set(video, requestAnimationFrame(tick));
      } else {
        rafMap.delete(video);
      }
    };

    const onPlay = () => {
      activeVideo = video;
      activeHost = host;
      applyPlaybackRate(video, targetRate);
      if (!rafMap.has(video)) {
        rafMap.set(video, requestAnimationFrame(tick));
      }
      sync();
    };
    const onPause = () => {
      stopTick();
      sync();
    };

    video.addEventListener('play', onPlay);
    video.addEventListener('playing', onPlay);
    video.addEventListener('canplay', syncRate);
    video.addEventListener('ratechange', syncRate);
    video.addEventListener('pause', onPause);
    video.addEventListener('timeupdate', sync);
    video.addEventListener('progress', sync);
    video.addEventListener('loadedmetadata', sync);

    host.classList.add('ib-yt-host');
    host.appendChild(bar);
    sync();
    if (!video.paused) onPlay();
  }

  function scanVideos() {
    if (!isSupportedRoute()) {
      clearAllBars();
      return;
    }
    for (const v of document.querySelectorAll('video')) {
      if (boundVideos.has(v)) continue;
      const host = findVideoHost(v);
      if (!host || host.querySelector('.ib-yt-bar')) continue;
      const r = host.getBoundingClientRect();
      if (r.width === 0 && r.height === 0 && v.readyState === 0) continue;
      boundVideos.add(v);
      buildBar(v, host);
    }
  }

  function hookKeys() {
    window.addEventListener('keydown', (e) => {
      if (!isSupportedRoute() || !activeVideo) return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || document.activeElement?.isContentEditable) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        seekSafe(activeVideo, activeVideo.currentTime - STEP_SEC);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        seekSafe(activeVideo, activeVideo.currentTime + STEP_SEC);
      }
    }, true);
  }

  function hookSPA() {
    const wrap = (fn) => function (...args) {
      const r = fn.apply(this, args);
      queueMicrotask(() => {
        if (location.href !== lastUrl) {
          lastUrl = location.href;
          setTimeout(scanVideos, 250);
        }
      });
      return r;
    };
    history.pushState = wrap(history.pushState);
    history.replaceState = wrap(history.replaceState);
    window.addEventListener('popstate', () => setTimeout(scanVideos, 250));
  }

  function init() {
    injectCSS();
    hookWindowControls();
    hookKeys();
    hookSPA();
    scanVideos();
    const mo = new MutationObserver((muts) => {
      if (!isSupportedRoute()) return;
      for (const m of muts) {
        for (const n of m.addedNodes) {
          if (n.nodeName === 'VIDEO' || n.querySelector?.('video')) {
            scanVideos();
            return;
          }
        }
      }
    });
    mo.observe(document.documentElement, { childList: true, subtree: true });
    setInterval(scanVideos, 1200);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();