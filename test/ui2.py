import time
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']); E=[]; P=[]
    for n,vp,t in (('Pratyoosh',{'width':1280,'height':720},False),('Aman',{'width':844,'height':390},True),('Riya',{'width':390,'height':844},True)):
        c=b.new_context(viewport=vp,has_touch=t,is_mobile=t); c.add_init_script("localStorage.setItem('chalk.gfx','\"low\"')"); g=c.new_page(); g.on('pageerror',lambda e:E.append(str(e))); g.goto('http://localhost:4490/#debug'); g.fill('#name',n); P.append(g)
    time.sleep(3.5); [g.screenshot(path=f'/tmp/v_join_{k}.png') for g,k in zip(P,'dlp')]
    a=P[0]; [ (g.click('#joinform button'),g.wait_for_selector('#openroom',state='visible')) for g in P]; time.sleep(1); [g.screenshot(path=f'/tmp/v_hall_{k}.png') for g,k in zip(P,'dlp')]
    lvl="""async()=>{const q=__dbg.snd.probe();if(!q.ready)return q;const n=q.A.createAnalyser();n.fftSize=32768;q.bus.connect(n);await new Promise(r=>setTimeout(r,1500));const d=new Float32Array(32768);n.getFloatTimeDomainData(d);q.bus.disconnect(n);const p=__dbg.snd.probe();return [p.mode,p.state,'calm',+p.calm.toFixed(2),'drive',+p.drive.toFixed(2),'rate',+p.rate.toFixed(3),'rms',+Math.sqrt(d.reduce((s,v)=>s+v*v,0)/d.length).toFixed(3),'dur',+p.length.toFixed(2)].join(' ')}"""
    a.wait_for_function('__dbg.snd.probe().ready',timeout=20000); print('menu  ',a.evaluate(lvl))
    a.click('#openroom'); a.wait_for_selector('#start',state='visible'); a.click('#start'); a.wait_for_function('__dbg.G&&__dbg.G.goAt',timeout=60000); time.sleep(1.5); print('lights',a.evaluate(lvl)); a.wait_for_function('__dbg.net.now()>__dbg.G.goAt+1500',timeout=60000); print('race  ',a.evaluate(lvl)); a.evaluate("__dbg.snd.music('last')"); print('last  ',a.evaluate(lvl))
    for k,g in enumerate(P[1:]): g.evaluate("__dbg.net.send({t:'enter',code:'"+a.evaluate("document.querySelector('#url').textContent.trim().slice(-4)")+"'})")
    for g in P: g.wait_for_function('__dbg.G&&__dbg.G.ready',timeout=60000)
    R="()=>{const id=__dbg.G.mine?.id||0;__dbg.showResults({rows:[{id:9,name:'Asha',color:3,pos:1,total:112430,best:36110},{id:8,name:'Bilal',color:5,pos:2,total:113020,best:36400},{id,name:'Pratyoosh',color:0,pos:3,total:114910,best:36900},{id:5,name:'Riya',color:4,pos:4,total:118300,best:37900},{id:4,name:'Wobble',color:2,pos:5,total:119050,best:38300},{id:3,name:'Aman',color:1,pos:6,total:124800,best:39100},{id:2,name:'Nib',color:6,pos:7,total:0,best:0,lap:2}]})}"
    for g,k in zip(P,'dlp'): g.evaluate(R); time.sleep(1.3); g.screenshot(path=f'/tmp/v_res_{k}.png')
    print('result',a.evaluate(lvl)); print(E); b.close()
