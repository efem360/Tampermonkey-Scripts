// ==UserScript==
// @name         efem360 Dokümantasyon Seçili Metin Sayacı
// @name:en      efem360 Documentation Selected Text Counter
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  Herkese açık dokümantasyon sayfalarında seçilen metnin kelime, karakter ve satır sayısını gösterir.
// @description:en Counts words, characters and lines from text explicitly selected on public documentation websites.
// @author       Kemal Kalender / efem360
// @license      GPL-3.0-only
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://developer.mozilla.org/*
// @match        https://docs.python.org/*
// @match        https://docs.github.com/*
// @match        https://web.dev/*
// @match        https://www.w3.org/*
// @grant        none
// @run-at       document-idle
// @noframes
// ==/UserScript==

/* SPDX-License-Identifier: GPL-3.0-only */
(() => {
  'use strict';
  const id='efem360-selected-text-counter-v1';
  const tr=()=>document.documentElement.lang.toLowerCase().startsWith('tr');
  const t=(en,tk)=>tr()?tk:en;
  const visible=n=>!!n&&n.getClientRects().length>0&&!n.closest('[hidden],[aria-hidden="true"]');
  const publicRepo=()=>[...document.querySelectorAll('#repository-container-header .Label,[data-testid="repo-header-visibility"]')].some(n=>visible(n)&&n.textContent.trim().toLowerCase()==='public');
  const el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
  const panel=()=>{const box=el('section');box.id=id;box.setAttribute('aria-label',t('Developer utility','Geliştirici aracı'));Object.assign(box.style,{position:'fixed',right:'16px',bottom:'16px',zIndex:'999',background:'Canvas',color:'CanvasText',border:'1px solid GrayText',borderRadius:'8px',padding:'10px',maxWidth:'min(320px,90vw)',font:'13px system-ui',boxShadow:'0 3px 12px #0003'});return box;};
  const button=(label,action)=>{const b=el('button',label);b.type='button';Object.assign(b.style,{margin:'3px',padding:'4px 8px',cursor:'pointer'});b.addEventListener('click',action);return b;};
  const status=()=>{const n=el('p','');n.setAttribute('role','status');n.style.margin='4px 0';return n;};
  const mount=(allowed,build)=>{let scheduled=false,lastPath='';const check=()=>{scheduled=false;let old=document.getElementById(id);if(old&&lastPath!==location.pathname){old.remove();old=null;}lastPath=location.pathname;if(!allowed()){old?.remove();return;}if(!old)document.body?.append(build());};const queue=()=>{if(!scheduled){scheduled=true;queueMicrotask(check);}};new MutationObserver(queue).observe(document.documentElement,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['hidden','aria-hidden']});window.addEventListener('popstate',queue);check();};
  function build(){const box=panel(),out=status();const count=()=>{const sel=window.getSelection();if(!sel||sel.isCollapsed||!sel.anchorNode||box.contains(sel.anchorNode)||box.contains(sel.focusNode)){out.textContent=t('Select text in the document first','Önce belgede metin seçin');return;}const s=sel.toString();if(!s.trim()){out.textContent=t('Select non-empty text','Boş olmayan metin seçin');return;}let words;try{words=[...new Intl.Segmenter(document.documentElement.lang||undefined,{granularity:'word'}).segment(s)].filter(x=>x.isWordLike).length;}catch{words=s.trim().split(/\s+/u).length;}const chars=[...s].length,lines=s.split(/\r\n|\r|\n/).length;out.textContent=t(`${words} words · ${chars} characters · ${lines} lines`,`${words} kelime · ${chars} karakter · ${lines} satır`);};const b=button(t('Count selection','Seçimi say'),count);b.addEventListener('mousedown',e=>e.preventDefault());box.append(el('strong',t('Selected text counter','Seçili metin sayacı')),b,out);return box;}
  mount(()=>true,build);
})();
