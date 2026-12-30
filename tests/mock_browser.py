from playwright.sync_api import sync_playwright
from staging.checkout import Handler,HTTPServer,secret
import threading
server=HTTPServer(('127.0.0.1',8765),Handler)
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as pw:
 browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 page=browser.new_page(viewport={'width':360,'height':800})
 page.goto('http://127.0.0.1:8765/')
 page.set_default_timeout(5000)
 page.click('#create')
 page.locator('output').filter(has_text='pending').wait_for()
 page.click('summary')
 page.fill('#amount','299000')
 page.fill('#reference','TEST-001')
 page.click('#confirm')
 page.locator('output').filter(has_text='ditolak').wait_for()
 page.fill('#token',secret)
 page.click('#confirm')
 page.locator('output').filter(has_text='enrolled').wait_for()
 page.fill('#token','')
 page.click('#read')
 page.locator('output').filter(has_text='enrolled').wait_for()
 assert page.evaluate('localStorage.length')==0
 print('mock QRIS creation, unauthorized denial, admin reconciliation, enrollment passed')
