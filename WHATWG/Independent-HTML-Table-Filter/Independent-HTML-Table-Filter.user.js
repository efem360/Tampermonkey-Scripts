// ==UserScript==
// @name         efem360 WHATWG HTML Tablo Satır Filtresi
// @name:en      efem360 WHATWG HTML Specification Table Filter
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  HTML standardındaki görünür veri tablolarını yerel filtreler ve tek tıkla geri yükler.
// @description:en Filter visible data-table rows in the HTML specification locally and restore them with one click.
// @author       Kemal Kalender / efem360
// @license      GPL-3.0-only
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://html.spec.whatwg.org/*
// @grant        none
// @run-at       document-idle
// @noframes
// ==/UserScript==

/* SPDX-License-Identifier: GPL-3.0-only */
(() => {
 'use strict';
 const cls='efem360-whatwg-table-filter-v1',hide=cls+'-hidden',tr=document.documentElement.lang.toLowerCase().startsWith('tr'),t=(en,tt)=>tr?tt:en;
 const visible=n=>n?.isConnected&&n.getClientRects().length>0&&!n.closest('[hidden],[aria-hidden="true"]');
 if(!/^\/(?:multipage\/|print\.html|$)/.test(location.pathname))return;
 const style=document.createElement('style');style.textContent='tr.'+hide+'{display:none!important}';document.head.append(style);
 for(const table of document.querySelectorAll('table')){
  if(!visible(table)||!table.querySelector(':scope > thead')||table.querySelector('table')||table.previousElementSibling?.classList.contains(cls))continue;
  const rows=[...table.querySelectorAll(':scope > tbody > tr')].filter(r=>visible(r)&&!r.querySelector('[rowspan]')&&!r.matches('[hidden],[aria-hidden="true"]'));
  if(rows.length<3||table.querySelector('td[rowspan],th[rowspan]'))continue;
  const box=document.createElement('div');box.className=cls;box.style.cssText='display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin:.5rem 0;font:inherit';
  const input=document.createElement('input');input.type='search';input.placeholder=t('Filter this table','Bu tabloyu filtrele');input.setAttribute('aria-label',input.placeholder);
  const clear=document.createElement('button');clear.type='button';clear.textContent=t('Reset','Sıfırla');const status=document.createElement('span');status.setAttribute('role','status');
  function apply(){const q=input.value.trim().toLowerCase();let shown=0;for(const row of rows){const match=!q||row.textContent.toLowerCase().includes(q);row.classList.toggle(hide,!match);if(match)shown++}status.textContent=shown+'/'+rows.length}
  input.addEventListener('input',apply);clear.addEventListener('click',()=>{input.value='';apply();input.focus()});box.append(input,clear,status);table.before(box);apply();
 }
})();
