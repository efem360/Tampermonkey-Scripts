'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),{spawn}=require('node:child_process');
const scripts={
  "rust": "Rust/Independent-Method-Signature-Copy/Independent-Method-Signature-Copy.user.js",
  "go": "Go/Independent-Exported-Symbol-Jump/Independent-Exported-Symbol-Jump.user.js",
  "python": "Python/Independent-Glossary-Term-Finder/Independent-Glossary-Term-Finder.user.js",
  "whatwg": "WHATWG/Independent-HTML-Table-Filter/Independent-HTML-Table-Filter.user.js"
};
const common="const checks=[]; const check=(v,name)=>{if(!v)throw Error(name);checks.push(name)}; const wait=()=>new Promise(resolve=>setTimeout(resolve,160)); const by=id=>document.getElementById(id); let lastScroll=null; Element.prototype.scrollIntoView=function(){lastScroll=this}; async function finish(test){try{await test();document.body.dataset.result='PASS';document.body.dataset.checks=String(checks.length);document.body.dataset.names=checks.join('|')}catch(e){document.body.dataset.result='FAIL';document.body.dataset.error=e.message}}";
const cases={
  "rust": {
    "path": "/std/struct.Example.html",
    "count": 10,
    "html": "<main><section class=\"method\" id=\"method.foo\"><h4 class=\"code-header\" id=\"foo\">pub fn foo(&amp;self) -&gt; u32</h4></section><section class=\"method\" id=\"method.bar\"><h4 class=\"code-header\" id=\"bar\">pub fn bar()</h4></section><section class=\"method\" id=\"method.hidden\" hidden><h4>secret</h4></section><h4 id=\"outside\">Unrelated</h4></main>",
    "pre": "let writes=[];let deny=false;Object.defineProperty(navigator,'clipboard',{value:{writeText:async value=>{if(deny)throw Error('Denied');writes.push(value)}}});",
    "test": "await wait();const controls=()=>document.querySelectorAll('.efem360-rust-signature-copy-v1'),b=id=>by(id).nextElementSibling;check(controls().length===2,'visible methods only');check(writes.length===0,'no automatic copy');b('foo').click();await wait();check(writes[0]==='pub fn foo(&self) -> u32','exact visible signature');check(by('foo').textContent==='pub fn foo(&self) -> u32','source unchanged');deny=true;b('bar').click();await wait();const field=b('bar').nextElementSibling;check(field.value==='pub fn bar()'&&field.readOnly,'fallback value');check(document.activeElement===field,'fallback focus');by('method.bar').hidden=true;await wait();check(controls().length===1&&!document.querySelector('.efem360-rust-signature-copy-v1-fallback'),'hidden cleanup');const s=document.createElement('section');s.className='method';s.id='method.late';s.innerHTML='<h4 id=\"late\">pub fn late()</h4>';document.querySelector('main').append(s);await wait();check(controls().length===2,'late method added');s.remove();await wait();check(controls().length===1,'removed method cleaned');history.pushState({},'','/search');window.dispatchEvent(new Event('popstate'));await wait();check(controls().length===0,'route cleanup');"
  },
  "go": {
    "path": "/example.com/demo",
    "count": 10,
    "html": "<main><div class=\"Documentation-content\"><h4 id=\"Foo\">func Foo()</h4><h4 id=\"Bar\">func Bar()</h4><h4 id=\"Thing.Method\">func Thing.Method()</h4><h4 id=\"privateThing\">unexported</h4><h4 id=\"Hidden\" hidden>hidden</h4></div><h4 id=\"Outside\">unrelated</h4></main>",
    "test": "await wait();const box=()=>by('efem360-go-symbol-jump-v1'),input=()=>box().querySelector('input'),buttons=()=>[...box().querySelectorAll('button')];check(!!box()&&buttons().length===3,'only visible exported headings');check(!box().open,'collapsed by default');check(lastScroll===null,'no automatic jump');box().open=true;input().value='bar';input().dispatchEvent(new Event('input'));check(buttons().length===1&&buttons()[0].textContent==='Bar','local case-insensitive filter');buttons()[0].click();check(lastScroll===by('Bar')&&document.activeElement===by('Bar'),'explicit scroll and focus');input().value='missing';input().dispatchEvent(new Event('input'));check(buttons().length===0,'empty result');input().value='';input().dispatchEvent(new Event('input'));const late=document.createElement('h4');late.id='Late';late.textContent='Late';document.querySelector('.Documentation-content').append(late);await wait();check(buttons().length===4,'late exported heading');late.hidden=true;await wait();check(buttons().length===3,'hidden heading removed');check(document.querySelectorAll('#efem360-go-symbol-jump-v1').length===1,'single widget');history.pushState({},'','/search');window.dispatchEvent(new Event('popstate'));await wait();check(!box(),'unsupported route removes widget');"
  },
  "python": {
    "path": "/3/glossary.html",
    "count": 8,
    "html": "<main><dl class=\"glossary\"><dt id=\"term-generator\">generator¶</dt><dd>Definition A</dd><dt id=\"term-iterator\">iterator¶</dt><dd>Definition B</dd><dt id=\"term-generator-expression\">generator expression¶</dt><dd>Definition C</dd><dt id=\"term-hidden\" hidden>secret</dt><dd>Hidden definition</dd></dl><dt id=\"term-outside\">outside</dt></main>",
    "test": "await wait();const box=by('efem360-python-glossary-v1'),input=box.querySelector('input'),select=box.querySelector('select'),button=box.querySelector('button');check(select.options.length===3,'visible glossary terms only');check(lastScroll===null,'no automatic navigation');check(select.options[0].textContent==='generator','anchor glyph removed only from label');input.value='generator';input.dispatchEvent(new Event('input'));check(select.options.length===2,'query matches two terms');select.selectedIndex=1;button.click();check(lastScroll===by('term-generator-expression')&&document.activeElement===by('term-generator-expression'),'explicit definition heading focus');check(by('term-generator').textContent==='generator¶','site source intact');input.value='missing';input.dispatchEvent(new Event('input'));check(button.disabled&&select.options.length===0,'no-match disabled');input.value='';input.dispatchEvent(new Event('input'));check(!button.disabled&&select.options.length===3,'clear query restores list');"
  },
  "whatwg": {
    "path": "/multipage/test.html",
    "count": 10,
    "html": "<main><table id=\"first\"><thead><tr><th>Name</th></tr></thead><tbody><tr id=\"alpha\"><td>Alpha</td></tr><tr id=\"beta\"><td>Beta</td></tr><tr id=\"gamma\"><td>Gamma alpha</td></tr><tr id=\"prehidden\" hidden><td>Alpha hidden</td></tr></tbody></table><table id=\"second\"><thead><tr><th>Second</th></tr></thead><tbody><tr id=\"other\"><td>Unrelated</td></tr><tr><td>One</td></tr><tr><td>Two</td></tr></tbody></table><table id=\"span\"><thead><tr><th>Complex</th></tr></thead><tbody><tr><td rowspan=\"2\">Span</td></tr><tr><td>X</td></tr><tr><td>Y</td></tr></tbody></table><table id=\"plain\"><tbody><tr><td>Not data</td></tr></tbody></table></main>",
    "test": "await wait();const cls='efem360-whatwg-table-filter-v1',box=by('first').previousElementSibling,input=box.querySelector('input'),reset=box.querySelector('button'),msg=box.querySelector('[role=\"status\"]');check(document.querySelectorAll('.'+cls).length===2,'only safe visible data tables');check(msg.textContent==='3/3','visible rows counted only');check(!by('alpha').classList.contains(cls+'-hidden'),'default unfiltered');input.value='ALPHA';input.dispatchEvent(new Event('input'));check(msg.textContent==='2/3','case insensitive count');check(getComputedStyle(by('beta')).display==='none'&&getComputedStyle(by('gamma')).display!=='none','native CSS row filtering');check(getComputedStyle(by('other')).display!=='none','other table untouched');check(by('prehidden').hidden,'preexisting hidden retained');input.value='missing';input.dispatchEvent(new Event('input'));check(msg.textContent==='0/3','no matches');reset.click();check(msg.textContent==='3/3'&&getComputedStyle(by('beta')).display!=='none'&&by('prehidden').hidden,'reset restores own effect');check(by('gamma').textContent==='Gamma alpha','row text preserved');"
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
    console.log('Official-doc utilities native Chrome controlled fixture '+passed+'/'+passed+' (synthetic DOM, mock clipboard API; no real accounts or userscript-manager session)');
  }catch(e){console.error(e.message);process.exitCode=1;}finally{server.close();}
});
