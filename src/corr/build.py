src=open('/home/claude/room2/build.py',encoding='utf-8').read()
ns={}
exec(src[:src.index("A2=A.replace")],ns)
A,HELP,TOON,CHARS,STEP,HEAD,ROOM=[ns[k] for k in ['A','HELP','TOON','CHARS','STEP','HEAD','ROOM']]
def seg(s,a,b):
    i=s.index(a); j=s.index(b,i); return s[i:j]
PRE=ROOM[:ROOM.index('var floorT=')]
PRE=PRE.replace("sc.left=-13;sc.right=13;sc.top=12;sc.bottom=-12;sc.near=1;sc.far=45","sc.left=-24;sc.right=24;sc.top=24;sc.bottom=-24;sc.near=1;sc.far=70").replace("scene.add(dl);","scene.add(dl);scene.add(dl.target);")
assert 'dl.target' in PRE
WALLT=seg(ROOM,'function wallT(','var room=')
WIN=seg(ROOM,'var winT=','[-2.6,1.6].forEach')
DOORT=seg(ROOM,'var doorT=','pic(room,1.5,2.2,null')
MK=seg(CHARS,'var shadowGeo','var player=')
TOON=TOON.replace("var FUR=['#fbf1e4','#f8cf9a','#cfa074','#f4a259','#ffe37d']","var FUR=['#fbf1e4','#f8cf9a','#cfa074','#f4a259','#ffe37d','#a9c4a4']")
assert "'#a9c4a4'" in TOON
i=HEAD.index('<div id="top">'); j=HEAD.index('</div>\n<style>\n#title')
HEAD=HEAD[:i]+'''<div id="top">
<div><span id="room">4층</span><span id="hud"><span id="hk">열쇠 1/10</span><span id="hz">잡힌 횟수 0</span><span id="ht">0:00</span></span></div>
<div><button class="btn" id="snd">소리 켬</button></div>
'''+HEAD[j:]
HEAD=HEAD.replace('<title>과학실 탈출 체험판</title>','<title>학교 복도 체험판</title>')
HEAD=HEAD.replace('마지막 수행평가 · 과학실 체험판','좀비 복도 체험판 · 4층에서 1층까지')
i=HEAD.index('<meta name="claude:search"');j=HEAD.index('>',i)+1
HEAD=HEAD[:i]+'<meta name="claude:search" content="체육 방탈출 게임의 복도 체험판. 바를 정 자 모양으로 생긴 4층짜리 학교 복도에서 동물 캐릭터를 조이스틱으로 움직여 좀비를 피해 다니며 방에서 열쇠를 모으고, 계단과 엘리베이터로 1층 교문까지 내려간다. 잡히면 체력 단련실에서 운동을 해야 풀려난다. 3D 추격 탈출 게임 미리보기.">'+HEAD[j:]
HEAD=HEAD.replace('<script src="https://cdnjs','''<style>
#mini{position:absolute;right:10px;top:58px;width:170px;height:132px;background:rgba(251,243,226,.92);border:3px solid var(--ink);border-radius:12px;box-shadow:0 4px 0 var(--ink);pointer-events:none;display:none}
#act{position:absolute;left:50%;bottom:84px;transform:translateX(-50%);display:none;font-size:19px;padding:12px 24px;white-space:nowrap}
#joy{position:absolute;width:110px;height:110px;margin:-55px 0 0 -55px;border-radius:50%;border:3px solid rgba(255,255,255,.7);background:rgba(255,255,255,.12);pointer-events:none;display:none}
#knob{position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;background:rgba(242,182,50,.9);border:3px solid var(--ink)}
#fade{position:absolute;inset:0;background:#1b1630;opacity:0;transition:opacity .35s;pointer-events:none;display:flex;align-items:center;justify-content:center;color:#fff;font-size:clamp(60px,16vw,130px)}
#jail{position:absolute;inset:0;background:rgba(27,22,48,.82);display:none;align-items:center;justify-content:center;padding:16px}
#jbox{background:var(--paper);border:4px solid var(--ink);border-radius:22px;box-shadow:0 8px 0 var(--ink);max-width:440px;width:100%;box-sizing:border-box;padding:0 0 20px;overflow:hidden;text-align:center;animation:pop .28s}
#jbox h2{margin:0;font-size:22px;padding:12px;background:var(--red);color:#fff;border-bottom:4px solid var(--ink)}
#jbox p{margin:14px 20px;font-size:16px;line-height:1.6}
#jbar{margin:0 24px;height:22px;border:3px solid var(--ink);border-radius:999px;background:#fff;overflow:hidden}#jfill{height:100%;width:0;background:var(--green);transition:width .1s}
#jn{font-size:34px;margin:8px 0}
#jbtn{font-size:24px;padding:18px 40px;border-radius:22px}
#danger{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 90px 30px rgba(239,106,94,0);transition:box-shadow .3s}
</style>
<canvas id="mini" width="340" height="264"></canvas>
<div id="danger"></div>
<div id="joy"><div id="knob"></div></div>
<button class="btn gold" id="act"></button>
<div id="jail"><div id="jbox"><h2>체력 단련실</h2><p id="jp"></p><div id="jbar"><div id="jfill"></div></div><div id="jn">0 / 60</div><button class="btn gold" id="jbtn">하나, 둘!</button></div></div>
<div id="fade"></div>
<script src="https://cdnjs''',1)
assert 'id="mini"' in HEAD and 'id="hk"' in HEAD

