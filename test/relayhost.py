import sys,time
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(); e=[]; g.on('pageerror',lambda x:e.append(str(x))); g.goto('http://127.0.0.1:4480/?host&main'); print('host page up',flush=True); time.sleep(int(sys.argv[1])); print('page errors',e); b.close()
