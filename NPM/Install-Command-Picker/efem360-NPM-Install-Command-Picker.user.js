// ==UserScript==
// @name         npm Install Command Picker
// @name:tr      npm Kurulum Komutu Seçici
// @namespace    https://github.com/efem360
// @version      1.0.0
// @description  Pick npm, pnpm, Yarn or Bun installation commands for the current package without external requests.
// @description:tr Mevcut paket için npm, pnpm, Yarn veya Bun komutunu seçer; harici istek göndermez.
// @author       efem360
// @license      GPL-3.0-only
// @match        https://www.npmjs.com/package/*
// @run-at       document-idle
// @grant        none
// ==/UserScript==
(() => {
  'use strict';
  if (window.top !== window.self || document.getElementById('efem360-npm-command-picker')) return;
  let p;try{p=decodeURIComponent(location.pathname);}catch{return;}
  const match=p.match(/^\/package\/((?:@[a-z0-9][a-z0-9._~-]*\/)?[a-z0-9][a-z0-9._~-]*)(?:\/v\/([0-9][0-9A-Za-z.+-]*))?\/?$/);
  if(!match||match[1].length>214)return;
  const pkg=match[1]+(match[2]?'@'+match[2]:'');
  const tr=(document.documentElement.lang||'').startsWith('tr');
  const root=document.createElement('aside');root.id='efem360-npm-command-picker';
  Object.assign(root.style,{position:'fixed',right:'12px',bottom:'12px',zIndex:'2147483645',background:'#25272e',color:'#fff',border:'1px solid #75798a',padding:'10px',borderRadius:'9px',boxShadow:'0 3px 12px #0004',font:'13px system-ui',maxWidth:'calc(100vw - 24px)',boxSizing:'border-box'});
  const title=document.createElement('summary');title.textContent=tr?'Kurulum komutu':'Install command';title.style.cursor='pointer';
  const details=document.createElement('details');details.append(title);
  const manager=document.createElement('select');manager.setAttribute('aria-label',tr?'Paket yöneticisi':'Package manager');
  for(const name of ['npm','pnpm','yarn','bun']){const opt=document.createElement('option');opt.value=name;opt.textContent=name;manager.append(opt);}
  const dev=document.createElement('input');dev.type='checkbox';const label=document.createElement('label');label.append(dev,document.createTextNode(tr?' Geliştirme bağımlılığı':' Dev dependency'));
  const box=document.createElement('input');box.type='text';box.readOnly=true;box.setAttribute('aria-label',tr?'Kurulum komutu':'Installation command');
  Object.assign(box.style,{display:'block',width:'100%',boxSizing:'border-box',margin:'8px 0',font:'13px monospace',minWidth:'min(260px, 70vw)'});
  const copy=document.createElement('button');copy.type='button';copy.textContent=tr?'Kopyala':'Copy';
  const status=document.createElement('span');status.setAttribute('role','status');status.style.marginLeft='8px';
  details.append(manager,label,box,copy,status);root.append(details);document.body.append(root);
  function render(){const verb=manager.value==='npm'?'install':'add';box.value=manager.value+' '+verb+(dev.checked?' -D':'')+' '+pkg;status.textContent='';}
  manager.addEventListener('change',render);dev.addEventListener('change',render);
  copy.addEventListener('click',async()=>{try{if(!navigator.clipboard?.writeText)throw Error('unavailable');await navigator.clipboard.writeText(box.value);status.textContent=tr?'Kopyalandı':'Copied';}catch{box.focus();box.select();status.textContent=tr?'Metni seçip kopyalayın':'Select and copy';}});
  render();
})();
