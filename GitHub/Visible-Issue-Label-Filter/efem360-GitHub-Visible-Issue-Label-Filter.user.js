// ==UserScript==
// @name         GitHub Visible Issue Label Filter
// @name:tr      GitHub Görünür Issue Etiket Filtresi
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  Filter already-loaded issue rows by displayed labels, without API calls or changing GitHub searches.
// @description:tr Yüklenmiş issue satırlarını görünen etiketlerine göre yerel olarak süzer; API veya arama değişikliği yoktur.
// @author       efem360
// @license      GPL-3.0-only
// @match        https://github.com/*/*/issues*
// @run-at       document-idle
// @grant        none
// ==/UserScript==
(() => {
  'use strict';
  if (window.top !== window.self) return;
  const route=()=>/^\/[^/]+\/[^/]+\/issues\/?$/.test(location.pathname);
  if(!route()||document.getElementById('efem360-visible-labels'))return;
  const main=document.querySelector('main')||document.querySelector('[role=main]');if(!main)return;
  const tr=(document.documentElement.lang||'').startsWith('tr');
  const toolbar=document.createElement('div');toolbar.id='efem360-visible-labels';
  Object.assign(toolbar.style,{display:'flex',flexWrap:'wrap',alignItems:'center',gap:'8px',margin:'8px 0',padding:'8px',border:'1px solid currentColor',borderRadius:'7px'});
  const label=document.createElement('label');label.textContent=tr?'Görünen issue etiketleri: ':'Visible issue labels: ';
  const input=document.createElement('input');input.type='search';input.placeholder=tr?'örn. bug':'e.g. bug';
  Object.assign(input.style,{padding:'5px 8px',borderRadius:'5px',maxWidth:'100%'});
  const clear=document.createElement('button');clear.type='button';clear.textContent=tr?'Temizle':'Clear';
  const status=document.createElement('span');status.setAttribute('role','status');
  label.append(input);toolbar.append(label,clear,status);
  const hiddenClass='efem360-visible-label-filter-hidden';
  const style=document.createElement('style');style.textContent='.'+hiddenClass+'{display:none!important}';document.head.append(style);
  const rowSelector='[data-testid="issue-row"],div[id^="issue_"].js-issue-row,div[id^="issue_"].Box-row';
  function rows(){const ns=Array.from(main.querySelectorAll(rowSelector));return ns.filter(n=>!ns.some(x=>x!==n&&x.contains(n)));}
  const labelSelector='a.IssueLabel,a[href*="/issues?q="][href*="label"],[data-testid="issue-label"],[data-testid="label"]';
  function render(){
    if(!route()){for(const row of main.querySelectorAll('.'+hiddenClass))row.classList.remove(hiddenClass);toolbar.remove();style.remove();observer.disconnect();return;}
    const query=input.value.trim().toLocaleLowerCase(),list=rows();
    if(!list.length){toolbar.hidden=true;return;}toolbar.hidden=false;if(!toolbar.isConnected)main.prepend(toolbar);
    let shown=0;for(const row of list){const names=Array.from(row.querySelectorAll(labelSelector),a=>a.textContent.trim().toLocaleLowerCase());const match=!query||names.some(name=>name.includes(query));row.classList.toggle(hiddenClass,!match);if(match)shown++;}
    status.textContent=shown+'/'+list.length+(tr?' yüklenmiş':' loaded');
  }
  input.addEventListener('input',render);clear.addEventListener('click',()=>{input.value='';render();input.focus();});
  let wait=false;const observer=new MutationObserver(records=>{if(records.every(r=>toolbar.contains(r.target)))return;if(!wait){wait=true;requestAnimationFrame(()=>{wait=false;render();});}});
  observer.observe(main,{childList:true,subtree:true});window.addEventListener('popstate',render);render();
})();
