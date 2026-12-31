// ==UserScript==
// @name         efem360 YouTube Yerel Logo Etiketi (Yalnızca Görsel)
// @name:en      efem360 YouTube Local Logo Label (Cosmetic Only)
// @namespace    https://github.com/efem360
// @version      1.1.0
// @description  Mevcut YouTube logosunun yanında isteğe bağlı, açıkça yerel olarak işaretlenmiş geliştirici etiketi. Üyelik, reklam, erişim ve hesap durumunu değiştirmez.
// @description:en Adds an optional clearly marked local developer label beside the existing logo. No membership, account, ad or access changes.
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

/* SPDX-License-Identifier: GPL-3.0-only
 * Independently authored cosmetic label, no previous logo artwork or code.
 */
(() => {
  'use strict';
  const pref = 'efem360-local-logo-label-v1';
  const id = 'efem360-local-developer-label';
  let enabled = GM_getValue(pref, false) === true;
  let queued = false;
  const tr = () => document.documentElement.lang.toLowerCase().startsWith('tr');
  const style = document.createElement('style');
  style.textContent = '#' + id + '{display:inline-flex;align-items:center;margin-inline-start:6px;padding:2px 5px;border:1px solid currentColor;border-radius:4px;font:500 9px/1.2 system-ui,sans-serif;white-space:nowrap;color:var(--yt-spec-text-secondary,#777);pointer-events:none;} @media(max-width:480px){#' + id + '{font-size:8px;padding:1px 3px;margin-inline-start:3px}}';
  (document.head || document.documentElement).append(style);

  function reconcile() {
    queued = false;
    const current = document.getElementById(id);
    const host = document.querySelector('ytd-masthead ytd-logo');
    if (!enabled || !host) { current?.remove(); return; }
    if (current?.parentNode === host) return;
    current?.remove();
    const tag = document.createElement('span');
    tag.id = id;
    tag.textContent = tr() ? 'Geliştirici · YEREL' : 'Developer · LOCAL';
    tag.setAttribute('aria-label', tr() ? 'Yerel görsel geliştirici etiketi' : 'Local cosmetic developer label');
    tag.title = tr() ? 'Yalnızca yerel görünüm; hesap durumunu değiştirmez.' : 'Local appearance only; no account changes.';
    host.append(tag);
  }
  function schedule() {
    if (queued) return;
    queued = true;
    setTimeout(reconcile,35);
  }
  GM_registerMenuCommand('Enable local developer logo label', () => {
    const prompt = tr() ? 'Yalnızca yerel görsel etiket eklenir. Hesap veya üyelik değişmez. Etkinleştirilsin mi?' : 'This is a local cosmetic label only. It does not change your account or membership. Enable it?';
    if (!window.confirm(prompt)) return;
    enabled = true;
    GM_setValue(pref,true);
    schedule();
  });
  GM_registerMenuCommand('Disable local developer logo label', () => {
    enabled = false;
    GM_setValue(pref,false);
    schedule();
  });
  new MutationObserver(schedule).observe(document.documentElement,{childList:true,subtree:true});
  document.addEventListener('yt-navigate-finish',schedule);
  schedule();
})();
