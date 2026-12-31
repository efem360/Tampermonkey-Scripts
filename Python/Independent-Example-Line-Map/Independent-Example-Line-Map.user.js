// ==UserScript==
// @name         efem360 Python Documentation Example Line Map
// @name:tr      efem360 Python Dokümantasyonu Örnek Satır Haritası
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  Reveal a selectable numbered map of visible Python documentation examples without changing source code.
// @description:tr Python dokümantasyonundaki görünür örneklerin numaralı satır haritasını, kaynak kodu değiştirmeden açar.
// @author       efem360
// @match        https://docs.python.org/*
// @grant        none
// @license      GPL-3.0-only
// @run-at       document-end
// @noframes
// ==/UserScript==
(function(){'use strict';
const tr=(document.documentElement.lang||'').toLowerCase().startsWith('tr');

const c=document.querySelector('main, [role="main"], .body');
if(!c || !/^\/\d+(?:\.\d+)?\/(?:tutorial|library|reference)\//.test(location.pathname))return;
for(const pre of c.querySelectorAll('div.highlight pre')){
 if(pre.closest('[hidden]')||!pre.getClientRects().length)continue;
 const d=document.createElement('details');d.className='efem360-py-line-map';
 const s=document.createElement('summary');s.textContent=tr?'Satır haritası':'Line map';
 const o=document.createElement('pre');o.style.cssText='white-space:pre;overflow:auto;user-select:text;max-height:24rem;padding:.5rem';
 d.append(s,o);pre.parentElement.after(d);
 d.addEventListener('toggle',()=>{if(d.open){const lines=pre.textContent.replace(/\n$/,'').split('\n'); const width=String(lines.length).length;o.textContent=lines.map((line,i)=>String(i+1).padStart(width)+' | '+line).join('\n')}});
}
})();
