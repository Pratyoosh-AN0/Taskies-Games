import time,sys
from playwright.sync_api import sync_playwright
import math
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']); E=[]
    def mk(n,vp,t,col,q=''):
        c=b.new_context(viewport=vp,has_touch=t,is_mobile=t); c.add_init_script(f"localStorage.setItem('chalk.gfx','\"low\"');localStorage.setItem('chalk.color','{col}')"); g=c.new_page(); g.on('pageerror',lambda e:E.append(n+': '+str(e)[:300])); g.on('console',lambda m:E.append(n+' '+m.text[:200]) if m.type=='error' else None); g.goto('http://localhost:4490/'+q+'#debug'); g.fill('#name',n); return g
    P=[mk('Pratyoosh',{'width':1280,'height':720},False,0),mk('Aman',{'width':844,'height':390},True,1),mk('Riya',{'width':390,'height':844},True,4)]; N='dlp'
    shot=lambda s:[g.screenshot(path=f'/tmp/u_{s}_{k}.png') for g,k in zip(P,N)]
    time.sleep(4); shot('join')
    for g in P: g.click('#joinform button'); g.wait_for_selector('#openroom',state='visible')
    time.sleep(1); P[1].click("#people2 li:has-text('Riya') button"); time.sleep(.6); shot('hall'); P[2].click('.ask .go'); P[1].wait_for_selector('#start',state='visible'); time.sleep(.5); P[0].click('#rooms li button'); time.sleep(.5)
    P[1].click('#setupbtn'); P[1].click('#r-grid button:nth-child(4)'); P[1].click('#r-laps button:nth-child(1)'); time.sleep(.3); P[1].screenshot(path='/tmp/u_setup_l.png'); P[1].click('#setupclose')
    a=P[0]; a.click('#drawbtn'); time.sleep(.3); a.screenshot(path='/tmp/u_coach_d.png'); q=[(640+380*(1+.22*math.sin(3*t))*math.cos(t),350+190*(1+.2*math.sin(3*t))*math.sin(t)) for t in [i/70*6.283 for i in range(71)]]
    a.mouse.move(*q[0]); a.mouse.down(); [a.mouse.move(*z) for z in q[1:40]]; a.mouse.up(); time.sleep(.3); a.screenshot(path='/tmp/u_open_d.png'); a.mouse.move(*q[39]); a.mouse.down(); [a.mouse.move(*z) for z in q[40:]]; a.mouse.up(); time.sleep(.4); a.click('#envs button:nth-child(3)'); a.screenshot(path='/tmp/u_draw_d.png'); a.click('#pin .go'); time.sleep(.9)
    shot('lobby'); P[1].click('#start'); time.sleep(.5); a.screenshot(path='/tmp/u_load_d.png'); [g.wait_for_function('__dbg.G&&__dbg.G.ready&&__dbg.G.goAt',timeout=90000) for g in P]; a.wait_for_function('__dbg.net.now()>__dbg.G.goAt-1500',timeout=60000); a.screenshot(path='/tmp/u_grid_d.png'); a.keyboard.down('ArrowUp'); a.wait_for_function('__dbg.net.now()>__dbg.G.goAt+7000',timeout=60000); shot('race'); a.keyboard.press('Escape'); time.sleep(.6); a.screenshot(path='/tmp/u_pause_d.png'); a.click('#resume')
    a.wait_for_selector('#results:not([hidden])',timeout=200000); time.sleep(.6); shot('res'); a.click('#tabs button:nth-child(3)'); time.sleep(.2); a.screenshot(path='/tmp/u_pos_d.png'); a.click('#tabs button:nth-child(2)'); a.screenshot(path='/tmp/u_laps_d.png'); a.click('#share'); time.sleep(.3); a.screenshot(path='/tmp/u_share_d.png'); a.click('#copylink'); time.sleep(.3)
    print('errors',E); b.close()
