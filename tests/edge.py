from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
import threading
server=ThreadingHTTPServer(('127.0.0.1',0),SimpleHTTPRequestHandler)
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 p=browser.new_page(reduced_motion='reduce')
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.route('https://**',lambda route:route.abort())
 p.route('**/articles.json',lambda route:route.fulfill(json=[
  {'title':1,'date':[]},{'title':'Invalid','date':'2026-02-30'},
  {'title':'Fixture','date':'2026-01-01','category':'Research','body':'Text','pdf':'http://example.org/a.pdf'}]))
 p.add_init_script("localStorage.setItem('pct.playground.progress.v1','{')")
 p.goto('http://127.0.0.1:%d/'%server.server_port)
 p.get_by_text('Fixture',exact=True).first.wait_for(timeout=5000)
 assert not p.locator('a[href^="http:"]').count()
 assert not p.get_by_text('Invalid',exact=True).count()
 p.locator('details:has(#candle-lab) summary').press('Enter')
 p.locator('#candle-lab [data-role=choices] button').first.press('Enter')
 assert p.locator('#candle-lab [data-role=next]').evaluate('el=>el===document.activeElement')
 assert p.evaluate("localStorage.getItem('pct.playground.progress.v1')")=='{'
 assert p.locator('#rotate-art').is_visible()
 p.route('**/articles.json',lambda route:route.abort())
 p.reload()
 p.get_by_text('Publikasi belum tersedia atau gagal dimuat.').wait_for(timeout=5000)
 assert not errors,errors
 print('journal fixtures, focus, corrupt progress and pause visibility passed')
