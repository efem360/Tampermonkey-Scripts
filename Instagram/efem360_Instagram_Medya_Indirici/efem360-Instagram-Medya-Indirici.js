// ==UserScript==
// @name         efem360 Instagram Medya İndirici
// @namespace    https://github.com/efem360
// @version      2.4.0
// @description  Instagram gönderi, Reels ve profil görsellerindeki fotoğraf ve videoları yüksek çözünürlükte indirmenizi sağlar.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/Instagram/efem360_Instagram_Medya_Indirici
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Instagram_Medya_Indirici/efem360-Instagram-Medya-Indirici.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Instagram_Medya_Indirici/efem360-Instagram-Medya-Indirici.js
// @match        https://www.instagram.com/*
// @match        https://instagram.com/*
// @icon         https://www.instagram.com/favicon.ico
// @grant        unsafeWindow
// @grant        GM_addStyle
// @grant        GM_openInTab
// @grant        GM_download
// @grant        GM_setClipboard
// @connect      instagram.com
// @connect      cdninstagram.com
// @connect      fbcdn.net
// @run-at       document-start
// @noframes
// ==/UserScript==

(() => {
  'use strict';

  const PAGE_WIN = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
  const VERSION = '2.4.0';
  if (PAGE_WIN.__isoCoreVersion === VERSION) return;
  PAGE_WIN.__isoCoreVersion = VERSION;

  const mediaByCode = new Map();
  const mediaByUser = new Map();
  const boundRows = new WeakSet();

  function showToast(msg) {
    let el = document.getElementById('iso2-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'iso2-toast';
      (document.body || document.documentElement).appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el.__t);
    el.__t = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function copyText(text) {
    if (!text) return;
    try {
      if (typeof GM_setClipboard === 'function') {
        GM_setClipboard(text);
        return;
      }
    } catch (_) {}
    navigator.clipboard?.writeText?.(text).catch(() => {});
  }

  function injectCSS() {
    const css = `
      .iso2-inline-btn {
        display: inline-flex;
        align-items: center;
        align-self: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        margin-left: auto;
        padding: 0;
        border: 0;
        border-radius: 6px;
        background: transparent;
        color: currentColor;
        cursor: pointer;
        opacity: 0.85;
        flex-shrink: 0;
      }
      .iso2-inline-btn:hover { opacity: 1; background: rgba(128,128,128,0.18); }
      .iso2-inline-btn.busy { opacity: 0.45; pointer-events: none; }
      .iso2-inline-btn svg {
        width: 18px; height: 18px; fill: none; stroke: currentColor;
        stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
      }
      #iso2-toast {
        position: fixed; left: 50%; bottom: 24px;
        transform: translateX(-50%) translateY(12px);
        z-index: 2147483647; padding: 8px 14px; border-radius: 8px;
        background: rgba(20,20,24,0.95); color: #fff;
        font: 600 12px/1.2 system-ui, -apple-system, sans-serif;
        opacity: 0; pointer-events: none;
        transition: opacity .16s ease, transform .16s ease;
        border: 1px solid rgba(255,255,255,0.16);
      }
      #iso2-toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }
    `;
    if (typeof GM_addStyle === 'function') {
      try { GM_addStyle(css); return; } catch (_) {}
    }
    const style = document.createElement('style');
    style.textContent = css;
    (document.head || document.documentElement).appendChild(style);
  }

  function createDownloadIcon() {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    const p1 = document.createElementNS(ns, 'path'); p1.setAttribute('d', 'M12 3v12');
    const p2 = document.createElementNS(ns, 'path'); p2.setAttribute('d', 'M7 10l5 5 5-5');
    const p3 = document.createElementNS(ns, 'path'); p3.setAttribute('d', 'M4 20h16');
    svg.append(p1, p2, p3);
    return svg;
  }

  function pickBestCandidate(list) {
    if (!Array.isArray(list) || !list.length) return null;
    return [...list]
      .filter((x) => x && typeof x.url === 'string')
      .sort((a, b) => (Number(b.height || 0) * Number(b.width || 0)) - (Number(a.height || 0) * Number(a.width || 0)))[0] || null;
  }

  function pushMedia(key, item) {
    if (!key || !item?.url) return;
    const prev = mediaByCode.get(key) || [];
    if (!prev.some((x) => x.url === item.url)) {
      prev.unshift(item);
      mediaByCode.set(key, prev.slice(0, 30));
    }
  }

  function indexMediaPayload(payload) {
    if (!payload || typeof payload !== 'object') return;
    const stack = [payload];
    const seen = new Set();

    while (stack.length) {
      const cur = stack.pop();
      if (!cur || typeof cur !== 'object' || seen.has(cur)) continue;
      seen.add(cur);

      const code = cur.code || cur.shortcode;
      const bestVideo = pickBestCandidate(cur.video_versions);
      const bestImage = pickBestCandidate(cur.image_versions2?.candidates);

      if (code) {
        if (bestVideo) pushMedia(code, { url: bestVideo.url, ext: 'mp4' });
        if (bestImage) pushMedia(code, { url: bestImage.url, ext: 'jpg' });
      }

      if (Array.isArray(cur.carousel_media)) {
        cur.carousel_media.forEach((item, idx) => {
          const v = pickBestCandidate(item?.video_versions);
          const im = pickBestCandidate(item?.image_versions2?.candidates);
          const chosen = v ? { url: v.url, ext: 'mp4' } : im ? { url: im.url, ext: 'jpg' } : null;
          if (code && chosen) pushMedia(`${code}:${idx}`, chosen);
        });
      }

      const username = cur.user?.username || cur.owner?.username;
      const picUrl = cur.hd_profile_pic_url_info?.url || cur.profile_pic_url_hd || cur.profile_pic_url;
      if (username && picUrl) mediaByUser.set(username, picUrl);

      for (const v of Object.values(cur)) {
        if (v && typeof v === 'object') stack.push(v);
      }
    }
  }

  function hookNetwork() {
    const origFetch = PAGE_WIN.fetch;
    if (typeof origFetch === 'function') {
      PAGE_WIN.fetch = async (...args) => {
        const res = await origFetch.apply(PAGE_WIN, args);
        try {
          const ct = res.headers?.get('content-type') || '';
          if (ct.includes('json')) {
            res.clone().text().then((txt) => {
              if (txt.includes('video_versions') || txt.includes('image_versions2') || txt.includes('profile_pic_url')) {
                indexMediaPayload(JSON.parse(txt));
              }
            }).catch(() => {});
          }
        } catch (_) {}
        return res;
      };
    }

    const origSend = XMLHttpRequest.prototype.send;
    XMLHttpRequest.prototype.send = function (...args) {
      this.addEventListener('load', () => {
        try {
          const txt = this.responseText || '';
          if (txt.startsWith('{') && (txt.includes('video_versions') || txt.includes('image_versions2') || txt.includes('profile_pic_url'))) {
            indexMediaPayload(JSON.parse(txt));
          }
        } catch (_) {}
      });
      return origSend.apply(this, args);
    };
  }

  function openInTab(url) {
    try {
      if (typeof GM_openInTab === 'function') {
        GM_openInTab(url, { active: true, insert: true });
        return;
      }
    } catch (_) {}
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  function guessExt(url, fallback = 'jpg') {
    try {
      const p = new URL(url).pathname.toLowerCase();
      if (p.endsWith('.mp4')) return 'mp4';
      if (p.endsWith('.webp')) return 'webp';
      if (p.endsWith('.png')) return 'png';
      if (p.endsWith('.jpg') || p.endsWith('.jpeg')) return 'jpg';
    } catch (_) {}
    return fallback;
  }

  function getSlideIndex(container) {
    const nextBtn = container?.querySelector?.('button[aria-label*="İleri"], button[aria-label*="Next"]');
    const prevBtn = container?.querySelector?.('button[aria-label*="Geri"], button[aria-label*="Previous"], button[aria-label*="Go back"]');
    if (!nextBtn && !prevBtn) return 0;
    const dots = [...container.querySelectorAll('div[role="tablist"] button, div._acnb')];
    const activeIdx = dots.findIndex((d) => getComputedStyle(d).opacity === '1' || d.getAttribute('aria-selected') === 'true');
    return activeIdx >= 0 ? activeIdx : 0;
  }

  async function downloadMedia(url, filename) {
    if (!url) return false;

    if (typeof GM_download === 'function') {
      try {
        await new Promise((resolve, reject) => {
          GM_download({
            url,
            name: filename,
            onload: () => resolve(true),
            onerror: () => reject(new Error('gm_dl_err')),
            ontimeout: () => reject(new Error('gm_dl_timeout')),
          });
        });
        showToast(`İndirildi: ${filename}`);
        return true;
      } catch (_) {}
    }

    try {
      const resp = await fetch(url, { mode: 'cors', credentials: 'omit' });
      if (!resp.ok) throw new Error('bad_resp');
      const blob = await resp.blob();
      if (blob.size < 1024) throw new Error('tiny_blob');
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 4000);
      showToast(`İndirildi: ${filename}`);
      return true;
    } catch (_) {
      copyText(url);
      openInTab(url);
      showToast('İndirme engellendi; URL kopyalandı ve sekmede açıldı');
      return true;
    }
  }

  function extractShortcode(root) {
    const link = root?.querySelector?.('a[href*="/p/"], a[href*="/reel/"], a[href*="/reels/"], a[href*="/tv/"]');
    const href = link?.getAttribute('href') || location.pathname;
    const m = href.match(/\/(?:p|reel|reels|tv)\/([^/?#]+)/);
    return m ? m[1] : null;
  }

  function getBestSrcsetUrl(img) {
    const srcset = img?.getAttribute('srcset');
    if (srcset) {
      const parsed = srcset
        .split(',')
        .map((part) => part.trim().split(/\s+/))
        .map(([url, size]) => ({ url, w: parseInt(size, 10) || 0 }))
        .sort((a, b) => b.w - a.w);
      if (parsed[0]?.url) return parsed[0].url;
    }
    return img?.currentSrc || img?.getAttribute('src') || null;
  }

  function resolveContainerMedia(container) {
    const code = extractShortcode(container);
    const slideIdx = getSlideIndex(container);

    const video = [...container.querySelectorAll('video')].find((v) => {
      const r = v.getBoundingClientRect();
      return r.width > 120 && r.height > 120;
    });

    if (video) {
      const src = video.currentSrc || video.getAttribute('src') || '';
      if (src && !src.startsWith('blob:')) {
        return { url: src, name: `ig_${code || 'video'}.${guessExt(src, 'mp4')}` };
      }
      const slideHit = code && mediaByCode.get(`${code}:${slideIdx}`)?.[0];
      if (slideHit) return { url: slideHit.url, name: `ig_${code}_${slideIdx + 1}.${slideHit.ext}` };
      const codeHits = code && mediaByCode.get(code);
      const vidHit = codeHits?.find((x) => x.ext === 'mp4') || codeHits?.[0];
      if (vidHit) return { url: vidHit.url, name: `ig_${code}.${vidHit.ext}` };
    }

    const slideHit = code && mediaByCode.get(`${code}:${slideIdx}`)?.[0];
    if (slideHit) return { url: slideHit.url, name: `ig_${code}_${slideIdx + 1}.${slideHit.ext}` };

    const codeHits = code && mediaByCode.get(code);
    if (codeHits?.[0]) return { url: codeHits[0].url, name: `ig_${code}.${codeHits[0].ext}` };

    const imgs = [...container.querySelectorAll('img')]
      .filter((img) => !img.closest('header') && img.naturalWidth >= 240)
      .sort((a, b) => (b.naturalWidth * b.naturalHeight) - (a.naturalWidth * a.naturalHeight));

    if (imgs[0]) {
      const url = getBestSrcsetUrl(imgs[0]);
      if (url) return { url, name: `ig_${code || 'photo'}.${guessExt(url, 'jpg')}` };
    }

    return null;
  }

  function findActionRows() {
    const roots = [...document.querySelectorAll('article, [role="dialog"]')];
    const rows = [];

    for (const root of roots) {
      const likeSvg = root.querySelector('svg[aria-label="Beğen"], svg[aria-label="Like"]');
      if (!likeSvg) continue;

      const candidates = [...root.querySelectorAll('div.x6s0dn4.x78zum5.x1a02dak, section, div')].filter((el) => {
        if (!el.contains(likeSvg)) return false;
        if (el.offsetHeight < 24 || el.offsetHeight > 76) return false;
        const buttons = el.querySelectorAll('[role="button"], button');
        const svgs = el.querySelectorAll('svg');
        return buttons.length >= 2 && svgs.length >= 2;
      });

      const actionBar =
        candidates.find((el) => el.matches('div.x1a02dak') && el.querySelectorAll('svg').length >= 3) ||
        candidates.sort((a, b) => a.querySelectorAll('svg').length - b.querySelectorAll('svg').length).pop();

      if (actionBar) rows.push({ root, row: actionBar });
    }
    return rows;
  }

  function attachInlineButtons() {
    for (const { root, row } of findActionRows()) {
      if (boundRows.has(row) || row.querySelector('.iso2-inline-btn')) continue;
      boundRows.add(row);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'iso2-inline-btn';
      btn.title = 'Medyayı indir (Alt+O)';
      btn.setAttribute('aria-label', 'Download source');
      btn.appendChild(createDownloadIcon());

      btn.addEventListener('click', async (e) => {
        e.preventDefault();
        e.stopPropagation();
        const media = resolveContainerMedia(root);
        if (!media) {
          const fallbackUrl = location.href;
          copyText(fallbackUrl);
          showToast('Medya yakalanamadı; gönderi linki kopyalandı');
          return;
        }
        btn.classList.add('busy');
        try {
          await downloadMedia(media.url, media.name);
        } finally {
          btn.classList.remove('busy');
        }
      }, true);

      row.appendChild(btn);
    }
  }

  function findActiveContainer() {
    const candidates = [...document.querySelectorAll('[role="dialog"], article, main')];
    let best = null;
    let bestScore = 0;

    for (const el of candidates) {
      const r = el.getBoundingClientRect();
      if (r.width < 200 || r.height < 200) continue;
      const overlap = Math.max(0, Math.min(window.innerHeight, r.bottom) - Math.max(0, r.top));
      if (overlap > bestScore) {
        bestScore = overlap;
        best = el;
      }
    }
    return best || document.body;
  }

  function hookKeys() {
    window.addEventListener('keydown', async (e) => {
      if (!e.altKey) return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || document.activeElement?.isContentEditable) return;

      if (e.code === 'KeyO') {
        e.preventDefault();
        const media = resolveContainerMedia(findActiveContainer());
        if (!media) {
          copyText(location.href);
          return showToast('Medya yakalanamadı; link kopyalandı');
        }
        await downloadMedia(media.url, media.name);
      } else if (e.code === 'KeyP') {
        e.preventDefault();
        const user = location.pathname.split('/').filter(Boolean)[0];
        const pic = (user && mediaByUser.get(user)) || getBestSrcsetUrl(document.querySelector('header img'));
        if (!pic) return showToast('Profil görseli bulunamadı');
        await downloadMedia(pic, `ig_${user || 'avatar'}.${guessExt(pic, 'jpg')}`);
      }
    }, true);
  }

  function init() {
    injectCSS();
    hookKeys();
    attachInlineButtons();

    const mo = new MutationObserver(() => attachInlineButtons());
    mo.observe(document.documentElement, { childList: true, subtree: true });
  }

  hookNetwork();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();