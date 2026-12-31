'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),{spawn}=require('node:child_process');
const scripts={"rfc":"RFCEditor/Independent-Citation-Helper/Independent-Citation-Helper.user.js"};
const common="const checks=[]; const check=(v,name)=>{if(!v)throw Error(name);checks.push(name)}; const wait=()=>new Promise(resolve=>setTimeout(resolve,160)); const by=id=>document.getElementById(id); let lastScroll=null; Element.prototype.scrollIntoView=function(){lastScroll=this}; async function finish(test){try{await test();document.body.dataset.result='PASS';document.body.dataset.checks=String(checks.length);document.body.dataset.names=checks.join('|')}catch(e){document.body.dataset.result='FAIL';document.body.dataset.error=e.message}}";
const cases={"rfc":{"path":"/rfc/rfc1234.html","count":10,"html":"<title>RFC 1234: Fixture [Example]</title><main><h1>Fixture document</h1><p>Original text</p></main>","test":"const d=by('efem360-rfc-citation'),out=d.querySelector('textarea'),sel=d.querySelector('select');check(!!d,'control');check(!d.open,'default closed');check(out.value==='RFC 1234: Fixture [Example] — https://www.rfc-editor.org/rfc/rfc1234.html','plain canonical reference');check(out.readOnly,'readonly');check(d.querySelector('a').href==='https://www.rfc-editor.org/info/rfc1234/','official status link');d.open=true;sel.value='markdown';sel.dispatchEvent(new Event('change'));check(out.value.includes('\\\\[Example\\\\]'),'Markdown escaped');location.hash='section-2.1';window.dispatchEvent(new Event('hashchange'));check(out.value.endsWith('#section-2.1)'),'section citation');location.hash='unrelated';window.dispatchEvent(new Event('hashchange'));check(!out.value.includes('#unrelated'),'non-section omitted');d.querySelector('button').click();check(document.activeElement===out&&out.selectionEnd===out.value.length,'explicit selection');check(document.querySelector('main h1').textContent==='Fixture document','original preserved');"}};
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
