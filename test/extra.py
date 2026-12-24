import time,re
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); E=[]
    def mk(n,q='',gfx='mid',vp={'width':1280,'height':720}):
        c=b.new_context(viewport=vp); c.add_init_script(f"localStorage.setItem('chalk.gfx','\"{gfx}\"');localStorage.setItem('chalk.taught','5')"); g=c.new_page(); g.on('pageerror',lambda e:E.append(n+': '+str(e)[:300])); g.goto('http://localhost:4490/'+q+'#debug'); g.fill('#name',n); return g
    a=mk('Asha'); a.click('#joinform button'); a.click('#openroom'); a.wait_for_selector('#start',state='visible'); time.sleep(.5); a.click('#wall li:nth-child(5) button'); a.click('#setupbtn'); a.click('#r-grid button:nth-child(1)'); a.click('#r-time button:nth-child(2)'); a.click('#r-laps button:nth-child(1)'); a.click('#setupclose'); time.sleep(.4); a.screenshot(path='/tmp/u_goat_d.png'); a.click('#start'); a.wait_for_function('__dbg.G&&__dbg.G.ready&&__dbg.G.goAt',timeout=60000)
    a.evaluate("()=>{const G=__dbg.G,t=G.t,d=[];let s=0;for(let k=0;k<400;k++){const i=Math.floor(s/t.ds)%t.n;const o=t.line[i];d.push(Math.round((t.x[i]-t.tz[i]*o)*10),Math.round((t.z[i]+t.tx[i]*o)*10),Math.round(Math.atan2(t.tx[i],t.tz[i])*100));s+=3.2}G.m.rec={ghost:d}}")
    a.keyboard.down('ArrowUp'); a.wait_for_function('__dbg.net.now()>__dbg.G.goAt+1400',timeout=60000); a.screenshot(path='/tmp/u_ghost_d.png'); print('ghost visible',a.evaluate('__dbg.G.f.gh?.visible'),'trace samples',a.evaluate('__dbg.G.lap.length/3'))
    a.wait_for_function("__dbg.G.goAt && __dbg.net.now()>__dbg.G.goAt+9000",timeout=90000); a.screenshot(path='/tmp/u_goat2_d.png')
    # finish by jumping near the line, to exercise record + ghost upload
    a.evaluate("()=>{const G=__dbg.G,t=G.t,c=G.mine;const i=t.n-30;c.i=i;c.x=t.x[i];c.z=t.z[i];c.yaw=Math.atan2(t.tx[i],t.tz[i]);c.vx=t.tx[i]*50;c.vz=t.tz[i]*50;c.pi=i*t.ds;c.prog=t.len-30*t.ds}"); time.sleep(4); print('after jump',a.evaluate('[__dbg.G.done,__dbg.G.beat,__dbg.G.lastTrace?.length]'))
    a.evaluate("document.querySelector('#endrace').click()"); a.wait_for_selector('#start',state='visible')
    link=a.evaluate("()=>{const w=[...document.querySelectorAll('#wall li')].length;return w}"); print('wall',link)
    # challenge link
    from subprocess import run
    c=run(['node','--input-type=module','-e',"globalThis.document={createElement:()=>({getContext:()=>({})})};globalThis.addEventListener=()=>{};const {toLink}=await import('/tmp/planx.mjs');console.log(toLink('http://x/',{name:'Dev Loop',env:'coast',flip:false,start:0.1,pts:Array.from({length:120},(_,i)=>[Math.round(500+400*Math.cos(i/120*6.283)),Math.round(300+200*Math.sin(i/120*6.283)*(1+.3*Math.sin(3*i/120*6.283)))])},{name:'Dev',ms:41234}))"],capture_output=True,text=True); u=c.stdout.strip(); print('link length',len(u),c.stderr[:200])
    d=mk('Bilal','?c='+u.split('?c=')[1]); time.sleep(2.5); d.screenshot(path='/tmp/u_dare_d.png'); d.click('#joinform button'); d.wait_for_selector('#start',state='visible',timeout=8000); time.sleep(1.2); print('dare lobby:',d.inner_text('#fname'),'|',d.inner_text('#fstats').replace('\n',' ')); d.screenshot(path='/tmp/u_dare2_d.png')
    j=mk('Riya','',vp={'width':390,'height':844}); time.sleep(3); j.screenshot(path='/tmp/u_join_p.png'); print(E); b.close()
