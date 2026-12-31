// ==UserScript==
// @name         efem360 GitHub Herkese Açık Sürüm Dosya Bağlantıları
// @name:en      efem360 GitHub Public Release Asset Links
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  Herkese açık GitHub sürümlerinde ekranda görünen indirme bağlantılarını isteğe bağlı olarak kopyalar; dosya indirmez.
// @description:en Collect and copy visible download links on public GitHub release pages only, on demand; never downloads files.
// @author       Kemal Kalender / efem360
// @license      GPL-3.0-only
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://github.com/*/*/releases*
// @grant        none
// @run-at       document-idle
// @noframes
// ==/UserScript==

/* SPDX-License-Identifier: GPL-3.0-only */
(() => {
  'use strict';
  const id = 'efem360-public-release-links-v1';
  const tr = () => document.documentElement.lang.toLowerCase().startsWith('tr');
  const t = (en, turkish) => tr() ? turkish : en;
  const visible = node => node.getClientRects().length > 0 && !node.closest('[hidden],[aria-hidden="true"]');
  const isPublic = () => [...document.querySelectorAll('#repository-container-header .Label,[data-testid="repo-header-visibility"]')].some(node => visible(node) && node.textContent.trim().toLowerCase() === 'public');
  const route = () => location.pathname.match(/^\/([^/]+)\/([^/]+)\/releases(?:\/.*)?$/);
  function collect() {
    const match = route();
    if (!match || !isPublic()) return [];
    const path = '/' + match[1] + '/' + match[2] + '/releases/download/';
    const result = new Set();
    for (const anchor of document.querySelectorAll('main a[href]')) {
      if (!visible(anchor)) continue;
      try {
        const url = new URL(anchor.getAttribute('href'), location.href);
        if (url.protocol === 'https:' && url.hostname === 'github.com' && !url.port && !url.username && !url.password && url.pathname.startsWith(path) && url.pathname.slice(path.length).split('/').length >= 2) {
          // Only the ordinary public release download URL, never query/path tokens from outside release links.
          result.add('https://github.com' + url.pathname);
        }
      } catch (_) {}
    }
    return [...result];
  }
  let queued = false;
  let previousPath = '';
  function reconcile() {
    queued = false;
    const old = document.getElementById(id);
    const main = document.querySelector('main');
    if (!route() || !isPublic() || !main) { old?.remove(); previousPath = ''; return; }
    if (old && old.parentNode === main && previousPath === location.pathname) return;
    old?.remove();
    previousPath = location.pathname;
    const box = document.createElement('section');
    box.id = id;
    box.setAttribute('aria-label', t('Public release links','Herkese açık sürüm bağlantıları'));
    box.style.cssText = 'margin:12px 0;padding:10px;border:1px solid currentColor;border-radius:6px;font:inherit';
    const reveal = document.createElement('button'); reveal.type = 'button';
    reveal.textContent = t('Show visible release links','Görünen sürüm bağlantılarını göster');
    const status = document.createElement('p'); status.setAttribute('role','status');
    const output = document.createElement('textarea'); output.hidden = true; output.readOnly = true; output.rows = 4;
    output.style.cssText = 'display:block;width:100%;box-sizing:border-box;margin-top:6px;font:inherit';
    output.style.display = 'none';
    output.setAttribute('aria-label', t('Public release links to copy','Kopyalanacak herkese açık sürüm bağlantıları'));
    const copy = document.createElement('button'); copy.type = 'button'; copy.hidden = true;
    copy.textContent = t('Copy links','Bağlantıları kopyala');
    reveal.addEventListener('click', () => {
      const links = collect();
      output.value = links.join('\n');
      output.hidden = !links.length; output.style.display = links.length ? 'block' : 'none'; copy.hidden = !links.length;
      status.textContent = links.length ? t('Visible links: ','Görünen bağlantılar: ') + links.length : t('No visible assets; expand Assets if available.','Görünen dosya yok; varsa Assets bölümünü açın.');
    });
    copy.addEventListener('click', async () => {
      // Re-read the current route and visibility before each user-triggered copy.
      const links = collect();
      if (!links.length) { output.value = ''; output.hidden = true;output.style.display = 'none';copy.hidden = true;status.textContent = t('No visible links.','Görünen bağlantı yok.');return; }
      output.value = links.join('\n');
      try {
        if (!navigator.clipboard?.writeText) throw Error('Clipboard unavailable');
        await navigator.clipboard.writeText(output.value);
        status.textContent = t('Links copied.','Bağlantılar kopyalandı.');
      } catch (_) {
        output.focus(); output.select();
        status.textContent = t('Clipboard unavailable. Copy the selected text manually.','Pano kullanılamıyor. Seçili metni elle kopyalayın.');
      }
    });
    box.append(reveal, status, output, copy);
    main.prepend(box);
  }
  const queue = () => { if (!queued) { queued = true; setTimeout(reconcile, 30); } };
  new MutationObserver(queue).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class','hidden','aria-hidden']});
  for (const event of ['turbo:load','pjax:end','popstate']) window.addEventListener(event,queue);
  reconcile();
})();
