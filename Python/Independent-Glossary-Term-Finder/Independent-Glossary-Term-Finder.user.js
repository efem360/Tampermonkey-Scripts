// ==UserScript==
// @name         efem360 Python Dokümantasyon Terim Bulucu
// @name:en      efem360 Python Documentation Glossary Finder
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  Python resmi sözlüğünde terimleri yerel arar, tanıma kaydırır ve vurgular.
// @description:en Find terms in the official Python glossary and focus the matching definition locally.
// @author       Kemal Kalender / efem360
// @license      GPL-3.0-only
// @homepageURL  https://github.com/efem360/Tampermonkey-Scripts
// @supportURL   https://github.com/efem360/Tampermonkey-Scripts/issues
// @match        https://docs.python.org/*/glossary.html*
// @grant        none
// @run-at       document-idle
// @noframes
// ==/UserScript==

/* SPDX-License-Identifier: GPL-3.0-only */
(() => {
 'use strict';
 const id='efem360-python-glossary-v1',tr=document.documentElement.lang.toLowerCase().startsWith('tr'),t=(en,tt)=>tr?tt:en;
 const visible=n=>n?.isConnected&&n.getClientRects().length>0&&!n.closest('[hidden],[aria-hidden="true"]');
 if(!/\/glossary\.html$/.test(location.pathname)||document.getElementById(id))return;
 const list=document.querySelector('dl.glossary');if(!list)return;
 const box=document.createElement('div');box.id=id;box.style.cssText='border:1px solid currentColor;border-radius:5px;padding:8px;margin:8px 0';
 const label=document.createElement('label');label.textContent=t('Find a glossary term: ','Sözlük terimi bul: ');
 const input=document.createElement('input');input.type='search';input.setAttribute('aria-label',t('Glossary term','Sözlük terimi'));label.append(input);
 const select=document.createElement('select');select.setAttribute('aria-label',t('Matching terms','Eşleşen terimler'));select.size=5;select.style.cssText='display:block;width:min(100%,28rem);margin:6px 0';
 const jump=document.createElement('button');jump.type='button';jump.textContent=t('Go to definition','Tanıma git');
 const status=document.createElement('span');status.setAttribute('role','status');status.style.marginInlineStart='8px';
 let items=[];
 function render(){items=[...list.querySelectorAll('dt[id^="term-"]')].filter(n=>visible(n)&&n.textContent.toLocaleLowerCase().includes(input.value.trim().toLocaleLowerCase())).slice(0,100);select.replaceChildren();for(const [i,item] of items.entries()){const option=document.createElement('option');option.value=String(i);option.textContent=item.textContent.replace(/¶/g,'').trim();select.append(option)}if(items.length)select.selectedIndex=0;jump.disabled=!items.length;status.textContent=t('Matches: ','Eşleşme: ')+items.length}
 jump.addEventListener('click',()=>{const item=items[select.selectedIndex];if(!visible(item))return;item.scrollIntoView({block:'center'});if(!item.hasAttribute('tabindex'))item.tabIndex=-1;item.focus({preventScroll:true});item.animate?.([{outline:'2px solid currentColor'},{outline:'0 solid transparent'}],{duration:900})});
 input.addEventListener('input',render);box.append(label,select,jump,status);list.before(box);render();
})();
