import time,sys
from playwright.sync_api import sync_playwright
U='http://localhost:4455/#debug'
A=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
with sync_playwright() as p:
    b=p.chromium.launch(args=A); errs=[]
    def mk(name,vp,touch,gfx):
        c=b.new_context(viewport=vp,has_touch=touch,is_mobile=touch); c.add_init_script(f"localStorage.setItem('chalk.gfx','\"{gfx}\"')"); g=c.new_page(); g.on('pageerror',lambda e:errs.append(str(e))); g.goto(U); g.fill('#name',name); g.click('#joinform button'); g.wait_for_selector('#players li'); return g
    a=mk('Pratyoosh',{'width':1280,'height':720},False,'high')
    ph=mk('Portrait',{'width':390,'height':844},True,'low'); ph.screenshot(path='/tmp/p1.png'); ph.click('#mine'); ph.screenshot(path='/tmp/p2.png'); ph.click('#optclose')
    ph.click('#drawbtn'); time.sleep(.2); ph.mouse.move(100,300); ph.mouse.down()
    for q in [(300,310),(310,330),(100,320),(90,310)]: ph.mouse.move(*q,steps=8)
    ph.mouse.up(); time.sleep(.3); ph.screenshot(path='/tmp/p3.png'); ph.click('#drawback')
    n=0
    for tm,trk,spots in [('sunset','p2',['bridge']),('dusk','p4',['corner'])]:
        a.select_option('#time',tm); a.select_option('#laps','1'); a.evaluate(f"__dbg.net.send({{t:'vote',id:'{trk}'}})"); time.sleep(.3); a.click('#start'); a.wait_for_function('__dbg.G&&__dbg.G.goAt',timeout=90000); a.wait_for_function('__dbg.net.now()>__dbg.G.goAt+1500',timeout=60000)
        for s in spots:
            a.evaluate("""(s)=>{const G=__dbg.G,t=G.t,c=G.mine;let i=0;if(s=='bridge'){i=t.h.indexOf(Math.max(...t.h))}else if(s=='under'){const k=t.h.indexOf(Math.max(...t.h));let m=1e9;for(let j=0;j<t.n;j++){const d=(t.x[j]-t.x[k])**2+(t.z[j]-t.z[k])**2;if(t.h[j]<1&&d<m){m=d;i=j}}}else{let m=1e9;const from=s=='corner'?100:400;for(let j=from;j<from+250;j++)if(t.v[j%t.n]<m){m=t.v[j%t.n];i=j%t.n}} i=(i-(s=='bridge'?14:14)+t.n)%t.n;c.i=i;c.x=t.x[i]-t.tz[i]*t.line[i];c.z=t.z[i]+t.tx[i]*t.line[i];c.yaw=Math.atan2(t.tx[i],t.tz[i]);c.vx=t.tx[i]*20;c.vz=t.tz[i]*20;c.y=t.h[i];G.camYaw=null;G.camY=null}""",s); a.wait_for_timeout(700); n+=1; a.screenshot(path=f'/tmp/l{n}.png')
        if tm=='sunset': ph.wait_for_timeout(300); ph.screenshot(path='/tmp/p4.png'); a.evaluate("document.querySelector('#endrace').click()"); a.wait_for_selector('#start',state='visible')
    a.wait_for_selector('#results:not([hidden])',timeout=150000); time.sleep(.5); a.screenshot(path='/tmp/r1.png'); ph.screenshot(path='/tmp/p5.png'); print(errs); b.close()
