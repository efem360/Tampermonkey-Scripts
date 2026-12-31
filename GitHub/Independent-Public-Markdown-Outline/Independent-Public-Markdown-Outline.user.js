// ==UserScript==
// @name         efem360 GitHub Herkese Açık Markdown Başlık Gezgini
// @name:en      efem360 GitHub Public Markdown Heading Navigator
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  Herkese açık GitHub Markdown dosyalarında başlıklar için açılır yerel gezinme listesi.
// @description:en Adds a collapsible local heading navigator for rendered Markdown files in public GitHub repositories.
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
  const id='efem360-public-markdown-outline-v1';
  const tr=()=>document.documentElement.lang.toLowerCase().startsWith('tr');
  const t=(en,turkish)=>tr()?turkish:en;
  const visible=node=>node.getClientRects().length>0&&!node.closest('[hidden],[aria-hidden="true"]');
  const publicRepo=()=>[...document.querySelectorAll('#repository-container-header .Label,[data-testid="repo-header-visibility"]')].some(node=>visible(node)&&node.textContent.trim().toLowerCase()==='public');
  const markdownRoute=()=>/^\/[^/]+\/[^/]+\/blob\/.+\.(?:md|markdown)$/i.test(location.pathname);
  let headings=[],signature='',path='',queued=false;
  function reconcile(){
    queued=false;
    let box=document.getElementById(id);
    const article=document.querySelector('main article.markdown-body');
    if(!markdownRoute()||!publicRepo()||!article){box?.remove();headings=[];signature='';path='';return;}
    headings=[...article.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(node=>visible(node)&&node.textContent.trim());
    if(!headings.length){box?.remove();signature='';return;}
    const next=JSON.stringify(headings.map(node=>[node.tagName,node.textContent.trim()]));
    if(box&&box.nextElementSibling===article&&path===location.pathname&&signature===next)return;
    const open=box?.open||false;box?.remove();signature=next;path=location.pathname;
    box=document.createElement('details');box.id=id;box.open=open;
    box.style.cssText='margin:12px 0;padding:10px;border:1px solid currentColor;border-radius:6px';
    const title=document.createElement('summary');title.textContent=t('On-page headings','Sayfadaki başlıklar')+' ('+headings.length+')';
    const list=document.createElement('ol');list.style.cssText='margin:8px 0;padding-inline-start:24px;max-height:220px;overflow:auto';
    headings.forEach((heading,index)=>{
      const li=document.createElement('li');li.style.marginInlineStart=(Math.max(0,Number(heading.tagName[1])-1)*8)+'px';
      const btn=document.createElement('button');btn.type='button';btn.textContent=heading.textContent.trim();
      btn.style.cssText='font:inherit;color:inherit;text-align:start;white-space:normal;overflow-wrap:anywhere;border:0;background:transparent;padding:4px;cursor:pointer';
      btn.addEventListener('click',()=>{if(!markdownRoute()||!publicRepo())return;const target=headings[index];if(target?.isConnected&&visible(target)){target.scrollIntoView({block:'start',behavior:'auto'});}});
      li.append(btn);list.append(li);
    });
    box.append(title,list);article.before(box);
  }
  const queue=()=>{if(!queued){queued=true;requestAnimationFrame(reconcile);}};
  new MutationObserver(queue).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class','hidden','aria-hidden']});
  for(const event of ['turbo:load','pjax:end','popstate'])window.addEventListener(event,queue);
  reconcile();
})();
