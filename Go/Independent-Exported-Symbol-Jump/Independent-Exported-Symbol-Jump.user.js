// ==UserScript==
// @name         efem360 Go Dokümantasyon Sembol Gezgini
// @name:en      efem360 Go Documentation Symbol Jump
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  Go paket dokümantasyonunda görünür dışa aktarılan sembolleri yerel arayıp başlığına gider.
// @description:en Search visible exported symbols and jump to their headings on Go package documentation.
// @author       Kemal Kalender / efem360
// @license      GPL-3.0-only
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://pkg.go.dev/*
// @grant        none
// @run-at       document-idle
// @noframes
// ==/UserScript==

/* SPDX-License-Identifier: GPL-3.0-only */
(() => {
 'use strict';
 const id='efem360-go-symbol-jump-v1',tr=document.documentElement.lang.toLowerCase().startsWith('tr'),t=(en,tt)=>tr?tt:en;
 const visible=n=>n?.isConnected&&n.getClientRects().length>0&&!n.closest('[hidden],[aria-hidden="true"]');
 const route=()=>location.pathname!=='/'&&!/^\/(?:search|about|license|std)(?:\/|$)/.test(location.pathname);
 let box, input, results, scope, symbols=[],timer;
 function render(){results.replaceChildren();const q=input.value.trim().toLowerCase();for(const item of symbols.filter(x=>x.id.toLowerCase().includes(q)).slice(0,100)){const b=document.createElement('button');b.type='button';b.textContent=item.id;b.style.cssText='display:block;font:inherit;color:inherit;background:transparent;border:0;cursor:pointer;text-align:start;padding:3px';b.addEventListener('click',()=>{if(!visible(item))return;item.scrollIntoView({block:'center'});if(!item.hasAttribute('tabindex'))item.tabIndex=-1;item.focus({preventScroll:true})});results.append(b)}}
 function update(){
 const next=route()?document.querySelector('.Documentation-content'):null;
 if(next!==scope){box?.remove();box=input=results=null;symbols=[];scope=next}
 if(!scope)return;
 const nextSymbols=[...scope.querySelectorAll('h3[id],h4[id],h5[id]')].filter(n=>visible(n)&&/^[A-Z][A-Za-z0-9_]*(?:\.[A-Z][A-Za-z0-9_]*)?$/.test(n.id));
 if(!box&&!nextSymbols.length)return;
 if(!box){box=document.createElement('details');box.id=id;box.style.cssText='border:1px solid currentColor;border-radius:5px;padding:6px;margin-block:8px';const title=document.createElement('summary');title.textContent=t('Find exported symbols','Dışa aktarılan sembolleri bul');input=document.createElement('input');input.type='search';input.placeholder=t('Symbol name','Sembol adı');input.setAttribute('aria-label',input.placeholder);results=document.createElement('div');results.style.cssText='max-height:210px;overflow:auto';input.addEventListener('input',render);box.append(title,input,results);scope.prepend(box)}
 if(symbols.length!==nextSymbols.length||symbols.some((n,i)=>n!==nextSymbols[i])){symbols=nextSymbols;render()}
 }
 const queue=()=>{clearTimeout(timer);timer=setTimeout(update,35)};new MutationObserver(queue).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['id','hidden','aria-hidden']});window.addEventListener('popstate',queue);update();
})();