MAP=PRE+WALLT+WIN+DOORT+r'''
var corrT=ctex(256,256,function(g,w,h){g.fillStyle='#aab3b0';g.fillRect(0,0,w,h);g.fillStyle='#9ea8a5';g.fillRect(0,0,128,128);g.fillRect(128,128,128,128);speck(g,w,h,900,'rgba(40,50,60,.10)');speck(g,w,h,300,'rgba(255,255,255,.16)');g.strokeStyle='rgba(60,70,80,.35)';g.lineWidth=2;g.strokeRect(1,1,126,126);g.strokeRect(129,1,126,126);g.strokeRect(1,129,126,126);g.strokeRect(129,129,126,126);},[2,2]);
var lockT=ctex(256,256,function(g,w,h){g.fillStyle='#5fa8a0';g.fillRect(0,0,w,h);for(var i=0;i<4;i++){var x=i*64;g.strokeStyle='#2f2745';g.lineWidth=4;g.strokeRect(x+2,3,60,h-6);g.fillStyle='rgba(0,0,0,.25)';for(var k=0;k<4;k++)g.fillRect(x+14,22+k*11,36,5);g.fillStyle='#e0b040';g.fillRect(x+48,h/2-12,6,24);}});
var CS=5,cells={},clist=[];
function ck(a,b){return a+','+b;}
function setc(a,b){if(!cells[ck(a,b)]){cells[ck(a,b)]=1;clist.push([a,b]);}}
(function(){var i;for(i=-8;i<=8;i++){setc(i,-6);setc(i,6);}for(i=-6;i<=6;i++)setc(0,i);for(i=0;i<=5;i++)setc(i,0);for(i=0;i<=6;i++)setc(-4,i);})();
function isC(a,b){return cells[ck(a,b)]===1;}
function cellOf(v){return Math.round(v/CS);}
function walk(x,z){var m=0.8;return isC(cellOf(x-m),cellOf(z-m))&&isC(cellOf(x+m),cellOf(z-m))&&isC(cellOf(x-m),cellOf(z+m))&&isC(cellOf(x+m),cellOf(z+m));}
var room=new THREE.Group();scene.add(room);
var ground=new THREE.Mesh(new THREE.PlaneGeometry(140,110),new THREE.MeshLambertMaterial({color:'#221c36'}));ground.rotation.x=-Math.PI/2;ground.position.y=-0.32;room.add(ground);
var fm=TXM(corrT),wm=TXM(wallT(1.3)),fg=box(CS,0.3,CS),wgx=box(CS+0.3,2.4,0.3),wgz=box(0.3,2.4,CS+0.3),capx=box(CS+0.5,0.16,0.5),capz=box(0.5,0.16,CS+0.5),capm=M('#e0b040');
var DIR={N:[0,-1],S:[0,1],E:[1,0],W:[-1,0]},freeWalls=[];
function wpos(a,b,d,off){var o=off===undefined?0.17:off;if(d==='N')return {x:a*CS,z:b*CS-2.5+o,ry:0};if(d==='S')return {x:a*CS,z:b*CS+2.5-o,ry:Math.PI};if(d==='E')return {x:a*CS+2.5-o,z:b*CS,ry:-Math.PI/2};return {x:a*CS-2.5+o,z:b*CS,ry:Math.PI/2};}
clist.forEach(function(c){var m=new THREE.Mesh(fg,fm);m.position.set(c[0]*CS,-0.15,c[1]*CS);m.receiveShadow=true;room.add(m);
['N','S','E','W'].forEach(function(d){var v=DIR[d];if(isC(c[0]+v[0],c[1]+v[1]))return;var p=wpos(c[0],c[1],d,0),ns=d==='N'||d==='S';
var w=new THREE.Mesh(ns?wgx:wgz,wm);w.position.set(p.x,1.2,p.z);w.castShadow=true;w.receiveShadow=true;room.add(w);
var cp2=new THREE.Mesh(ns?capx:capz,capm);cp2.position.set(p.x,2.48,p.z);room.add(cp2);freeWalls.push([c[0],c[1],d]);});});
function takeWall(a,b,d){freeWalls=freeWalls.filter(function(w){return !(w[0]===a&&w[1]===b&&w[2]===d);});}
function signT(text,col,fg2){return ctex(384,112,function(g,w,h){g.fillStyle=col;rr(g,5,5,w-10,h-10,22);g.fill();g.strokeStyle='#2f2745';g.lineWidth=9;g.stroke();g.fillStyle=fg2||'#2f2745';g.font='58px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText(text,w/2,60);});}
function wallPic(w,h,t,a,b,d,y,lit){var p=wpos(a,b,d);return pic(room,w,h,t,p.x,y,p.z,p.ry,lit);}
function front(a,b,d,dist){var p=wpos(a,b,d,0),v=DIR[d];return [p.x-v[0]*dist,p.z-v[1]*dist];}
var doorMat=TXM(doorT),FEAT=[];
function mkDoor(a,b,d,name,col){takeWall(a,b,d);var g=new THREE.Group(),p=wpos(a,b,d);g.position.set(p.x,0,p.z);g.rotation.y=p.ry;room.add(g);
var dm=new THREE.Mesh(new THREE.PlaneGeometry(1.8,2.25),doorMat);dm.position.set(0,1.13,0.01);g.add(dm);
add(g,box(2.1,0.16,0.14),'#e0b040',0,2.32,0.05);add(g,box(0.14,2.3,0.14),'#e0b040',-0.98,1.15,0.05);add(g,box(0.14,2.3,0.14),'#e0b040',0.98,1.15,0.05);
var sg=new THREE.Mesh(new THREE.PlaneGeometry(1.9,0.55),new THREE.MeshBasicMaterial({map:signT(name,col||'#fbf3e2')}));sg.position.set(0,2.72,0.06);g.add(sg);
return {g:g,sign:sg,at:front(a,b,d,1.5),name:name};}
var ROOMS={4:[['과학실',2,-6,'N'],['음악실',-5,-6,'N'],['도서관',4,0,'N']],3:[['교실',-6,6,'S'],['교무실',5,-6,'N']],2:[['급식실',-3,-6,'S'],['보건실',3,6,'N'],['강당',-4,3,'W']],1:[['체육관',-6,-6,'N'],['운동장',6,6,'S']]};
[4,3,2,1].forEach(function(f){ROOMS[f].forEach(function(r){var d=mkDoor(r[1],r[2],r[3],r[0]);d.type='room';d.floor=f;d.done=false;FEAT.push(d);});});
var gate=mkDoor(0,6,'S','교문','#f2b632');gate.type='gate';gate.floor=1;FEAT.push(gate);
var jailD=mkDoor(-4,0,'N','체력 단련실','#ef6a5e');jailD.type='jail';jailD.floor=0;FEAT.push(jailD);
var elev=(function(){takeWall(5,0,'E');var g=new THREE.Group(),p=wpos(5,0,'E');g.position.set(p.x,0,p.z);g.rotation.y=p.ry;room.add(g);
add(g,box(1.0,2.2,0.08),'#c5c9d4',-0.52,1.1,0.03);add(g,box(1.0,2.2,0.08),'#b3b8c6',0.52,1.1,0.03);add(g,box(2.4,0.2,0.16),'#6f7488',0,2.32,0.05);add(g,box(0.16,2.3,0.16),'#6f7488',-1.12,1.15,0.05);add(g,box(0.16,2.3,0.16),'#6f7488',1.12,1.15,0.05);add(g,box(0.2,0.3,0.06),'#f2b632',1.45,1.2,0.04);
var sg=new THREE.Mesh(new THREE.PlaneGeometry(2.2,0.55),new THREE.MeshBasicMaterial({map:signT('엘리베이터','#4c8fe6','#fff')}));sg.position.set(0,2.75,0.06);g.add(sg);
return {g:g,at:front(5,0,'E',1.5),type:'elev',floor:0,name:'엘리베이터'};})();FEAT.push(elev);
var tapeT=ctex(256,64,function(g,w,h){for(var i=-1;i<9;i++){g.fillStyle=i%2?'#2f2745':'#f2b632';g.beginPath();g.moveTo(i*32,0);g.lineTo(i*32+32,0);g.lineTo(i*32+64,h);g.lineTo(i*32+32,h);g.fill();}});
function mkStair(a,b,d,top){takeWall(a,b,d);var g=new THREE.Group(),p=wpos(a,b,d);g.position.set(p.x,0,p.z);g.rotation.y=p.ry;room.add(g);
for(var i=0;i<5;i++)add(g,box(3.2,0.22,0.5),i%2?'#8d93a8':'#9ea4b6',0,0.11+i*0.2,0.3+(4-i)*0.5-2.2+1.9);
add(g,box(0.14,1.1,2.6),'#6f4526',-1.7,0.75,1.3);add(g,box(0.14,1.1,2.6),'#6f4526',1.7,0.75,1.3);
var sg=new THREE.Mesh(new THREE.PlaneGeometry(1.6,0.55),new THREE.MeshBasicMaterial({map:signT('계단','#4cb87a','#fff')}));sg.position.set(0,2.72,0.06);g.add(sg);
var tp=new THREE.Group();[0.9,1.5].forEach(function(y,k){var m=new THREE.Mesh(new THREE.PlaneGeometry(3.6,0.28),new THREE.MeshBasicMaterial({map:tapeT,side:THREE.DoubleSide}));m.position.set(0,y,2.75);m.rotation.z=k?0.12:-0.12;tp.add(m);});g.add(tp);
var s={g:g,tape:tp,at:front(a,b,d,3.3),type:'stair',top:top,floor:0,name:'계단'};FEAT.push(s);return s;}
var stA=mkStair(-8,-6,'W',4),stB=mkStair(8,6,'E',3),stC=mkStair(8,-6,'E',2);
freeWalls.forEach(function(w,i){var hsh=(w[0]*7+w[1]*13+i*5)%10;if(hsh<0)hsh+=10;if(hsh<2)wallPic(4.2,1.9,lockT,w[0],w[1],w[2],1.0);else if(hsh===4||hsh===7)wallPic(2.6,1.5,winT,w[0],w[1],w[2],1.45,true);});
var numM=[4,3,2,1].map(function(f){return ctex(256,256,function(g,w,h){g.clearRect(0,0,w,h);g.fillStyle='rgba(47,39,69,.55)';g.font='200px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText(f+'F',w/2,h/2+10);});});
var numMat=new THREE.MeshBasicMaterial({map:numM[0],transparent:true,depthWrite:false});
[[0,-6],[0,6],[0,0],[-4,6],[-7,-6],[7,6],[7,-6],[4,0]].forEach(function(c){var m=new THREE.Mesh(new THREE.PlaneGeometry(3.4,3.4),numMat);m.rotation.x=-Math.PI/2;m.position.set(c[0]*CS,0.012,c[1]*CS);room.add(m);});
'''
GAME=MK+r'''
function $(id){return document.getElementById(id);}
var player=makeChar('b',10,-30,0,0),buddy=makeChar('b',8.6,-30,3,10);player.sh.visible=false;buddy.sh.visible=false;player.face=Math.PI;
function tag(o,text,col){var t=ctex(256,80,function(g){g.fillStyle=col;rr(g,6,8,244,62,31);g.fill();g.strokeStyle='#2f2745';g.lineWidth=6;g.stroke();g.fillStyle=col==='#f2b632'?'#2f2745':'#fff';g.font='38px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText(text,128,41);});
var sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false,transparent:true}));sp.scale.set(1.2,0.375,1);sp.position.y=2.2;sp.renderOrder=5;o.g.add(sp);}
tag(player,'나','#f2b632');tag(buddy,'짝 여우','#4c6fd0');
var zombies=[];for(var zi=0;zi<8;zi++){var z=makeChar(['p','g','r','b'][zi%4],0,0,5,[6,0,7,10][zi%4]);z.sh.visible=false;var u=z.model.userData;
u.eyes[0].material.color.set('#f4f7e8');u.eyes[2].material.color.set('#f4f7e8');u.eyes[1].material.color.set('#3a2a22');u.eyes[3].material.color.set('#3a2a22');
u.arms.forEach(function(a){a.forEach(function(m){m.userData.b.z+=0.22;m.userData.b.y+=0.14;});});z.tc=[0,0];zombies.push(z);}
var AC=null,muted=false;
function tone(f,t0,d,type,v){if(!AC||muted)return;try{var o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime+t0;o.type=type||'triangle';o.frequency.value=f;g.gain.setValueAtTime(0.0001,n);g.gain.linearRampToValueAtTime(v||0.12,n+0.012);g.gain.exponentialRampToValueAtTime(0.0001,n+d);o.connect(g);g.connect(AC.destination);o.start(n);o.stop(n+d+0.03);}catch(e){}}
function sfx(n){if(n==='click')tone(720,0,0.06,'square',0.04);
if(n==='key')[660,880,1320].forEach(function(f,i){tone(f,i*0.08,0.2);});
if(n==='caught'){tone(220,0,0.25,'sawtooth',0.09);tone(165,0.15,0.3,'sawtooth',0.09);tone(110,0.32,0.45,'sawtooth',0.09);}
if(n==='floor'){tone(523,0,0.12);tone(392,0.12,0.2);}
if(n==='ding'){tone(988,0,0.3,'sine',0.1);}
if(n==='rep')tone(440+Math.random()*60,0,0.05,'square',0.04);
if(n==='free')[523,659,784,1047].forEach(function(f,i){tone(f,i*0.1,0.3);});
if(n==='win')[523,659,784,1047,1319,1568].forEach(function(f,i){tone(f,i*0.12,0.4);});
if(n==='beat')tone(70,0,0.12,'sine',0.16);}
var ov=$('ov'),card=$('card'),cardOpen=false,toastT=0,phase='title';
function showCard(kind,title,text,btns){card.className=kind;$('ct').textContent=title;$('cb').textContent=text;$('stars').style.display='none';var b=$('btns');b.textContent='';
btns.forEach(function(q){var e=document.createElement('button');e.className='btn'+(q[2]?' gold':'');e.appendChild(document.createTextNode(q[0]));e.onclick=function(){sfx('click');hideCard();if(q[1])q[1]();};b.appendChild(e);});
ov.style.display='flex';cardOpen=true;joyOff();}
function hideCard(){ov.style.display='none';cardOpen=false;}
function toast(s){var e=$('toast');e.textContent=s;e.style.opacity=1;toastT=2.8;}
function banner(s,ms){var e=$('banner');e.textContent=s;e.style.display='none';void e.offsetWidth;e.style.display='block';setTimeout(function(){e.style.display='none';},ms||1600);}
function confetti(n){var f=$('fx'),cs=['#f2b632','#ef6a5e','#4cb87a','#4c8fe6','#8f74dc','#ffffff'];for(var i=0;i<n;i++){var e=document.createElement('i');e.style.left=Math.random()*100+'%';e.style.background=cs[i%cs.length];e.style.animationDuration=(2.2+Math.random()*2.4)+'s';e.style.animationDelay=(Math.random()*0.9)+'s';f.appendChild(e);}setTimeout(function(){f.textContent='';},6000);}
var floorN=4,keys=1,caught=0,clock=0,started=false,done=false,safeT=0,elevCD=0,jailed=false,reps=0,near=null,dist={},pcell='',trail=[],beatT=0;
var doneT=signT('완료','#4cb87a','#fff');
function hud(){$('room').textContent=floorN+'층';$('hk').textContent='열쇠 '+keys+'/10';$('hz').textContent='잡힌 횟수 '+caught;var s=Math.floor(clock);$('ht').textContent=Math.floor(s/60)+':'+(s%60<10?'0':'')+s%60;}
function stairOn(s){return s.top===floorN||s.top-1===floorN;}
function bfs(){dist={};var pc=[cellOf(player.pos.x),cellOf(player.pos.z)];if(!isC(pc[0],pc[1]))return;var q=[pc];dist[ck(pc[0],pc[1])]=0;
while(q.length){var c=q.shift(),d0=dist[ck(c[0],c[1])];[[0,-1],[0,1],[1,0],[-1,0]].forEach(function(v){var a=c[0]+v[0],b=c[1]+v[1];if(isC(a,b)&&dist[ck(a,b)]===undefined){dist[ck(a,b)]=d0+1;q.push([a,b]);}});}}
function spawnZ(){bfs();var far=clist.filter(function(c){return (dist[ck(c[0],c[1])]||0)>=7;});zombies.forEach(function(z){var c=far[Math.floor(Math.random()*far.length)];z.pos.set(c[0]*CS,0,c[1]*CS);z.target.copy(z.pos);z.tc=[c[0],c[1]];z.g.position.copy(z.pos);});}
function setFloor(f,msg){floorN=f;numMat.map=numM[4-f];numMat.needsUpdate=true;
FEAT.forEach(function(x){if(x.type==='room'||x.type==='gate')x.g.visible=x.floor===f;if(x.type==='stair')x.tape.visible=!stairOn(x);});
spawnZ();safeT=4;trail=[];buddy.pos.copy(player.pos);buddy.target.copy(player.pos);hud();if(msg)banner(f+'층',1400);}
function goFloor(f){joyOff();var fd=$('fade');fd.textContent=f+'층';fd.style.opacity=1;sfx('floor');phase='move';setTimeout(function(){setFloor(f);setTimeout(function(){fd.style.opacity=0;phase='play';},450);},420);}
function act(x){if(!x||cardOpen||jailed||phase!=='play')return;sfx('click');
if(x.type==='room'){if(x.done){toast(x.name+'의 열쇠는 이미 얻었어요');return;}
showCard('info',x.name,'여기서 방탈출이 시작됩니다. 쪽지를 찾고 문제를 풀면 이 방의 스포츠 게임이 열립니다.\n\n체험판에서는 방 안을 건너뛰고 바로 열쇠 조각을 받습니다. 방 안에 있는 동안은 좀비가 들어오지 못합니다.',[['열쇠 받고 복도로 나가기',function(){x.done=true;keys++;x.sign.material.map=doneT;x.sign.material.needsUpdate=true;sfx('key');toast(x.name+' 열쇠 조각을 얻었어요! ('+keys+'/10)');safeT=3;hud();},1],['아직 안 들어가기']]);}
else if(x.type==='stair'){if(!stairOn(x)){toast('이 계단은 공사 중이라 막혀 있어요. 다른 계단을 찾아보세요');return;}goFloor(x.top===floorN?floorN-1:floorN+1);}
else if(x.type==='elev'){if(floorN===1){toast('여기가 1층이에요');return;}if(elevCD>0){toast('엘리베이터가 쉬는 중이에요. '+Math.ceil(elevCD)+'초 뒤에 다시 탈 수 있어요');return;}elevCD=30;sfx('ding');toast('엘리베이터는 한 층만 내려갑니다');goFloor(floorN-1);}
else if(x.type==='jail'){toast('체력 단련실이에요. 좀비에게 잡히면 여기로 끌려옵니다');}
else if(x.type==='gate'){if(keys<8){showCard('info','잠긴 교문','열쇠 조각이 8개 있어야 보스방에 들어갈 수 있습니다. 지금 '+keys+'개입니다. 다른 층의 방을 더 돌아보세요.',[['알겠어요',null,1]]);return;}
done=true;phase='done';sfx('win');confetti(90);banner('보스방 도착!',2400);setTimeout(function(){var s=Math.floor(clock);showCard('win','교문 앞 보스방','열쇠 '+keys+'개를 모아 1층 교문에 도착했습니다.\n걸린 시간 '+Math.floor(s/60)+'분 '+(s%60)+'초 · 잡힌 횟수 '+caught+'번\n\n실제 게임에서는 모둠 전원이 여기에 모이면 체육 선생님과의 보스전이 시작됩니다.',[['확인',null,1]]);},2500);}}
$('act').onclick=function(){act(near);};
function goJail(){jailed=true;caught++;reps=0;joyOff();sfx('caught');hud();$('jp').textContent='좀비에게 잡혔습니다! 폰을 흔들거나 아래 버튼을 빠르게 눌러서 운동 60회를 채우면 나갈 수 있습니다.';$('jfill').style.width='0%';$('jn').textContent='0 / 60';$('jail').style.display='flex';}
function rep(){if(!jailed)return;reps++;sfx('rep');$('jfill').style.width=Math.min(100,reps/60*100)+'%';$('jn').textContent=reps+' / 60';
if(reps>=60){jailed=false;$('jail').style.display='none';sfx('free');var a=jailD.at;player.pos.set(a[0],0,a[1]+1.5);player.target.copy(player.pos);trail=[];buddy.pos.set(a[0]+1.2,0,a[1]+1.5);buddy.target.copy(buddy.pos);safeT=5;spawnZ();toast('체력 단련실에서 나왔어요! 5초 동안은 좀비가 못 잡아요');}}
$('jbtn').onclick=function(){try{if(window.DeviceMotionEvent&&DeviceMotionEvent.requestPermission&&!rep.asked){rep.asked=true;DeviceMotionEvent.requestPermission().catch(function(){});}}catch(e){}rep();};
var lastA=null,lastShake=0;
try{window.addEventListener('devicemotion',function(e){var a=e.accelerationIncludingGravity;if(!a||!jailed)return;var m=Math.sqrt(a.x*a.x+a.y*a.y+a.z*a.z);if(lastA!==null&&Math.abs(m-lastA)>9&&performance.now()-lastShake>220){lastShake=performance.now();rep();}lastA=m;});}catch(e){}
$('snd').onclick=function(){muted=!muted;$('snd').textContent=muted?'소리 끔':'소리 켬';sfx('click');};
$('go').onclick=function(){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}sfx('key');$('title').style.display='none';
showCard('info','과학실을 탈출했다!','하지만 복도에는 운동을 안 해서 몸이 굳어 버린 좀비들이 돌아다닙니다.\n\n· 화면을 누른 채 끌면 그 방향으로 걷습니다. (키보드는 방향키)\n· 방에 들어가 열쇠 조각을 모으세요. 8개가 있어야 1층 교문이 열립니다.\n· 계단은 층마다 열린 곳이 다릅니다. 엘리베이터는 한 번에 한 층만 내려갑니다.\n· 좀비에게 잡히면 체력 단련실로 끌려갑니다.',[['출발',function(){phase='play';started=true;$('top').style.display='flex';$('mini').style.display='block';$('note').style.display='block';$('note').textContent='화면을 누른 채 끌어서 움직이세요';setFloor(4,true);FEAT[0].done=true;FEAT[0].sign.material.map=doneT;FEAT[0].sign.material.needsUpdate=true;},1]]);};
var joy=null,jx=0,jz=0,keysDown={};
function joyOff(){joy=null;jx=0;jz=0;$('joy').style.display='none';}
renderer.domElement.addEventListener('pointerdown',function(e){if(phase!=='play'||cardOpen||jailed)return;joy={id:e.pointerId,x:e.clientX,y:e.clientY};var j=$('joy');j.style.left=e.clientX+'px';j.style.top=e.clientY+'px';j.style.display='block';$('knob').style.transform='translate(0px,0px)';$('note').style.display='none';try{renderer.domElement.setPointerCapture(e.pointerId);}catch(er){}});
renderer.domElement.addEventListener('pointermove',function(e){if(!joy||e.pointerId!==joy.id)return;var dx=e.clientX-joy.x,dy=e.clientY-joy.y,l=Math.sqrt(dx*dx+dy*dy),mx=Math.min(l,50);if(l>10){jx=dx/l;jz=dy/l;}else{jx=0;jz=0;}$('knob').style.transform='translate('+(l?dx/l*mx:0)+'px,'+(l?dy/l*mx:0)+'px)';});
function pup(e){if(joy&&e.pointerId===joy.id)joyOff();}
renderer.domElement.addEventListener('pointerup',pup);renderer.domElement.addEventListener('pointercancel',pup);
window.addEventListener('keydown',function(e){keysDown[e.key]=1;if(e.key===' '||e.key==='Enter'){if(jailed)rep();else act(near);}});window.addEventListener('keyup',function(e){keysDown[e.key]=0;});
var mc=$('mini').getContext('2d');
function mini(){var g=mc,w=340,h=264,s=17,ox=w/2,oz=h/2;g.clearRect(0,0,w,h);g.fillStyle='#6c5a9a';clist.forEach(function(c){g.fillRect(ox+c[0]*s-s/2,oz+c[1]*s-s/2,s+0.5,s+0.5);});
FEAT.forEach(function(x){if((x.type==='room'||x.type==='gate')&&x.floor!==floorN)return;if(x.type==='stair'&&!stairOn(x))return;var px=ox+x.at[0]/CS*s,pz=oz+x.at[1]/CS*s;
g.fillStyle=x.type==='room'?(x.done?'#4cb87a':'#f2b632'):x.type==='gate'?'#ffffff':x.type==='stair'?'#9af0c0':x.type==='elev'?'#7fd0ff':'#ef6a5e';g.beginPath();g.arc(px,pz,6,0,7);g.fill();g.strokeStyle='#2f2745';g.lineWidth=2;g.stroke();});
g.fillStyle='#fff';g.beginPath();g.arc(ox+player.pos.x/CS*s,oz+player.pos.z/CS*s,5,0,7);g.fill();g.strokeStyle='#2f2745';g.lineWidth=3;g.stroke();}
'''
LOOP=r'''
var cp=new THREE.Vector3(0,40,50),cl=new THREE.Vector3(0,0,0),tp=new THREE.Vector3(),tl=new THREE.Vector3(),t=0,last=performance.now(),tick=0;
cam.position.copy(cp);
function loop(now){var dt=Math.min(0.05,(now-last)/1000);last=now;t+=dt;var p=player.pos,run=phase==='play'&&!cardOpen&&!jailed;
if(toastT>0){toastT-=dt;if(toastT<=0)$('toast').style.opacity=0;}
if(run){clock+=dt;if(elevCD>0)elevCD-=dt;if(safeT>0)safeT-=dt;
var dx=jx,dz=jz;if(keysDown.ArrowLeft||keysDown.a)dx=-1;if(keysDown.ArrowRight||keysDown.d)dx=1;if(keysDown.ArrowUp||keysDown.w)dz=-1;if(keysDown.ArrowDown||keysDown.s)dz=1;
var l=Math.sqrt(dx*dx+dz*dz);if(l>0.01){dx/=l;dz/=l;var nx=p.x+dx*1.1,nz=p.z+dz*1.1;if(walk(nx,nz))player.target.set(nx,0,nz);else if(walk(nx,p.z))player.target.set(nx,0,p.z);else if(walk(p.x,nz))player.target.set(p.x,0,nz);else player.target.copy(p);}else player.target.copy(p);
step(player,dt,t,6.2);
if(!trail.length||trail[trail.length-1].distanceTo(p)>0.45){trail.push(p.clone());if(trail.length>40)trail.shift();}
if(trail.length>4)buddy.target.copy(trail[trail.length-5]);step(buddy,dt,t,6.4);
var pk=ck(cellOf(p.x),cellOf(p.z));if(pk!==pcell){pcell=pk;bfs();}
var nearest=99;zombies.forEach(function(z,i){var zc=[cellOf(z.pos.x),cellOf(z.pos.z)],dz0=dist[ck(zc[0],zc[1])],chase=dz0!==undefined&&dz0<=8&&safeT<=0;
var arrived=Math.abs(z.pos.x-z.target.x)+Math.abs(z.pos.z-z.target.z)<0.15;
if(chase){if(dz0===0)z.target.copy(p);else if(arrived||z.mode!=='c'){var best=null,bd=dz0;[[0,-1],[0,1],[1,0],[-1,0]].forEach(function(v){var d1=dist[ck(zc[0]+v[0],zc[1]+v[1])];if(d1!==undefined&&d1<bd){bd=d1;best=[zc[0]+v[0],zc[1]+v[1]];}});if(best){z.tc=best;z.target.set(best[0]*CS+Math.sin(i*2.3)*1.1,0,best[1]*CS+Math.cos(i*1.7)*1.1);}}z.mode='c';}
else{if(arrived||z.mode==='c'){var opts=[];[[0,-1],[0,1],[1,0],[-1,0]].forEach(function(v){if(isC(zc[0]+v[0],zc[1]+v[1]))opts.push([zc[0]+v[0],zc[1]+v[1]]);});var o2=opts.filter(function(c){return !(z.pc&&c[0]===z.pc[0]&&c[1]===z.pc[1]);});if(!o2.length)o2=opts;var c2=o2[Math.floor(Math.random()*o2.length)];z.pc=zc;z.tc=c2;z.target.set(c2[0]*CS+Math.sin(i*2.3)*1.1,0,c2[1]*CS+Math.cos(i*1.7)*1.1);}z.mode='w';}
step(z,dt,t,chase?4.4:2.2);var dd=z.pos.distanceTo(p);if(dd<nearest)nearest=dd;if(dd<1.15&&safeT<=0&&!jailed)goJail();});
beatT-=dt;if(nearest<14&&beatT<=0){sfx('beat');beatT=nearest<7?0.38:0.7;}
$('danger').style.boxShadow='inset 0 0 90px 30px rgba(239,106,94,'+(nearest<12?Math.min(0.55,(12-nearest)/12*0.6).toFixed(2):0)+')';
player.g.visible=safeT<=0||Math.floor(t*10)%2===0;
near=null;var nd=3.2;FEAT.forEach(function(x){if((x.type==='room'||x.type==='gate')&&x.floor!==floorN)return;var d=Math.hypot(x.at[0]-p.x,x.at[1]-p.z);if(d<nd){nd=d;near=x;}});
var ab=$('act');if(near){ab.style.display='block';ab.textContent=near.type==='room'?(near.done?near.name+' (완료)':near.name+' 들어가기'):near.type==='stair'?(stairOn(near)?(near.top===floorN?(floorN-1)+'층으로 내려가기':(floorN+1)+'층으로 올라가기'):'계단 (공사 중)'):near.type==='elev'?(elevCD>0?'엘리베이터 ('+Math.ceil(elevCD)+'초)':'엘리베이터 타기'):near.type==='gate'?'교문 열기':'체력 단련실';}else ab.style.display='none';
tick+=dt;if(tick>0.2){tick=0;mini();hud();}}
else{$('act').style.display='none';if(phase==='title'||phase==='done')zombies.forEach(function(z){step(z,dt,t,0);});}
var tall=window.innerWidth<window.innerHeight;
if(phase==='title'){tp.set(Math.sin(t*0.12)*30,tall?62:44,(tall?62:48)+Math.cos(t*0.12)*6);tl.set(0,0,0);}
else{tp.set(p.x,tall?24:19,p.z+(tall?13:11.5));tl.set(p.x,0.6,p.z-0.8);}
var k=Math.min(1,dt*(phase==='title'?2:6));cp.lerp(tp,k);cl.lerp(tl,k);cam.position.copy(cp);cam.lookAt(cl);
dl.position.set(p.x-14,18,p.z+7);dl.target.position.set(p.x,0,p.z);
renderer.render(scene,cam);requestAnimationFrame(loop);}
spawnZ();requestAnimationFrame(loop);
'''
A2=A.replace('(function(){','function boot(){',1).replace("new THREE.PerspectiveCamera(50,1,0.1,100)","new THREE.PerspectiveCamera(50,1,0.1,220)")
assert '0.1,220' in A2
script=A2+HELP+MAP+TOON+GAME+STEP+LOOP+'''}
var booted=false;function go(){if(booted)return;booted=true;document.body.style.visibility='visible';boot();}
try{var txt=document.documentElement.textContent;Promise.all([document.fonts.load('400 40px Jua',txt),document.fonts.load('400 16px Jua','0123456789 ×·:/!?F')]).then(go,go);}catch(e){go();}
setTimeout(go,7000);
'''
HEAD=HEAD.replace("html,body{margin:0;height:100%;overflow:hidden;background:#2a2340;","html{background:#2a2340}body{visibility:hidden}b,h1,h2,strong{font-weight:400}\nhtml,body{margin:0;height:100%;overflow:hidden;background:#2a2340;")
open('index.html','w',encoding='utf-8').write(HEAD+script+'</script>\n</body>\n</html>\n')
open('chk.js','w',encoding='utf-8').write(script)
print(len(script))
