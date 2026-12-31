// ==UserScript==
// @name         efem360 MDN Kod Satırı Kaydırma Anahtarı
// @name:en      efem360 MDN Code Block Wrap Toggle
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  MDN dokümantasyonundaki kod bloklarında satırları yerel olarak sarar; kaynak metni değiştirmez.
// @description:en Toggle long-line wrapping per MDN code block without changing source text.
// @author       Kemal Kalender / efem360
// @license      GPL-3.0-only
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://developer.mozilla.org/*/docs/*
// @grant        none
// @run-at       document-idle
// @noframes
// ==/UserScript==

/* SPDX-License-Identifier: GPL-3.0-only */
(() => {
  'use strict';
  const control='efem360-mdn-code-wrap-control-v1',wrap='efem360-mdn-code-wrap-on-v1',styleId='efem360-mdn-code-wrap-style-v1';
  const tr=()=>document.documentElement.lang.toLowerCase().startsWith('tr');
  const t=(en,turkish)=>tr()?turkish:en;
  const route=()=>/^\/[^/]+\/docs\/.+/.test(location.pathname);
  const records=new Map();
  let queued=false;
  function updateControl(button,on){
    button.setAttribute('aria-pressed',String(on));
    button.textContent=on?t('Restore long lines','Uzun satırları geri yükle'):t('Wrap long lines','Uzun satırları sar');
  }
  function reconcile(){
    queued=false;
    const scope=route()?document.querySelector('main article')||document.querySelector('main'):null;
    for(const [pre,btn] of records){
      if(!scope||!scope.contains(pre)||btn.nextElementSibling!==pre||!pre.getClientRects().length||pre.closest('[hidden],[aria-hidden="true"]')){
        btn.remove();pre.classList.remove(wrap);records.delete(pre);
      }
    }
    if(!scope)return;
    if(!document.getElementById(styleId)){
      const css=document.createElement('style');css.id=styleId;
      css.textContent='pre.'+wrap+',pre.'+wrap+' code,pre.'+wrap+' span{white-space:pre-wrap!important;overflow-wrap:anywhere!important;word-break:break-word!important;} pre.'+wrap+'{max-width:100%;box-sizing:border-box;}';
      document.head.append(css);
    }
    for(const pre of scope.querySelectorAll('pre')){
      if(records.has(pre)||!pre.querySelector('code')||!pre.getClientRects().length||pre.closest('[hidden],[aria-hidden="true"]'))continue;
      const btn=document.createElement('button');btn.type='button';btn.className=control;
      btn.style.cssText='font:inherit;color:inherit;background:transparent;border:1px solid currentColor;border-radius:4px;padding:4px 8px;margin:6px 0;cursor:pointer';
      updateControl(btn,false);
      btn.addEventListener('click',()=>{if(!route()||!pre.isConnected)return;const on=!pre.classList.contains(wrap);pre.classList.toggle(wrap,on);updateControl(btn,on);});
      pre.before(btn);records.set(pre,btn);
    }
  }
  const queue=()=>{if(!queued){queued=true;requestAnimationFrame(reconcile);}};
  new MutationObserver(queue).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','aria-hidden']});
  window.addEventListener('popstate',queue);
  reconcile();
})();
