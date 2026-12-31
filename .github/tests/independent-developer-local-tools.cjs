'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),{spawn}=require('node:child_process');
const scripts={
  "check": "GitHub/Independent-Checklist-Progress/Independent-Checklist-Progress.user.js",
  "diff": "GitHub/Independent-Diff-Whitespace-Inspector/Independent-Diff-Whitespace-Inspector.user.js",
  "line": "GitHub/Independent-Code-Line-Range/Independent-Code-Line-Range.user.js",
  "docs": "Documentation/Independent-Selected-Text-Counter/Independent-Selected-Text-Counter.user.js"
};
const common="const checks=[]; const check=(v,name)=>{if(!v)throw Error(name);checks.push(name)}; const wait=()=>new Promise(resolve=>setTimeout(resolve,160)); const by=id=>document.getElementById(id); let lastScroll=null; Element.prototype.scrollIntoView=function(){lastScroll=this}; async function finish(test){try{await test();document.body.dataset.result='PASS';document.body.dataset.checks=String(checks.length);document.body.dataset.names=checks.join('|')}catch(e){document.body.dataset.result='FAIL';document.body.dataset.error=e.message}}";
const cases={
  "check": {
    "path": "/owner/repo/issues/1",
    "count": 6,
    "html": "<div id=\"repository-container-header\"><span class=\"Label\">Public</span></div><main><ul><li class=\"task-list-item\"><input type=checkbox checked disabled>A</li><li class=\"task-list-item\"><input type=checkbox>B</li><li class=\"task-list-item\"><input type=checkbox checked>C</li><li hidden class=task-list-item><input type=checkbox checked>H</li></ul></main>",
    "test": "await wait();const box=()=>by('efem360-checklist-progress-v1'),status=()=>box().querySelector('[role=status]').textContent,btn=()=>box().querySelector('button');check(!!box()&&status()==='','public control no automatic count');btn().click();check(status()==='Completed 2/3 · 67%','visible only 2/3');document.querySelectorAll('main input')[1].checked=true;btn().click();check(status()==='Completed 3/3 · 100%','dynamic state 3/3');check([...document.querySelectorAll('main input')].every(n=>n.checked),'native states untouched');document.querySelector('.Label').textContent='Private';await wait();check(!box(),'private removes control');document.querySelector('.Label').textContent='Public';await wait();history.pushState({},'','/owner/repo/actions');window.dispatchEvent(new Event('popstate'));await wait();check(!box(),'unsupported SPA path removes control');"
  },
  "diff": {
    "path": "/owner/repo/pull/2/files",
    "count": 5,
    "html": "<div id=\"repository-container-header\"><span class=\"Label\">Public</span></div><main><table><tr><td class=blob-code-addition><span class=blob-code-inner>\talpha </span></td></tr><tr><td class=blob-code-deletion><span class=blob-code-inner>beta</span></td></tr><tr><td class=blob-code-context><span class=blob-code-inner>\tcontext </span></td></tr><tr hidden><td class=blob-code-addition><span class=blob-code-inner>hidden </span></td></tr></table></main>",
    "test": "await wait();const box=()=>by('efem360-diff-whitespace-v1'),status=()=>box().querySelector('[role=status]').textContent,btn=()=>box().querySelector('button');check(!!box()&&status()==='','no automatic scan');btn().click();check(status()==='2 changed lines · 1 leading-tab · 1 trailing-space','visible changed only');check(JSON.stringify([...document.querySelectorAll('main .blob-code-inner')].map(n=>n.textContent))===JSON.stringify(['\\talpha ','beta','\\tcontext ','hidden ']),'source untouched');document.querySelector('main').textContent='Empty';await wait();btn().click();check(status()==='0 changed lines · 0 leading-tab · 0 trailing-space','empty diff');document.querySelector('.Label').textContent='Private';await wait();check(!box(),'private removes control');"
  },
  "line": {
    "path": "/owner/repo/blob/main/a.js",
    "count": 6,
    "html": "<div id=\"repository-container-header\"><span class=\"Label\">Public</span></div><main><table><tr><td data-line-number=1>1</td><td class=blob-code><span class=blob-code-inner>  const a = 1;</span></td></tr><tr><td data-line-number=2>2</td><td class=blob-code><span class=blob-code-inner>\treturn a;</span></td></tr><tr hidden><td data-line-number=3>3</td><td><span class=blob-code-inner>hidden</span></td></tr></table></main>",
    "test": "await wait();const box=()=>by('efem360-code-line-range-v1'),status=()=>box().querySelector('[role=status]').textContent,btn=()=>box().querySelector('button'),inputs=()=>box().querySelectorAll('input'),preview=()=>box().querySelector('textarea');check(!!box()&&preview().readOnly&&preview().value==='','empty readonly preview');inputs()[0].value='1';inputs()[1].value='2';btn().click();check(preview().value==='  const a = 1;\\n\\treturn a;','exact whitespace range');inputs()[1].value='3';btn().click();check(preview().value===''&&status().includes('Line 3 not visible'),'hidden line rejected');inputs()[1].value='201';btn().click();check(status().includes('1–200 valid lines'),'bounded 200');history.pushState({},'','/owner/repo/blob/main/b.js');window.dispatchEvent(new Event('popstate'));await wait();check(preview().value===''&&inputs()[0].value==='','SPA file change resets');document.querySelector('.Label').textContent='Private';await wait();check(!box(),'private removes control');"
  },
  "docs": {
    "path": "/en-US/docs/Test",
    "count": 4,
    "html": "<main><pre id=\"sample\">Çağrı ışık\nüç</pre><p id=\"blank\"> </p></main>",
    "test": "await wait();const box=()=>by('efem360-selected-text-counter-v1'),status=()=>box().querySelector('[role=status]').textContent,btn=()=>box().querySelector('button');check(!!box()&&status()==='','no automatic text collection');btn().click();check(status()==='Select text in the document first','no selected text');const r=document.createRange();r.selectNodeContents(by('sample'));const sel=getSelection();sel.removeAllRanges();sel.addRange(r);btn().click();check(status()==='3 words · 13 characters · 2 lines','Turkish Unicode selected text exact');sel.removeAllRanges();btn().click();check(status()==='Select text in the document first','cleared selection');"
  }
};
const source=Object.fromEntries(Object.entries(scripts).map(([key,path])=>[key,fs.readFileSync(path,'utf8')]));
for(const s of Object.values(source)){
  new Function(s);assert.match(s,/@license\s+GPL-3.0-only/);assert.match(s,/@grant\s+none/);
  assert.doesNotMatch(s,/\b(?:fetch\s*\(|XMLHttpRequest|sendBeacon|document\.cookie|localStorage|GM_xmlhttpRequest)\b/);
}
const server=http.createServer((req,res)=>{
  const u=new URL(req.url,'http://localhost');
  if(u.pathname.startsWith('/script/')){
    const key=u.pathname.slice(8);if(!(key in source)){res.writeHead(404);res.end();return;}
    res.setHeader('Content-Type','application/javascript; charset=utf-8');res.end(source[key]);return;
  }
  const item=Object.entries(cases).find(([,value])=>value.path===u.pathname);
  if(!item){res.writeHead(404);res.end();return;}
  const [key,c]=item;
  res.setHeader('Content-Type','text/html; charset=utf-8');
  res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; connect-src 'none'; object-src 'none'; frame-src 'none'");
  res.end('<!doctype html><html lang="en"><head><meta charset="utf-8"></head><body>'+c.html+'<script>'+common+(c.pre||'')+'</script><script src="/script/'+key+'"></script><script>finish(async()=>{'+c.test+'})</script></body></html>');
});
function browser(url){
  return new Promise((resolve,reject)=>{
    const args=['--headless','--no-sandbox','--no-first-run','--disable-gpu','--disable-background-networking','--dump-dom','--virtual-time-budget=8000',url];
    const child=spawn(process.env.CHROME_BINARY||'google-chrome',args,{stdio:['ignore','pipe','pipe']});
    let out='',err='';
    child.stdout.on('data',b=>out+=b);child.stderr.on('data',b=>err+=b);
    const timer=setTimeout(()=>{child.kill('SIGKILL');reject(Error('Chrome timed out'));},30000);
    child.on('error',e=>{clearTimeout(timer);reject(e)});
    child.on('exit',code=>{clearTimeout(timer);if(code!==0)reject(Error('Chrome exit '+code+' '+err.slice(-600)));else resolve(out)});
  });
}
server.listen(0,'127.0.0.1',async()=>{
  try{
    let passed=0;
    for(const [key,c] of Object.entries(cases)){
      const out=await browser('http://127.0.0.1:'+server.address().port+c.path);
      assert.match(out,/data-result="PASS"/,key+': '+(out.match(/data-error="[^"]*"/)?.[0]||'fixture did not report pass'));
      assert.match(out,new RegExp('data-checks="'+c.count+'"'));
      passed+=c.count;console.log(key+': '+c.count+'/'+c.count);
    }
    console.log('Native Chrome controlled fixture '+passed+'/'+passed+' (synthetic DOM, no real accounts or userscript-manager session)');
  }catch(e){console.error(e.message);process.exitCode=1;}finally{server.close();}
});
