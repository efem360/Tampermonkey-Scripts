// ==UserScript==
// @name         efem360 RFC Editor Citation Helper
// @name:tr      efem360 RFC Editor Atıf Yardımcısı
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  Prepare a plain or Markdown reference and official status link for the public RFC you are reading.
// @description:tr Okunan herkese açık RFC için düz veya Markdown atfı ve resmî durum bağlantısı hazırlar.
// @author       efem360
// @match        https://www.rfc-editor.org/rfc/rfc*.html
// @match        https://rfc-editor.org/rfc/rfc*.html
// @grant        none
// @license      GPL-3.0-only
// @run-at       document-end
// @noframes
// ==/UserScript==
(function(){'use strict';
const m=location.pathname.match(/^\/rfc\/rfc([1-9]\d*)\.html$/i);
const title=document.title.trim(),t=title.match(/^RFC\s+([1-9]\d*)\s*:\s*(.+)$/i);
if(!m||!t||m[1]!==t[1]||document.getElementById('efem360-rfc-citation'))return;
const n=m[1],label='RFC '+n+': '+t[2].trim(),link='https://www.rfc-editor.org/rfc/rfc'+n+'.html',tr=(document.documentElement.lang||'').startsWith('tr');
const host=document.querySelector('main, article, .rfc, #rfc, body');if(!host)return;
const d=document.createElement('details');d.id='efem360-rfc-citation';d.style.cssText='margin:1rem 0;padding:.5rem;border:1px solid currentColor;border-radius:.4rem;max-width:40rem';
const s=document.createElement('summary');s.textContent=tr?'RFC atıf yardımcısı':'RFC citation helper';const format=document.createElement('select');format.setAttribute('aria-label',tr?'Atıf biçimi':'Reference format');for(const v of [['plain',tr?'Düz metin':'Plain text'],['markdown','Markdown']]){const o=document.createElement('option');o.value=v[0];o.textContent=v[1];format.append(o)}
const out=document.createElement('textarea');out.readOnly=true;out.rows=3;out.style.cssText='display:block;width:100%;box-sizing:border-box';out.setAttribute('aria-label',tr?'Atıf':'Reference');
const select=document.createElement('button');select.type='button';select.textContent=tr?'Metni seç':'Select text';
const status=document.createElement('a');status.href='https://www.rfc-editor.org/info/rfc'+n+'/';status.textContent=tr?'Resmî güncel durum ve errata':'Official current status and errata';status.style.display='block';
function render(){const target=link+( /^#section-[A-Za-z0-9._-]+$/.test(location.hash)?location.hash:'');out.value=format.value==='markdown'?'['+label.replace(/[\\\[\]]/g,'\\$&')+']('+target+')':label+' — '+target;}
format.addEventListener('change',render);window.addEventListener('hashchange',render);select.addEventListener('click',()=>{out.focus();out.select()});d.append(s,format,out,select,status);host.prepend(d);render();
})();
