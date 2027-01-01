"""Isolated, logged-out Firefox with real Violentmonkey manager. No repository/store publishing."""
import hashlib, http.server, pathlib, sys, threading, time, urllib.parse, json
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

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
options=webdriver.FirefoxOptions()
options.add_argument("-headless")
options.page_load_strategy="eager"
options.set_preference("intl.accept_languages","en-US,en")
# A deterministic UUID in this new disposable Firefox profile lets WebDriver open the documented manager dashboard.
manager_uuid="8b179900-3f3a-4d9b-a5b0-cb2d49a70f28"
options.set_preference("extensions.webextensions.uuids",json.dumps({"{aecec67f-0d10-4fa7-b7c7-609a2db280cf}":manager_uuid}))
manager_origin="moz-extension://"+manager_uuid
# No account credentials, no existing profile, no certificate bypass.
driver=webdriver.Firefox(options=options)
driver.set_page_load_timeout(15)
checks=[]
def check(condition,label):
    if not condition: raise AssertionError(label)
    checks.append(label)
    print("PASS",label,flush=True)
def install(key):
    initial=driver.current_window_handle
    driver.switch_to.new_window("tab")
    driver.get(manager_origin+"/options/index.html")
    wait=WebDriverWait(driver,15)
    try:
        wait.until(lambda d: "Installed scripts" in d.find_element(By.TAG_NAME,"body").text)
        menu=driver.find_elements(By.XPATH,"//*[normalize-space()='Install from URL' and not(*)]")
        if not any(e.is_displayed() for e in menu):
            candidates=driver.find_elements(By.CSS_SELECTOR,"[title='New'],[aria-label='New'],[title='Add'],[aria-label='Add'],.btn-ghost")
            for candidate in candidates:
                if candidate.is_displayed() and candidate.is_enabled():
                    candidate.click()
                    if any(e.is_displayed() for e in driver.find_elements(By.XPATH,"//*[normalize-space()='Install from URL' and not(*)]")): break
        item=wait.until(lambda d: next((e for e in d.find_elements(By.XPATH,"//*[normalize-space()='Install from URL' and not(*)]") if e.is_displayed()),False))
        item.click()
        field=wait.until(lambda d: next((e for e in d.find_elements(By.CSS_SELECTOR,"input:not([type=hidden])") if e.is_displayed() and e.is_enabled() and e.find_element(By.XPATH,"..").is_displayed() and "search" not in (e.get_attribute("placeholder") or "").lower()),False))
        field.send_keys(f"http://127.0.0.1:{server.server_port}/{key}.user.js")
        field.send_keys("\ue007")
    except Exception:
        print("Dashboard diagnostic",driver.current_url,driver.title,driver.find_element(By.TAG_NAME,"body").text[:600],flush=True)
        print("Visible controls",driver.execute_script("return Array.from(document.querySelectorAll('button,[role=button],a,input,.btn-ghost')).filter(e=>e.offsetWidth && e.offsetHeight).slice(0,40).map(e=>({text:e.innerText,title:e.title,aria:e.getAttribute('aria-label'),cls:e.className,placeholder:e.placeholder}))"),flush=True)
        raise
    def find_installer(_):
        for window in driver.window_handles:
            try:
                driver.switch_to.window(window)
                url=driver.current_url
                if not url.startswith("moz-extension://") or "/confirm/" not in url: continue
                for button in driver.find_elements(By.CSS_SELECTOR,"button"):
                    if button.is_displayed() and button.is_enabled() and button.text.strip() in ("Install","Reinstall"):
                        return (window, button, url)
            except Exception: pass
        return False
    try:
        window,button,url=WebDriverWait(driver,25,poll_frequency=.5).until(find_installer)
    except Exception:
        for handle in driver.window_handles:
            try:
                driver.switch_to.window(handle)
                print("Installer diagnostic",driver.current_url,driver.title,driver.find_element(By.TAG_NAME,"body").text[:500],flush=True)
            except Exception as exc: print("Installer diagnostic unavailable",type(exc).__name__,flush=True)
        raise
    check(url.startswith("moz-extension://") and "/confirm/" in url,key+" native manager installer")
    origin=url.split("/confirm/")[0]
    button.click()
    def installed(_):
        if window not in driver.window_handles: return True
        driver.switch_to.window(window)
        return "Script installed." in driver.find_element(By.TAG_NAME,"body").text or len(driver.find_elements(By.XPATH,"//button[normalize-space()='Install' or normalize-space()='Reinstall']"))==0
    WebDriverWait(driver,20).until(installed)
    check(True,key+" manager install confirmation")
    driver.switch_to.window(initial)
    return origin

