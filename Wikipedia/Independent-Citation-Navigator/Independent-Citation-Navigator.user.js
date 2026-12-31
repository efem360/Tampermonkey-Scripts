// ==UserScript==
// @name         efem360 Wikipedia Kaynakça Atıf Gezgini
// @name:en      efem360 Wikipedia Citation Navigator
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  Türkçe ve İngilizce Wikipedia makalelerinde görünen kaynak atıfları arasında elle gezinmeye yardımcı olur.
// @description:en Navigate visible reference markers in English and Turkish Wikipedia articles on demand.
// @author       Kemal Kalender / efem360
// @license      GPL-3.0-only
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://en.wikipedia.org/wiki/*
// @match        https://tr.wikipedia.org/wiki/*
// @grant        none
// @run-at       document-idle
// @noframes
// ==/UserScript==

/* SPDX-License-Identifier: GPL-3.0-only */
(() => {
  'use strict';
  const id='efem360-wikipedia-citation-nav-v1';
  const tr=()=>document.documentElement.lang.toLowerCase().startsWith('tr');
  const t=(en,turkish)=>tr()?turkish:en;
  const route=()=>{try{return location.pathname.startsWith('/wiki/')&&!decodeURIComponent(location.pathname.slice(6)).includes(':');}catch(_){return false;}};
  const visible=node=>node.getClientRects().length>0&&!node.closest('[hidden],[aria-hidden="true"]');
  let items=[],index=-1,path='',queued=false;
  function reconcile(){
    queued=false;
    let box=document.getElementById(id);
    const article=route()?document.querySelector('#mw-content-text .mw-parser-output'):null;
    if(!article||!document.querySelector('#firstHeading')){box?.remove();items=[];index=-1;path='';return;}
    const previous=items[index];
    items=[...article.querySelectorAll('sup.reference a[href]')].filter(anchor=>visible(anchor)&&anchor.getAttribute('href').includes('#cite_note'));
    index=items.indexOf(previous);
    if(path!==location.pathname){index=-1;path=location.pathname;}
    if(!items.length){box?.remove();return;}
    if(!box||box.nextElementSibling!==article){
      box?.remove();box=document.createElement('nav');box.id=id;box.setAttribute('aria-label',t('Citation navigator','Atıf gezgini'));
      box.style.cssText='padding:8px;margin:8px 0;border:1px solid currentColor;border-radius:6px;font:inherit;display:flex;gap:8px;align-items:center;flex-wrap:wrap';
      for(const [delta,label] of [[-1,t('Previous citation','Önceki atıf')],[1,t('Next citation','Sonraki atıf')]]){
        const btn=document.createElement('button');btn.type='button';btn.textContent=label;
        btn.addEventListener('click',()=>{
          if(!route()||!items.length)return;
          index=index===-1?(delta<0?items.length-1:0):(index+delta+items.length)%items.length;
          const target=items[index];if(target?.isConnected&&visible(target)){target.scrollIntoView({block:'center',behavior:'auto'});target.focus({preventScroll:true});}
          refreshStatus(box);
        });box.append(btn);
      }
      const status=document.createElement('span');status.setAttribute('role','status');box.append(status);article.before(box);
    }
    refreshStatus(box);
  }
  function refreshStatus(box){
    const status=box.querySelector('[role="status"]');const label=(index<0?t('Citations: ','Atıflar: '):t('Citation: ','Atıf: '))+(index<0?items.length:(index+1)+'/'+items.length);
    if(status.textContent!==label)status.textContent=label;
  }
  const queue=()=>{if(!queued){queued=true;requestAnimationFrame(reconcile);}};
  new MutationObserver(queue).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','aria-hidden','href','class']});
  window.addEventListener('popstate',queue);
  reconcile();
})();
