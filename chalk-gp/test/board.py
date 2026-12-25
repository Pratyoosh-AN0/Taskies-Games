# Draws on the board with a mouse and with a finger, and checks what the board says while drawing.
import time,math
from playwright.sync_api import sync_playwright
def loop(cx,cy,f,n=140): return [(cx+x,cy+y) for x,y in (f(i/n*6.2832) for i in range(n+1))]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); E=[]
    for name,vp,touch in [('d',{'width':1280,'height':720},False),('l',{'width':844,'height':390},True),('p',{'width':390,'height':844},True)]:
        c=b.new_context(viewport=vp,has_touch=touch,is_mobile=touch); c.add_init_script("localStorage.setItem('chalk.gfx','\"low\"')"); g=c.new_page(); g.on('pageerror',lambda e:E.append(name+': '+str(e)[:400])); g.goto('http://localhost:4490/#debug'); g.wait_for_selector('#m-draw',state='visible'); time.sleep(1); g.click('#m-draw'); time.sleep(.4)
        W,H=vp['width'],vp['height']; sx,sy=W*.36,H*.27
        def draw(pts,stop=1,shot=None):
            said=[]; k=int(len(pts)*stop); g.mouse.move(*pts[0]); g.mouse.down()
            for i,q in enumerate(pts[1:k]):
                g.mouse.move(*q); time.sleep(.012); t=g.inner_text('#note')
                if t and (not said or said[-1]!=t): said.append(t)
                if shot and i==int(k*.8): g.screenshot(path=f'/tmp/b_{name}_{shot}_live.png')
            g.mouse.up(); time.sleep(.2); 
            if shot: g.screenshot(path=f'/tmp/b_{name}_{shot}_morph.png')
            time.sleep(.6); said.append('=> '+g.inner_text('#note')); 
            if shot: g.screenshot(path=f'/tmp/b_{name}_{shot}_done.png')
            return said
        ok=lambda:g.evaluate('!!(__dbg.board.res&&__dbg.board.res.ok)')
        print(name,'eight',draw(loop(W/2,H/2,lambda t:(sx*math.sin(t+.6),sy*math.sin(2*t+1.2))),shot='eight'),ok()); g.click('#clear')
        print(name,'rose',draw(loop(W/2,H/2,lambda t:(sx*(.5*math.cos(t)+.5*math.cos(5*t)),sy*(.5*math.sin(t)+.5*math.sin(5*t))),260),shot='rose'),ok()); g.click('#clear')
        print(name,'dot',draw([(W/2+i,H/2) for i in range(6)])[-1])
        q=loop(W/2,H/2,lambda t:(sx*math.cos(t),sy*math.sin(t)*(1+.3*math.cos(3*t)))); print(name,'part',draw(q,.6,shot='part')[-1],'close button',g.is_visible('#close')); g.click('#close'); time.sleep(.8); print(name,'closed',ok(),g.inner_text('#note')); g.click('#undo'); print(name,'undo reopens',g.is_visible('#close')); n=g.evaluate('__dbg.board.raw.length')
        e=g.evaluate('__dbg.board.raw.at(-1)'); print(name,'carry on',draw([tuple(e)]+q[int(len(q)*.6):])[-2:],ok()); g.click('#flip'); time.sleep(.2); print(name,'flip',ok()); c.close()
    print('errors',E); b.close()
