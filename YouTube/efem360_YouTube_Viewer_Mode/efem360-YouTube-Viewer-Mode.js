// ==UserScript==
// @name         efem360 YouTube İzleyici Modu
// @namespace    https://github.com/efem360
// @version      1.0.1
// @description  YouTube içerik üretici kısayollarını arayüzde yerel olarak gizler.
// @author       Kemal Kalender
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts/tree/main/YouTube/efem360_YouTube_Viewer_Mode
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @updateURL    https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Viewer_Mode/efem360-YouTube-Viewer-Mode.js
// @downloadURL  https://raw.githubusercontent.com/efem360/Tampermonkey-Scripts/main/YouTube/efem360_YouTube_Viewer_Mode/efem360-YouTube-Viewer-Mode.js
// @match        https://www.youtube.com/*
// @icon         https://www.youtube.com/favicon.ico
// @license      GPL-3.0-only
// @grant        none
// @noframes
// @run-at       document-idle
// ==/UserScript==
(() => {
  "use strict";
  const style = document.createElement("style");
  style.textContent = ".ytmh-viewer-hidden{display:none!important}";
  (document.head || document.documentElement).append(style);
  const selector = 'a[href],button,[role="button"],[role="menuitem"],yt-icon-button';
  const supportedLabels = /^(create|create a video|create video|upload|upload video|upload a video|youtube studio|oluştur|video oluştur|yükle|video yükle|video yükleme)$/i;
  const normalize = (label) => label.trim().replace(/\s+/g, " ");
  function isCreatorControl(el) {
    const href = el.getAttribute("href");
    if (href) {
      try {
        const url = new URL(href, location.href);
        if (url.hostname === "studio.youtube.com" || (url.origin === location.origin && /^\/(studio|upload|create)(\/|$)/i.test(url.pathname))) return true;
      } catch (_) {}
      if (el.matches?.("a[href]") && !el.matches?.('[role="button"],[role="menuitem"]')) return false;
    }
    return [el.getAttribute("aria-label"), el.getAttribute("title"), el.textContent]
      .filter(Boolean).some(label => supportedLabels.test(normalize(label)));
  }
  function scan(root) {
    const controls = [];
    if (root.matches?.(selector)) controls.push(root);
    root.querySelectorAll?.(selector).forEach(el => controls.push(el));
    for (const el of controls) {
      el.classList.toggle("ytmh-viewer-hidden", isCreatorControl(el));
    }
  }
  scan(document);
  const observer = new MutationObserver(records => records.forEach(record => {
    if (record.type === "attributes") {
      if (record.target.matches?.(selector)) scan(record.target);
      return;
    }
    record.addedNodes.forEach(node => {
      if (node.nodeType === 1) scan(node);
    });
  }));
  observer.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["href", "aria-label", "title"] });
})();
