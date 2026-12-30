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
  p.add_init_script("""localStorage.setItem('pct.playground.progress.v1',JSON.stringify({xp:250,total:25,correct:25,best:25,streak:25}))""")
  p.goto('http://127.0.0.1:%d/'%server.server_port)
  p.screenshot(path=f'evidence/{sys.argv[1]}-{w}.jpg',full_page=True,quality=72)
  print(w,errors,p.evaluate('document.body.scrollWidth'),flush=True)
  p.close()
