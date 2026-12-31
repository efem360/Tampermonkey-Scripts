// ==UserScript==
// @name         efem360 W3C WCAG Success Criteria Level Index
// @name:tr      efem360 W3C WCAG Başarı Ölçütü Seviye Dizini
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  Browse visible WCAG 2.2 success criteria by their stated A, AA, or AAA level, without hiding or editing the standard.
// @description:tr WCAG 2.2 başarı ölçütlerini belirtilen A, AA veya AAA seviyelerine göre listeler; standardı değiştirmez veya gizlemez.
// @author       efem360
// @match        https://www.w3.org/TR/WCAG22/*
// @grant        none
// @license      GPL-3.0-only
// @run-at       document-end
// @noframes
// ==/UserScript==
(function(){'use strict';
const tr=(document.documentElement.lang||'').toLowerCase().startsWith('tr');

if(location.pathname!=='/TR/WCAG22/')return;
const data=[];
for(const sc of document.querySelectorAll('section.sc[id]')){
 const h=sc.querySelector('h3,h4,h5,h6'), level=[...sc.children].find(x=>x.matches('p')&&/^\(Level (?:A|AA|AAA)\)$/.test(x.textContent.trim()));
 if(h&&level&&sc.getClientRects().length)data.push({id:sc.id,title:h.textContent.trim(),level:level.textContent.trim().match(/Level (A{1,3})/)[1]});
}
if(!data.length)return;
const d=document.createElement('details');d.id='efem360-wcag-index';const s=document.createElement('summary');s.textContent=tr?'Ölçüt seviye dizini':'Criteria level index';const label=document.createElement('label');label.textContent=tr?'Seviye ':'Level ';const sel=document.createElement('select'); for(const v of ['All','A','AA','AAA']){const o=document.createElement('option');o.value=v;o.textContent=v==='All'&&tr?'Tümü':v;sel.append(o)}label.append(sel);const ul=document.createElement('ul');ul.style.cssText='max-height:20rem;overflow:auto';
function update(){ul.replaceChildren();for(const item of data.filter(i=>sel.value==='All'||i.level===sel.value)){const li=document.createElement('li'),a=document.createElement('a');a.href='#'+encodeURIComponent(item.id);a.textContent=item.title+' ('+item.level+')';li.append(a);ul.append(li)}}
sel.addEventListener('change',update);d.append(s,label,ul);document.querySelector('h1')?.after(d);update();

})();
