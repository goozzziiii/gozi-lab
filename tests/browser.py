from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
import threading,sys,json
server=ThreadingHTTPServer(('127.0.0.1',0),SimpleHTTPRequestHandler)
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for w in [1440,768,390,360]:
  p=b.new_page(viewport=dict(width=w,height=850),reduced_motion='reduce')
  errors=[]
  p.on('pageerror',lambda e: errors.append(str(e)))
  p.route('https://**',lambda route:route.abort())
  p.add_init_script("""if(!localStorage.getItem("pct.playground.progress.v1"))localStorage.setItem('pct.playground.progress.v1',JSON.stringify({xp:250,total:25,correct:25,best:25,streak:25}))""")
  p.goto('http://127.0.0.1:%d/'%server.server_port)
  print(p.evaluate("performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd"),flush=True)
  p.screenshot(path=f'evidence/{sys.argv[1]}-{w}.jpg',full_page=True,quality=72)
  print(w,errors,p.evaluate('document.body.scrollWidth'),flush=True)
  assert not errors and p.evaluate("document.body.scrollWidth")<=w
  if sys.argv[1]=='before':
   p.close()
   continue
  assert p.locator("#playground article").count()==3
  for lab in ["candle","structure","challenge"]:
   p.locator("details:has(#"+lab+"-lab) summary").click(timeout=2500)
   p.locator("#"+lab+"-lab [data-role=choices] button").first.click(timeout=2500)
  p.wait_for_function("JSON.parse(localStorage.getItem('pct.playground.progress.v1')).total===28",timeout=3000)
  p.get_by_role("button",name="Stock Split",exact=True).click(timeout=3500)
  assert p.locator("#calculator-list button").count()==8
  p.set_default_timeout(3500)
  for name,val in [('q','105'),('p','1200'),('a','2'),('b','3')]:
   p.locator('#actions input[name='+name+']').fill(val)
  p.locator('#actions button').press('Enter')
  assert '800' in p.locator('#actions output').inner_text()
  assert p.evaluate('document.body.scrollWidth')<=w
  p.locator('details:has(#lab-rr) summary').press('Enter')
  for stop,target in [(90,120),(110,80)]:
   for name,val in [('entry',100),('stop',stop),('target',target)]:
    p.locator('#lab-rr input[name='+name+']').fill(str(val))
   p.locator('#lab-rr button').press('Enter')
   assert '2.00' in p.locator('#lab-rr output').inner_text()
   p.locator('#lab-rr input[name=entry]').fill('101')
   assert not p.locator('#lab-rr output').inner_text()
  p.reload(timeout=30000)
  saved=p.evaluate("JSON.parse(localStorage.getItem('pct.playground.progress.v1'))")
  assert saved['best']>=25 and saved['xp']>=250 and sum(m['total'] for m in saved['modules'].values())==3
  assert not errors,errors
  p.close()
