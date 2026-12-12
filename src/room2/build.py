import re
old=open('/home/claude/room/index.html',encoding='utf-8').read()
s=old[old.index('<script>\n(function')+len('<script>\n'):old.rindex('</script>')]
def seg(a,b): 
    i=s.index(a); j=s.index(b,i); return s[i:j]
A=seg('(function(){','scene.add(new THREE.HemisphereLight')
HELP=seg('function M(c)','var room=')
TOON=seg('var gd=','var VIEWS')
CHARS=seg('var shadowGeo','var all=')
STEP=seg('function norm','var cp=')
A=A.replace("scene.background=new THREE.Color('#cfc3e6')","scene.background=new THREE.Color('#2a2340')")
A=A.replace("renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));","renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;")
assert 'shadowMap' in A
HELP=HELP.replace("m.position.set(x,y,z);if(sx)m.scale.set(sx,sy,sz);g.add(m);return m;}","m.position.set(x,y,z);if(sx)m.scale.set(sx,sy,sz);m.castShadow=true;m.receiveShadow=true;g.add(m);return m;}",1)
assert 'castShadow' in HELP
TOON=TOON.replace("var m=new THREE.Mesh(geo,TM(c,ds));","var m=new THREE.Mesh(geo,TM(c,ds));m.castShadow=true;",1)
assert 'm.castShadow=true' in TOON
CHARS=CHARS.replace("makeChar('r',0,-4.4,2,0)","makeChar('r',0,-4.2,2,0)")

