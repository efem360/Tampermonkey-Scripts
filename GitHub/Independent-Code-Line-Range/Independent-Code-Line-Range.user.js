// ==UserScript==
// @name         efem360 GitHub Herkese Açık Kod Satırı Aralığı
// @name:en      efem360 GitHub Public Code Line Range
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  Herkese açık GitHub dosyalarında seçilen görünür kaynak satırlarını ağ isteği olmadan önizler.
// @description:en Previews an explicit range of visible source lines in public GitHub files, with no network request.
// @author       Kemal Kalender / efem360
// @license      GPL-3.0-only
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://github.com/*/*/blob/*
// @grant        none
// @run-at       document-idle
// @noframes
// ==/UserScript==

/* SPDX-License-Identifier: GPL-3.0-only */
(() => {
  'use strict';
  const id='efem360-code-line-range-v1';
  const tr=()=>document.documentElement.lang.toLowerCase().startsWith('tr');
  const t=(en,tk)=>tr()?tk:en;
  const visible=n=>!!n&&n.getClientRects().length>0&&!n.closest('[hidden],[aria-hidden="true"]');
  const publicRepo=()=>[...document.querySelectorAll('#repository-container-header .Label,[data-testid="repo-header-visibility"]')].some(n=>visible(n)&&n.textContent.trim().toLowerCase()==='public');
  const el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
  const panel=()=>{const box=el('section');box.id=id;box.setAttribute('aria-label',t('Developer utility','Geliştirici aracı'));Object.assign(box.style,{position:'fixed',right:'16px',bottom:'16px',zIndex:'999',background:'Canvas',color:'CanvasText',border:'1px solid GrayText',borderRadius:'8px',padding:'10px',maxWidth:'min(320px,90vw)',font:'13px system-ui',boxShadow:'0 3px 12px #0003'});return box;};
  const button=(label,action)=>{const b=el('button',label);b.type='button';Object.assign(b.style,{margin:'3px',padding:'4px 8px',cursor:'pointer'});b.addEventListener('click',action);return b;};
  const status=()=>{const n=el('p','');n.setAttribute('role','status');n.style.margin='4px 0';return n;};
  const mount=(allowed,build)=>{let scheduled=false,lastPath='';const check=()=>{scheduled=false;let old=document.getElementById(id);if(old&&lastPath!==location.pathname){old.remove();old=null;}lastPath=location.pathname;if(!allowed()){old?.remove();return;}if(!old)document.body?.append(build());};const queue=()=>{if(!scheduled){scheduled=true;queueMicrotask(check);}};new MutationObserver(queue).observe(document.documentElement,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['hidden','aria-hidden']});window.addEventListener('popstate',queue);check();};
  const allowed=()=>/^\/[^/]+\/[^/]+\/blob\/.+/.test(location.pathname)&&publicRepo();
  function build(){const box=panel(),out=status(),a=el('input'),b=el('input'),preview=el('textarea');for(const [field,label] of [[a,t('First line','İlk satır')],[b,t('Last line','Son satır')]]){field.type='number';field.min='1';field.step='1';field.placeholder=label;field.setAttribute('aria-label',label);field.style.width='98px';}preview.readOnly=true;preview.rows=5;preview.setAttribute('aria-label',t('Selected code lines','Seçilen kod satırları'));preview.style.cssText='display:block;width:100%;box-sizing:border-box;font-family:monospace';const scan=()=>{if(!allowed()){box.remove();return;}const start=Number(a.value),end=Number(b.value);preview.value='';if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<1||end<start||end-start>199){out.textContent=t('Enter 1–200 valid lines','1–200 geçerli satır girin');return;}const map=new Map();for(const n of document.querySelectorAll('main [data-line-number]')){const i=Number(n.getAttribute('data-line-number'));const row=n.closest('tr')||n.closest('.react-code-line')||n;const code=row.querySelector('.blob-code-inner')||row.querySelector('.react-code-line-contents')||row.matches('.react-code-line')&&row;if(Number.isSafeInteger(i)&&visible(n)&&visible(code)&&!map.has(i))map.set(i,(code.textContent||'').replace(/\r?\n$/,''));}const lines=[];for(let i=start;i<=end;i++){if(!map.has(i)){out.textContent=t(`Line ${i} not visible; no data fetched`,`${i}. satır görünmüyor; veri indirilmedi`);return;}lines.push(map.get(i));}preview.value=lines.join('\n');out.textContent=t(`${lines.length} lines ready to copy`,`${lines.length} satır kopyalamaya hazır`);};box.append(el('strong',t('Code line range','Kod satırı aralığı')),el('br'),a,b,button(t('Preview','Önizle'),scan),out,preview);return box;}
  mount(allowed,build);
})();
