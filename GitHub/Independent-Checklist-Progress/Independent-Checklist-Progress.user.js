// ==UserScript==
// @name         efem360 GitHub Herkese Açık İş Listesi İlerlemesi
// @name:en      efem360 GitHub Public Issue Checklist Progress
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  Herkese açık issue ve pull request görev kutularını isteğe bağlı sayar.
// @description:en Counts visible Markdown task checkboxes in public issues and pull requests on demand.
// @author       Kemal Kalender / efem360
// @license      GPL-3.0-only
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://github.com/*/*/issues/*
// @match        https://github.com/*/*/pull/*
// @grant        none
// @run-at       document-idle
// @noframes
// ==/UserScript==

/* SPDX-License-Identifier: GPL-3.0-only */
(() => {
  'use strict';
  const id='efem360-checklist-progress-v1';
  const tr=()=>document.documentElement.lang.toLowerCase().startsWith('tr');
  const t=(en,tk)=>tr()?tk:en;
  const visible=n=>!!n&&n.getClientRects().length>0&&!n.closest('[hidden],[aria-hidden="true"]');
  const publicRepo=()=>[...document.querySelectorAll('#repository-container-header .Label,[data-testid="repo-header-visibility"]')].some(n=>visible(n)&&n.textContent.trim().toLowerCase()==='public');
  const el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
  const panel=()=>{const box=el('section');box.id=id;box.setAttribute('aria-label',t('Developer utility','Geliştirici aracı'));Object.assign(box.style,{position:'fixed',right:'16px',bottom:'16px',zIndex:'999',background:'Canvas',color:'CanvasText',border:'1px solid GrayText',borderRadius:'8px',padding:'10px',maxWidth:'min(320px,90vw)',font:'13px system-ui',boxShadow:'0 3px 12px #0003'});return box;};
  const button=(label,action)=>{const b=el('button',label);b.type='button';Object.assign(b.style,{margin:'3px',padding:'4px 8px',cursor:'pointer'});b.addEventListener('click',action);return b;};
  const status=()=>{const n=el('p','');n.setAttribute('role','status');n.style.margin='4px 0';return n;};
  const mount=(allowed,build)=>{let scheduled=false,lastPath='';const check=()=>{scheduled=false;let old=document.getElementById(id);if(old&&lastPath!==location.pathname){old.remove();old=null;}lastPath=location.pathname;if(!allowed()){old?.remove();return;}if(!old)document.body?.append(build());};const queue=()=>{if(!scheduled){scheduled=true;queueMicrotask(check);}};new MutationObserver(queue).observe(document.documentElement,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:['hidden','aria-hidden']});window.addEventListener('popstate',queue);check();};
  const allowed=()=>/^\/[^/]+\/[^/]+\/(issues|pull)\/\d+(?:\/)?$/.test(location.pathname)&&publicRepo();
  function build(){const box=panel(),out=status();const count=()=>{if(!allowed()){box.remove();return;}const nodes=[...document.querySelectorAll('main .task-list-item input[type="checkbox"],main input.task-list-item-checkbox[type="checkbox"]')].filter(visible);const done=nodes.filter(n=>n.checked).length;out.textContent=nodes.length? t(`Completed ${done}/${nodes.length} · ${Math.round(100*done/nodes.length)}%`,`Tamamlanan ${done}/${nodes.length} · %${Math.round(100*done/nodes.length)}`):t('No visible tasks','Görünen görev yok');};box.append(el('strong',t('Checklist progress','Görev listesi ilerlemesi')),button(t('Count tasks','Görevleri say'),count),out);return box;}
  mount(allowed,build);
})();
