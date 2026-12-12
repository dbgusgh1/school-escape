import time
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=b.new_page(viewport={'width':1280,'height':720})
    pg.set_content('<canvas id=c width=1280 height=720></canvas><script>var g=document.getElementById("c").getContext("webgl");document.title=g?g.getParameter(g.VERSION):"none";if(g){g.clearColor(1,0,0,1);g.clear(g.COLOR_BUFFER_BIT);}</script>')
    print('webgl:',pg.title())
    t=time.time()
    for i in range(5): pg.screenshot(path='/tmp/s.jpg',type='jpeg',quality=92)
    print('shot',(time.time()-t)/5)
    b.close()
