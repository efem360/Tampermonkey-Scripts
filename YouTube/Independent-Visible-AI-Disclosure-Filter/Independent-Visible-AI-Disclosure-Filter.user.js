// ==UserScript==
// @name         efem360 YouTube Görünür Yapay Zeka Etiketi Filtresi (Yerel)
// @name:en      efem360 YouTube Visible AI Disclosure Filter (Local)
// @namespace    https://github.com/efem360
// @version      1.1.0
// @description  Görünür, açık yapay zeka bildirimli video kartlarını isteğe bağlı gizler veya soluklaştırır. Ağ sorgusu yok; etiketsiz videoların kaynağını belirlemez.
// @description:en Filter rendered video cards bearing explicit visible AI disclosure badges. Local only; unlabeled videos remain unclassified.
// @author       Kemal Kalender / efem360
// @license      GPL-3.0-only
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://www.youtube.com/*
// @match        https://m.youtube.com/*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @run-at       document-idle
// @noframes
// ==/UserScript==

/*
 * New, local-only implementation of requested visible-disclosure filtering.
 * Prior feature lineage: Slopout (SMarioMan) and Weedout (masteranza).
 * No source or network implementation from those scripts is included.
 * No disclosure is not evidence of human creation. Titles are not searched.
 */
(() => {
  'use strict';
  const modes = new Set(['off', 'hide', 'dim', 'only']);
  const roots = [
    'ytd-rich-item-renderer', 'ytd-video-renderer', 'ytd-compact-video-renderer',
    'ytd-grid-video-renderer', 'yt-lockup-view-model', 'ytd-reel-item-renderer',
    'ytm-video-with-context-renderer', 'ytm-compact-video-renderer',
    'ytm-shorts-lockup-view-model'
  ].join(',');
  const badgeSelectors = [
    'ytd-badge-supported-renderer .badge',
    'yt-badge-shape',
    '[role="img"][aria-label]',
    'yt-content-metadata-view-model [aria-label]'
  ].join(',');
  const phrases = new Set([
    'made with ai', 'made with artificial intelligence',
    'altered or synthetic content', 'yapay zeka ile oluşturuldu',
    'yapay zekâ ile oluşturuldu', 'yapay zeka ile üretildi',
    'değiştirilmiş veya sentetik içerik'
  ]);
  const normalize = s => String(s || '').normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase().replace(/\u0307/g,'');
  const hasBadge = card => [...card.querySelectorAll(badgeSelectors)].some(badge => {
    const rect = badge.getBoundingClientRect(), style = getComputedStyle(badge);
    if (rect.width < 1 || rect.height < 1 || style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) === 0 || badge.closest('[hidden], [aria-hidden="true"]')) return false;
    return [badge.getAttribute('aria-label'), badge.getAttribute('title'), badge.textContent].some(v => phrases.has(normalize(v)));
  });
  let mode = GM_getValue('efem360-visible-ai-mode-v1', 'off');
  if (!modes.has(mode)) mode = 'off';
  let scheduled = false;
  const touched = new Set();
  const apply = () => {
    scheduled = false;
    for (const old of touched) old.classList.remove('efem-visible-ai-hide','efem-visible-ai-dim');
    touched.clear();
    if (mode === 'off') return;
    const allowedPage = location.pathname === '/' || location.pathname === '/results' ||
      location.pathname === '/watch' || /^\/(?:@[^/]+|channel\/[^/]+)(?:\/.*)?$/.test(location.pathname);
    if (!allowedPage) return;
    const cards = [...document.querySelectorAll(roots)].filter(card => !card.parentElement?.closest(roots));
    const decisions = cards.map(card => [card, hasBadge(card)]);
    for (const [card, yes] of decisions) {
      const cls = mode==='hide' && yes ? 'efem-visible-ai-hide'
        : mode==='dim' && yes ? 'efem-visible-ai-dim'
        : mode==='only' && !yes ? 'efem-visible-ai-hide' : '';
      if (cls) { card.classList.add(cls); touched.add(card); }
    }
  };
  const schedule = () => {
    if (scheduled) return;
    scheduled = true;
    setTimeout(apply, 35);
  };
  const set = next => {
    if (!modes.has(next)) return;
    if (next === 'only' && !window.confirm('Only disclosure-labelled cards will stay visible. Unlabelled cards are UNKNOWN, not proven human-made; some pages may show no cards. Continue?')) return;
    mode = next;
    GM_setValue('efem360-visible-ai-mode-v1', mode);
    schedule();
  };
  const style = document.createElement('style');
  style.textContent = '.efem-visible-ai-hide{display:none!important}.efem-visible-ai-dim{opacity:.4!important}';
  document.documentElement.append(style);
  GM_registerMenuCommand('AI disclosures: hide labelled cards', () => set('hide'));
  GM_registerMenuCommand('AI disclosures: dim labelled cards', () => set('dim'));
  GM_registerMenuCommand('AI disclosures: show labelled cards only', () => set('only'));
  GM_registerMenuCommand('AI disclosures: restore all cards / off', () => set('off'));
  new MutationObserver(schedule).observe(document.documentElement, {subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:['aria-label','title']});
  document.addEventListener('yt-navigate-finish', schedule);
  schedule();
})();
