// ==UserScript==
// @name         efem360 Rust Metot İmzası Kopyalayıcı
// @name:en      efem360 Rust Method Signature Copy
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  Rust resmi dokümantasyonundaki görünür metot imzasını isteğe bağlı kopyalar.
// @description:en Copy a visible method signature on official Rust documentation on request.
// @author       Kemal Kalender / efem360
// @license      GPL-3.0-only
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://doc.rust-lang.org/*
// @grant        none
// @run-at       document-idle
// @noframes
// ==/UserScript==

/* SPDX-License-Identifier: GPL-3.0-only */
(() => {
 'use strict';
 const tr=document.documentElement.lang.toLowerCase().startsWith('tr'), t=(en,tt)=>tr?tt:en;
 const visible=n=>n?.isConnected && n.getClientRects().length>0 && !n.closest('[hidden],[aria-hidden="true"]');
 const records=new Map(), cls='efem360-rust-signature-copy-v1';
 function update(){
  const allowed=/\.html$/.test(location.pathname)&&!/(?:\/search|\/src\/)/.test(location.pathname);
  for(const [header,button] of records){if(!allowed||!visible(header)){if(button.nextElementSibling?.classList.contains(cls+'-fallback'))button.nextElementSibling.remove();button.remove();records.delete(header)}}
  if(!allowed)return;
  for(const section of document.querySelectorAll('section.method[id^="method."]')){
   const header=section.querySelector(':scope > h4.code-header,:scope > h3.code-header,:scope > h4,:scope > h3');
   if(!visible(header)||records.has(header))continue;
   const b=document.createElement('button');b.type='button';b.className=cls;b.textContent=t('Copy signature','İmzayı kopyala');
   b.style.cssText='font:inherit;font-size:.85em;color:inherit;background:transparent;border:1px solid currentColor;border-radius:4px;padding:2px 6px;margin:4px;cursor:pointer';
   b.addEventListener('click',async()=>{
    if(!visible(header))return;
    const value=header.textContent.trim().replace(/\s+/g,' ');if(!value)return;
    try{await navigator.clipboard.writeText(value);b.textContent=t('Copied','Kopyalandı')}
    catch{let field=b.nextElementSibling;if(!field?.classList.contains(cls+'-fallback')){field=document.createElement('textarea');field.className=cls+'-fallback';field.readOnly=true;field.rows=2;field.setAttribute('aria-label',t('Signature','İmza'));b.after(field)}field.value=value;field.focus();field.select();b.textContent=t('Select and copy','Seç ve kopyala')}
   });
   header.after(b);records.set(header,b);
  }
 }
 let timer;const queue=()=>{clearTimeout(timer);timer=setTimeout(update,35)};
 new MutationObserver(queue).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','aria-hidden']});window.addEventListener('popstate',queue);update();
})();
