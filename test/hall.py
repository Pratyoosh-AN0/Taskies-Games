import time
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); E=[]
    def mk(n,vp,t):
        c=b.new_context(viewport=vp,has_touch=t,is_mobile=t); c.add_init_script("localStorage.setItem('chalk.gfx','\"low\"')"); g=c.new_page(); g.on('pageerror',lambda e:E.append(n+str(e))); g.goto('http://localhost:4490/#debug'); g.fill('#name',n); g.click('#joinform button'); g.wait_for_selector('#openroom',state='visible'); return g
    a=mk('Pratyoosh',{'width':1100,'height':620},False); m=mk('Aman',{'width':844,'height':390},True); t=mk('Riya',{'width':390,'height':844},True); r=mk('Kabir',{'width':900,'height':600},False); r.click('#openroom'); time.sleep(.8)
    a.click("#people2 li:has-text('Aman') button"); m.wait_for_selector('.ask'); time.sleep(.5); m.screenshot(path='/tmp/h1.png'); a.screenshot(path='/tmp/h2.png'); t.screenshot(path='/tmp/h3.png'); m.click('.ask .go'); a.wait_for_selector('#start',state='visible'); time.sleep(.6); a.screenshot(path='/tmp/h4.png')
    a.click('#start'); a.wait_for_function('__dbg.G&&__dbg.G.goAt',timeout=60000); m.wait_for_function('__dbg.G&&__dbg.G.ready',timeout=60000); print('cars',a.evaluate('__dbg.G.cars.length')); a.evaluate("document.querySelector('#endrace').click()"); a.wait_for_selector('#start',state='visible'); a.click('#tohall'); a.wait_for_selector('#openroom',state='visible'); time.sleep(.6); print('back in hall; errors',E); b.close()
