// ==UserScript==
// @name         efem360 Instagram Medya İndirici
// @namespace    https://github.com/efem360
// @version      2.6.0
// @description  Instagram gönderileri ve Reels içeriklerindeki fotoğraf ve videoları sayfa içi indirme düğmeleriyle indirmenizi sağlar.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/Instagram/efem360_Media_Downloader
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Media_Downloader/efem360-Instagram-Media-Downloader.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/Instagram/efem360_Media_Downloader/efem360-Instagram-Media-Downloader.js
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

  function pickBestVideoUrl(versions) {
    if (!Array.isArray(versions) || !versions.length) return null;
    const valid = versions
      .filter((v) => v?.url && !String(v.url).startsWith('blob:'))
      .sort((a, b) => (b.width || 0) * (b.height || 0) - (a.width || 0) * (a.height || 0));
    return valid[0]?.url || null;
  }

  function ParseMediaObjFromAPI(item, save = true, parentPostID = null) {
    if (!item || typeof item !== 'object') return null;
    const postID = parentPostID ?? item.code ?? item.shortcode ?? '';

    if (Array.isArray(item.carousel_media)) {
      const links = [];
      item.carousel_media.forEach((media) => {
        const link = ParseMediaObjFromAPI(media, false, postID);
        if (link?.src) links.push(link.src);
      });
      if (postID && links.length) CapturedMediaURLs[postID] = { srcs: links };
      return null;
    }

    const videoUrl = pickBestVideoUrl(item.video_versions);
    if (videoUrl) {
      if (save && postID) CapturedMediaURLs[postID] = { src: videoUrl, isVideo: true };
      return { src: videoUrl, isVideo: true };
    }

    const candidates = item.image_versions2?.candidates;
    if (Array.isArray(candidates) && candidates.length) {
      const bestImg = [...candidates]
        .filter((c) => c?.url && !String(c.url).startsWith('blob:'))
        .sort((a, b) => (b.width || 0) * (b.height || 0) - (a.width || 0) * (a.height || 0))[0]?.url;
      if (bestImg) {
        if (save && postID) CapturedMediaURLs[postID] = { src: bestImg, isVideo: false };
        return { src: bestImg, isVideo: false };
      }
    }
    return null;
  }

  function ParseStoryMediaObjFromAPI(item) {
    if (!item || typeof item !== 'object') return;
    const storyID = item.pk ?? '';
    if (!storyID) return;

    const src =
      pickBestVideoUrl(item.video_versions) ||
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

    const isReelsPage = /^\/reels?\//.test(location.pathname);
    const candidates = [...root.querySelectorAll('div.x6s0dn4.x78zum5.x1a02dak, section, div')].filter((el) => {
      if (!el.contains(likeSvg)) return false;
      const h = el.offsetHeight;
      if (!isReelsPage && (h < 24 || h > 76)) return false;
      if (isReelsPage && (h < 24 || h > 520)) return false;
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
    const pageMatch = location.pathname.match(/\/(?:p|reel|reels|tv)\/([A-Za-z0-9_-]+)/);
    if (pageMatch?.[1] && (!root || root.matches?.('main') || root === document.body)) {
      return pageMatch[1];
    }
    const link = root?.querySelector?.('a[href*="/p/"], a[href*="/reel/"], a[href*="/reels/"], a[href*="/tv/"]');
    const href = link?.getAttribute('href') || location.pathname;
    const m = href.match(/\/(?:p|reel|reels|tv)\/([A-Za-z0-9_-]+)/);
    return m?.[1] || pageMatch?.[1] || null;
  }

  function getDomFallbackMedia(root, allowImage) {
    const scope = root || document;
    const video = [...scope.querySelectorAll('video')].find((v) => {
      const r = v.getBoundingClientRect();
      return r.width > 120 && r.height > 120;
    });
    if (video?.currentSrc && !video.currentSrc.startsWith('blob:')) {
      return { url: video.currentSrc, ext: 'mp4' };
    }
    if (!allowImage) return null;

    const img = [...scope.querySelectorAll('img')]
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
    const isReelsPage = /^\/reels?\//.test(location.pathname);
    const code = getPostShortcode(root);
    const entry = code ? CapturedMediaURLs[code] : null;
    const captured = entry?.src || entry?.srcs?.[0];

    if (captured && !captured.startsWith('blob:')) {
      const ext = entry?.isVideo || captured.includes('.mp4') ? 'mp4' : 'jpg';
      if (isReelsPage && ext !== 'mp4') return null;
      return { url: captured, name: `ig_${code}.${ext}` };
    }

    const dom = getDomFallbackMedia(root, !isReelsPage);
    if (dom) {
      return { url: dom.url, name: `ig_${code || 'media'}.${dom.ext}` };
    }
    return null;
  }

  function createDownloadButton(root, floating = false) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ig_clean_dl';
    btn.title = 'İndir';
    btn.style.cssText = floating
      ? 'position:fixed;right:20px;bottom:24px;z-index:9999;width:40px;height:40px;border:0;border-radius:999px;background:rgba(24,24,27,0.88);color:#fff;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,0.35);'
      : 'margin-left:auto;align-self:center;width:28px;height:28px;border:0;border-radius:6px;background:transparent;color:currentColor;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;';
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

    return btn;
  }

  function attachButtons() {
    const roots = [...document.querySelectorAll('article, [role="dialog"]')];
    let attachedInline = false;

    for (const root of roots) {
      const bar = findActionBar(root);
      if (!bar || boundBars.has(bar) || bar.querySelector('.ig_clean_dl')) continue;
      boundBars.add(bar);
      bar.appendChild(createDownloadButton(root, false));
      attachedInline = true;
    }

    const isReelsPage = /^\/reels?\//.test(location.pathname);
    const existingFloat = document.querySelector('.ig_clean_dl_float');
    if (isReelsPage) {
      const main = document.querySelector('main') || document.body;
      if (!attachedInline && main && !existingFloat) {
        const floatBtn = createDownloadButton(main, true);
        floatBtn.classList.add('ig_clean_dl_float');
        document.body.appendChild(floatBtn);
      } else if (attachedInline && existingFloat) {
        existingFloat.remove();
      }
    } else if (existingFloat) {
      existingFloat.remove();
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