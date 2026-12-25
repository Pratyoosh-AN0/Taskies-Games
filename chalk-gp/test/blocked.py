# A browser on a network that blocks WebSockets must still find people, join and race.
import time
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']); E=[]; G=[]
    for n,block in (('Free',False),('Blocked',True)):
        c=b.new_context(viewport={'width':900,'height':560}); c.add_init_script("localStorage.setItem('chalk.gfx','\"low\"');localStorage.setItem('chalk.name','\"%s\"')"%n+(";window.WebSocket=class{constructor(){this.readyState=0;setTimeout(()=>{this.readyState=3;this.onclose&&this.onclose({})},60)}send(){}close(){}}" if block else ''))
        g=c.new_page(); g.on('pageerror',lambda e:E.append(str(e)[:300])); g.goto('http://127.0.0.1:4490/#debug'); g.click('#m-friends'); G.append(g)
    a,x=G; x.wait_for_selector('#people2 li',timeout=60000); print('blocked browser sees',x.inner_text('#people2').split('\n')[0],'|',x.inner_text('#link')); a.click('#openroom'); x.wait_for_selector('#rooms button',state='visible',timeout=40000); x.click('#rooms button'); a.wait_for_function("document.querySelector('#players').innerText.includes('Blocked')",timeout=40000); print('joined the room'); a.click('#start')
    for g in G: g.wait_for_function("__dbg.G&&!__dbg.G.show&&__dbg.G.goAt&&__dbg.net.now()>__dbg.G.goAt+200",timeout=60000); g.keyboard.down('ArrowUp')
    time.sleep(6); print('their car on the other screen',[round(a.evaluate("__dbg.G.cars.find(c=>c.name=='Blocked').prog"))*0+round(a.evaluate("__dbg.G.ord.find(o=>__dbg.G.byId.get(o[0]).name=='Blocked')[2]")),round(x.evaluate("__dbg.G.mine.prog")),'ms',round(x.evaluate('__dbg.net.rtt'))]); x.screenshot(path='/tmp/blk.png'); print('errors',E); b.close()
