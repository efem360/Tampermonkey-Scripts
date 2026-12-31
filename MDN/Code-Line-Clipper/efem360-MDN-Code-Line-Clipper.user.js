// ==UserScript==
// @name         MDN Code Line Clipper
// @name:tr      MDN Kod Satırı Seçici
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  Preview and copy a chosen inclusive range of lines from documentation code samples.
// @description:tr Doküman örneklerinde seçilen satır aralığını önizler ve kopyalar.
// @author       efem360
// @license      GPL-3.0-only
// @match        https://developer.mozilla.org/*/docs/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==
(() => {
  'use strict';
  if (window.top !== window.self) return;
  const tr=(document.documentElement.lang||'').startsWith('tr');
  const L=tr?{pick:'Satır seç',start:'İlk satır',end:'Son satır',copy:'Kopyala',done:'Kopyalandı',manual:'Metni seçip kopyalayın',preview:'Seçili kod'}:{pick:'Clip lines',start:'First line',end:'Last line',copy:'Copy',done:'Copied',manual:'Select and copy the text',preview:'Selected code'};
  const main=document.querySelector('main');if(!main)return;
  const field=(name,max,initial)=>{const i=document.createElement('input');i.type='number';i.min='1';i.max=String(max);i.value=String(initial);i.style.width='4rem';i.setAttribute('aria-label',name);return i;};
  function add(pre){
    if(pre.dataset.efem360LineClipper)return;
    const code=pre.querySelector('code');if(!code)return;
    const lines=code.textContent.replace(/\r\n?/g,'\n').replace(/\n$/,'').split('\n');if(lines.length<2)return;
    pre.dataset.efem360LineClipper='1';
    const panel=document.createElement('details');panel.className='efem360-line-clipper';
    Object.assign(panel.style,{margin:'6px 0 12px',padding:'7px 8px',border:'1px solid currentColor',borderRadius:'6px',font:'13px system-ui'});
    const summary=document.createElement('summary');summary.textContent=L.pick+' ('+lines.length+')';summary.style.cursor='pointer';
    const a=field(L.start,lines.length,1),b=field(L.end,lines.length,lines.length);
    const copy=document.createElement('button');copy.type='button';copy.textContent=L.copy;
    const status=document.createElement('span');status.setAttribute('role','status');
    const preview=document.createElement('textarea');preview.readOnly=true;preview.rows=3;preview.setAttribute('aria-label',L.preview);
    Object.assign(preview.style,{width:'100%',boxSizing:'border-box',display:'block',marginTop:'8px',font:'12px monospace'});
    const controls=document.createElement('div');Object.assign(controls.style,{display:'flex',flexWrap:'wrap',alignItems:'center',gap:'8px',marginTop:'6px'});
    for(const [name,input] of [[L.start,a],[L.end,b]]){const label=document.createElement('label');label.append(document.createTextNode(name+' '),input);controls.append(label);}
    controls.append(copy,status);panel.append(summary,controls,preview);
    const clamp=n=>Math.max(1,Math.min(lines.length,n));
    function update(){let x=clamp(Number.parseInt(a.value,10)||1),y=Math.max(x,clamp(Number.parseInt(b.value,10)||x));a.value=String(x);b.value=String(y);preview.value=lines.slice(x-1,y).join('\n');status.textContent='';}
    a.addEventListener('change',update);b.addEventListener('change',update);
    copy.addEventListener('click',async()=>{update();try{if(!navigator.clipboard?.writeText)throw Error('unavailable');await navigator.clipboard.writeText(preview.value);status.textContent=L.done;}catch{preview.focus();preview.select();status.textContent=L.manual;}});
    update();pre.insertAdjacentElement('afterend',panel);
  }
  main.querySelectorAll('pre').forEach(add);
})();
