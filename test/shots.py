import sys,time,json
from playwright.sync_api import sync_playwright
U='http://localhost:4455/'
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    errs=[]
    def mk(name,vp,touch=False,q=''):
        c=b.new_context(viewport=vp,has_touch=touch,is_mobile=touch); g=c.new_page(); g.on('console',lambda m:errs.append((name,m.text)) if m.type in('error','warning') else None); g.on('pageerror',lambda e:errs.append((name,str(e))))
        g.goto(U+'#debug'); g.fill('#name',name); return g
    a=mk('Pratyoosh',{'width':1280,'height':720}); a.evaluate("localStorage.setItem('chalk.gfx','\"high\"')"); a.reload(); a.fill('#name','Pratyoosh'); a.screenshot(path='/tmp/s1.png'); a.click('#joinform button'); a.wait_for_selector('#players li')
    m=mk('Aman',{'width':844,'height':390},True); m.screenshot(path='/tmp/s2.png'); m.click('#joinform button'); m.wait_for_selector('#players li')
    # draw a figure eight on the phone
    m.click('#drawbtn'); import math
    pts=[(420+300*math.sin(t/60*6.283),205+130*math.sin(2*t/60*6.283)) for t in range(0,60)]
    m.mouse.move(*pts[0]); m.mouse.down()
    for q in pts[1:]: m.mouse.move(*q)
    m.mouse.up(); time.sleep(.5); m.screenshot(path='/tmp/s3.png'); m.click('#pin .go'); time.sleep(.5)
    a.click('#wall li:first-child button'); time.sleep(.4); a.screenshot(path='/tmp/s4.png'); m.screenshot(path='/tmp/s5.png')
    a.click('#start'); a.wait_for_function('window.__dbg.G&&window.__dbg.G.goAt',timeout=60000)
    a.screenshot(path='/tmp/s6.png')
    a.wait_for_function('__dbg.net.now()>__dbg.G.goAt-2500',timeout=30000); a.screenshot(path='/tmp/s7.png'); m.screenshot(path='/tmp/s8.png')
    a.keyboard.down('ArrowUp'); a.wait_for_function('__dbg.net.now()>__dbg.G.goAt+6000',timeout=40000); a.screenshot(path='/tmp/s9.png'); m.screenshot(path='/tmp/s10.png')
    print(a.evaluate('({calls:__dbg.R3.info.render.calls,tris:__dbg.R3.info.render.triangles,fps:__dbg.perf.fps,tier:__dbg.perf.tier})'),m.evaluate('({calls:__dbg.R3.info.render.calls,tris:__dbg.R3.info.render.triangles,tier:__dbg.perf.tier})'))
    print(errs[:12]); b.close()
