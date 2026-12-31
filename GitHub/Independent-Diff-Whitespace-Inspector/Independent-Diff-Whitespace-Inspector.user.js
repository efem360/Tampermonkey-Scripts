// ==UserScript==
// @name         efem360 GitHub Herkese Açık Diff Boşluk Denetleyicisi
// @name:en      efem360 GitHub Public Diff Whitespace Inspector
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  Herkese açık PR farklarında baştaki sekme veya sondaki boşluk içeren görünür satırları raporlar.
// @description:en Reports visible changed lines containing leading tabs or trailing spaces in public pull-request diffs.
// @author       Kemal Kalender / efem360
// @license      GPL-3.0-only
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://github.com/*/*/pull/*/files*
// @grant        none
// @run-at       document-idle
// @noframes
// ==/UserScript==

/* SPDX-License-Identifier: GPL-3.0-only */
(() => {
  'use strict';
  const id='efem360-diff-whitespace-v1';
  const tr=()=>document.documentElement.lang.toLowerCase().startsWith('tr');
  const t=(en,tk)=>tr()?tk:en;
  const visible=n=>!!n&&n.getClientRects().length>0&&!n.closest('[hidden],[aria-hidden="true"]');
  const publicRepo=()=>[...document.querySelectorAll('#repository-container-header .Label,[data-testid="repo-header-visibility"]')].some(n=>visible(n)&&n.textContent.trim().toLowerCase()==='public');
  const el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
  const panel=()=>{const box=el('section');box.id=id;box.setAttribute('aria-label',t('Developer utility','Geliştirici aracı'));Object.assign(box.style,{position:'fixed',right:'16px',bottom:'16px',zIndex:'999',background:'Canvas',color:'CanvasText',border:'1px solid GrayText',borderRadius:'8px',padding:'10px',maxWidth:'min(320px,90vw)',font:'13px system-ui',boxShadow:'0 3px 12px #0003'});return box;};
  const button=(label,action)=>{const b=el('button',label);b.type='button';Object.assign(b.style,{margin:'3px',padding:'4px 8px',cursor:'pointer'});b.addEventListener('click',action);return b;};
  const status=()=>{const n=el('p','');n.setAttribute('role','status');n.style.margin='4px 0';return n;};
  const mount=(allowed,build)=>{let scheduled=false,lastPath='';const check=()=>{scheduled=false;let old=document.getElementById(id);if(old&&lastPath!==location.pathname){old.remove();old=null;}lastPath=location.pathname;if(!allowed()){old?.remove();return;}if(!old)document.body?.append(build());};const queue=()=>{if(!scheduled){scheduled=true;queueMicrotask(check);}};new MutationObserver(queue).observe(document.documentElement,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['hidden','aria-hidden']});window.addEventListener('popstate',queue);check();};
  const allowed=()=>/^\/[^/]+\/[^/]+\/pull\/\d+\/files(?:\/)?$/.test(location.pathname)&&publicRepo();
  function build(){const box=panel(),out=status();const scan=()=>{if(!allowed()){box.remove();return;}const nodes=[...document.querySelectorAll('main .blob-code-addition .blob-code-inner,main .blob-code-deletion .blob-code-inner,main [data-code-marker="+"] .blob-code-inner,main [data-code-marker="-"] .blob-code-inner,main .blob-code-inner[data-code-marker="+"],main .blob-code-inner[data-code-marker="-"]')].filter(visible);let tabs=0,trailing=0;for(const n of nodes){const s=(n.textContent||'').replace(/\r?\n$/,'');if(/^[ ]*\t/.test(s))tabs++;if(/[ \t]+$/.test(s))trailing++;}out.textContent=t(`${nodes.length} changed lines · ${tabs} leading-tab · ${trailing} trailing-space`,`${nodes.length} değişen satır · ${tabs} başta sekme · ${trailing} sonda boşluk`);};box.append(el('strong',t('Diff whitespace inspector','Diff boşluk denetimi')),button(t('Inspect','İncele'),scan),out);return box;}
  mount(allowed,build);
})();
