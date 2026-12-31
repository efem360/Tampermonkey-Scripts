'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const {spawn} = require('node:child_process');

const chat = fs.readFileSync("YouTube/Independent-Visible-AI-Disclosure-Filter/Independent-Visible-AI-Disclosure-Filter.user.js", 'utf8');
const theme = fs.readFileSync("YouTube/Independent-Local-Logo-Label/Independent-Local-Logo-Label.user.js", 'utf8');
new Function(chat);
new Function(theme);

const fixture = "<!doctype html><html lang=\"tr\"><head><meta charset=\"utf-8\"><style>ytd-rich-item-renderer{display:block;padding:2px}yt-badge-shape{display:inline-block}yt-badge-shape[hidden]{display:none}</style></head><body>\n<ytd-masthead><ytd-logo id=\"logo\"><span id=\"original-logo\">Original YouTube</span></ytd-logo></ytd-masthead>\n<ytd-rich-item-renderer id=\"a\"><yt-badge-shape>Made with AI</yt-badge-shape></ytd-rich-item-renderer>\n<ytd-rich-item-renderer id=\"b\"><span title=\"Made with AI\">Made with AI: title only</span></ytd-rich-item-renderer>\n<ytd-rich-item-renderer id=\"c\"><yt-badge-shape hidden>Made with AI</yt-badge-shape></ytd-rich-item-renderer>\n<ytd-rich-item-renderer id=\"d\"><yt-badge-shape>YAPAY ZEKÂ İLE OLUŞTURULDU</yt-badge-shape></ytd-rich-item-renderer>\n<ytd-rich-item-renderer id=\"e\"><yt-badge-shape aria-hidden=\"true\">Made with AI</yt-badge-shape></ytd-rich-item-renderer>\n<ytd-rich-item-renderer id=\"f\"><yt-badge-shape>Made with AI today</yt-badge-shape></ytd-rich-item-renderer>\n<script>const prefs=new Map(),commands=new Map();window.GM_getValue=(k,f)=>prefs.has(k)?prefs.get(k):f;window.GM_setValue=(k,v)=>prefs.set(k,v);window.GM_registerMenuCommand=(l,f)=>commands.set(l,f);let consent=false;window.confirm=()=>consent;</script>\n<script src=\"/chat.js\"></script><script src=\"/theme.js\"></script>\n<script>(async()=>{\nconst checks=[];const wait=()=>new Promise(r=>setTimeout(r,150));const check=(c,n)=>{if(!c)throw Error(n);checks.push(n)};const item=id=>document.getElementById(id),hidden=id=>getComputedStyle(item(id)).display==='none',dim=id=>getComputedStyle(item(id)).opacity==='0.4',cmd=l=>commands.get(l)(),label=()=>item('efem360-local-developer-label'),mode='efem360-visible-ai-mode-v1',logoPref='efem360-local-logo-label-v1';try{\nawait wait();check(['a','b','c','d','e','f'].every(id=>!hidden(id)),'AI default off');check(!label(),'logo default off');\ncmd('AI disclosures: hide labelled cards');await wait();check(hidden('a')&&hidden('d'),'explicit EN/TR labels');check(['b','c','e','f'].every(id=>!hidden(id)),'title/hidden/aria-hidden/approximate labels untouched');check(prefs.get(mode)==='hide','hide preference only');\ncmd('AI disclosures: dim labelled cards');await wait();check(!hidden('a')&&dim('a')&&dim('d')&&!dim('b'),'dim exact labels');\ncmd('AI disclosures: show labelled cards only');await wait();check(prefs.get(mode)==='dim'&&!hidden('b'),'cancelled confirmation retains mode');\nconsent=true;cmd('AI disclosures: show labelled cards only');await wait();check(!hidden('a')&&!hidden('d')&&hidden('b')&&hidden('c')&&hidden('e')&&hidden('f'),'only labelled explicitly hides unknown');\nconst late=document.createElement('ytd-rich-item-renderer');late.id='late';late.innerHTML='<yt-badge-shape>Made with AI</yt-badge-shape>';document.body.append(late);await wait();check(!hidden('late'),'late card');\nhistory.pushState({},'', '/feed/subscriptions');document.dispatchEvent(new Event('yt-navigate-finish'));await wait();check(['a','b','c','d','e','f'].every(id=>!hidden(id)&&!dim(id)),'unsupported route restores');\nhistory.pushState({},'', '/watch');document.dispatchEvent(new Event('yt-navigate-finish'));await wait();check(hidden('b')&&!hidden('a'),'SPA return reapplies');\ncmd('AI disclosures: restore all cards / off');await wait();check(['a','b','c','d','e','f'].every(id=>!hidden(id)&&!dim(id))&&prefs.get(mode)==='off','restore all');\nconsent=false;cmd('Enable local developer logo label');await wait();check(!label()&&!prefs.has(logoPref),'cancelled label no effect');\nconsent=true;cmd('Enable local developer logo label');await wait();check(label()?.textContent==='Geliştirici · YEREL'&&label().parentElement.id==='logo'&&prefs.get(logoPref)===true,'local marker');\ncheck(item('original-logo').textContent==='Original YouTube'&&document.querySelectorAll('#efem360-local-developer-label').length===1,'original unchanged no duplicate');\nitem('logo').remove();const host=document.createElement('ytd-logo');host.id='logo2';host.innerHTML='<span>Replacement original</span>';document.querySelector('ytd-masthead').append(host);await wait();check(label()?.parentElement.id==='logo2'&&document.querySelectorAll('#efem360-local-developer-label').length===1,'masthead replacement');\ncmd('Disable local developer logo label');await wait();check(!label()&&prefs.get(logoPref)===false&&host.textContent==='Replacement original','disable restores masthead');\ncheck([...prefs.keys()].every(k=>[mode,logoPref].includes(k)),'only local preference keys');\ndocument.body.dataset.checks=String(checks.length);document.body.dataset.result='PASS';\n}catch(e){document.body.dataset.error=e.message;document.body.dataset.result='FAIL';}})();</script></body></html>";

