// ==UserScript==
// @name         efem360 Instagram Medya İndirici
// @namespace    https://github.com/efem360
// @version      2.5.0
// @description  Instagram gönderileri, Reels ve çoklu medya içeriklerindeki fotoğraf ve videoları sayfa üzerindeki indirme düğmesiyle indirmenizi sağlar.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/Instagram/efem360_Medya_Indirici
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Medya_Indirici/efem360-Instagram-Medya-Indirici.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Medya_Indirici/efem360-Instagram-Medya-Indirici.js
// @match        https://www.instagram.com/*
// @match        https://instagram.com/*
// @icon         https://www.instagram.com/favicon.ico
// @grant        unsafeWindow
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
  const CapturedMediaURLs = Object.create(null);
  const CapturedStoriesURLs = Object.create(null);
  const CapturedProfilePicURLs = Object.create(null);
  const boundBars = new WeakSet();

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

  function openUrl(url) {
    if (!url || url.startsWith('blob:')) return;
    try {
      if (typeof GM_openInTab === 'function') {
        GM_openInTab(url, { active: true, insert: true });
        return;
      }
    } catch (_) {}
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  function triggerDownload(url, name) {
    if (!url || url.startsWith('blob:')) return;
    if (typeof GM_download === 'function') {
      try {
        GM_download({
          url,
          name,
          onerror: () => {
            copyText(url);
            openUrl(url);
          },
          ontimeout: () => {
            copyText(url);
            openUrl(url);
          },
        });
        return;
      } catch (_) {}
    }
    copyText(url);
    openUrl(url);
  }

  function ParseMediaObjFromAPI(item, save = true, parentPostID = null) {
    if (!item || typeof item !== 'object') return null;
    const postID = parentPostID ?? item.code ?? '';

    if (Array.isArray(item.carousel_media)) {
      const links = [];
      item.carousel_media.forEach((media) => {
        const link = ParseMediaObjFromAPI(media, false, postID);
        if (link?.src) links.push(link.src);
      });
      if (postID && links.length) CapturedMediaURLs[postID] = { srcs: links };
      return null;
    }

    if (Array.isArray(item.video_versions) && item.video_versions.length) {
      const src = item.video_versions[0]?.url || item.video_versions[item.video_versions.length - 1]?.url;
      if (src) {
        if (save && postID) CapturedMediaURLs[postID] = { src };
        return { src };
      }
    }

    const candidates = item.image_versions2?.candidates;
    if (Array.isArray(candidates) && candidates.length) {
      const src = candidates[0]?.url;
      if (src) {
        if (save && postID) CapturedMediaURLs[postID] = { src };
        return { src };
      }
    }
    return null;
  }

  function ParseStoryMediaObjFromAPI(item) {
    if (!item || typeof item !== 'object') return;
    const storyID = item.pk ?? '';
    if (!storyID) return;

    const src =
      item.video_versions?.[0]?.url ||
      item.video_versions?.[item.video_versions.length - 1]?.url ||
      item.image_versions2?.candidates?.[0]?.url;

    if (src) CapturedStoriesURLs[storyID] = { src };
  }

  function walkAndCapture(obj) {
    if (!obj || typeof obj !== 'object') return;
    const stack = [obj];
    const seen = new Set();

    while (stack.length) {
      const cur = stack.pop();
      if (!cur || typeof cur !== 'object' || seen.has(cur)) continue;
      seen.add(cur);

      if ((cur.code || cur.shortcode) && (cur.carousel_media || cur.video_versions || cur.image_versions2)) {
        ParseMediaObjFromAPI(cur);
      }
      if (cur.username && cur.hd_profile_pic_url_info?.url) {
        CapturedProfilePicURLs[cur.username] = cur.hd_profile_pic_url_info.url;
      }
      if (cur.pk && (cur.video_versions || cur.image_versions2)) {
        ParseStoryMediaObjFromAPI(cur);
      }

      for (const v of Object.values(cur)) {
        if (v && typeof v === 'object') stack.push(v);
      }
    }
  }

  function ParseInitialScripts() {
    document.querySelectorAll('script').forEach((script) => {
      const text = script.innerHTML || '';
      if (!text) return;
      try {
        if (text.startsWith('window.__additionalDataLoaded')) {
          const match = /window\.__additionalDataLoaded\('.+',(.+)\);/.exec(text);
          if (match?.[1]) walkAndCapture(JSON.parse(match[1]));
          return;
        }
        if (
          text.includes('video_versions') ||
          text.includes('image_versions2') ||
          text.includes('hd_profile_pic_url_info')
        ) {
          const trimmed = text.trim();
          if (trimmed[0] === '{' || trimmed[0] === '[') {
            walkAndCapture(JSON.parse(trimmed));
          }
        }
      } catch (_) {}
    });
  }

  // Network hooks
  const origXHROpen = PAGE_WIN.XMLHttpRequest.prototype.open;
  const origXHRSend = PAGE_WIN.XMLHttpRequest.prototype.send;
  const origFetch = PAGE_WIN.fetch;

  PAGE_WIN.XMLHttpRequest.prototype.open = function (...args) {
    this.addEventListener('load', (event) => {
      try {
        const txt = event.target?.responseText || '';
        if (!txt || (txt[0] !== '{' && txt[0] !== '[')) return;
        walkAndCapture(JSON.parse(txt));
      } catch (_) {}
    }, false);
    return origXHROpen.apply(this, args);
  };

  PAGE_WIN.XMLHttpRequest.prototype.send = function (...args) {
    return origXHRSend.apply(this, args);
  };

  if (typeof origFetch === 'function') {
    PAGE_WIN.fetch = function (...args) {
      const req = origFetch.apply(PAGE_WIN, args);
      req
        .then((res) => res.clone().text())
        .then((txt) => {
          if (!txt || (txt[0] !== '{' && txt[0] !== '[')) return;
          walkAndCapture(JSON.parse(txt));
        })
        .catch(() => {});
      return req;
    };
  }

  function findActionBar(root) {
    const likeSvg = root.querySelector('svg[aria-label="Beğen"], svg[aria-label="Like"]');
    if (!likeSvg) return null;

    const candidates = [...root.querySelectorAll('div.x6s0dn4.x78zum5.x1a02dak, section, div')].filter((el) => {
      if (!el.contains(likeSvg)) return false;
      if (el.offsetHeight < 24 || el.offsetHeight > 76) return false;
      const buttons = el.querySelectorAll('[role="button"], button');
      const svgs = el.querySelectorAll('svg');
      return buttons.length >= 2 && svgs.length >= 2;
    });

    return (
      candidates.find((el) => el.matches('div.x1a02dak') && el.querySelectorAll('svg').length >= 3) ||
      candidates.sort((a, b) => a.querySelectorAll('svg').length - b.querySelectorAll('svg').length).pop() ||
      null
    );
  }

  function getPostShortcode(root) {
    const link = root.querySelector('a[href*="/p/"], a[href*="/reel/"], a[href*="/reels/"], a[href*="/tv/"]');
    const href = link?.getAttribute('href') || location.pathname;
    const m = href.match(/\/(?:p|reel|reels|tv)\/([A-Za-z0-9_-]+)/);
    return m ? m[1] : null;
  }

  function getDomFallbackMedia(root) {
    const video = [...root.querySelectorAll('video')].find((v) => {
      const r = v.getBoundingClientRect();
      return r.width > 120 && r.height > 120;
    });
    if (video?.currentSrc && !video.currentSrc.startsWith('blob:')) {
      return { url: video.currentSrc, ext: 'mp4' };
    }

    const img = [...root.querySelectorAll('img')]
      .filter((i) => !i.closest('header') && i.naturalWidth >= 240)
      .sort((a, b) => b.naturalWidth * b.naturalHeight - a.naturalWidth * a.naturalHeight)[0];
    if (!img) return null;

    const srcset = img.getAttribute('srcset');
    if (srcset) {
      const best = srcset
        .split(',')
        .map((p) => p.trim().split(/\s+/))
        .map(([url, w]) => ({ url, w: parseInt(w, 10) || 0 }))
        .sort((a, b) => b.w - a.w)[0];
      if (best?.url && !best.url.startsWith('blob:')) return { url: best.url, ext: 'jpg' };
    }
    const src = img.currentSrc || img.getAttribute('src');
    return src && !src.startsWith('blob:') ? { url: src, ext: 'jpg' } : null;
  }

  function resolveMedia(root) {
    const code = getPostShortcode(root);
    const entry = code ? CapturedMediaURLs[code] : null;
    const captured = entry?.src || entry?.srcs?.[0];
    if (captured && !captured.startsWith('blob:')) {
      const ext = captured.includes('.mp4') ? 'mp4' : 'jpg';
      return { url: captured, name: `ig_${code}.${ext}` };
    }

    const dom = getDomFallbackMedia(root);
    if (dom) {
      return { url: dom.url, name: `ig_${code || 'media'}.${dom.ext}` };
    }
    return null;
  }

  function attachButtons() {
    const roots = [...document.querySelectorAll('article, [role="dialog"]')];
    for (const root of roots) {
      const bar = findActionBar(root);
      if (!bar || boundBars.has(bar) || bar.querySelector('.ig_clean_dl')) continue;
      boundBars.add(bar);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ig_clean_dl';
      btn.title = 'İndir';
      btn.style.cssText =
        'margin-left:auto;align-self:center;width:28px;height:28px;border:0;border-radius:6px;background:transparent;color:currentColor;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;';
      btn.innerHTML =
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M4 20h16"/></svg>';

      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopImmediatePropagation();
        const media = resolveMedia(root);
        if (!media) {
          copyText(location.href);
          return;
        }
        triggerDownload(media.url, media.name);
      }, true);

      bar.appendChild(btn);
    }
  }

  function init() {
    ParseInitialScripts();
    attachButtons();
    const mo = new MutationObserver(attachButtons);
    mo.observe(document.documentElement, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();