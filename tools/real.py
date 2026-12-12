import sys,time,re
from playwright.sync_api import sync_playwright
src=open('/home/claude/demo/render.py',encoding='utf-8').read()
INIT=re.search(r'INIT=r"""(.*?)"""',src,re.S).group(1)
THREE=open('/mnt/user-data/uploads/a45e87fc-three.min.js','rb').read()
url=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--mute-audio'])
    ctx=b.new_context(viewport={'width':1280,'height':720},locale='ko-KR')
    def route(r):
        u=r.request.url
        if 'three.min.js' in u: r.fulfill(body=THREE,content_type='application/javascript')
        elif u.startswith(('file:','about:','data:','blob:')): r.continue_()
        else: r.abort()
    ctx.route('**/*',route);ctx.add_init_script(INIT);pg=ctx.new_page();pg.goto(url);time.sleep(0.8)
    def run(sec):
        n=int(sec*30)
        for i in range(n): pg.evaluate("__step(1000/30)")
    run(1.2)
    print('top element at go:',pg.evaluate("(()=>{var r=document.getElementById('go').getBoundingClientRect();var e=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return e.id||e.tagName})()"))
    r=pg.evaluate("(()=>{var r=document.getElementById('go').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]})()");pg.mouse.click(r[0],r[1]);run(0.5)
    print('title display',pg.evaluate("document.getElementById('title').style.display"),'dlg',pg.evaluate("document.getElementById('dlg').style.display"))
    for i in range(10):
        r=pg.evaluate("(()=>{var r=document.getElementById('say').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]})()")
        pg.mouse.click(r[0],r[1]);run(0.15)
    print('dlg after',pg.evaluate("document.getElementById('dlg').style.display"),'top',pg.evaluate("document.getElementById('top').style.display"))
    for pt in [(640,400),(300,300),(900,250)]:
        print('element at',pt,pg.evaluate("(()=>{var e=document.elementFromPoint(%d,%d);return (e.id||e.tagName)+' '+getComputedStyle(e).pointerEvents})()"%pt))
    p0=pg.evaluate("document.getElementById('hs').textContent");pg.mouse.click(900,250);run(3.5);print('hud',p0,'->',pg.evaluate("document.getElementById('hs').textContent"),'look:',pg.evaluate("document.getElementById('lookm').textContent"))
    for pt in [(700,300),(1180,290),(200,265),(560,580)]:
        pg.mouse.click(pt[0],pt[1]);run(4.0)
        print('click',pt,'->',pg.evaluate("document.getElementById('hs').textContent"),'|',pg.evaluate("document.getElementById('lookn').textContent+': '+document.getElementById('lookm').textContent"),'| card:',pg.evaluate("document.getElementById('ov').style.display+' '+document.getElementById('ct').textContent"))
        if pg.evaluate("document.getElementById('ov').style.display")=='flex':
            pg.evaluate("document.getElementById('btns').children[0].click()");run(0.3)
    pg.screenshot(path='real.jpg',type='jpeg',quality=85)
    print('errs',pg.evaluate("__errs.slice(0,5)"));b.close()
