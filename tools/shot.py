import sys,time,re
from playwright.sync_api import sync_playwright
src=open('/home/claude/demo/render.py',encoding='utf-8').read()
INIT=re.search(r'INIT=r"""(.*?)"""',src,re.S).group(1)
THREE=open('/mnt/user-data/uploads/a45e87fc-three.min.js','rb').read()
url=sys.argv[1];times=[float(x) for x in sys.argv[2].split(',')];W,H=[int(x) for x in (sys.argv[3] if len(sys.argv)>3 else '1280x720').split('x')]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--mute-audio'])
    ctx=b.new_context(viewport={'width':W,'height':H},locale='ko-KR')
    def route(r):
        u=r.request.url
        if 'three.min.js' in u: r.fulfill(body=THREE,content_type='application/javascript')
        elif u.startswith(('file:','about:','data:','blob:')): r.continue_()
        else: r.abort()
    ctx.route('**/*',route);ctx.add_init_script(INIT);pg=ctx.new_page();pg.goto(url);time.sleep(0.8)
    now=0;i=0
    for tt in times:
        while now<tt:
            now=pg.evaluate("__step(1000/30)")/1000.0
        pg.screenshot(path='s%d.jpg'%i,type='jpeg',quality=88);i+=1
    print('errs',pg.evaluate("__errs.slice(0,5)"));b.close()
