'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),{spawn}=require('node:child_process');
const scripts={"python":"Python/Independent-Example-Line-Map/Independent-Example-Line-Map.user.js","stack":"StackOverflow/Independent-Accepted-Answer-Jump/Independent-Accepted-Answer-Jump.user.js","pypi":"PyPI/Independent-Pinned-Requirement/Independent-Pinned-Requirement.user.js","wcag":"W3C/Independent-WCAG-Level-Index/Independent-WCAG-Level-Index.user.js"};
const common="const checks=[]; const check=(v,name)=>{if(!v)throw Error(name);checks.push(name)}; const wait=()=>new Promise(resolve=>setTimeout(resolve,160)); const by=id=>document.getElementById(id); let lastScroll=null; Element.prototype.scrollIntoView=function(){lastScroll=this}; async function finish(test){try{await test();document.body.dataset.result='PASS';document.body.dataset.checks=String(checks.length);document.body.dataset.names=checks.join('|')}catch(e){document.body.dataset.result='FAIL';document.body.dataset.error=e.message}}";
const cases={"python":{"path":"/3/tutorial/controlflow.html","count":6,"html":"<main><div class=\"highlight\"><pre id=\"code\"><span>if True:</span>\n    print(1)\n</pre></div><div class=\"highlight\" hidden><pre>private</pre></div><pre>plain</pre></main>","test":"const ds=document.querySelectorAll('.efem360-py-line-map'),d=ds[0];check(ds.length===1,'one visible example');check(!d.open,'closed by default');check(d.querySelector('pre').textContent==='','no eager content duplication');d.open=true;await wait();check(d.querySelector('pre').textContent==='1 | if True:\\n2 |     print(1)','exact numbered code');check(document.querySelector('#code span').textContent==='if True:','original markup unchanged');d.open=false;await wait();check(!d.open,'restored');"},"stack":{"path":"/questions/123/example","count":6,"html":"<main><div id=\"question-header\">Question</div><div id=\"answers\"><div class=\"answer\" id=\"ordinary\"><a href=\"#ordinary\">A</a></div><div class=\"answer accepted-answer\" id=\"accepted\"><a id=\"focus\" href=\"#accepted\">B</a></div></div></main>","test":"const b=by('efem360-accepted-jump');check(!!b,'accepted control');check(lastScroll===null,'no automatic navigation');b.click();check(lastScroll===by('accepted'),'scroll target');check(document.activeElement===by('focus'),'keyboard focus');by('accepted').classList.remove('accepted-answer');b.click();check(lastScroll===by('accepted'),'missing target safe');by('ordinary').classList.add('accepted-answer');b.click();check(lastScroll===by('ordinary'),'fresh accepted target');"},"pypi":{"path":"/project/example/1.2.3/","count":6,"html":"<main><h1 class=\"package-header__name\">example 1.2.3</h1></main>","test":"const d=by('efem360-pypi-pin'),input=d.querySelector('input');check(!!d,'pin control');check(!d.open,'closed default');check(input.value==='example==1.2.3','exact pin');check(input.readOnly,'readonly');d.open=true;d.querySelector('button').click();check(document.activeElement===input&&input.selectionEnd===input.value.length,'explicit selection');check(document.querySelector('h1').textContent==='example 1.2.3','heading intact');"},"wcag":{"path":"/TR/WCAG22/","count":6,"html":"<h1>WCAG</h1><section class=\"sc\" id=\"one\"><h3>First</h3><p>(Level A)</p></section><section class=\"sc\" id=\"two\"><h3>Second</h3><p>(Level AA)</p></section><section class=\"sc\" id=\"three\"><h3>Third</h3><p>(Level AAA)</p></section><section class=\"sc\" id=\"unknown\"><h3>Unknown</h3><p>Other</p></section>","test":"const d=by('efem360-wcag-index'),sel=d.querySelector('select'),links=()=>d.querySelectorAll('li a');check(!!d,'index');check(!d.open,'closed default');check(links().length===3,'only known levels');d.open=true;sel.value='AA';sel.dispatchEvent(new Event('change'));check(links().length===1&&links()[0].getAttribute('href')==='#two','exact AA level');check(by('one').getClientRects().length>0,'standard unchanged');sel.value='All';sel.dispatchEvent(new Event('change'));check(links().length===3,'restore index');"}};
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