const server=http.createServer((req,res)=>{
  checkPath: {
    if(req.url==='/watch'||req.url==='/') {
      res.setHeader('Content-Type','text/html; charset=utf-8');
      res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; connect-src 'none'; object-src 'none'; frame-src 'none'");
      res.end(fixture); break checkPath;
    }
    if(req.url==='/chat.js'||req.url==='/theme.js') {
      res.setHeader('Content-Type','application/javascript; charset=utf-8');
      res.end(req.url==='/chat.js'?chat:theme); break checkPath;
    }
    res.writeHead(404);res.end();
  }
});

function browser(url,reduced) {
  return new Promise((resolve,reject)=>{
    const args=['--headless','--no-first-run','--disable-gpu','--disable-background-networking',
      '--dump-dom','--virtual-time-budget=5000'];
    if(reduced) args.push('--force-prefers-reduced-motion');
    args.push(url);
    const child=spawn(process.env.CHROME_BINARY||'google-chrome',args,{stdio:['ignore','pipe','pipe']});
    let out='',err='';
    child.stdout.on('data',b=>out+=b);child.stderr.on('data',b=>err+=b);
    const timer=setTimeout(()=>{child.kill('SIGKILL');reject(Error('Chrome timed out'));},25000);
    child.on('error',e=>{clearTimeout(timer);reject(e);});
    child.on('exit',code=>{clearTimeout(timer);if(code!==0)reject(Error('Chrome exit '+code+' '+err.slice(-500)));else resolve(out);});
  });
}
server.listen(0,'127.0.0.1',async()=>{
  try{
    const url='http://127.0.0.1:'+server.address().port+'/watch';
    for(const reduced of [false]){
      const out=await browser(url,reduced);
      assert.match(out,/data-result="PASS"/,out.match(/data-error="[^"]*"/)?.[0]||'fixture did not report pass');
      assert.match(out,/data-checks="18"/);
      console.log('Native Chrome local-disclosure/logo controlled fixture: 18/18; mock manager API; no account; reduced-motion mode = '+reduced);
    }
  } catch(error){console.error(error.message);process.exitCode=1;}
  finally{server.close();}
});
