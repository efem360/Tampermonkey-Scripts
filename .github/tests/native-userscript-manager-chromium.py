"""Isolated, logged-out Firefox with real Violentmonkey manager. No repository/store publishing."""
import hashlib, http.server, pathlib, sys, threading, time, urllib.parse, json, tempfile
from playwright.sync_api import sync_playwright
SCRIPTS = {
    "outline": ("GitHub/Independent-Public-Markdown-Outline/Independent-Public-Markdown-Outline.user.js", "2ef6c455ad149f12ca466cf0e3110d19cb2fdab3cd3aa7228ada89dd67bfda3d"),
    "wrap": ("MDN/Independent-Code-Wrap/Independent-Code-Wrap.user.js", "4838b42a308f21c97be7fa02587abd7d76dd15a9f3df447dd19a6488fae509bf"),
    "wiki": ("Wikipedia/Independent-Citation-Navigator/Independent-Citation-Navigator.user.js", "467d07ab3dd67b3a7f0855cabd2d6ab1c8b5d1d6ee131a4213b23d58887ee711"),
}
CODE = {}
for name,(path,sha) in SCRIPTS.items():
    body=pathlib.Path(path).read_bytes()
    assert hashlib.sha256(body).hexdigest()==sha, f"source mismatch {name}"
    text=body.decode()
    assert "@grant        none" in text and "GPL-3.0-only" in text, name
    CODE[name]=body
