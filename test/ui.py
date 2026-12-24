import time
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']); E=[]
    def mk(n,vp,t,col):
        c=b.new_context(viewport=vp,has_touch=t,is_mobile=t); c.add_init_script(f"localStorage.setItem('chalk.gfx','\"low\"');localStorage.setItem('chalk.color','{col}')"); g=c.new_page(); g.on('pageerror',lambda e:E.append(n+': '+str(e))); g.goto('http://localhost:4490/#debug'); g.fill('#name',n); return g
    P=[mk('Pratyoosh',{'width':1280,'height':720},False,0),mk('Aman',{'width':844,'height':390},True,1),mk('Riya',{'width':390,'height':844},True,4)]
    N='dlp'; shot=lambda s:[g.screenshot(path=f'/tmp/u_{s}_{k}.png') for g,k in zip(P,N)]
    time.sleep(4); shot('join')
    for g in P: g.click('#joinform button'); g.wait_for_selector('#openroom',state='visible')
    time.sleep(1); P[1].click('#openroom'); time.sleep(.3); P[1].click('#tohall'); time.sleep(.8); P[1].click("#people2 li:has-text('Riya') button"); time.sleep(.6); shot('hall'); P[2].click('.ask .go'); P[1].wait_for_selector('#start',state='visible'); P[1].click('#tohall') if False else None
    P[1].click('#grid'); time.sleep(.2); P[1].click('#grid'); P[1].click('#laps'); P[1].click('#laps'); P[1].click('#laps'); time.sleep(.6); P[0].click('#rooms li button'); time.sleep(.6); P[0].click('#wall li:nth-child(2) button'); P[2].click('#wall li:nth-child(4) button'); time.sleep(.9); shot('lobby')
    P[0].click('#mine'); time.sleep(.3); P[1].click('#helpbtn'); time.sleep(.2); shot('sign'); P[0].click('#optclose'); P[1].click('#helpclose')
    P[0].click('#drawbtn'); time.sleep(.3); P[0].screenshot(path='/tmp/u_draw_d.png'); P[0].click('#drawback')
    P[1].click('#start'); [g.wait_for_function('__dbg.G&&__dbg.G.ready&&__dbg.G.goAt',timeout=90000) for g in P]; P[0].wait_for_function('__dbg.net.now()>__dbg.G.goAt-1200',timeout=60000); P[0].screenshot(path='/tmp/u_grid_d.png'); P[0].keyboard.down('ArrowUp'); P[0].wait_for_function('__dbg.net.now()>__dbg.G.goAt+7000',timeout=60000); shot('race')
    print('laps',P[1].evaluate('__dbg.G.m.laps'),'cars',P[1].evaluate('__dbg.G.cars.length')); print(E); b.close()