HEAD=r'''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>과학실 탈출 체험판</title>
<meta name="claude:search" content="체육 지식 방탈출 게임의 첫 번째 방 체험판. 노을이 드는 3D 과학실에서 동물 캐릭터를 움직여 단서 네 개를 찾고, 체력 요소와 근육에 관한 자물쇠 문제 세 개를 풀어 문을 연다. 체육 선생님 대사, 효과음, 모둠 친구 캐릭터가 나오는 협동 방탈출 미리보기.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Jua&display=swap">
<style>
:root{--ink:#2f2745;--paper:#fbf3e2;--gold:#f2b632;--red:#ef6a5e;--green:#4cb87a;--violet:#6c5a9a}
html,body{margin:0;height:100%;overflow:hidden;background:#2a2340;font-family:Jua,system-ui,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;color:var(--ink);-webkit-user-select:none;user-select:none}
#c{position:absolute;inset:0;touch-action:none}
button{font:inherit;color:var(--ink);cursor:pointer}
.btn{font-size:16px;padding:9px 16px;border-radius:14px;border:3px solid var(--ink);background:var(--paper);box-shadow:0 4px 0 var(--ink);transition:transform .08s,box-shadow .08s}
.btn:active{transform:translateY(3px);box-shadow:0 1px 0 var(--ink)}
.btn.gold{background:var(--gold)}
@keyframes pop{0%{transform:scale(.6);opacity:0}70%{transform:scale(1.06)}100%{transform:scale(1);opacity:1}}
@keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-10px)}40%{transform:translateX(9px)}60%{transform:translateX(-6px)}80%{transform:translateX(4px)}}
@keyframes fall{0%{transform:translateY(-8vh) rotate(0)}100%{transform:translateY(110vh) rotate(720deg)}}
@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
</style>
</head>
<body>
<div id="c"></div>
<style>
#fx{position:absolute;inset:0;overflow:hidden;pointer-events:none}
#fx i{position:absolute;top:0;width:10px;height:16px;border-radius:3px;animation:fall linear forwards}
#top{position:absolute;left:0;right:0;top:0;display:none;justify-content:space-between;align-items:flex-start;gap:8px;padding:10px;pointer-events:none}
#top>div{display:flex;gap:8px;flex-wrap:wrap;align-items:center;pointer-events:auto}
#room{background:var(--violet);color:#fff;border:3px solid var(--ink);border-radius:14px;padding:7px 14px;font-size:18px;box-shadow:0 4px 0 var(--ink)}
#hud{background:var(--paper);border:3px solid var(--ink);border-radius:14px;padding:6px 12px;display:flex;gap:12px;align-items:center;font-size:16px;box-shadow:0 4px 0 var(--ink)}
.gem{display:inline-block;width:14px;height:14px;margin:0 3px;transform:rotate(45deg);border:2.5px solid var(--ink);border-radius:3px;background:#d9d2c2;transition:background .3s}
.gem.on{background:var(--gold)}
.lk{font-size:17px;margin:0 1px;filter:grayscale(1);opacity:.55}.lk.on{filter:none;opacity:1}
#top .btn{font-size:14px;padding:7px 11px}
</style>
<div id="fx"></div>
<div id="top">
<div><span id="room">과학실</span><span id="hud"><span><span class="gem" id="g0"></span><span class="gem" id="g1"></span><span class="gem" id="g2"></span><span class="gem" id="g3"></span></span><span><span class="lk" id="l0">🔒</span><span class="lk" id="l1">🔒</span><span class="lk" id="l2">🔒</span></span><span id="ht">0:00</span></span></div>
<div><button class="btn gold" id="nb">모둠 수첩</button><button class="btn" id="vw">시점: 위</button><button class="btn" id="snd">소리 켬</button><button class="btn" id="fs">전체 화면</button></div>
</div>
<style>
#title{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:linear-gradient(rgba(42,35,64,.25),rgba(42,35,64,.7));text-align:center;padding:20px}
#title h1{margin:0;font-weight:400;font-size:clamp(46px,11vw,96px);color:#fff;line-height:1.05;text-shadow:0 5px 0 var(--ink),0 0 0 var(--ink),4px 4px 0 var(--ink),-4px 4px 0 var(--ink),4px -3px 0 var(--ink),-4px -3px 0 var(--ink);animation:bob 2.4s ease-in-out infinite}
#title h1 b{font-weight:400;color:var(--gold)}
#title p{margin:0;font-size:clamp(16px,3.6vw,22px);color:#fff;background:var(--ink);padding:6px 16px;border-radius:999px}
#title .btn{font-size:24px;padding:14px 38px;border-radius:20px;margin-top:10px}
#banner{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:clamp(44px,10vw,88px);color:#fff;text-shadow:0 5px 0 var(--ink),4px 4px 0 var(--ink),-4px 4px 0 var(--ink),4px -3px 0 var(--ink),-4px -3px 0 var(--ink);pointer-events:none;display:none;animation:pop .5s}
#note{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);font-size:14px;background:rgba(47,39,69,.88);color:#fff;padding:7px 14px;border-radius:999px;pointer-events:none;display:none;max-width:92vw;text-align:center}
#toast{position:absolute;left:50%;top:120px;transform:translateX(-50%);background:var(--ink);color:#fff;padding:9px 16px;border-radius:999px;font-size:15px;opacity:0;transition:opacity .3s;pointer-events:none;max-width:90vw;text-align:center;border:2px solid var(--gold)}
</style>
<div id="banner"></div>
<div id="note"></div>
<div id="toast"></div>
<style>
#dlg{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);width:min(680px,94vw);display:none;gap:12px;align-items:flex-end}
#face{flex:none;width:86px;height:86px;border-radius:50%;background:#cfa074;border:4px solid var(--ink);position:relative;box-shadow:0 4px 0 var(--ink)}
#face::before,#face::after{content:"";position:absolute;top:-10px;width:30px;height:30px;border-radius:50%;background:#cfa074;border:4px solid var(--ink);z-index:-1}
#face::before{left:-4px}#face::after{right:-4px}
#face i{position:absolute;top:34px;width:9px;height:12px;border-radius:50%;background:var(--ink)}#face i:first-child{left:24px}#face i:nth-child(2){right:24px}
#face u{position:absolute;left:28px;top:48px;width:30px;height:20px;border-radius:50%;background:#f1d2b0}
#face s{position:absolute;left:37px;top:20px;width:28px;height:5px;background:var(--ink);border-radius:3px;transform:rotate(-14deg)}
#face em{position:absolute;left:14px;top:20px;width:28px;height:5px;background:var(--ink);border-radius:3px;transform:rotate(14deg)}
#say{flex:1;background:var(--paper);border:3px solid var(--ink);border-radius:18px;padding:12px 16px 14px;box-shadow:0 5px 0 var(--ink);position:relative;min-height:70px;cursor:pointer}
#who{position:absolute;left:14px;top:-17px;background:var(--red);color:#fff;border:3px solid var(--ink);border-radius:999px;padding:2px 12px;font-size:15px}
#line{margin:6px 0 0;font-size:18px;line-height:1.5}
#next{position:absolute;right:14px;bottom:8px;font-size:14px;color:var(--violet);animation:bob 1s infinite}
#ov{position:absolute;inset:0;background:rgba(42,35,64,.55);display:none;align-items:center;justify-content:center;padding:16px}
#card{background:var(--paper);border:4px solid var(--ink);border-radius:22px;padding:0 0 18px;max-width:440px;width:100%;box-sizing:border-box;box-shadow:0 8px 0 var(--ink);animation:pop .28s;overflow:hidden}
#card.bad{animation:shake .4s}
#ct{margin:0;font-weight:400;font-size:20px;padding:12px 20px;color:#fff;background:var(--violet);border-bottom:4px solid var(--ink)}
#card.clue #ct{background:var(--gold);color:var(--ink)}#card.lock #ct{background:var(--red)}#card.win #ct{background:var(--green)}
#cb{margin:14px 20px 14px;font-size:17px;line-height:1.7;white-space:pre-line}
#card.clue #cb{background:repeating-linear-gradient(transparent 0 27.9px,#e6d9bd 27.9px 28.9px);line-height:28.9px}
#stars{text-align:center;font-size:40px;color:var(--gold);letter-spacing:6px;display:none;-webkit-text-stroke:2px var(--ink)}
#btns{display:flex;flex-direction:column;gap:10px;padding:0 20px}
#btns .btn{text-align:left;display:flex;align-items:center;gap:10px;font-size:17px}
#btns .btn b{flex:none;width:28px;height:28px;border-radius:50%;background:var(--ink);color:#fff;display:inline-flex;align-items:center;justify-content:center;font-weight:400;font-size:15px}
</style>
<div id="dlg"><div id="face"><i></i><i></i><u></u><s></s><em></em></div><div id="say"><span id="who">체육 선생님</span><p id="line"></p><span id="next">▼ 눌러서 계속</span></div></div>
<div id="ov"><div id="card"><h2 id="ct"></h2><div id="stars"></div><p id="cb"></p><div id="btns"></div></div></div>
<div id="title"><h1>학교 <b>탈출</b></h1><p>마지막 수행평가 · 과학실 체험판</p><button class="btn gold" id="go">시작하기</button></div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script>
'''
ROOM=r'''
scene.add(new THREE.HemisphereLight('#fff1e0','#6f6494',0.78));
var dl=new THREE.DirectionalLight('#ffd3a0',0.72);dl.position.set(-10,10,4);dl.castShadow=true;dl.shadow.mapSize.set(1024,1024);
var sc=dl.shadow.camera;sc.left=-13;sc.right=13;sc.top=12;sc.bottom=-12;sc.near=1;sc.far=45;dl.shadow.bias=-0.0015;scene.add(dl);
function ctex(w,h,draw,rep){var c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);var t=new THREE.CanvasTexture(c);if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1]);}t.anisotropy=4;return t;}
function speck(g,w,h,n,col){g.fillStyle=col;for(var i=0;i<n;i++)g.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2,1+Math.random()*2);}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
var FONT='Jua, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
function TXM(t){return new THREE.MeshLambertMaterial({map:t});}
function tbox(g,w,h,d,t,x,y,z){var m=new THREE.Mesh(box(w,h,d),TXM(t));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;g.add(m);return m;}
function pic(g,w,h,t,x,y,z,ry,lit){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),lit?new THREE.MeshBasicMaterial({map:t}):TXM(t));m.position.set(x,y,z);m.rotation.y=ry||0;m.receiveShadow=!lit;g.add(m);return m;}
var floorT=ctex(256,256,function(g,w,h){var cs=['#a87c4e','#9f7446','#b08657','#977042'];
for(var r=0;r<4;r++)for(var k=-1;k<2;k++){g.fillStyle=cs[(r*2+k+5)%4];g.fillRect(k*128+r*45,r*64,128,64);}
g.strokeStyle='rgba(60,36,14,.16)';g.lineWidth=1;for(var i=0;i<70;i++){var y=Math.random()*h,x=Math.random()*w;g.beginPath();g.moveTo(x,y);g.lineTo(x+20+Math.random()*50,y+Math.random()*2-1);g.stroke();}
g.strokeStyle='rgba(50,28,10,.55)';g.lineWidth=2;for(r=0;r<4;r++){g.beginPath();g.moveTo(0,r*64);g.lineTo(w,r*64);g.stroke();for(k=-1;k<3;k++){var px=((k*128+r*45)%256+256)%256;g.beginPath();g.moveTo(px,r*64);g.lineTo(px,r*64+64);g.stroke();}}},[6,4.5]);
function wallT(rx){return ctex(512,512,function(g,w,h){g.fillStyle='#e7def0';g.fillRect(0,0,w,h);speck(g,w,h*0.62,500,'rgba(120,100,160,.10)');
g.fillStyle='#55477f';g.fillRect(0,h*0.64,w,h*0.36);for(var x=0;x<w;x+=64){g.fillStyle='rgba(0,0,0,.20)';g.fillRect(x,h*0.66,3,h*0.34);g.fillStyle='rgba(255,255,255,.10)';g.fillRect(x+3,h*0.66,2,h*0.34);}
g.fillStyle='#e0b040';g.fillRect(0,h*0.615,w,h*0.035);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,h*0.65,w,3);},[rx,1]);}
var room=new THREE.Group();scene.add(room);
var floor=new THREE.Mesh(box(16,0.4,12),TXM(floorT));floor.position.set(0,-0.2,0);floor.receiveShadow=true;room.add(floor);
tbox(room,16,2.8,0.5,wallT(5),0,1.4,-6.2);tbox(room,0.5,2.8,12,wallT(4),-8.2,1.4,0);tbox(room,0.5,2.8,12,wallT(4),8.2,1.4,0);
add(room,box(16.9,0.3,0.7),'#e0b040',0,2.95,-6.2);add(room,box(0.7,0.3,12),'#e0b040',-8.2,2.95,0);add(room,box(0.7,0.3,12),'#e0b040',8.2,2.95,0);
add(room,box(16,0.22,0.12),'#3f3463',0,0.11,-5.92);add(room,box(0.12,0.22,12),'#3f3463',-7.92,0.11,0);add(room,box(0.12,0.22,12),'#3f3463',7.92,0.11,0);
var boardT=ctex(1024,400,function(g,w,h){g.fillStyle='#2c5a50';g.fillRect(0,0,w,h);for(var i=0;i<26;i++){g.fillStyle='rgba(255,255,255,'+(0.02+Math.random()*0.03)+')';g.beginPath();g.ellipse(Math.random()*w,Math.random()*h,60+Math.random()*120,14+Math.random()*24,Math.random(),0,7);g.fill();}
g.fillStyle='rgba(255,255,255,.93)';g.textBaseline='middle';g.font='72px '+FONT;g.fillText('마지막 수행평가',44,70);
g.strokeStyle='#ffe37d';g.lineWidth=6;g.beginPath();g.moveTo(44,116);g.lineTo(560,112);g.stroke();
g.font='44px '+FONT;g.fillStyle='rgba(255,255,255,.9)';g.fillText('① 단서 4개를 찾는다',52,176);g.fillText('② 자물쇠 3개를 푼다',52,238);g.fillStyle='#ffb0a8';g.fillText('③ 통과해야 집에 간다!',52,300);
g.fillStyle='rgba(255,255,255,.65)';g.font='30px '+FONT;g.fillText('당번: 체육 선생님',52,362);
g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=7;g.lineCap='round';var x=800,y=150;g.beginPath();g.arc(x,y,30,0,7);g.stroke();
g.beginPath();g.moveTo(x,y+30);g.lineTo(x-8,y+110);g.lineTo(x+50,y+120);g.lineTo(x+40,y+190);g.moveTo(x-8,y+110);g.lineTo(x-58,y+128);g.lineTo(x-44,y+190);g.moveTo(x-4,y+60);g.lineTo(x+70,y+62);g.moveTo(x-4,y+60);g.lineTo(x-70,y+66);g.stroke();
g.fillStyle='#9fe1cb';g.font='34px '+FONT;g.textAlign='center';g.fillText('스쿼트!',x,372);});
add(room,box(5.5,2.0,0.14),'#a8703f',0,1.62,-5.9);pic(room,5.2,1.72,boardT,0,1.62,-5.82);add(room,box(5.5,0.1,0.3),'#a8703f',0,0.66,-5.82);
add(room,box(0.28,0.07,0.1),'#ffffff',-1.6,0.74,-5.78);add(room,box(0.22,0.07,0.1),'#ffe37d',-1.1,0.74,-5.78);add(room,box(0.5,0.12,0.16),'#6c5a9a',1.6,0.77,-5.78);
function poster(title,col,draw){return ctex(384,480,function(g,w,h){g.fillStyle='#fbf3e2';g.fillRect(0,0,w,h);g.fillStyle=col;g.fillRect(0,0,w,92);g.fillStyle='#fff';g.font='46px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText(title,w/2,48);g.strokeStyle='#2f2745';g.lineWidth=10;g.strokeRect(0,0,w,h);draw(g,w,h);});}
var p1=poster('체력 요소','#6c5a9a',function(g,w){var a=[['심폐지구력','#ef6a5e'],['근력','#f2b632'],['근지구력','#4cb87a'],['유연성','#4c8fe6'],['순발력','#8f74dc']];a.forEach(function(q,i){g.fillStyle=q[1];g.beginPath();g.arc(70,150+i*66,24,0,7);g.fill();g.fillStyle='#2f2745';g.font='38px '+FONT;g.textAlign='left';g.fillText(q[0],112,152+i*66);});});
var p2=poster('운동의 순서','#4cb87a',function(g,w){var a=['준비 운동','본 운동','정리 운동'],c=['#f2b632','#ef6a5e','#4c8fe6'];a.forEach(function(q,i){g.fillStyle=c[i];rr(g,62,128+i*112,260,72,22);g.fill();g.fillStyle='#fff';g.font='40px '+FONT;g.textAlign='center';g.fillText(q,w/2,166+i*112);if(i<2){g.fillStyle='#2f2745';g.beginPath();g.moveTo(w/2-18,208+i*112);g.lineTo(w/2+18,208+i*112);g.lineTo(w/2,232+i*112);g.fill();}});});
var p3=poster('물을 자주 마셔요','#4c8fe6',function(g,w){g.fillStyle='#7fd0ff';g.beginPath();g.moveTo(w/2,130);g.bezierCurveTo(w/2+120,290,w/2+96,410,w/2,410);g.bezierCurveTo(w/2-96,410,w/2-120,290,w/2,130);g.fill();g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.ellipse(w/2-34,320,14,30,0.4,0,7);g.fill();});
pic(room,1.36,1.7,p1,-3.9,1.62,-5.94);pic(room,1.36,1.7,p2,3.9,1.62,-5.94);pic(room,1.36,1.7,p3,7.94,1.62,-1.6,-Math.PI/2);
var winT=ctex(512,320,function(g,w,h){var gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#7463b8');gr.addColorStop(0.5,'#f39a6c');gr.addColorStop(1,'#ffd98f');g.fillStyle=gr;g.fillRect(0,0,w,h);
g.fillStyle='#fff3c4';g.beginPath();g.arc(350,210,44,0,7);g.fill();g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(140,90,90,18,0,0,7);g.fill();g.beginPath();g.ellipse(400,60,70,14,0,0,7);g.fill();
g.fillStyle='#4a3d74';g.fillRect(0,250,w,70);g.fillRect(40,200,90,60);g.fillRect(170,222,120,40);g.fillRect(420,190,70,70);g.fillStyle='#ffe9a8';for(var i=0;i<5;i++)g.fillRect(52+i*16,212,8,10);
g.strokeStyle='#fbf3e2';g.lineWidth=26;g.strokeRect(0,0,w,h);g.lineWidth=12;g.beginPath();g.moveTo(w/2,0);g.lineTo(w/2,h);g.moveTo(0,h/2);g.lineTo(w,h/2);g.stroke();});
[-2.6,1.6].forEach(function(z){pic(room,2.7,1.7,winT,-7.94,1.72,z,Math.PI/2,true);add(room,box(0.16,0.1,2.9),'#fbf3e2',-7.9,0.83,z);
var pm=new THREE.Mesh(new THREE.PlaneGeometry(3.4,2.4),new THREE.MeshBasicMaterial({color:'#ffcf8a',transparent:true,opacity:0.2,depthWrite:false}));pm.rotation.x=-Math.PI/2;pm.rotation.z=0.28;pm.position.set(-5.2,0.012,z+0.9);room.add(pm);});
var doorT=ctex(256,368,function(g,w,h){g.fillStyle='#8a5733';g.fillRect(0,0,w,h);g.strokeStyle='rgba(50,25,8,.25)';for(var i=0;i<40;i++){var x=Math.random()*w;g.beginPath();g.moveTo(x,0);g.lineTo(x+Math.random()*8-4,h);g.stroke();}
g.fillStyle='#6f4526';rr(g,30,200,196,140,12);g.fill();g.fillStyle='#bfe3f5';rr(g,54,34,148,120,12);g.fill();g.strokeStyle='#5b371c';g.lineWidth=10;rr(g,54,34,148,120,12);g.stroke();g.fillStyle='rgba(255,255,255,.5)';g.fillRect(70,48,26,90);});
pic(room,1.5,2.2,null,-6,1.15,-5.935).material=new THREE.MeshBasicMaterial({color:'#fff0b8'});
var doorP=new THREE.Group();doorP.position.set(-6.8,0,-5.88);room.add(doorP);
var doorM=new THREE.Mesh(box(1.6,2.3,0.12),TXM(doorT));doorM.position.set(0.8,1.15,0);doorM.castShadow=true;doorP.add(doorM);
add(doorP,S,'#e0b040',1.42,1.1,0.1,0.07,0.07,0.07);
add(room,box(1.9,0.16,0.2),'#e0b040',-6,2.38,-5.86);add(room,box(0.14,2.4,0.2),'#e0b040',-6.88,1.2,-5.86);add(room,box(0.14,2.4,0.2),'#e0b040',-5.12,1.2,-5.86);
pic(room,1.2,0.36,ctex(320,96,function(g,w,h){g.fillStyle='#fbf3e2';rr(g,4,4,w-8,h-8,18);g.fill();g.strokeStyle='#2f2745';g.lineWidth=8;g.stroke();g.fillStyle='#2f2745';g.font='56px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText('과학실',w/2,52);}),-6,2.66,-5.93);
function table(x,z){var g=new THREE.Group();
add(g,cyl(1.3,0.2),'#fbf5ea',0,0.96,0);add(g,cyl(1.34,0.1),'#8a5733',0,0.83,0);add(g,cyl(0.22,0.8),'#6c5a9a',0,0.4,0);add(g,cyl(0.62,0.1),'#55477f',0,0.05,0);
var cs=['#a48be0','#5fc7a6','#f2b84b'];for(var i=0;i<3;i++){var a=i*2.1+x;add(g,cyl(0.13,0.34),cs[i],Math.cos(a)*0.62,1.23,Math.sin(a)*0.62);add(g,cyl(0.06,0.14),'#eef6fb',Math.cos(a)*0.62,1.47,Math.sin(a)*0.62);}
for(i=0;i<4;i++){var b=i*Math.PI/2+0.8;add(g,cyl(0.3,0.08),'#ef6a5e',Math.cos(b)*1.75,0.52,Math.sin(b)*1.75);add(g,cyl(0.05,0.5),'#8d84a6',Math.cos(b)*1.75,0.25,Math.sin(b)*1.75);}
g.position.set(x,0,z);room.add(g);}
table(-4,-1.8);table(0,-1.8);table(4,-1.8);
var body=new THREE.Group(),BM={};
add(body,cyl(0.8,0.2),'#e0b040',0,0.1,0);add(body,cyl(0.06,2.5),'#8d84a6',0,1.35,-0.32);
add(body,S,'#f4c9b0',0,2.55,0,0.3,0.33,0.3);add(body,S,'#f4c9b0',0,2.2,0,0.12,0.12,0.12);
BM.chest=[add(body,S,'#e0736a',0,1.95,0.02,0.42,0.3,0.26)];BM.abs=[add(body,S,'#f08a80',0,1.5,0.02,0.34,0.27,0.22)];
BM.arm=[add(body,S,'#e0736a',-0.56,1.85,0,0.13,0.3,0.13),add(body,S,'#e0736a',0.56,1.85,0,0.13,0.3,0.13)];
add(body,S,'#f4c9b0',-0.6,1.4,0,0.1,0.26,0.1);add(body,S,'#f4c9b0',0.6,1.4,0,0.1,0.26,0.1);
BM.thigh=[add(body,S,'#c9584f',-0.2,0.98,0.02,0.17,0.34,0.17),add(body,S,'#c9584f',0.2,0.98,0.02,0.17,0.34,0.17)];
BM.calf=[add(body,S,'#e0736a',-0.2,0.45,-0.02,0.12,0.27,0.13),add(body,S,'#e0736a',0.2,0.45,-0.02,0.12,0.27,0.13)];
body.position.set(6.3,0,-4.6);room.add(body);
var chest=new THREE.Group();
add(chest,box(1.5,0.8,1),'#7a4a2b',0,0.4,0);add(chest,cyl(0.5,1.5),'#8a5733',0,0.8,0).rotation.z=Math.PI/2;
add(chest,box(1.56,0.12,1.06),'#e0b040',0,0.8,0);add(chest,box(0.14,0.84,1.04),'#e0b040',-0.5,0.42,0);add(chest,box(0.14,0.84,1.04),'#e0b040',0.5,0.42,0);add(chest,S,'#e0b040',0,0.75,0.52,0.16,0.2,0.06);
chest.position.set(-6.3,0,3.8);chest.rotation.y=0.5;room.add(chest);
add(room,box(0.6,2.3,3.2),'#7a4a2b',7.62,1.15,2.6);
pic(room,3.0,2.1,ctex(512,360,function(g,w,h){g.fillStyle='#5b371c';g.fillRect(0,0,w,h);var cs=['#ef6a5e','#f2b632','#4cb87a','#4c8fe6','#8f74dc','#fbf3e2','#f08a3c'];
for(var r=0;r<4;r++){var x=10;g.fillStyle='#3d2412';g.fillRect(0,r*90+80,w,10);while(x<w-20){var bw=14+Math.random()*20,bh=52+Math.random()*24;g.fillStyle=cs[Math.floor(Math.random()*cs.length)];g.fillRect(x,r*90+80-bh,bw,bh);g.fillStyle='rgba(0,0,0,.2)';g.fillRect(x+bw-3,r*90+80-bh,3,bh);x+=bw+2;}}}),7.31,1.15,2.6,-Math.PI/2);
'''
GAME=r'''
var all=[player].concat(npcs);all.concat([teacher]).forEach(function(o){o.sh.visible=false;});
var NAMES=['토끼','고양이','곰','여우','병아리'];
function $(id){return document.getElementById(id);}
function tag(o,text,col){var t=ctex(256,80,function(g){g.fillStyle=col;rr(g,6,8,244,62,31);g.fill();g.strokeStyle='#2f2745';g.lineWidth=6;g.stroke();g.fillStyle=col==='#f2b632'?'#2f2745':'#fff';g.font='38px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText(text,128,41);});
var sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false,transparent:true}));sp.scale.set(1.2,0.375,1);sp.position.y=2.2;sp.renderOrder=5;o.g.add(sp);}
tag(player,'나','#f2b632');npcs.forEach(function(n){tag(n,NAMES[n.kind],'#4c6fd0');});tag(teacher,'체육 선생님','#ef6a5e');
var AC=null,muted=false;
function tone(f,t0,d,type,v){if(!AC||muted)return;try{var o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime+t0;o.type=type||'triangle';o.frequency.value=f;g.gain.setValueAtTime(0.0001,n);g.gain.linearRampToValueAtTime(v||0.12,n+0.012);g.gain.exponentialRampToValueAtTime(0.0001,n+d);o.connect(g);g.connect(AC.destination);o.start(n);o.stop(n+d+0.03);}catch(e){}}
function sfx(n){if(n==='click')tone(720,0,0.06,'square',0.04);
if(n==='clue')[660,880,1320].forEach(function(f,i){tone(f,i*0.08,0.2);});
if(n==='wrong'){tone(196,0,0.2,'sawtooth',0.07);tone(147,0.13,0.3,'sawtooth',0.07);}
if(n==='unlock'){tone(784,0,0.12);tone(1175,0.1,0.28);}
if(n==='win')[523,659,784,1047,1319,1568].forEach(function(f,i){tone(f,i*0.12,0.4);});
if(n==='talk')tone(250+Math.random()*90,0,0.045,'square',0.025);
if(n==='step')tone(1200,0,0.03,'sine',0.03);}
var ov=$('ov'),card=$('card'),cardOpen=false,toastT=0,phase='title';
function showCard(kind,title,text,btns,stars){card.className=kind;$('ct').textContent=title;$('cb').textContent=text;var b=$('btns');b.textContent='';
$('stars').style.display=stars?'block':'none';if(stars)$('stars').textContent='★★★'.slice(0,stars)+'☆☆☆'.slice(0,3-stars);
btns.forEach(function(q,i){var e=document.createElement('button');e.className='btn'+(q[2]?' gold':'');if(kind==='lock'&&btns.length>1){var k=document.createElement('b');k.textContent='ABC'[i];e.appendChild(k);}
e.appendChild(document.createTextNode(q[0]));e.onclick=function(){sfx('click');if(q[3]){card.className=kind;void card.offsetWidth;card.className=kind+' bad';sfx('wrong');wrong++;setTimeout(function(){hideCard();q[1]();},430);return;}hideCard();if(q[1])q[1]();};b.appendChild(e);});
ov.style.display='flex';cardOpen=true;}
function hideCard(){ov.style.display='none';cardOpen=false;}
function toast(s){var e=$('toast');e.textContent=s;e.style.opacity=1;toastT=2.8;}
function banner(s,ms){var e=$('banner');e.textContent=s;e.style.display='none';void e.offsetWidth;e.style.display='block';setTimeout(function(){e.style.display='none';},ms||1600);}
function confetti(n){var f=$('fx'),cs=['#f2b632','#ef6a5e','#4cb87a','#4c8fe6','#8f74dc','#ffffff'];for(var i=0;i<n;i++){var e=document.createElement('i');e.style.left=Math.random()*100+'%';e.style.background=cs[i%cs.length];e.style.animationDuration=(2.2+Math.random()*2.4)+'s';e.style.animationDelay=(Math.random()*0.9)+'s';f.appendChild(e);}setTimeout(function(){f.textContent='';},6000);}
var dlgLines=[],dlgI=0,dlgC=0,dlgDone=null,dlgT=0;
function say(lines,done){dlgLines=lines;dlgI=0;dlgC=0;dlgDone=done;$('dlg').style.display='flex';$('line').textContent='';}
$('say').onclick=function(){if(!dlgLines.length)return;var L=dlgLines[dlgI];if(dlgC<L.length){dlgC=L.length;$('line').textContent=L;return;}sfx('click');dlgI++;dlgC=0;$('line').textContent='';
if(dlgI>=dlgLines.length){dlgLines=[];$('dlg').style.display='none';if(dlgDone)dlgDone();}};
var haloT=ctex(64,64,function(g){var gr=g.createRadialGradient(32,32,2,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(0.4,'rgba(255,230,150,.5)');gr.addColorStop(1,'rgba(255,230,150,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);});
var gemG=new THREE.OctahedronGeometry(0.22),ITEMS=[
{id:'board',name:'칠판',at:[0,3.3,-5.6],stand:[0,-3.0],title:'칠판 옆에 붙은 쪽지',text:'건강 체력의 요소\n· 심폐지구력: 오래달리기, 왕복오래달리기\n· 근력·근지구력: 팔굽혀펴기, 윗몸말아올리기\n· 유연성: 앉아윗몸앞으로굽히기\n· 순발력: 제자리멀리뛰기'},
{id:'body',name:'인체 모형',at:[6.3,3.35,-4.6],stand:[5.2,-3.3],title:'인체 모형의 이름표',text:'넙다리네갈래근\n허벅지 앞쪽에 있는 큰 근육입니다. 무릎을 펼 때 힘을 냅니다. 스쿼트를 하거나 점프할 때 가장 많이 쓰입니다.'},
{id:'chest',name:'낡은 상자',at:[-6.3,1.95,3.8],stand:[-5.1,3],title:'상자 속 건강 수첩',text:'청소년은 하루에 60분 이상, 숨이 조금 찰 정도의 신체 활동을 하는 것이 좋습니다. 한 번에 다 하지 않고 나눠서 해도 됩니다.'},
{id:'table',name:'실험대',at:[0,2.15,-1.8],stand:[0,0.2],title:'실험대 위의 쪽지',text:'준비 운동을 하면 체온과 심박수가 천천히 올라가서 다칠 위험이 줄어듭니다. 운동이 끝난 뒤에는 정리 운동으로 몸을 천천히 식힙니다.'}],
DOOR={id:'door',name:'문',at:[-6,3.3,-5.5],stand:[-6,-4.3]};
ITEMS.concat([DOOR]).forEach(function(it){var dr=it.id==='door';it.gem=new THREE.Mesh(gemG,new THREE.MeshLambertMaterial({color:dr?'#ef6a5e':'#f2c14e',emissive:dr?'#7a2018':'#8a6a10'}));it.gem.position.set(it.at[0],it.at[1],it.at[2]);scene.add(it.gem);
it.halo=new THREE.Sprite(new THREE.SpriteMaterial({map:haloT,color:dr?'#ff9a8a':'#ffe08a',transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));it.halo.position.copy(it.gem.position);scene.add(it.halo);
it.v=new THREE.Vector3(it.at[0],it.at[1]-0.6,it.at[2]);});
var PARTS=[['가슴 근육(큰가슴근)','chest',0,1.95,0.25],['배 근육(배곧은근)','abs',0,1.5,0.22],['위팔 근육','arm',-0.56,1.85,0.1],['위팔 근육','arm',0.56,1.85,0.1],['넙다리네갈래근','thigh',-0.2,0.98,0.17],['넙다리네갈래근','thigh',0.2,0.98,0.17],['종아리 근육(장딴지근)','calf',-0.2,0.45,0.1],['종아리 근육(장딴지근)','calf',0.2,0.45,0.1]].map(function(q){return {name:q[0],key:q[1],v:new THREE.Vector3(6.3+q[2],q[3],-4.6+q[4])};});
var ring=new THREE.Mesh(new THREE.RingGeometry(0.28,0.4,28),new THREE.MeshBasicMaterial({color:'#ffe08a',transparent:true,opacity:0,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.y=0.03;scene.add(ring);var ringL=0;
var found=0,mine=0,locks=0,wrong=0,started=false,done=false,clock=0,pend=null,focus=false,helping=false,doorOpen=false,flashes=[];
function hud(){for(var i=0;i<4;i++)$('g'+i).className='gem'+(i<found?' on':'');for(i=0;i<3;i++){$('l'+i).className='lk'+(i<locks?' on':'');$('l'+i).textContent=i<locks?'🔓':'🔒';}
var s=Math.floor(clock);$('ht').textContent=Math.floor(s/60)+':'+(s%60<10?'0':'')+s%60;}
function mark(it,who){it.found=true;found++;it.gem.material.color.set('#4cb87a');it.gem.material.emissive.set('#1f5a3a');it.gem.scale.set(0.6,0.6,0.6);it.halo.material.color.set('#9af0c0');hud();sfx('clue');
if(who)toast(who+'가 '+it.name+'에서 단서를 찾았어요!');
if(found===4){DOOR.gem.material.color.set('#f2c14e');DOOR.gem.material.emissive.set('#8a6a10');DOOR.halo.material.color.set('#ffe08a');setTimeout(function(){toast('단서를 모두 모았어요. 문으로 가세요!');$('note').textContent='문 위의 보석을 눌러 자물쇠를 풀어 보세요';},2900);}}
function sendHelpers(){if(helping)return;helping=true;var rest=ITEMS.filter(function(it){return !it.found;});
rest.forEach(function(it,i){var n=npcs[i%npcs.length];n.job=it;n.target.set(it.stand[0]+(i?0.6:-0.6),0,it.stand[1]+0.5);});}
function notebook(){var s=ITEMS.filter(function(it){return it.found;}).map(function(it){return '['+it.name+']\n'+it.text;}).join('\n\n');
showCard('clue','모둠 수첩',s||'아직 찾은 단서가 없습니다.',[['닫기']]);}
function trigger(it){if(done)return;
if(it.id==='door'){if(found<4){showCard('info','잠긴 문','자물쇠가 세 개 달려 있습니다. 단서 네 개를 모두 모아야 문제를 읽을 수 있습니다. (지금 '+found+'/4)',[['알겠어요']]);return;}askLock();return;}
if(it.found){showCard('clue',it.title,it.text,[['닫기']]);return;}
if(mine>=2){showCard('info','단서는 한 사람이 2개까지','나는 이미 단서 2개를 열었습니다. 나머지는 모둠 친구가 열어야 합니다.',[['친구에게 부탁하기',sendHelpers,1]]);return;}
mine++;mark(it);showCard('clue',it.title,it.text,[['수첩에 적기',function(){if(mine>=2&&found<4){toast('친구들이 나머지 단서를 찾으러 갑니다');sendHelpers();}},1]]);}
function retry(){showCard('info','자물쇠가 덜컹!','틀렸습니다. 모둠 수첩을 다시 읽어 보세요.',[['수첩 보기',notebook,1],['다시 풀기',askLock]]);}
function askLock(){if(locks===0)showCard('lock','첫째 자물쇠 · 내 차례','오래달리기를 꾸준히 하면 길러지는 체력 요소는 무엇일까요?',[['유연성',retry,0,1],['심폐지구력',function(){locks=1;hud();sfx('unlock');toast('첫째 자물쇠가 열렸어요!');setTimeout(askLock,1000);}],['순발력',retry,0,1]]);
else if(locks===1){var n=npcs[0];showCard('lock','둘째 자물쇠 · '+NAMES[n.kind]+' 차례','청소년에게 권하는 하루 신체 활동 시간은 얼마일까요?\n\n이 문제는 '+NAMES[n.kind]+'만 답할 수 있습니다. 실제 게임에서는 친구에게 수첩 내용을 말로 알려 줘야 합니다.',[['"60분 이상이야!" 하고 알려 주기',function(){toast(NAMES[n.kind]+'가 60분을 골랐어요. 정답!');locks=2;hud();sfx('unlock');setTimeout(askLock,1500);},1]]);}
else if(locks===2)showCard('lock','셋째 자물쇠 · 모둠 전체','스쿼트를 할 때 가장 많이 쓰는 근육을 인체 모형에서 직접 눌러 보세요.',[['인체 모형으로 가기',function(){focus=true;player.target.set(4.6,0,-2.6);npcs.forEach(function(n,i){n.job=null;n.hold=true;n.target.set(3.4+i*0.9,0,-1.5);});$('note').textContent='인체 모형에서 알맞은 근육을 누르세요';},1]]);}
function flash(key,col){BM[key].forEach(function(m){flashes.push({m:m,c:m.material.color.clone(),t:0.7});m.material.color.set(col);});}
function pickPart(pt){if(pt.name==='넙다리네갈래근'){focus=false;locks=3;done=true;hud();sfx('unlock');BM.thigh.forEach(function(m){m.material.color.set('#ffd34d');m.material.emissive=new THREE.Color('#7a5a00');});
$('note').style.display='none';
setTimeout(function(){doorOpen=true;scene.remove(DOOR.gem);scene.remove(DOOR.halo);phase='done';banner('탈출 성공!',2400);confetti(90);sfx('win');
all.forEach(function(o,i){o.hold=true;o.job=null;o.target.set(-6+((i%2)?0.55:-0.55),0,-3.9+i*0.55);});},700);
setTimeout(function(){var s=Math.floor(clock),st=wrong===0?3:wrong<=2?2:1;showCard('win','과학실 탈출!','걸린 시간 '+Math.floor(s/60)+'분 '+(s%60)+'초 · 틀린 횟수 '+wrong+'번\n\n열쇠 조각 하나를 얻었습니다. 실제 게임에서는 여기서 이 방의 스포츠 게임이 열리고, 이기면 복도로 나갑니다.',[['확인',null,1]],st);},3600);}
else{wrong++;sfx('wrong');flash(pt.key,'#6f6494');toast('거기는 '+pt.name+'이에요. 다시 찾아보세요');}}
function scr(v){var q=v.clone().project(cam);return [(q.x+1)/2*window.innerWidth,(1-q.y)/2*window.innerHeight,q.z];}
function nearest(list,e,r){var best=null,bd=r;list.forEach(function(it){var s=scr(it.v);if(s[2]>1)return;var d=Math.hypot(s[0]-e.clientX,s[1]-e.clientY);if(d<bd){bd=d;best=it;}});return best;}
var mode=0,VN=['위','뒤','눈'];
$('vw').onclick=function(){sfx('click');mode=(mode+1)%3;$('vw').textContent='시점: '+VN[mode];};
$('nb').onclick=function(){sfx('click');notebook();};
$('snd').onclick=function(){muted=!muted;$('snd').textContent=muted?'소리 끔':'소리 켬';sfx('click');};
$('fs').onclick=function(){try{var d=document,el=d.documentElement;if(d.fullscreenElement){d.exitFullscreen();}else{var p=el.requestFullscreen&&el.requestFullscreen();if(p&&p.catch)p.catch(function(){toast('이 화면에서는 전체 화면을 쓸 수 없어요');});else if(!el.requestFullscreen)toast('이 화면에서는 전체 화면을 쓸 수 없어요');}}catch(e){toast('이 화면에서는 전체 화면을 쓸 수 없어요');}};
$('go').onclick=function(){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}sfx('unlock');$('title').style.display='none';phase='intro';
say(['거기 너희들! 수업 끝났다고 어디 가려고?','너희는 지금 과학실에 갇혔다. 지금부터 마지막 수행평가를 시작한다!','단서 4개를 찾고 자물쇠 3개를 풀어라. 통과해야 집에 갈 수 있다. 하하하!'],function(){phase='play';started=true;teacher.target.set(6.1,0,4.9);$('top').style.display='flex';$('note').style.display='block';$('note').textContent='반짝이는 금색 보석을 누르면 그곳으로 걸어가 살펴봅니다';banner('과학실',1500);hud();});};
var ray=new THREE.Raycaster(),mp=new THREE.Vector2();
renderer.domElement.addEventListener('pointerdown',function(e){if(cardOpen||!started)return;
if(focus){var pt=nearest(PARTS,e,48);if(pt){pickPart(pt);return;}}
if(!done&&!focus){var it=nearest(ITEMS.concat([DOOR]),e,72);if(it){sfx('step');pend=it;player.target.set(it.stand[0],0,it.stand[1]);ring.position.set(it.stand[0],0.03,it.stand[1]);ringL=0.7;return;}}
mp.x=(e.clientX/window.innerWidth)*2-1;mp.y=-(e.clientY/window.innerHeight)*2+1;
ray.setFromCamera(mp,cam);var hh=ray.intersectObject(floor);
if(hh.length){pend=null;var x=Math.max(-7.3,Math.min(6.9,hh[0].point.x)),z=Math.max(-5,Math.min(5.3,hh[0].point.z));player.target.set(x,0,z);ring.position.set(x,0.03,z);ringL=0.7;sfx('step');}});
'''
LOOP=r'''
var cp=new THREE.Vector3(0,9,13),cl=new THREE.Vector3(0,1,-1),tp=new THREE.Vector3(),tl=new THREE.Vector3(),t=0,last=performance.now();
cam.position.copy(cp);
function loop(now){var dt=Math.min(0.05,(now-last)/1000);last=now;t+=dt;
if(started&&!done){clock+=dt;if(Math.floor(clock)!==Math.floor(clock-dt))hud();}
if(toastT>0){toastT-=dt;if(toastT<=0)$('toast').style.opacity=0;}
if(dlgLines.length){var L=dlgLines[dlgI];if(dlgC<L.length){dlgT+=dt;if(dlgT>0.035){dlgT=0;dlgC++;$('line').textContent=L.slice(0,dlgC);if(dlgC%2===0)sfx('talk');}}}
ITEMS.concat([DOOR]).forEach(function(it,i){it.gem.rotation.y=t*1.5+i;var y=it.at[1]+(it.found?0:Math.sin(t*2.5+i)*0.12);it.gem.position.y=y;it.halo.position.y=y;var hs=(it.found?0.7:1.25)+Math.sin(t*4+i)*0.15;it.halo.scale.set(hs,hs,1);});
if(ringL>0){ringL-=dt;var rs=1+(0.7-ringL)*1.2;ring.scale.set(rs,rs,rs);ring.material.opacity=Math.max(0,ringL/0.7)*0.9;}
for(var fi=flashes.length-1;fi>=0;fi--){var f=flashes[fi];f.t-=dt;if(f.t<=0){f.m.material.color.copy(f.c);flashes.splice(fi,1);}}
if(doorOpen)doorP.rotation.y+=(-1.95-doorP.rotation.y)*Math.min(1,dt*3);
npcs.forEach(function(o){var moving=step(o,dt,t,1.7);if(!moving){if(o.job){if(!o.job.found)mark(o.job,NAMES[o.kind]);o.job=null;o.wait=1.5;}
else if(!o.hold&&started){o.wait-=dt;if(o.wait<0){o.wait=1.5+Math.random()*3;o.target.set((Math.random()*2-1)*6.2,0,0.6+Math.random()*4.2);}}}});
step(teacher,dt,t,1.8);
if(!step(player,dt,t,2.7)&&pend){var q=pend;pend=null;trigger(q);}
var p=player.pos,fx=Math.sin(player.face),fz=Math.cos(player.face),tall=window.innerWidth<window.innerHeight;
if(phase==='title'){tp.set(Math.sin(t*0.18)*9,tall?10:7.5,(tall?13:10)+Math.cos(t*0.18)*2);tl.set(0,1.2,-1.5);}
else if(phase==='intro'){tp.set(2.2,2.1,tall?2.6:0.4);tl.set(0,1.75,-4.2);}
else if(phase==='done'){tp.set(-2.2,tall?6:4.2,tall?4.5:2.2);tl.set(-6,1.1,-5.2);}
else if(focus){tp.set(tall?5.4:4.7,2.2,tall?1.4:-0.4);tl.set(6.3,1.4,-4.6);}
else if(mode===0){tp.set(p.x*0.6,tall?12:9.5,p.z*0.6+(tall?11:9.5));tl.set(p.x*0.6,0.5,p.z*0.6);}
else if(mode===1){tp.set(p.x-fx*4,2.7,p.z-fz*4);tl.set(p.x+fx*2,1.0,p.z+fz*2);}
else{tp.set(p.x+fx*0.3,1.15,p.z+fz*0.3);tl.set(p.x+fx*5,1.0,p.z+fz*5);}
player.g.visible=!(phase==='play'&&mode===2&&!focus);
var k=Math.min(1,dt*(mode===2&&phase==='play'?10:3.5));cp.lerp(tp,k);cl.lerp(tl,k);cam.position.copy(cp);cam.lookAt(cl);
renderer.render(scene,cam);requestAnimationFrame(loop);}
requestAnimationFrame(loop);
'''
A2=A.replace('(function(){','function boot(){',1)
js=A2+ROOM+HELP_PLACE if False else None
# order: A (renderer/scene/cam), HELP (M/add/S/box/cyl), ROOM, TOON, CHARS, GAME, STEP, LOOP
script=A2+HELP+ROOM+TOON+CHARS+GAME+STEP+LOOP+'''}
var booted=false;function go(){if(booted)return;booted=true;boot();}
try{document.fonts.load('40px Jua').then(go,go);}catch(e){go();}
setTimeout(go,1800);
'''
open('index.html','w',encoding='utf-8').write(HEAD+script+'</script>\n</body>\n</html>\n')
open('chk.js','w',encoding='utf-8').write(script)
print(len(script))
