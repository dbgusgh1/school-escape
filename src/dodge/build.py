src=open('/home/claude/room2/build.py',encoding='utf-8').read()
ns={}
exec(src[:src.index("A2=A.replace")],ns)
A,HELP,TOON,CHARS,STEP,HEAD,ROOM=[ns[k] for k in ['A','HELP','TOON','CHARS','STEP','HEAD','ROOM']]
def seg(s,a,b):
    i=s.index(a); j=s.index(b,i); return s[i:j]
PRE=ROOM[:ROOM.index('var floorT=')]
WALLT=seg(ROOM,'function wallT(','var room=')
WIN=seg(ROOM,'var winT=','[-2.6,1.6].forEach')
MK=seg(CHARS,'var shadowGeo','var player=')
A=A.replace('renderer.shadowMap.enabled=true;','renderer.shadowMap.enabled=false;')
assert 'shadowMap.enabled=false' in A
i=HEAD.index('<div id="top">'); j=HEAD.index('</div>\n<style>\n#title')
HEAD=HEAD[:i]+'''<div id="top">
<div><span id="room">피구</span><span id="hud"><span id="hu" style="color:#2f6fd0">우리 10</span><span id="ht">3:00</span><span id="he" style="color:#d0453a">상대 10</span><span id="hh">나: 내야</span></span></div>
<div><button class="btn" id="snd">소리 켬</button></div>
'''+HEAD[j:]
HEAD=HEAD.replace('<title>과학실 탈출 체험판</title>','<title>피구 체험판</title>')
i=HEAD.index('<meta name="claude:search"');j=HEAD.index('>',i)+1
HEAD=HEAD[:i]+'<meta name="claude:search" content="체육 방탈출 게임에서 방에 들어가기 전에 하는 10 대 10 피구 체험판. 3D 체육관에서 동물 캐릭터를 조이스틱으로 움직여 공을 피하고, 공을 주워 상대 팀을 맞혀 아웃시킨다. 아웃된 선수는 상대 코트 바깥 외야로 가서 계속 공격한다. 모둠 친구를 기다렸다가 2명 이상이 되면 시작하고, 나머지 자리는 컴퓨터 선수가 채운다.">'+HEAD[j:]
i=HEAD.index('<div id="title">');j=HEAD.index('</div>',HEAD.index('id="go"'))+6
HEAD=HEAD[:i]+'''<style>
#party{display:flex;flex-direction:column;gap:6px;min-width:min(320px,84vw)}
#party div{background:var(--paper);border:3px solid var(--ink);border-radius:14px;padding:7px 14px;font-size:17px;display:flex;justify-content:space-between;gap:16px;box-shadow:0 3px 0 var(--ink)}
#party div span{color:var(--green)}#party div.wait span{color:#9a94ad}
#joy{position:absolute;left:22px;bottom:22px;width:132px;height:132px;border-radius:50%;border:3px solid rgba(255,255,255,.8);background:rgba(47,39,69,.35);display:none;touch-action:none;-webkit-user-select:none;user-select:none}
#knob{position:absolute;left:50%;top:50%;width:56px;height:56px;margin:-28px 0 0 -28px;pointer-events:none;border-radius:50%;background:rgba(242,182,50,.9);border:3px solid var(--ink)}
#pad{position:absolute;right:16px;bottom:22px;display:none;flex-direction:column;gap:10px;align-items:flex-end}
#pad .btn{font-size:20px;padding:16px 22px;border-radius:20px;min-width:118px;text-align:center}
#warn{position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 80px 26px rgba(239,106,94,0);transition:box-shadow .15s}
</style>
<div id="warn"></div><div id="joy"><div id="knob"></div></div>
<div id="pad"><button class="btn" id="cat">잡기</button><button class="btn gold" id="thr">던지기</button></div>
<div id="title"><h1>피<b>구</b></h1><p>10 대 10 · 상대를 모두 아웃시키면 방 문이 열립니다</p><div id="party"></div><button class="btn gold" id="go">친구를 기다리는 중…</button></div>'''+HEAD[j:]
HEAD=HEAD.replace("html,body{margin:0;height:100%;overflow:hidden;background:#2a2340;","html{background:#2a2340}body{visibility:hidden}b,h1,h2,strong{font-weight:400}\nhtml,body{margin:0;height:100%;overflow:hidden;background:#2a2340;")
assert 'id="party"' in HEAD and 'id="thr"' in HEAD and 'id="hu"' in HEAD
GYM=PRE+WALLT+WIN+r'''
var woodT=ctex(256,256,function(g,w,h){var cs=['#d9a866','#d2a05c','#deb072','#cc9a56'];for(var r=0;r<8;r++)for(var k=-1;k<3;k++){g.fillStyle=cs[(r*3+k+7)%4];g.fillRect(k*128+r*37%128,r*32,128,32);}
g.strokeStyle='rgba(90,55,20,.14)';for(var i=0;i<60;i++){var y=Math.random()*h,x=Math.random()*w;g.beginPath();g.moveTo(x,y);g.lineTo(x+30+Math.random()*50,y);g.stroke();}
g.strokeStyle='rgba(80,45,15,.4)';g.lineWidth=1.5;for(r=0;r<8;r++){g.beginPath();g.moveTo(0,r*32);g.lineTo(w,r*32);g.stroke();}},[5,8]);
var room=new THREE.Group();scene.add(room);
var CW=5.6,CD=11,OW=8.8,OD=14.4;
var out=new THREE.Mesh(new THREE.PlaneGeometry(80,80),new THREE.MeshLambertMaterial({color:'#4f8f88'}));out.rotation.x=-Math.PI/2;out.position.y=-0.02;room.add(out);
var court=new THREE.Mesh(new THREE.PlaneGeometry(OW*2,OD*2),TXM(woodT));court.rotation.x=-Math.PI/2;room.add(court);
function tint(w,d,x,z,c,o){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,0.004,z);room.add(m);}
[[-1,'#ef6a5e','#4c8fe6'],[1,'#4c8fe6','#ef6a5e']].forEach(function(q){var sg=q[0];tint(CW*2,CD,0,sg*CD/2,q[1],0.2);tint(OW*2,OD-CD,0,sg*(CD+OD)/2,q[2],0.16);tint(OW-CW,CD,-(CW+OW)/2,sg*CD/2,q[2],0.16);tint(OW-CW,CD,(CW+OW)/2,sg*CD/2,q[2],0.16);});
function line(w,d,x,z){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({color:'#ffffff'}));m.rotation.x=-Math.PI/2;m.position.set(x,0.008,z);room.add(m);}
line(CW*2+0.2,0.2,0,-CD);line(CW*2+0.2,0.2,0,CD);line(0.2,CD*2,-CW,0);line(0.2,CD*2,CW,0);line(OW*2,0.26,0,0);
line(OW*2+0.12,0.12,0,-OD);line(OW*2+0.12,0.12,0,OD);line(0.12,OD*2,-OW,0);line(0.12,OD*2,OW,0);
function flabel(text,x,z,col){var m=new THREE.Mesh(new THREE.PlaneGeometry(4.2,1.05),new THREE.MeshBasicMaterial({map:ctex(512,128,function(g,w,h){g.clearRect(0,0,w,h);g.fillStyle=col;g.font='84px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText(text,w/2,70);}),transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,0.01,z);room.add(m);}
flabel('우리 내야',0,CD-1.2,'rgba(30,70,150,.7)');flabel('상대 내야',0,-CD+1.2,'rgba(150,40,30,.7)');flabel('우리 외야',0,-(CD+OD)/2,'rgba(30,70,150,.75)');flabel('상대 외야',0,(CD+OD)/2,'rgba(150,40,30,.75)');
tbox(room,44,8,0.6,wallT(8),0,4,-22);tbox(room,0.6,8,48,wallT(8),-22,4,0);tbox(room,0.6,8,48,wallT(8),22,4,0);
[-12,-4,4,12].forEach(function(x){pic(room,4.2,2.6,winT,x,5.6,-21.66,0,true);});
pic(room,9,2,ctex(900,200,function(g,w,h){g.fillStyle='#f2b632';rr(g,6,6,w-12,h-12,36);g.fill();g.strokeStyle='#2f2745';g.lineWidth=12;g.stroke();g.fillStyle='#2f2745';g.font='120px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText('마지막 수행평가 피구',w/2,108);}),0,2.2,-21.66);
[0,1,2].forEach(function(k){add(room,box(30,0.7,1.2),k%2?'#6c5a9a':'#55477f',0,0.35+k*0.7,-17.6-k*1.2);});
var crowdC=['#ef6a5e','#f2b632','#4cb87a','#4c8fe6','#8f74dc','#fbf1e4','#f4a259','#cfa074'];
for(var ci=0;ci<42;ci++){var rw=ci%3,cx=-13.5+Math.floor(ci/3)*2.07+(rw%2)*0.6;add(room,S,crowdC[ci%8],cx,1.15+rw*0.7,-17.6-rw*1.2,0.34,0.36,0.32);add(room,S,crowdC[(ci+3)%8],cx,1.72+rw*0.7,-17.6-rw*1.2,0.3,0.28,0.28);}
'''
GAME=MK+r'''
function $(id){return document.getElementById(id);}
var earG2=new THREE.ConeGeometry(0.16,0.3,12);
function lite(color,kind){var g=new THREE.Group(),f=FUR[kind],tc=TC[color],e,s,eyes=[],ears=[],arms=[[],[]],feet;
tadd(g,S,tc,0,0.38,0,0.3,0.33,0.28,true);tadd(g,S,'#ffffff',0,0.62,0.02,0.24,0.07,0.22,true);
feet=[tadd(g,S,f,-0.14,0.07,0.08,0.12,0.07,0.16,true),tadd(g,S,f,0.14,0.07,0.08,0.12,0.07,0.16,true)];
arms[0].push(tadd(g,S,f,-0.31,0.46,0.14,0.09,0.1,0.09,true));arms[1].push(tadd(g,S,f,0.31,0.46,0.14,0.09,0.1,0.09,true));
var hd=new THREE.Group();g.add(hd);tadd(hd,S,f,0,1.0,0,0.5,0.46,0.46,true);
for(s=-1;s<=1;s+=2){
if(kind===0){e=tadd(hd,S,f,s*0.62,0.84,0.04,0.11,0.3,0.09,true);e.rotation.z=s*0.4;ears.push([e,s*0.4]);}
if(kind===1||kind===3){e=tadd(hd,earG2,f,s*0.3,1.6,0,1,kind===3?1.3:0.9,0.7,true);e.rotation.z=-s*0.33;ears.push([e,-s*0.33]);}
if(kind===2){e=tadd(hd,S,f,s*0.4,1.5,0.02,0.15,0.15,0.1,true);ears.push([e,0]);}
eyes.push(tadd(hd,S,'#3a2a22',s*0.2,0.93,0.402,0.06,0.075,0.03,true));tadd(hd,S,'#fcc3bb',s*0.31,0.84,0.335,0.08,0.045,0.018,true);}
if(kind===4){e=tadd(hd,earG2,'#f59a3c',0,0.86,0.47,0.45,0.4,0.45,true);e.rotation.x=Math.PI/2;}
eyes.forEach(function(m){m.userData.sy=m.scale.y;});feet.forEach(function(m){m.userData.b=m.position.clone();});arms.forEach(function(a){a.forEach(function(m){m.userData.b=m.position.clone();});});
g.userData={head:hd,eyes:eyes,ears:ears,feet:feet,arms:arms,bl:Math.random()*4};return g;}
var LITE=false,critter0=critter;critter=function(c,k,o){return LITE?lite(c,k):critter0(c,k,o);};
function tag(o,text,col){var t=ctex(256,80,function(g){g.fillStyle=col;rr(g,6,8,244,62,31);g.fill();g.strokeStyle='#2f2745';g.lineWidth=6;g.stroke();g.fillStyle=col==='#f2b632'?'#2f2745':'#fff';g.font='38px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText(text,128,41);});
var sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false,transparent:true}));sp.scale.set(1.3,0.4,1);sp.position.y=2.25;sp.renderOrder=5;o.g.add(sp);}
var AC=null,muted=false;
function tone(f,t0,d,type,v){if(!AC||muted)return;try{var o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime+t0;o.type=type||'triangle';o.frequency.value=f;g.gain.setValueAtTime(0.0001,n);g.gain.linearRampToValueAtTime(v||0.12,n+0.012);g.gain.exponentialRampToValueAtTime(0.0001,n+d);o.connect(g);g.connect(AC.destination);o.start(n);o.stop(n+d+0.03);}catch(e){}}
function sfx(n){if(n==='click')tone(720,0,0.06,'square',0.04);
if(n==='throw'){tone(520,0,0.08,'sine',0.07);tone(340,0.05,0.1,'sine',0.05);}
if(n==='hit'){tone(180,0,0.12,'square',0.08);tone(120,0.08,0.16,'square',0.06);}
if(n==='out')[660,494,392].forEach(function(f,i){tone(f,i*0.08,0.16);});
if(n==='ouch'){tone(220,0,0.2,'sawtooth',0.09);tone(150,0.14,0.3,'sawtooth',0.08);}
if(n==='catch')[784,1175].forEach(function(f,i){tone(f,i*0.07,0.16);});
if(n==='pick')tone(880,0,0.07,'triangle',0.07);
if(n==='join')[523,784].forEach(function(f,i){tone(f,i*0.09,0.16);});
if(n==='win')[523,659,784,1047,1319,1568].forEach(function(f,i){tone(f,i*0.12,0.4);});
if(n==='lose')[392,330,262].forEach(function(f,i){tone(f,i*0.2,0.4,'sawtooth',0.07);});}
var ov=$('ov'),card=$('card'),cardOpen=false,toastT=0,phase='lobby';
function showCard(kind,title,text,btns,stars){card.className=kind;$('ct').textContent=title;$('cb').textContent=text;$('stars').style.display=stars?'block':'none';if(stars)$('stars').textContent='★★★'.slice(0,stars)+'☆☆☆'.slice(0,3-stars);var b=$('btns');b.textContent='';
btns.forEach(function(q){var e=document.createElement('button');e.className='btn'+(q[2]?' gold':'');e.appendChild(document.createTextNode(q[0]));e.onclick=function(){sfx('click');ov.style.display='none';cardOpen=false;if(q[1])q[1]();};b.appendChild(e);});ov.style.display='flex';cardOpen=true;}
function toast(s){var e=$('toast');e.textContent=s;e.style.opacity=1;toastT=2.4;}
function banner(s,ms){var e=$('banner');e.textContent=s;e.style.display='none';void e.offsetWidth;e.style.display='block';setTimeout(function(){e.style.display='none';},ms||1500);}
function confetti(n){var f=$('fx'),cs=['#f2b632','#ef6a5e','#4cb87a','#4c8fe6','#8f74dc','#ffffff'];for(var i=0;i<n;i++){var e=document.createElement('i');e.style.left=Math.random()*100+'%';e.style.background=cs[i%cs.length];e.style.animationDuration=(2.2+Math.random()*2.4)+'s';e.style.animationDelay=(Math.random()*0.9)+'s';f.appendChild(e);}setTimeout(function(){f.textContent='';},6000);}
var NAMES=['토끼','고양이','곰','여우','병아리'],PL=[],BALLS=[],human=null,hearts=3,invT=0,catchT=0,catchCD=0,timeLeft=180,lobbyT=0,joined=[['나',0,true]],FRIENDS=[['여우',3,2.5],['고양이',1,6.5]];
function mkP(team,x,z,kind,full,outfit){LITE=!full;var o=makeChar(team?'r':'b',x,z,kind,outfit||8);LITE=false;o.face=team?0:Math.PI;o.model.rotation.y=o.face;
var p={o:o,team:team,alive:true,human:false,ball:null,wt:Math.random()*2,holdT:0,seek:null,dg:{},out:false,transit:false,full:full,name:''};PL.push(p);return p;}
function party(){var e=$('party');e.textContent='';joined.forEach(function(q){var d=document.createElement('div'),s=document.createElement('span');d.appendChild(document.createTextNode(q[0]));s.textContent='준비 완료';d.appendChild(s);e.appendChild(d);});
FRIENDS.forEach(function(q){if(q[3])return;var d=document.createElement('div'),s=document.createElement('span');d.className='wait';d.appendChild(document.createTextNode(q[0]));s.textContent='오는 중…';d.appendChild(s);e.appendChild(d);});
$('go').textContent=joined.length>=2?'시작하기 ('+joined.length+'명 + 컴퓨터 '+(10-joined.length)+'명)':'친구를 기다리는 중… (1명)';}
party();
function outSpot(team){var sg=team?1:-1,r=Math.random();if(r<0.5)return [(Math.random()*2-1)*(OW-0.8),sg*(CD+1+Math.random()*(OD-CD-1.6))];return [(r<0.75?-1:1)*(CW+0.9+Math.random()*(OW-CW-1.5)),sg*(1.5+Math.random()*(CD-2))];}
function setup(){var i,x,z;
human=mkP(0,0,8.5,0,true,8);human.human=true;human.name='나';tag(human.o,'나','#f2b632');
joined.slice(1).forEach(function(q,n){var p=mkP(0,n?2.6:-2.6,8.5,q[1],true,8);p.name=q[0];tag(p.o,q[0],'#4c6fd0');});
for(i=PL.length;i<9;i++){x=-4+(i%3)*4;z=2.2+Math.floor(i/3)*2.4;mkP(0,x,z,i%5,false);}
var o0=mkP(0,0,-CD-1.8,2,false);o0.out=true;
for(i=0;i<9;i++){x=-4+(i%3)*4;z=-2.4-Math.floor(i/3)*3;mkP(1,x,z,(i+2)%5,false);}
var o1=mkP(1,0,CD+1.8,4,false);o1.out=true;
[['#ffd34d',-3,2],['#ffffff',0,3.4],['#ff9fb2',3,2],['#ffd34d',-3,-2],['#ffffff',0,-3.4],['#ff9fb2',3,-2]].forEach(function(q,n){var m=new THREE.Mesh(S,new THREE.MeshLambertMaterial({color:q[0]}));m.scale.set(0.3,0.3,0.3);scene.add(m);
var st=new THREE.Mesh(new THREE.TorusGeometry(0.3,0.035,6,20),new THREE.MeshBasicMaterial({color:'#2f2745'}));scene.add(st);
var sh=new THREE.Mesh(new THREE.CircleGeometry(0.3,16),new THREE.MeshBasicMaterial({color:'#000000',transparent:true,opacity:0.28,depthWrite:false}));sh.rotation.x=-Math.PI/2;scene.add(sh);
BALLS.push({id:n,m:m,st:st,sh:sh,pos:new THREE.Vector3(q[1],0.3,q[2]),vel:new THREE.Vector3(0,0,0),live:false,team:-1,holder:null,idle:0});});}
function alive(t){return PL.filter(function(p){return p.team===t&&!p.out;});}
function zone(x,z){var half=z>0?0:1,inf=Math.abs(x)<CW&&Math.abs(z)<CD;return inf?{team:half,out:false}:{team:1-half,out:true};}
function hud(){$('hu').textContent='우리 '+alive(0).length;$('he').textContent='상대 '+alive(1).length;var s=Math.max(0,Math.ceil(timeLeft));$('ht').textContent=Math.floor(s/60)+':'+(s%60<10?'0':'')+s%60;$('hh').textContent=human.out?'나: 외야':'나: 내야';}
function throwTo(p,tx,tz,speed){var b=p.ball;if(!b)return;var sx=p.o.pos.x,sz=p.o.pos.z,dx=tx-sx,dz=tz-sz,d=Math.max(0.5,Math.sqrt(dx*dx+dz*dz)),T=d/speed;
b.holder=null;p.ball=null;b.pos.set(sx+dx/d*0.55,1.15,sz+dz/d*0.55);b.vel.set(dx/d*speed,(0.85-1.15)/T+4.5*T,dz/d*speed);b.live=true;b.team=p.team;b.idle=0;PL.forEach(function(q){q.dg[b.id]=undefined;});sfx('throw');p.o.amp=1;}
function aiThrow(p){var es=alive(1-p.team);if(!es.length)return;var tg=es[Math.floor(Math.random()*es.length)];if(Math.random()<0.5){var bd=99;es.forEach(function(e){var d=Math.abs(e.o.pos.x-p.o.pos.x)+Math.abs(e.o.pos.z-p.o.pos.z)*0.3;if(d<bd){bd=d;tg=e;}});}
var err=p.team?2.8:3.1;throwTo(p,tg.o.pos.x+(Math.random()*2-1)*err,tg.o.pos.z+(Math.random()*2-1)*err,p.team?11.5:13.5);}
function outP(p){if(p.ball){p.ball.holder=null;p.ball.live=false;p.ball.vel.set(0,2,0);p.ball=null;}p.out=true;p.transit=true;var sp=outSpot(p.team);p.o.target.set(sp[0],0,sp[1]);p.seek=null;sfx('out');
if(p.human){toast('아웃! 상대 코트 바깥(외야)으로 가서 계속 공격하세요');}else if(p.name)toast(p.name+' 아웃! 외야로 갑니다');hud();}
function hitP(p,b){if(p.human&&catchT>0&&!p.ball){b.live=false;b.holder=p;p.ball=b;sfx('catch');toast('잡았다!');catchT=0;return;}
if(!p.human&&!p.ball&&Math.random()<0.07){b.live=false;b.holder=p;p.ball=b;p.holdT=0.8+Math.random();sfx('catch');return;}
sfx(p.human?'ouch':'hit');b.live=false;b.vel.set(-b.vel.x*0.3,3,-b.vel.z*0.3);outP(p);}
function endGame(win,why){if(phase!=='play')return;phase='end';$('pad').style.display='none';joyOff();$('joy').style.display='none';var a=alive(0).length,e=alive(1).length;
if(win){sfx('win');confetti(90);banner('승리!',2200);setTimeout(function(){showCard('win','피구 승리!',why+'\n우리 내야 '+a+'명 · 상대 내야 '+e+'명 남음\n\n방 문이 열렸습니다. 실제 게임에서는 이제 방 안으로 들어가 방탈출을 시작합니다.',[['다시 하기',function(){location.reload();}],['확인',null,1]],a>=6?3:a>=3?2:1);},2300);}
else{sfx('lose');banner('패배…',2000);setTimeout(function(){showCard('info','아쉽게 졌습니다',why+'\n우리 내야 '+a+'명 · 상대 내야 '+e+'명 남음\n\n문은 아직 잠겨 있습니다. 다시 도전해 보세요.',[['다시 도전',function(){location.reload();},1]]);},2100);}}
$('snd').onclick=function(){muted=!muted;$('snd').textContent=muted?'소리 끔':'소리 켬';sfx('click');};
$('go').onclick=function(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}
if(joined.length<2){sfx('click');toast('혼자서는 시작할 수 없어요. 모둠원이 2명 이상 모여야 합니다');return;}
sfx('join');$('title').style.display='none';setup();phase='ready';$('top').style.display='flex';hud();banner('준비…',900);setTimeout(function(){banner('시작!',900);phase='play';$('pad').style.display='flex';$('joy').style.display='block';$('note').style.display='block';$('note').textContent='왼쪽 조이스틱(키보드는 방향키)으로 움직이고, 던지기·잡기는 오른쪽 버튼이나 스페이스';},1000);};
function humanThrow(tx,tz){if(phase!=='play'||!human.ball)return;if(tx===undefined){var es=alive(1),bd=99,tg=null;es.forEach(function(e){var d=Math.abs(e.o.pos.x-human.o.pos.x)*1.5+Math.abs(e.o.pos.z-human.o.pos.z)*0.4;if(d<bd){bd=d;tg=e;}});if(!tg)return;tx=tg.o.pos.x;tz=tg.o.pos.z;}
throwTo(human,tx,Math.min(-0.5,tz),16);}
$('thr').onclick=function(){if(!human||!human.ball){toast('공이 없어요. 굴러다니는 공 위로 가면 줍습니다');return;}humanThrow();};
$('cat').onclick=function(){if(catchCD>0)return;catchT=0.5;catchCD=1.4;sfx('click');};
var joy=null,jx=0,jz=0,keysDown={},ray=new THREE.Raycaster(),mp=new THREE.Vector2();
function joyOff(){joy=null;jx=0;jz=0;$('knob').style.transform='translate(0px,0px)';}
var JE=$('joy');
function joyMove(e){var r=JE.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),l=Math.sqrt(dx*dx+dy*dy),mx=Math.min(l,44);if(l>8){jx=dx/l;jz=dy/l;}else{jx=0;jz=0;}$('knob').style.transform='translate('+(l?dx/l*mx:0)+'px,'+(l?dy/l*mx:0)+'px)';}
JE.addEventListener('pointerdown',function(e){if(phase!=='play'||cardOpen)return;e.preventDefault();joy={id:e.pointerId};try{JE.setPointerCapture(e.pointerId);}catch(er){}$('note').style.display='none';joyMove(e);});
JE.addEventListener('pointermove',function(e){if(joy&&e.pointerId===joy.id)joyMove(e);});
function jend(e){if(joy&&e.pointerId===joy.id)joyOff();}
JE.addEventListener('pointerup',jend);JE.addEventListener('pointercancel',jend);JE.addEventListener('lostpointercapture',jend);
var tapS=null;
renderer.domElement.addEventListener('pointerdown',function(e){if(phase!=='play'||cardOpen)return;tapS={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now()};});
function pup(e){if(!tapS||e.pointerId!==tapS.id)return;var tap=Math.abs(e.clientX-tapS.x)+Math.abs(e.clientY-tapS.y)<24&&performance.now()-tapS.t<400;tapS=null;
if(tap&&human&&human.ball){mp.x=(e.clientX/window.innerWidth)*2-1;mp.y=-(e.clientY/window.innerHeight)*2+1;ray.setFromCamera(mp,cam);var h=ray.intersectObject(court);if(h.length&&h[0].point.z<0)humanThrow(h[0].point.x,h[0].point.z);}}
renderer.domElement.addEventListener('pointerup',pup);
window.addEventListener('keydown',function(e){keysDown[e.key]=1;if(e.key===' '||e.code==='Space'){e.preventDefault();if(e.repeat||phase!=='play'||!human)return;if(human.ball)humanThrow();else $('cat').onclick();}if(e.key==='Shift'||e.key==='c')$('cat').onclick();});window.addEventListener('keyup',function(e){keysDown[e.key]=0;});
function clampP(p){var o=p.o,sg=p.team?-1:1;if(p.transit)return;
[o.pos,o.target].forEach(function(v){if(!p.out){v.x=Math.max(-CW+0.5,Math.min(CW-0.5,v.x));var a=Math.max(0.8,Math.min(CD-0.5,v.z*sg));v.z=a*sg;}
else{var es=-sg;v.x=Math.max(-OW+0.5,Math.min(OW-0.5,v.x));var q=Math.max(0.9,Math.min(OD-0.5,v.z*es));
if(Math.abs(v.x)<CW+0.7&&q<CD+0.7){var dxo=CW+0.7-Math.abs(v.x),dzo=CD+0.7-q;if(dxo<dzo)v.x=(v.x>=0?1:-1)*(CW+0.7);else q=CD+0.7;}v.z=q*es;}});}
'''
LOOP=r'''
var cp=new THREE.Vector3(0,12,25),cl=new THREE.Vector3(0,0.5,-2.5),t=0,last=performance.now(),G=9;
function sim(dt){timeLeft-=dt;if(invT>0)invT-=dt;if(catchT>0)catchT-=dt;if(catchCD>0)catchCD-=dt;
BALLS.forEach(function(b){b.want=null;});
BALLS.forEach(function(b){if(b.holder||b.live)return;var zn=zone(b.pos.x,b.pos.z),best=null,bd=99;PL.forEach(function(p){if(p.team!==zn.team||p.out!==zn.out||p.transit||p.human||p.ball||p.seek)return;var d=Math.hypot(p.o.pos.x-b.pos.x,p.o.pos.z-b.pos.z);if(d<bd){bd=d;best=p;}});if(best){best.seek=b;b.want=best;}});
var danger=0;
PL.forEach(function(p){var o=p.o;if(p.transit){step(o,dt,t,7);if(Math.abs(o.pos.x-o.target.x)+Math.abs(o.pos.z-o.target.z)<0.3)p.transit=false;return;}
var sp=3.3;
if(p.human){var dx=jx,dz=jz;if(keysDown.ArrowLeft||keysDown.a)dx=-1;if(keysDown.ArrowRight||keysDown.d)dx=1;if(keysDown.ArrowUp||keysDown.w)dz=-1;if(keysDown.ArrowDown||keysDown.s)dz=1;var l=Math.sqrt(dx*dx+dz*dz);
if(l>0.01)o.target.set(o.pos.x+dx/l*1.2,0,o.pos.z+dz/l*1.2);else o.target.copy(o.pos);sp=6.4;}
else{if(p.ball){p.holdT-=dt;if(!p.out)o.target.set(o.pos.x+Math.sin(t*1.3+o.ph)*0.5,0,p.team?-2.6:2.6);sp=2.6;if(p.holdT<=0)aiThrow(p);}
else if(p.seek){o.target.set(p.seek.pos.x,0,p.seek.pos.z);sp=5.2;}
else{p.wt-=dt;if(p.wt<=0){p.wt=1.2+Math.random()*2.2;if(p.out){var os=outSpot(p.team);o.target.set(os[0],0,os[1]);}else o.target.set((Math.random()*2-1)*(CW-1),0,(p.team?-1:1)*(1.6+Math.random()*(CD-2.6)));}}
if(!p.out)BALLS.forEach(function(b){if(!b.live||b.team===p.team)return;var rx=o.pos.x-b.pos.x,rz=o.pos.z-b.pos.z,vl=Math.hypot(b.vel.x,b.vel.z)||1,al=(rx*b.vel.x+rz*b.vel.z)/vl;if(al<0||al>8)return;var lat=(rx*b.vel.z-rz*b.vel.x)/vl;if(Math.abs(lat)>1.1)return;
if(p.dg[b.id]===undefined)p.dg[b.id]=Math.random()<(p.team?0.6:0.5);if(p.dg[b.id]){var sgn=lat>=0?1:-1;o.target.set(o.pos.x+sgn*b.vel.z/vl*2.4,0,o.pos.z-sgn*b.vel.x/vl*2.4);sp=6;p.wt=0.5;}});}
clampP(p);step(o,dt,t,sp);clampP(p);o.model.rotation.y=p.out?Math.atan2(-o.pos.x,(p.team?CD/2:-CD/2)-o.pos.z):(p.team?0:Math.PI);p.seek=null;});
BALLS.forEach(function(b){
if(b.holder){var h=b.holder;b.pos.set(h.o.pos.x+0.36,1.0,h.o.pos.z);b.vel.set(0,0,0);}
else{b.vel.y-=G*dt;b.pos.x+=b.vel.x*dt;b.pos.y+=b.vel.y*dt;b.pos.z+=b.vel.z*dt;
if(b.pos.y<0.3){b.pos.y=0.3;if(Math.abs(b.vel.y)>1.2){b.vel.y=-b.vel.y*0.45;}else b.vel.y=0;b.live=false;var fr=Math.max(0,1-3.2*dt);b.vel.x*=fr;b.vel.z*=fr;}
if(Math.abs(b.pos.x)>OW+0.6){b.pos.x=(OW+0.6)*(b.pos.x>0?1:-1);b.vel.x*=-0.5;b.live=false;}
if(Math.abs(b.pos.z)>OD+0.6){b.pos.z=(OD+0.6)*(b.pos.z>0?1:-1);b.vel.z*=-0.5;b.live=false;}
if(!b.live){b.team=-1;
if(Math.abs(b.pos.x)>OW-0.6)b.vel.x-=(b.pos.x>0?1:-1)*6*dt;if(Math.abs(b.pos.z)>OD-0.6)b.vel.z-=(b.pos.z>0?1:-1)*6*dt;
b.idle+=dt;if(b.idle>5&&Math.abs(b.pos.z)<1.0){b.vel.z+=(alive(0).length>=alive(1).length?-1:1)*4*dt;}
var zn=zone(b.pos.x,b.pos.z);PL.forEach(function(p){if(b.holder||p.transit||p.ball)return;if(zn.team!==p.team||zn.out!==p.out)return;if(Math.hypot(p.o.pos.x-b.pos.x,p.o.pos.z-b.pos.z)<0.95&&b.pos.y<0.9){b.holder=p;p.ball=b;b.idle=0;p.holdT=p.team?2.2+Math.random()*3:3+Math.random()*3.8;if(p.human){sfx('pick');}}});}
else{PL.forEach(function(p){if(!b.live||p.out||p.team===b.team)return;if(Math.hypot(p.o.pos.x-b.pos.x,p.o.pos.z-b.pos.z)<0.6&&b.pos.y<1.8)hitP(p,b);});
if(b.live&&b.team===1&&!human.out){var rx=human.o.pos.x-b.pos.x,rz=human.o.pos.z-b.pos.z,vl=Math.hypot(b.vel.x,b.vel.z)||1,al=(rx*b.vel.x+rz*b.vel.z)/vl,lat=Math.abs(rx*b.vel.z-rz*b.vel.x)/vl;if(al>0&&al<9&&lat<1.2)danger=1;}}}
b.m.position.copy(b.pos);b.st.position.copy(b.pos);b.st.rotation.x+=dt*6;b.sh.position.set(b.pos.x,0.012,b.pos.z);var ss=Math.max(0.4,1.2-b.pos.y*0.25);b.sh.scale.set(ss,ss,ss);});
$('warn').style.boxShadow='inset 0 0 80px 26px rgba(239,106,94,'+(danger?0.5:0)+')';
$('thr').style.opacity=human.ball?1:0.45;$('cat').style.opacity=catchCD>0?0.45:1;$('cat').textContent=catchT>0?'잡는 중!':'잡기';
var a0=alive(0).length,a1=alive(1).length;if(a1===0)endGame(true,'상대 팀을 모두 아웃시켰습니다!');else if(a0===0)endGame(false,'우리 팀 내야가 모두 아웃됐습니다.');else if(timeLeft<=0&&a0===a1){timeLeft=30;toast('동점! 30초 연장합니다');}else if(timeLeft<=0)endGame(a0>a1,a0>a1?'시간이 끝났을 때 우리 팀이 더 많이 남았습니다!':'시간이 끝났을 때 상대 팀이 더 많이 남았습니다.');}
function loop(now){var dt=Math.min(0.05,(now-last)/1000);last=now;t+=dt;
if(toastT>0){toastT-=dt;if(toastT<=0)$('toast').style.opacity=0;}
if(phase==='lobby'){lobbyT+=dt;FRIENDS.forEach(function(q){if(!q[3]&&lobbyT>q[2]){q[3]=true;joined.push([q[0],q[1],true]);party();sfx('join');toast(q[0]+'가 들어왔어요');}});}
if(phase==='play'){sim(dt);if(Math.floor(timeLeft)!==Math.floor(timeLeft+dt))hud();}
else if(phase==='ready'||phase==='end'){PL.forEach(function(p){p.o.target.copy(p.o.pos);step(p.o,dt,t,0);if(!p.out)p.o.model.rotation.y=p.team?0:Math.PI;if(phase==='end'&&(alive(0).length>alive(1).length)===(p.team===0))p.o.g.position.y=Math.abs(Math.sin(t*6+p.o.ph))*0.5;});}
var tall=window.innerWidth<window.innerHeight,hx=human?human.o.pos.x*0.25:Math.sin(t*0.2)*3;
var hz=human&&human.out?Math.max(-8,human.o.pos.z*0.55):0;if(tall){cp.set(hx,24,31+hz);cl.set(hx,0,-1+hz);}else{cp.set(hx,12.5,25.5+hz);cl.set(hx,0.5,-2.5+hz);}
cam.position.lerp(cp,Math.min(1,dt*4));cam.lookAt(cl);
renderer.render(scene,cam);requestAnimationFrame(loop);}
cam.position.copy(cp);requestAnimationFrame(loop);
'''
A2=A.replace('(function(){','function boot(){',1).replace("new THREE.PerspectiveCamera(50,1,0.1,100)","new THREE.PerspectiveCamera(50,1,0.1,160)")
script=A2+HELP+GYM+TOON+GAME+STEP+LOOP+'''}
var booted=false;function go(){if(booted)return;booted=true;document.body.style.visibility='visible';boot();}
try{var txt=document.documentElement.textContent;Promise.all([document.fonts.load('400 40px Jua',txt),document.fonts.load('400 16px Jua','0123456789 ×·:/!?…')]).then(go,go);}catch(e){go();}
setTimeout(go,7000);
'''
open('index.html','w',encoding='utf-8').write(HEAD+script+'</script>\n</body>\n</html>\n')
open('chk.js','w',encoding='utf-8').write(script)
print(len(script))
