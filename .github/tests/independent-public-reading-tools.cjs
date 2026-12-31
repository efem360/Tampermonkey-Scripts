'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),{spawn}=require('node:child_process');
const scripts={
  "release": "GitHub/Independent-Public-Release-Asset-Links/Independent-Public-Release-Asset-Links.user.js",
  "outline": "GitHub/Independent-Public-Markdown-Outline/Independent-Public-Markdown-Outline.user.js",
  "wrap": "MDN/Independent-Code-Wrap/Independent-Code-Wrap.user.js",
  "wiki": "Wikipedia/Independent-Citation-Navigator/Independent-Citation-Navigator.user.js"
};
const common="const checks=[]; const check=(v,name)=>{if(!v)throw Error(name);checks.push(name)}; const wait=()=>new Promise(resolve=>setTimeout(resolve,160)); const by=id=>document.getElementById(id); let lastScroll=null; Element.prototype.scrollIntoView=function(){lastScroll=this}; async function finish(test){try{await test();document.body.dataset.result='PASS';document.body.dataset.checks=String(checks.length);document.body.dataset.names=checks.join('|')}catch(e){document.body.dataset.result='FAIL';document.body.dataset.error=e.message}}";
const cases={
  "release": {
    "path": "/owner/repo/releases",
    "count": 10,
    "html": "<div id=\"repository-container-header\"><span class=\"Label\">Public</span></div><main><a href=\"https://github.com/owner/repo/releases/download/v1/app.zip?unused=1\">App</a><a href=\"https://github.com/owner/repo/releases/download/v1/app.zip\">Duplicate</a><a href=\"https://github.com/owner/repo/releases/download/v1/README.txt\">Readme</a><a hidden href=\"https://github.com/owner/repo/releases/download/v1/private.zip\">Hidden</a><a href=\"https://github.com/other/repo/releases/download/v1/other.zip\">Other repo</a><a href=\"https://example.com/owner/repo/releases/download/v1/out.zip\">External</a></main>",
    "pre": "let writes=[];let deny=false;Object.defineProperty(navigator,\"clipboard\",{value:{writeText:async value=>{if(deny)throw Error(\"Denied\");writes.push(value)}}});",
    "test": "await wait();const box=()=>by('efem360-public-release-links-v1'),btn=i=>box().querySelectorAll('button')[i],output=()=>box().querySelector('textarea');check(!!box(),'public releases control');check(writes.length===0&&output().hidden,'no automatic copying');btn(0).click();await wait();check(output().value==='https://github.com/owner/repo/releases/download/v1/app.zip\\nhttps://github.com/owner/repo/releases/download/v1/README.txt','visible same repo canonical deduplicated');check(writes.length===0,'reveal does not copy');btn(1).click();await wait();check(writes.length===1&&writes[0]===output().value,'explicit clipboard copy');deny=true;btn(1).click();await wait();check(writes.length===1&&document.activeElement===output(),'denied clipboard selectable fallback');const late=document.createElement('a');late.href='https://github.com/owner/repo/releases/download/v2/late.zip';late.textContent='Late asset';document.querySelector('main').append(late);await wait();btn(0).click();check(output().value.includes('late.zip'),'late visible asset');check(document.querySelectorAll('#efem360-public-release-links-v1').length===1,'no duplicate toolbar');document.querySelector('.Label').textContent='Private';document.querySelector('.Label').classList.add('changed');await wait();check(!box(),'private/unknown visibility removes UI');document.querySelector('.Label').textContent='Public';document.querySelector('.Label').classList.remove('changed');await wait();history.pushState({},'','/owner/repo/issues');window.dispatchEvent(new Event('popstate'));await wait();check(!box(),'unsupported SPA route removes UI');"
  },
  "outline": {
    "path": "/owner/repo/blob/main/README.md",
    "count": 9,
    "html": "<div id=\"repository-container-header\"><span class=\"Label\">Public</span></div><main><article class=\"markdown-body\"><h1 id=\"first\">First heading</h1><h2 id=\"second\">Second heading</h2><h3 hidden>Hidden heading</h3><p>Body</p></article></main>",
    "test": "await wait();const box=()=>by('efem360-public-markdown-outline-v1'),buttons=()=>box().querySelectorAll('button');check(!!box()&&buttons().length===2,'visible headings only');check(!box().open,'collapsed by default');box().open=true;buttons()[1].click();check(lastScroll?.id==='second','explicit heading navigation');const h=document.createElement('h2');h.id='third';h.textContent='Third heading';document.querySelector('article').append(h);await wait();check(buttons().length===3&&box().open,'late heading updated preserving open UI');check(document.querySelectorAll('#efem360-public-markdown-outline-v1').length===1,'no duplicate outline');const old=by('second');const replacement=old.cloneNode(true);old.replaceWith(replacement);await wait();buttons()[1].click();check(lastScroll===replacement,'replaced same heading target');replacement.textContent='Changed heading';await wait();check(buttons()[1].textContent==='Changed heading','heading edits');document.querySelector('.Label').textContent='Private';await wait();check(!box(),'private repository inactive');document.querySelector('.Label').textContent='Public';await wait();history.pushState({},'','/owner/repo/blob/main/config.json');window.dispatchEvent(new Event('popstate'));await wait();check(!box(),'non-Markdown path inactive');"
  },
  "wrap": {
    "path": "/en-US/docs/Test",
    "count": 10,
    "html": "<main><article><pre id=\"one\"><code>const veryLongLine = \"012345678901234567890123456789\";</code></pre><pre id=\"two\"><code>another very long line</code></pre><pre id=\"plain\">Plain text only</pre><pre hidden id=\"hidden\"><code>Hidden code</code></pre></article></main>",
    "test": "await wait();const buttons=()=>document.querySelectorAll('.efem360-mdn-code-wrap-control-v1'),c=id=>by(id).previousElementSibling,klass='efem360-mdn-code-wrap-on-v1';check(buttons().length===2,'visible code only');check(!by('one').classList.contains(klass)&&c('one').getAttribute('aria-pressed')==='false','default off');const original=by('one').textContent;c('one').click();await wait();check(by('one').classList.contains(klass)&&c('one').getAttribute('aria-pressed')==='true','explicit wrapping');check(getComputedStyle(by('one').querySelector('code')).whiteSpace==='pre-wrap','native CSS applied');check(by('one').textContent===original&&!by('two').classList.contains(klass),'source and other block untouched');c('one').click();await wait();check(!by('one').classList.contains(klass)&&by('one').textContent===original,'restore');const late=document.createElement('pre');late.id='late';late.innerHTML='<code>late code</code>';document.querySelector('article').append(late);await wait();check(buttons().length===3,'late block');late.remove();await wait();check(buttons().length===2,'removed block cleaned');by('two').hidden=true;await wait();check(buttons().length===1,'hidden block cleaned');history.pushState({},'','/en-US/');window.dispatchEvent(new Event('popstate'));await wait();check(buttons().length===0,'unsupported SPA route clears controls');"
  },
  "wiki": {
    "path": "/wiki/Test",
    "count": 10,
    "html": "<h1 id=\"firstHeading\">Fixture article</h1><div id=\"mw-content-text\"><div class=\"mw-parser-output\"><p>Text<sup class=\"reference\" id=\"ref1\"><a id=\"link1\" href=\"#cite_note-1\">[1]</a></sup><sup class=\"reference\" id=\"ref2\"><a id=\"link2\" href=\"#cite_note-2\">[2]</a></sup><sup class=\"reference\" hidden><a href=\"#cite_note-hidden\">[hidden]</a></sup><sup class=\"reference\"><a href=\"#not_citation\">other</a></sup></p></div></div>",
    "test": "await wait();const box=()=>by('efem360-wikipedia-citation-nav-v1'),btn=i=>box().querySelectorAll('button')[i],status=()=>box().querySelector('[role=\"status\"]').textContent;check(!!box()&&status()==='Citations: 2','visible citations only');check(lastScroll===null,'no automatic navigation');btn(1).click();await wait();check(lastScroll===by('link1')&&status()==='Citation: 1/2','next citation');check(document.activeElement===by('link1'),'keyboard focus on citation');btn(1).click();await wait();check(lastScroll===by('link2'),'next second');btn(1).click();await wait();check(lastScroll===by('link1'),'wrap next');btn(0).click();await wait();check(lastScroll===by('link2'),'wrap previous');const late=document.createElement('sup');late.className='reference';late.innerHTML='<a id=\"link3\" href=\"#cite_note-3\">[3]</a>';document.querySelector('.mw-parser-output p').append(late);await wait();check(status()==='Citation: 2/3','late citation updates count without lost position');check(document.querySelectorAll('#efem360-wikipedia-citation-nav-v1').length===1,'no duplicate navigator');history.pushState({},'','/wiki/Wikipedia:Project');window.dispatchEvent(new Event('popstate'));await wait();check(!box(),'namespace route clears UI');"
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
    const args=['--headless','--no-first-run','--disable-gpu','--disable-background-networking','--dump-dom','--virtual-time-budget=8000',url];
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
    console.log('Native Chrome controlled fixture '+passed+'/'+passed+' (synthetic DOM, mock clipboard API; no real accounts or userscript-manager session)');
  }catch(e){console.error(e.message);process.exitCode=1;}finally{server.close();}
});
