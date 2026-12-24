# A person's race from the page: assisted driving, a pit stop, penalties, commentary, then free practice.
import time,json
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required']); E=[]
    c=b.new_context(viewport={'width':960,'height':540}); c.add_init_script("localStorage.setItem('chalk.gfx','\"low\"');localStorage.setItem('chalk.name','\"Pratyoosh\"');localStorage.setItem('chalk.gas','true');localStorage.setItem('chalk.rules',JSON.stringify({laps:3,grid:6,wear:'fast'}))"); g=c.new_page(); g.on('pageerror',lambda e:E.append(str(e)[:400])); g.goto('http://127.0.0.1:4490/#debug')
    g.evaluate("window.LOG=[];new MutationObserver(()=>{const t=document.querySelector('#cap').textContent;if(t&&LOG.at(-1)!==t)LOG.push(t)}).observe(document.querySelector('#cap'),{childList:true,characterData:true,subtree:true});window.SAY=[];new MutationObserver(()=>{const t=document.querySelector('#msg').textContent;if(t&&SAY.at(-1)!==t)SAY.push(t)}).observe(document.querySelector('#msg'),{childList:true})")
    g.click('#m-quick'); g.wait_for_selector('#start',state='visible'); g.click('#start'); g.wait_for_function("__dbg.G&&!__dbg.G.show&&__dbg.G.goAt&&__dbg.net.now()>__dbg.G.goAt+4000",timeout=90000); L=g.evaluate('__dbg.G.t.len')
    g.keyboard.press('t'); g.keyboard.press('b'); print('asked:',g.inner_text('#msg'),'|',g.inner_text('#pitbtn').replace('\n',' '))
    seen=set(); t0=time.time(); shot=False
    while time.time()-t0<150:
        s=json.loads(g.evaluate("JSON.stringify([__dbg.G.mine.pit,__dbg.G.mine.ty,__dbg.G.mine.w,__dbg.G.mine.prog,__dbg.G.mine.speed])")); 
        if s[0] not in seen: seen.add(s[0]); print('pit state',s[0],'speed',round(s[4]*3.6),'tyre',s[1],'wear',round(s[2],2))
        if s[0]==3 and not shot: shot=True; time.sleep(.5); g.screenshot(path='/tmp/pit.png')
        if s[0]==0 and 4 in seen: print('back on track, tyre',s[1],'wear',round(s[2],2)); break
        time.sleep(.12)
    g.evaluate("__dbg.net.room.message;0"); g.wait_for_function("document.querySelector('#results').hidden===false",timeout=280000); time.sleep(.8); g.screenshot(path='/tmp/res.png'); print(g.inner_text('#rbody').replace('\t',' ')[:500]); print('commentary:',*g.evaluate('LOG'),sep='\n   '); print('messages:',g.evaluate('SAY'))
    g.click('#tomenu'); g.click('#m-prac'); g.wait_for_selector('#start',state='visible'); print('start button:',g.inner_text('#start')); g.click('#start'); g.wait_for_function("__dbg.G&&!__dbg.G.show&&__dbg.G.goAt&&__dbg.net.now()>__dbg.G.goAt+3000",timeout=90000); print('practice:',g.inner_text('#lap'),'cars',g.evaluate('__dbg.G.cars.length')); g.screenshot(path='/tmp/prac.png'); print('errors',E); b.close()
