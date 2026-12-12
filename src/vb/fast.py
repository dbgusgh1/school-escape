import sys,time,re
from playwright.sync_api import sync_playwright
src=open('/home/claude/demo/render.py',encoding='utf-8').read()
INIT=re.search(r'INIT=r"""(.*?)"""',src,re.S).group(1)
THREE=open('/mnt/user-data/uploads/a45e87fc-three.min.js','rb').read()
# args: out url WxH then pairs time:js
out,url,size=sys.argv[1:4];W,H=[int(x) for x in size.split('x')];steps=[a.split('::',1) for a in sys.argv[4:]]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--mute-audio'])
    ctx=b.new_context(viewport={'width':W,'height':H},locale='ko-KR',has_touch=True)
    def route(r):
        u=r.request.url
        if 'three.min.js' in u: r.fulfill(body=THREE,content_type='application/javascript')
        elif u.startswith(('file:','about:','data:','blob:')): r.continue_()
        else: r.abort()
    ctx.route('**/*',route);ctx.add_init_script(INIT);pg=ctx.new_page();pg.goto(url);time.sleep(0.8);now=0
    for tt,js in steps:
        while now<float(tt): now=pg.evaluate("(function(){var r;for(var i=0;i<30;i++)r=__step(1000/30);return r})()")/1000.0
        if js: print(tt,pg.evaluate(js))
    for i in range(3): pg.evaluate("__step(1000/30)")
    time.sleep(0.5);pg.screenshot(path=out,type='jpeg',quality=88);print(out,'errs',pg.evaluate("__errs.slice(0,5)"));b.close()
