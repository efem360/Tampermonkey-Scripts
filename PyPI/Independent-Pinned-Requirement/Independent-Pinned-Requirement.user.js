// ==UserScript==
// @name         efem360 PyPI Pinned Requirement
// @name:tr      efem360 PyPI Sabit Sürüm Gereksinimi
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  Build a selectable exact package==version requirement from the current public release page, without installing anything.
// @description:tr Görünen herkese açık sürüm sayfasından seçilebilir paket==sürüm gereksinimi üretir; hiçbir şey kurmaz.
// @author       efem360
// @match        https://pypi.org/project/*
// @grant        none
// @license      GPL-3.0-only
// @run-at       document-end
// @noframes
// ==/UserScript==
(function(){'use strict';
const tr=(document.documentElement.lang||'').toLowerCase().startsWith('tr');

const path=location.pathname.match(/^\/project\/([A-Za-z0-9][A-Za-z0-9._-]*)(?:\/([^/]+))?\/?$/);
const heading=document.querySelector('h1.package-header__name');
if(!path||!heading)return;
const name=path[1], raw=heading.textContent.trim().split(/\s+/), version=raw.pop(), displayName=raw.join(' ');
const normalize=s=>s.toLowerCase().replace(/[-_.]+/g,'-');
if(normalize(name)!==normalize(displayName)||!/^\d[0-9A-Za-z!+._-]*$/.test(version)||(path[2]&&path[2]!==version))return;
const d=document.createElement('details');d.id='efem360-pypi-pin';
const s=document.createElement('summary');s.textContent=tr?'Sürümü sabitle':'Pin this release';
const o=document.createElement('input');o.readOnly=true;o.value=name+'=='+version;o.setAttribute('aria-label',tr?'Sabit gereksinim':'Pinned requirement');o.style.width='min(100%,30em)';
const p=document.createElement('p');p.textContent=tr?'Bu yalnızca bir gereksinim satırıdır; hiçbir kurulum yapılmaz.':'Requirement line only; nothing is installed.';
const b=document.createElement('button');b.type='button';b.textContent=tr?'Satırı seç':'Select line';b.addEventListener('click',()=>{o.focus();o.select()});d.append(s,p,o,b);heading.after(d);

})();