def page(url):
    driver.switch_to.new_window("tab")
    driver.get(url)
    assert driver.current_url.startswith(url.split("/")[0]+"//"+url.split("/")[2]), "Unexpected navigation"
    return WebDriverWait(driver,20)
try:
    addon_id=driver.install_addon(str(pathlib.Path(sys.argv[1]).resolve()),temporary=True)
    print("Actual Firefox",driver.capabilities.get("browserVersion"),"addon",addon_id,"official Violentmonkey 2.50.0",flush=True)
    check(bool(addon_id),"real Firefox native extension install")
    time.sleep(4) # permit native manager background initialization
    print("Initial tabs",driver.window_handles,flush=True)
    origin=None
    for key in CODE: origin=install(key)
    driver.switch_to.new_window("tab")
    driver.get(origin+"/options/index.html")
    WebDriverWait(driver,25).until(lambda d: all(any(x in d.find_element(By.TAG_NAME,"body").text for x in variants) for variants in [("efem360 GitHub Public Markdown Heading Navigator","efem360 GitHub Herkese Açık Markdown Başlık Gezgini"),("efem360 MDN Code Block Wrap Toggle","efem360 MDN Kod Satırı Kaydırma Anahtarı"),("efem360 Wikipedia Citation Navigator","efem360 Wikipedia Kaynakça Atıf Gezgini")]))
    check(True,"all three scripts visible in actual manager dashboard")
    # Logged-out real public pages only. Test local DOM and local interactions.
    outcomes=[]
    def run(label,fn):
        try:
            fn(); outcomes.append((label,"PASS"))
        except Exception as exc:
            print("FAIL",label,type(exc).__name__,str(exc)[:350],flush=True)
            outcomes.append((label,"FAIL"))
    def outline():
        wait=page("https://github.com/efem360/Tampermonkey-Scripts/blob/main/README.md")
        ui=wait.until(EC.presence_of_element_located((By.ID,"efem360-public-markdown-outline-v1")))
        check(ui.is_displayed(),"GitHub public README native injected outline")
        buttons=ui.find_elements(By.CSS_SELECTOR,"button")
        check(len(buttons)>0,"GitHub outline contains real headings")
        ui.find_element(By.CSS_SELECTOR,"summary").click()
        check(driver.execute_script("return arguments[0].open",ui),"GitHub outline opens locally")
    def mdn():
        wait=page("https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map")
        button=wait.until(EC.element_to_be_clickable((By.CSS_SELECTOR,".efem360-mdn-code-wrap-control-v1")))
        pre=driver.execute_script("return arguments[0].nextElementSibling",button)
        text=pre.text
        button.click()
        check(button.get_attribute("aria-pressed")=="true","MDN actual native manager toggle on")
        check("efem360-mdn-code-wrap-on-v1" in pre.get_attribute("class"),"MDN live code wrap class")
        check(pre.text==text,"MDN source text unchanged")
        button.click()
        check(button.get_attribute("aria-pressed")=="false","MDN toggle restored")
    def wiki():
        wait=page("https://en.wikipedia.org/wiki/JavaScript")
        nav=wait.until(EC.presence_of_element_located((By.ID,"efem360-wikipedia-citation-nav-v1")))
        status=nav.find_element(By.CSS_SELECTOR,"[role='status']")
        check(status.text.startswith("Citations: "),"Wikipedia actual visible citation count")
        nav.find_element(By.XPATH,".//button[normalize-space()='Next citation']").click()
        check(status.text.startswith("Citation: 1/"),"Wikipedia navigate to first visible citation locally")
        check(driver.execute_script("return document.activeElement.closest('sup.reference')!==null"),"Wikipedia citation focus")
    run("GitHub public page",outline)
    run("MDN public documentation",mdn)
    run("Wikipedia public article",wiki)
    print("RESULT",outcomes,"checks",len(checks),flush=True)
    assert all(x[1]=="PASS" for x in outcomes), "Not all live public page tests passed; no bypass attempted"
finally:
    driver.quit()
    server.shutdown()
