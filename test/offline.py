# Loads and joins with every non-host request blocked, and lists anything that tried to leave.
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); c=b.new_context(); out=[]; seen=[]
    def r(route):
        u=route.request.url; seen.append(u)
        if 'localhost:4455' in u: route.continue_()
        else: out.append(u); route.abort()
    c.route('**/*',r); g=c.new_page(); g.goto('http://localhost:4455/'); g.wait_for_selector('#m-draw'); g.click('#m-friends'); g.click('#openroom'); g.wait_for_selector('#players li'); g.wait_for_timeout(800)
    print('requests to host:',len(seen)-len(out),'| requests to the internet:',out,'| fonts ok:',g.evaluate("document.fonts.check(`700 20px 'Barlow Condensed'`)")); b.close()
