import sys,time
from playwright.sync_api import sync_playwright
THREE=open('/mnt/user-data/uploads/a45e87fc-three.min.js','rb').read()
for url in sys.argv[1:]:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--mute-audio'])
    ctx=b.new_context(viewport={'width':900,'height':700},locale='ko-KR')
    def route(r):
        u=r.request.url
        if 'three.min.js' in u: r.fulfill(body=THREE,content_type='application/javascript')
        elif u.startswith(('file:','about:','data:','blob:')): r.continue_()
        else: r.abort()
    ctx.route('**/*',route);pg=ctx.new_page();logs=[]
    pg.on('console',lambda m:logs.append(m.type+': '+m.text[:200]) if m.type in('error','warning') else None);pg.on('pageerror',lambda e:logs.append('PAGEERROR '+str(e)[:300]))
    pg.goto(url);time.sleep(4)
    vis=pg.evaluate("document.body.style.visibility");r=pg.evaluate("(()=>{var r=document.getElementById('go').getBoundingClientRect();var e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return [r.left+r.width/2,r.top+r.height/2,e&&(e.id||e.tagName),typeof document.getElementById('go').onclick]})()")
    pg.mouse.click(r[0],r[1]);time.sleep(1.5)
    print(url.split('/')[-2],'| body',vis,'| hit',r[2],'| onclick',r[3],'| title after click:',repr(pg.evaluate("document.getElementById('title').style.display")),'| logs',[l for l in logs if 'ERR_FAILED' not in l and 'net::' not in l][:4])
    b.close()
