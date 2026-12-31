// ==UserScript==
// @name         efem360 YouTube Premium Tarzı Görünüm (Yalnızca Görsel)
// @name:en      efem360 YouTube Premium-style Appearance (Cosmetic Only)
// @namespace    https://github.com/efem360
// @version      1.1.0
// @description  Mevcut YouTube logosuna isteğe bağlı yerel Premium tarzı görünüm etiketi ekler. Üyelik, reklamlar, erişim veya hesap durumunu değiştirmez.
// @description:en Adds an optional clearly marked local cosmetic label beside the existing logo. No Premium membership, ad or access benefit.
// @author       Kemal Kalender / efem360
// @license      GPL-3.0-only
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://www.youtube.com/*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @run-at       document-idle
// @noframes
// ==/UserScript==

/*
 * Independent cosmetic implementation. The existing YouTube SVG/logotype
 * remains unmodified. No copied logo artwork or global browser-security changes.
 */
(() => {
  'use strict';
  let enabled = GM_getValue('efem360-logo-preview-v1', false) === true;
  const labelID = 'efem360-local-premium-style';
  let scheduled = false;
  function update() {
    scheduled = false;
    const current = document.getElementById(labelID);
    const host = document.querySelector('ytd-masthead ytd-logo');
    const signedIn = !!document.querySelector('ytd-masthead button#avatar-btn');
    if (!enabled || !host || !signedIn) {
      current?.remove();
      return;
    }
    if (current?.parentNode === host) return;
    current?.remove();
    const tag = document.createElement('span');
    tag.id = labelID;
    tag.textContent = 'Premium style · LOCAL';
    tag.setAttribute('aria-label','Local cosmetic preview. Not YouTube Premium membership.');
    tag.title = 'Cosmetic appearance only. Does not activate YouTube Premium.';
    host.append(tag);
  }
  const queue = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(update);
  };
  const style = document.createElement('style');
  style.textContent = '#' + labelID + '{display:inline-flex;align-items:center;margin-inline-start:6px;padding:2px 5px;border:1px solid currentColor;border-radius:4px;font:500 9px/1.2 system-ui,sans-serif;white-space:nowrap;color:var(--yt-spec-text-secondary,#777);pointer-events:none;}';
  document.documentElement.append(style);
  GM_registerMenuCommand('Enable local Premium-style preview', () => {
    if (!window.confirm('This adds a local appearance label only; it does not enable Premium or change your account. Enable it?')) return;
    enabled = true;
    GM_setValue('efem360-logo-preview-v1', true);
    queue();
  });
  GM_registerMenuCommand('Disable local Premium-style preview', () => {
    enabled = false;
    GM_setValue('efem360-logo-preview-v1', false);
    queue();
  });
  new MutationObserver(queue).observe(document.documentElement, {childList:true, subtree:true});
  document.addEventListener('yt-navigate-finish', queue);
  queue();
})();
