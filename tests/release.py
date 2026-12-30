"""Run from repository root. No live requests or personal data."""
import threading
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright

server=ThreadingHTTPServer(('127.0.0.1',0),SimpleHTTPRequestHandler)
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    p=browser.new_page(reduced_motion='reduce',has_touch=True)
    p.route('https://**',lambda route:route.abort())
    errors=[]
    p.on('pageerror',lambda error:errors.append(str(error)))
    p.add_init_script("""if(!localStorage.getItem('pct.playground.progress.v1')){
      localStorage.setItem('pct.playground.progress.v1',JSON.stringify({xp:250,total:25,correct:25,best:25,streak:25}))
      const empty={total:0,correct:0,xp:0}
      localStorage.setItem('pct.playground.modules.v1',JSON.stringify({candle:empty,structure:empty,challenge:{total:10,correct:10,xp:100}}))
    }""")
    p.goto('http://127.0.0.1:%d/'%server.server_port)
    p.set_default_timeout(8000)
    p.evaluate('document.fonts.ready')
    assert p.evaluate("""[...document.fonts].some(f=>f.family.includes('Lavishly Yours')&&f.status==='loaded')""")
    assert p.locator('.course-price').all_text_contents()==['Rp 299.000','Rp 399.000','Rp 599.000']
    assert p.locator('.course-closed').count()==3
    for w in [320,360,390,768,851,1024,1440]:
        p.set_viewport_size(dict(width=w,height=900))
        p.wait_for_timeout(200)
        assert p.evaluate('document.documentElement.scrollWidth')<=w
        signature=p.locator('.headline-think em').bounding_box()
        assert signature['x']>=0 and signature['x']+signature['width']<=w
        for selector,prop in [('.course-card','offsetHeight'),('.course-card','offsetWidth'),('.course-price','offsetTop'),('.course-details','offsetTop'),('.course-closed','offsetTop')]:
            values=p.locator(selector).evaluate_all('els=>els.map(el=>el.'+prop+')')
            assert len(values)==3 and max(values)-min(values)<=1,(w,selector,values)
        assert p.locator('.corporate').bounding_box()['width']>=p.locator('#quantitative .lab-grid').bounding_box()['width']-1
        if w<=850:
            assert p.locator('#courses').evaluate("el=>getComputedStyle(el).scrollSnapType==='x mandatory' && el.scrollWidth>el.clientWidth")
        print('geometry',w,flush=True)
    p.locator('.course-title button').nth(1).press('Enter')
    assert p.locator('.course-card.selected .course-price').inner_text()=='Rp 399.000'
    assert p.locator('.course-card').nth(1).bounding_box()['y']<p.locator('.course-card').first.bounding_box()['y']
    p.set_viewport_size(dict(width=390,height=844))
    p.locator('#courses').evaluate('el=>el.scrollLeft=el.scrollWidth')
    p.wait_for_function("document.querySelectorAll('.course-card')[2].classList.contains('selected')")
    p.locator('.course-details summary').last.tap()
    assert p.locator('.course-details[open] .course-week').count()>0
    for button in p.locator('#calculator-list button').all():
        button.tap()
        assert p.locator('#actions h4').inner_text()==button.inner_text()
        assert p.evaluate('document.documentElement.scrollWidth')<=390
    p.locator('details:has(#challenge-lab) summary').tap()
    quiz=p.locator('#challenge-lab')
    assert not quiz.locator('svg').count()
    assert quiz.locator('option').all_text_contents()==['Beginner','Intermediate','Advanced']
    for level in ['basic','intermediate','advanced']:
        quiz.locator('select').select_option(level)
        questions=set()
        for i in range(6):
            options=quiz.locator('[data-role=choices] button')
            assert options.count()==3
            questions.add(quiz.locator('[data-role=question]').inner_text())
            options.first.press('Enter')
            assert options.first.is_disabled()
            assert len(quiz.locator('[data-role=feedback]').inner_text())>40
            assert p.evaluate('document.documentElement.scrollWidth')<=390
            if i<5:quiz.locator('[data-role=next]').press('Enter')
        assert len(questions)==6
    p.wait_for_function("JSON.parse(localStorage.getItem('pct.playground.progress.v1')).total===43")
    p.reload(timeout=30000)
    history=p.evaluate("JSON.parse(localStorage.getItem('pct.playground.progress.v1'))")
    assert history['modules']['challenge']['total']==28
    assert history['xp']==history['modules']['challenge']['xp']+150 and history['best']>=25
    assert not errors,errors
    print('selection, snapping, calculator access, all quiz questions and legacy progression passed')
