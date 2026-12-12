import sys,time,subprocess,os
from playwright.sync_api import sync_playwright
MODE=sys.argv[1]            # test | full
LIMIT=float(sys.argv[2]) if len(sys.argv)>2 else 95
FPS=30
THREE=open('/mnt/user-data/uploads/a45e87fc-three.min.js','rb').read()
INIT=r"""
(function(){var T;try{T=window.top;T.__x;}catch(e){T=window;}
if(!T.__VT)T.__VT={now:0,timers:[],raf:[],id:1,base:1797000000000};
var VT=T.__VT,doc=document;
try{performance.now=function(){return VT.now;};}catch(e){}
Date.now=function(){return VT.base+VT.now;};
window.setTimeout=function(f,ms){var a=[].slice.call(arguments,2),id=VT.id++;VT.timers.push({id:id,t:VT.now+(+ms||0),f:f,a:a,d:doc});return id;};
window.setInterval=function(f,ms){var a=[].slice.call(arguments,2),id=VT.id++;VT.timers.push({id:id,t:VT.now+Math.max(1,+ms||0),f:f,a:a,d:doc,iv:Math.max(1,+ms||0)});return id;};
window.clearTimeout=window.clearInterval=function(id){for(var i=0;i<VT.timers.length;i++)if(VT.timers[i].id===id){VT.timers.splice(i,1);return;}};
window.requestAnimationFrame=function(f){var id=VT.id++;VT.raf.push({id:id,f:f,d:doc});return id;};
window.cancelAnimationFrame=function(id){for(var i=0;i<VT.raf.length;i++)if(VT.raf[i].id===id){VT.raf.splice(i,1);return;}};
if(T===window){T.__errs=[];T.__step=function(dt){var end=VT.now+dt,guard=0;
while(guard++<5000){var best=-1,bt=end+1e-9;for(var i=0;i<VT.timers.length;i++){var q=VT.timers[i];if(!q.d.defaultView){VT.timers.splice(i,1);i--;continue;}if(q.t<=bt&&(best<0||q.t<VT.timers[best].t)){best=i;}}
if(best<0||VT.timers[best].t>end)break;var q=VT.timers[best];VT.now=Math.max(VT.now,q.t);if(q.iv){q.t+=q.iv;}else VT.timers.splice(best,1);try{q.f.apply(null,q.a);}catch(e){T.__errs.push(String(e&&e.stack||e).slice(0,300));}}
VT.now=end;var r=VT.raf;VT.raf=[];for(var j=0;j<r.length;j++){if(!r[j].d.defaultView)continue;try{r[j].f(VT.now);}catch(e){T.__errs.push(String(e&&e.stack||e).slice(0,300));}}
return VT.now;};}
window.addEventListener('error',function(e){try{T.__errs.push('ERR '+e.message+' @'+e.lineno);}catch(x){}});
})();
"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--autoplay-policy=no-user-gesture-required','--mute-audio','--font-render-hinting=none'])
    ctx=b.new_context(viewport={'width':1280,'height':720},device_scale_factor=1,locale='ko-KR')
    def route(r):
        u=r.request.url
        if 'three.min.js' in u: r.fulfill(body=THREE,content_type='application/javascript')
        elif u.startswith('file:') or u.startswith('about:') or u.startswith('data:') or u.startswith('blob:'): r.continue_()
        else: r.abort()
    ctx.route('**/*',route)
    ctx.add_init_script(INIT)
    pg=ctx.new_page()
    pg.goto('file:///home/claude/demo/index.html')
    time.sleep(1.0)
    pg.evaluate("document.getElementById('again').style.display='none';document.getElementById('play').click()")
    ff=None
    if MODE=='full':
        ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-r',str(FPS),'video_tmp.mp4'],stdin=subprocess.PIPE)
    n=0;t0=time.time();endAt=None;marks=[]
    stills=set(int(float(x)*FPS) for x in (sys.argv[3].split(',') if len(sys.argv)>3 else []))
    while True:
        now=pg.evaluate("__step(1000/%d)"%FPS)/1000.0
        if n%6==0: time.sleep(0.02)
        st=pg.evaluate("[idx,document.getElementById('outro').style.display,document.getElementById('cap').textContent]")
        if not marks or marks[-1][1]!=st[0]: marks.append((round(now,2),st[0]))
        if MODE=='full':
            ff.stdin.write(pg.screenshot(type='jpeg',quality=92))
        elif n in stills:
            pg.screenshot(path='still_%05.1f.jpg'%now,type='jpeg',quality=90)
        n+=1
        if st[1]=='flex' and endAt is None: endAt=now+4.5
        if (endAt and now>=endAt) or now>=LIMIT: break
        if n%150==0: print('t=%.1f real=%.0fs stage=%s'%(now,time.time()-t0,st[0]),flush=True)
    print('frames',n,'video_s',round(now,2),'real_s',round(time.time()-t0),'marks',marks,flush=True)
    print('errs',pg.evaluate("__errs.slice(0,8)"),flush=True)
    if ff:
        ff.stdin.close();rc=ff.wait();print('ffmpeg',rc)
        if rc==0: os.replace('video_tmp.mp4','video.mp4')
    open('dur.txt','w').write(str(now))
    b.close()