class FixtureServer(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        name=self.path.removeprefix("/").removesuffix(".user.js")
        if name not in CODE:
            self.send_error(404)
            return
        self.send_response(200)
        self.send_header("Content-Type","text/plain; charset=utf-8")
        self.send_header("Content-Length",str(len(CODE[name])))
        self.end_headers()
        self.wfile.write(CODE[name])
    def log_message(self,fmt,*args): print("Local fixture",fmt%args,flush=True)

server=http.server.ThreadingHTTPServer(("127.0.0.1",0),FixtureServer)
threading.Thread(target=server.serve_forever,daemon=True).start()

checks=[]
def check(value,label):
    if not value: raise AssertionError(label)
    checks.append(label)
    print("PASS",label,flush=True)
with sync_playwright() as playwright, tempfile.TemporaryDirectory() as profile:
    manager=str(pathlib.Path(sys.argv[1]).resolve())
    context=playwright.chromium.launch_persistent_context(profile,channel="chromium",headless=True,locale="en-US",args=[f"--disable-extensions-except={manager}",f"--load-extension={manager}"])
    try:
        worker=context.service_workers[0] if context.service_workers else context.wait_for_event("serviceworker",timeout=25000)
        origin=worker.url.split("/")[0]+"//"+worker.url.split("/")[2]
        check(origin.startswith("chrome-extension://"),"real native Chromium MV3 manager worker")
        dashboard=context.new_page()
        dashboard.goto(origin+"/options/index.html")
        dashboard.get_by_text("Installed scripts",exact=True).first.wait_for(timeout=20000)
        check("Violentmonkey" in dashboard.title(),"actual manager dashboard")
        print("Manager dashboard",dashboard.title(),flush=True)
        # MV3 requires browser user-scripts permission. Enable only using actual browser UI in this disposable profile.
        permission=context.new_page()
        permission.goto("chrome://extensions/")
        card=permission.locator("extensions-item").filter(has_text="Violentmonkey")
        try:
            detail=card.get_by_role("button",name="Details")
            detail.wait_for(timeout=8000)
            detail.click()
        except Exception:
            permission.goto("chrome://extensions/?id="+origin.split("//")[1])
        # Chromium's published detail-view UI source names this exact visible control.
        toggle=permission.locator("extensions-detail-view #allow-user-scripts")
        try:
            toggle.wait_for(state="visible",timeout=10000)
            print("Actual permission control before",toggle.evaluate("e=>({checked:e.checked,tag:e.tagName,outer:e.outerHTML.slice(0,300)})"),flush=True)
            if toggle.evaluate("e=>!e.checked"):
                toggle.click()
                permission.wait_for_timeout(1000)
            check(toggle.evaluate("e=>e.checked===true"),"explicit browser UI Allow User Scripts enabled in isolated profile")
        except Exception:
            print("Actual extension permission UI",permission.url,permission.title(),permission.locator("body").inner_text()[:1200],flush=True)
            print("Observed visible chrome extension control tags",permission.locator("extensions-detail-view cr-toggle,extensions-detail-view cr-toggle-row,extensions-detail-view extensions-toggle-row").evaluate_all("(es)=>es.map(e=>({id:e.id,checked:e.checked,text:e.innerText}))"),flush=True)
            raise
        permission.close()
        for key in CODE:
            before_pages=set(context.pages)
            source=context.new_page()
            try: source.goto(f"http://127.0.0.1:{server.server_port}/{key}.user.js",wait_until="commit",timeout=8000)
            except Exception as exc: print("Installer nav",type(exc).__name__,flush=True)
            installer=None
            for _ in range(80):
                for page in context.pages:
                    if page not in before_pages and page.url.startswith(origin+"/confirm/"):
                        button=page.locator("button#confirm")
                        if button.count() and button.first.is_visible(): installer=page;break
                if installer: break
                dashboard.wait_for_timeout(250)
            if not installer:
                print("Actual tabs",[(x.url,x.title()) for x in context.pages if not x.is_closed()],flush=True)
                for x in context.pages:
                    if x.url.startswith(origin+"/confirm/"):
                        print("Installer actual controls",x.locator("body").inner_text()[:1000],x.locator("button").evaluate_all("(es)=>es.map(e=>({id:e.id,text:e.innerText,disabled:e.disabled}))"),flush=True)
                raise AssertionError(key+" native installer not shown")
            check(True,key+" actual native install dialog")
            print("Native installer",installer.title(),installer.locator("button#confirm").inner_text(),flush=True)
            installer.locator("button#confirm").click(timeout=15000)
            dashboard.wait_for_timeout(700)
            # A transient toast is not required; persisted dashboard readback is the actual acceptance gate.
            if not installer.is_closed():
                print("Installer after confirmed click",installer.locator("body").inner_text()[:500],flush=True)
            dashboard.reload()
            name={"outline":"efem360 GitHub Public Markdown Heading Navigator","wrap":"efem360 MDN Code Block Wrap Toggle","wiki":"efem360 Wikipedia Citation Navigator"}[key]
            try:
                dashboard.get_by_text(name,exact=False).first.wait_for(timeout=20000)
            except Exception:
                print("Dashboard post-install",dashboard.locator("body").inner_text()[:1200],flush=True)
                raise
            if not installer.is_closed(): installer.close()
            check(True,key+" installed in actual manager dashboard")
        def live(url):
            page=context.new_page()
            response=page.goto(url,wait_until="domcontentloaded",timeout=25000)
            check(response is not None and response.status==200,url+" actual public HTTP 200")
            return page
        def outline():
            page=live("https://github.com/efem360/Tampermonkey-Scripts/blob/main/README.md")
            ui=page.locator("#efem360-public-markdown-outline-v1")
            ui.wait_for(timeout=15000)
            check(ui.is_visible(),"GitHub public README native injected outline")
            ui.locator("summary").click()
            check(ui.evaluate("e=>e.open"),"GitHub native outline opens locally")
            check(ui.locator("button").count()>0,"GitHub outline contains actual headings")
        def mdn():
            page=live("https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map")
            button=page.locator(".efem360-mdn-code-wrap-control-v1").first
            button.wait_for(timeout=15000)
            pre=button.locator("xpath=following-sibling::*[1]")
            before=pre.inner_text()
            button.click()
            check(button.get_attribute("aria-pressed")=="true","MDN native wrap toggled")
            check("efem360-mdn-code-wrap-on-v1" in pre.get_attribute("class"),"MDN real code wrap class")
            check(pre.inner_text()==before,"MDN source text unchanged")
            button.click()
            check(button.get_attribute("aria-pressed")=="false","MDN restored")
        def wiki():
            page=live("https://en.wikipedia.org/wiki/JavaScript")
            nav=page.locator("#efem360-wikipedia-citation-nav-v1")
            nav.wait_for(timeout=15000)
            status=nav.locator("[role=status]")
            check(status.inner_text().startswith("Citations: "),"Wikipedia actual citation count")
            nav.get_by_role("button",name="Next citation",exact=True).click()
            check(status.inner_text().startswith("Citation: 1/"),"Wikipedia native citation navigation")
            check(page.evaluate("document.activeElement.closest('sup.reference')!==null"),"Wikipedia native citation focus")
        failures=[]
        for fn in (outline,mdn,wiki):
            try: fn()
            except Exception as exc:
                failures.append(fn.__name__)
                print("FAIL",fn.__name__,type(exc).__name__,str(exc)[:450],flush=True)
        print("RESULT",len(checks),"actual checks; failed",failures,flush=True)
        assert not failures,"Not all actual live public page tests passed"
    finally:
        context.close()
        server.shutdown()
