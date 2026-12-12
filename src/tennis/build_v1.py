import os,re
os.chdir('/home/claude/dodge');ns={};exec(open('build.py',encoding='utf-8').read(),ns);os.chdir('/home/claude/tennis')
HEAD,A2,HELP,TOON,STEP,PRE,DG=[ns[k] for k in ['HEAD','A2','HELP','TOON','STEP','PRE','GAME']]
def rep(s,a,b,n=1):
    assert s.count(a)==n,(s.count(a),a[:60]); return s.replace(a,b)
PREFIX=DG[:DG.index("var NAMES=")]
HEAD=rep(HEAD,'<title>피구 체험판</title>','<title>테니스 체험판</title>')
i=HEAD.index('<meta name="claude:search"');j=HEAD.index('>',i)+1
HEAD=HEAD[:i]+'<meta name="claude:search" content="체육 방탈출 게임에서 방에 들어가기 전에 하는 복식 테니스 체험판. 모둠 친구와 한 편이 되어 컴퓨터 두 명과 2 대 2로 겨룬다. 조이스틱으로 움직이고 치기 버튼으로 공을 치며, 15, 30, 40, 듀스로 이어지는 실제 테니스 점수로 한 게임을 먼저 따면 이긴다.">'+HEAD[j:]
HEAD=rep(HEAD,'<span id="room">피구</span>','<span id="room">테니스</span>')
HEAD=rep(HEAD,'<span id="hu" style="color:#2f6fd0">우리 10</span><span id="ht">3:00</span><span id="he" style="color:#d0453a">상대 10</span><span id="hh">나: 내야</span>','<span id="hu" style="color:#2f6fd0">우리 0</span><span id="ht">대</span><span id="he" style="color:#d0453a">상대 0</span><span id="hh">서브: 우리</span>')
HEAD=rep(HEAD,'<button class="btn" id="cat">잡기</button><button class="btn gold" id="thr">던지기</button>','<button class="btn gold" id="thr">치기</button>')
HEAD=rep(HEAD,'<h1>피<b>구</b></h1><p>10 대 10 · 상대를 모두 아웃시키면 방 문이 열립니다</p>','<h1>테<b>니</b>스</h1><p>복식 2 대 2 · 한 게임을 먼저 따면 방 문이 열립니다</p>')
HEAD=rep(HEAD,"#pad .btn{font-size:20px;padding:16px 22px;border-radius:20px;min-width:118px;text-align:center}","#pad .btn{font-size:24px;padding:26px 26px;border-radius:26px;min-width:128px;text-align:center}")
COURT=PRE+r'''
scene.background=new THREE.Color('#bfe3f5');
var room=new THREE.Group();scene.add(room);
var CW=5.2,CD=10.8,SL=5.6,NH=0.95,G=9,BR=0.13;
var grassT=ctex(128,128,function(g,w,h){g.fillStyle='#6fb36a';g.fillRect(0,0,w,h);for(var i=0;i<500;i++){g.fillStyle=Math.random()<0.5?'rgba(255,255,255,.07)':'rgba(0,60,0,.1)';g.fillRect(Math.random()*w,Math.random()*h,2,3);}},[24,24]);
var gr=new THREE.Mesh(new THREE.PlaneGeometry(160,160),TXM(grassT));gr.rotation.x=-Math.PI/2;gr.position.y=-0.03;room.add(gr);
function flat(w,d,x,z,c,y){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshLambertMaterial({color:c}));m.rotation.x=-Math.PI/2;m.position.set(x,y||0,z);room.add(m);return m;}
var court=flat(CW*2+9,CD*2+11,0,0,'#3f9a78',-0.012);flat(CW*2,CD*2,0,0,'#3f7fc4',-0.006);
function line(w,d,x,z){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({color:'#ffffff'}));m.rotation.x=-Math.PI/2;m.position.set(x,0.004,z);room.add(m);}
var SW=CW-1.25;
line(CW*2+0.12,0.12,0,-CD);line(CW*2+0.12,0.12,0,CD);line(0.12,CD*2,-CW,0);line(0.12,CD*2,CW,0);line(0.1,CD*2,-SW,0);line(0.1,CD*2,SW,0);
line(SW*2,0.1,0,-SL);line(SW*2,0.1,0,SL);line(0.1,SL*2,0,0);line(0.1,0.4,0,CD-0.2);line(0.1,0.4,0,-CD+0.2);
var netT=ctex(256,64,function(g,w,h){g.clearRect(0,0,w,h);g.strokeStyle='rgba(30,30,40,.75)';g.lineWidth=1.5;for(var i=0;i<=w;i+=8){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.stroke();}for(i=0;i<=h;i+=8){g.beginPath();g.moveTo(0,i);g.lineTo(w,i);g.stroke();}g.fillStyle='#ffffff';g.fillRect(0,0,w,9);},[3,1]);
var net=new THREE.Mesh(new THREE.PlaneGeometry(CW*2+1.6,NH),new THREE.MeshBasicMaterial({map:netT,transparent:true,side:THREE.DoubleSide}));net.position.set(0,NH/2,0);room.add(net);
add(room,cyl(0.07,NH+0.15),'#2f2745',-CW-0.8,(NH+0.15)/2,0);add(room,cyl(0.07,NH+0.15),'#2f2745',CW+0.8,(NH+0.15)/2,0);
[[0,-CD-5.4,CW*2+9.4,0.2],[0,CD+5.4,CW*2+9.4,0.2]].forEach(function(q,i){if(i===0){add(room,box(q[2],2.6,q[3]),'#2c6b58',q[0],1.3,q[1]);}});
add(room,box(0.2,2.6,CD*2+11),'#2c6b58',-CW-4.6,1.3,0);add(room,box(0.2,2.6,CD*2+11),'#2c6b58',CW+4.6,1.3,0);
pic(room,8,1.5,ctex(800,150,function(g,w,h){g.fillStyle='#f2b632';rr(g,5,5,w-10,h-10,28);g.fill();g.strokeStyle='#2f2745';g.lineWidth=10;g.stroke();g.fillStyle='#2f2745';g.font='64px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText('마지막 수행평가 테니스',w/2,80);}),0,1.5,-CD-5.28);
[0,1,2].forEach(function(k){add(room,box(1.2,0.7,CD*2-2),k%2?'#6c5a9a':'#55477f',-CW-6-k*1.2,0.35+k*0.7,0);});
var crowdC=['#ef6a5e','#f2b632','#4cb87a','#4c8fe6','#8f74dc','#fbf1e4','#f4a259','#cfa074'];
for(var ci=0;ci<36;ci++){var rw=ci%3,cz=-8.6+Math.floor(ci/3)*1.56+(rw%2)*0.5;add(room,S,crowdC[ci%8],-CW-6-rw*1.2,1.15+rw*0.7,cz,0.32,0.36,0.34);add(room,S,crowdC[(ci+3)%8],-CW-6-rw*1.2,1.72+rw*0.7,cz,0.28,0.28,0.3);}
add(room,box(0.9,0.1,0.9),'#fbf3e2',CW+2.2,1.7,0);[[-0.4,-0.4],[0.4,-0.4],[-0.4,0.4],[0.4,0.4]].forEach(function(q){add(room,box(0.08,1.7,0.08),'#8d93a8',CW+2.2+q[0],0.85,q[1]);});add(room,box(0.9,0.8,0.08),'#fbf3e2',CW+2.6,2.1,0).rotation.y=Math.PI/2;
add(room,box(0.6,0.1,2.6),'#c99a62',CW+3.4,0.5,5);add(room,box(0.5,0.5,0.1),'#8d93a8',CW+3.4,0.25,4);add(room,box(0.5,0.5,0.1),'#8d93a8',CW+3.4,0.25,6);
[[-16,-20],[-6,-23],[7,-22],[17,-19],[20,-6],[21,9],[-22,12]].forEach(function(q,i){add(room,cyl(0.3,1.6),'#7a4a2b',q[0],0.8,q[1]);var c=new THREE.Mesh(new THREE.ConeGeometry(1.8,3.6,10),M(i%2?'#3f9a6c':'#4cb87a'));c.position.set(q[0],3.2,q[1]);room.add(c);});
'''
GAME=PREFIX+r'''
var NAMES=['토끼','고양이','곰','여우','병아리'],PL=[],human=null,friend=null,lobbyT=0,joined=[['나',0,true]],FRIENDS=[['여우',3,2.5]];
var AUTO=String(location.hash||'').indexOf('auto')>=0;
var pts=[0,0],state='lobby',stT=0,serveSide=1,swingT=0,swingCD=0,rallyN=0,maxRally=0,over=false;
var ball={pos:new THREE.Vector3(0,1,8),vel:new THREE.Vector3(0,0,0),last:-1,b:0,live:false,held:null};
ball.m=new THREE.Mesh(S,new THREE.MeshLambertMaterial({color:'#d9f23a',emissive:'#5a6a00'}));ball.m.scale.set(0.21,0.21,0.21);scene.add(ball.m);
ball.sh=new THREE.Mesh(new THREE.CircleGeometry(0.2,16),new THREE.MeshBasicMaterial({color:'#000000',transparent:true,opacity:0.3,depthWrite:false}));ball.sh.rotation.x=-Math.PI/2;scene.add(ball.sh);
var markR=new THREE.Mesh(new THREE.RingGeometry(0.32,0.46,24),new THREE.MeshBasicMaterial({color:'#ffe37d',transparent:true,opacity:0,depthWrite:false}));markR.rotation.x=-Math.PI/2;markR.position.y=0.012;scene.add(markR);
function mkP(team,x,z,kind,name){var o=makeChar(team?'r':'b',x,z,kind,1);o.face=team?0:Math.PI;o.model.rotation.y=o.face;o.sh.visible=true;
var rk=new THREE.Group();rk.position.set(0.4,0.48,0.12);var hdl=new THREE.Mesh(box(0.05,0.34,0.05),M('#2f2745'));hdl.position.y=0.17;rk.add(hdl);
var rim=new THREE.Mesh(new THREE.TorusGeometry(0.2,0.03,8,20),M(team?'#ef6a5e':'#4c8fe6'));rim.position.y=0.54;rim.scale.set(0.85,1.1,1);rk.add(rim);
var str=new THREE.Mesh(new THREE.CircleGeometry(0.18,14),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.45,side:THREE.DoubleSide}));str.position.y=0.54;str.scale.set(0.85,1.1,1);rk.add(str);rk.rotation.set(-0.3,0,-0.25);o.model.add(rk);
var p={o:o,team:team,human:false,home:[x,z],rk:rk,sw:0,cd:0,vol:false,name:name||'',reach:1.3,react:0,spd:team?4.2:4.3};PL.push(p);return p;}
function party(){var e=$('party');e.textContent='';joined.forEach(function(q){var d=document.createElement('div'),s=document.createElement('span');d.appendChild(document.createTextNode(q[0]));s.textContent='준비 완료';d.appendChild(s);e.appendChild(d);});
FRIENDS.forEach(function(q){if(q[3])return;var d=document.createElement('div'),s=document.createElement('span');d.className='wait';d.appendChild(document.createTextNode(q[0]));s.textContent='오는 중…';d.appendChild(s);e.appendChild(d);});
$('go').textContent=joined.length>=2?'시작하기 (나 + '+joined[1][0]+' 대 컴퓨터 2명)':'친구를 기다리는 중… (1명)';}
party();
function setup(){human=mkP(0,2.2,CD+0.5,0,'나');human.human=true;human.reach=1.6;tag(human.o,'나','#f2b632');
friend=mkP(0,-2.8,4.2,joined[1][1],joined[1][0]);tag(friend.o,joined[1][0],'#4c6fd0');
mkP(1,-3,-CD-0.2,2);mkP(1,2.8,-4.2,4);}
var PN=['0','15','30','40'];
function hud(){var a=pts[0],b=pts[1],l0,l1,mid='대';if(a>=3&&b>=3){if(a===b){l0=l1='40';mid='듀스';}else{mid='어드밴티지';l0=a>b?'AD':'40';l1=b>a?'AD':'40';}}else{l0=PN[Math.min(3,a)];l1=PN[Math.min(3,b)];}
if(over){mid='게임';}$('hu').textContent='우리 '+l0;$('he').textContent='상대 '+l1;$('ht').textContent=mid;$('hh').textContent='랠리 '+rallyN;}
function place(p,x,z){p.o.pos.set(x,0,z);p.o.target.set(x,0,z);p.home=[x,z];p.sw=0;p.cd=0;}
function resetPoint(){serveSide=((pts[0]+pts[1])%2===0)?1:-1;place(human,serveSide*2.2,CD+0.5);place(friend,-serveSide*2.8,4.2);place(PL[2],-serveSide*3,-CD-0.2);place(PL[3],serveSide*2.8,-4.2);
ball.held=human;ball.live=false;ball.vel.set(0,0,0);ball.b=0;ball.last=-1;rallyN=0;state='serve';stT=0;markR.material.opacity=0;hud();
$('note').style.display='block';$('note').textContent='치기 버튼(스페이스)을 눌러 서브하세요';}
function shoot(p,tx,tz,pace,noclear){var b=ball,x0=b.pos.x,y0=Math.max(0.35,b.pos.y),z0=b.pos.z,d=Math.hypot(tx-x0,tz-z0),T=Math.max(0.7,d/pace),k=0,vy;b.pos.y=y0;
do{vy=(BR-y0+0.5*G*T*T)/T;var tn=T*Math.abs(z0)/Math.max(0.01,Math.abs(z0-tz)),yn=y0+vy*tn-0.5*G*tn*tn;if(noclear||yn>NH+0.32)break;T+=0.07;}while(k++<30);
b.vel.set((tx-x0)/T,vy,(tz-z0)/T);b.last=p.team;b.b=0;b.live=true;b.held=null;p.sw=0.25;rallyN++;if(rallyN>maxRally)maxRally=rallyN;sfx('hit');
markR.position.set(tx,0.012,tz);markR.material.opacity=0.9;PL.forEach(function(q){if(q.team!==p.team){q.vol=Math.random()<0.5;q.react=0.28+Math.random()*0.22;}});hud();}
function doServe(){if(state!=='serve')return;var tx=-serveSide*(CW*0.42)+(Math.random()-0.5)*0.9,tz=-(SL-1.5)+(Math.random()-0.5)*1.1;ball.pos.set(human.o.pos.x+0.3,2.05,human.o.pos.z-0.3);shoot(human,tx,tz,16);state='rally';$('note').style.display='none';rallyN=1;hud();}
function predict(){var x=ball.pos.x,y=ball.pos.y,z=ball.pos.z,vx=ball.vel.x,vy=ball.vel.y,vz=ball.vel.z,h=0.02,n=0,bn=ball.b,after=0;
while(n++<400){vy-=G*h;x+=vx*h;y+=vy*h;z+=vz*h;if(y<BR){y=BR;vy=-vy*0.7;vx*=0.74;vz*=0.74;bn++;if(bn>=2)break;}if(bn>=1){after+=h;if(after>(ball.b>=1?0.18:0.34))break;}}
return [x,y,z];}
function canHit(p){var b=ball;if(!b.live||state!=='rally'||b.last===p.team)return 0;if((b.pos.z>0?0:1)!==p.team)return 0;var d=Math.hypot(b.pos.x-p.o.pos.x,b.pos.z-p.o.pos.z);return d<p.reach&&b.pos.y<2.3?d+0.001:0;}
function botAim(p){var sg=p.team?1:-1,tx=(Math.random()*2-1)*(CW-1.3),tz=sg*(3.2+Math.random()*(CD-5)),r=Math.random(),f=p.team?0.11:0.1;var ops=PL.filter(function(q){return q.team!==p.team;});if(Math.random()<0.55){var mx=(ops[0].o.pos.x+ops[1].o.pos.x)/2;tx=(mx>0?-1:1)*(1.6+Math.random()*(CW-2.8));}
if(r<f*0.5)tz=sg*(CD+0.9+Math.random()*1.6);else if(r<f){shoot(p,tx,tz,15,true);ball.vel.y*=0.72;return;}
shoot(p,tx,tz,p.team?13.6:13.6);}
function humanHit(d){var kx=jx,kz=jz;if(keysDown.ArrowLeft||keysDown.a)kx=-1;if(keysDown.ArrowRight||keysDown.d)kx=1;if(keysDown.ArrowUp||keysDown.w)kz=-1;if(keysDown.ArrowDown||keysDown.s)kz=1;
var ex=(PL[2].o.pos.x+PL[3].o.pos.x)/2,tx=Math.abs(kx)>0.3?kx*(CW-1.2):(ex>0?-1:1)*2.6,tz=kz<-0.3?-(CD-1.4):kz>0.3?-(SL-1.6):-(CD-3.2),er=0.35+Math.max(0,d-1.0)*2.6;
tx+=(Math.random()*2-1)*er;tz+=(Math.random()*2-1)*er;shoot(human,tx,tz,14);}
function point(w,why){if(state!=='rally')return;state='point';stT=2.0;pts[w]++;markR.material.opacity=0;banner(why,1300);sfx(w===0?'catch':'ouch');
if(pts[w]>=4&&pts[w]-pts[1-w]>=2){over=true;hud();setTimeout(function(){endGame(w===0);},1300);}else{hud();setTimeout(function(){if(!over)toast(w===0?'우리 팀 득점!':'상대 팀 득점');},1350);}}
function endGame(win){if(phase!=='play')return;phase='end';$('pad').style.display='none';joyOff();$('joy').style.display='none';$('note').style.display='none';
if(win){sfx('win');confetti(90);banner('게임!',2000);setTimeout(function(){showCard('win','테니스 승리!','한 게임을 먼저 따냈습니다.\n가장 길었던 랠리 '+maxRally+'번\n\n방 문이 열렸습니다. 실제 게임에서는 이제 방 안으로 들어가 방탈출을 시작합니다.',[['다시 하기',function(){location.reload();}],['확인',null,1]],pts[1]===0?3:pts[1]<=2?2:1);},2100);}
else{sfx('lose');banner('패배…',2000);setTimeout(function(){showCard('info','아쉽게 졌습니다','상대가 한 게임을 먼저 따냈습니다.\n\n문은 아직 잠겨 있습니다. 다시 도전해 보세요.',[['다시 도전',function(){location.reload();},1]]);},2100);}}
$('snd').onclick=function(){muted=!muted;$('snd').textContent=muted?'소리 끔':'소리 켬';sfx('click');};
$('go').onclick=function(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}
if(joined.length<2){sfx('click');toast('복식은 혼자서 시작할 수 없어요. 모둠 친구를 기다려 주세요');return;}
sfx('join');$('title').style.display='none';setup();phase='ready';$('top').style.display='flex';hud();banner('준비…',900);setTimeout(function(){banner('시작!',900);phase='play';$('pad').style.display='flex';$('joy').style.display='block';resetPoint();},1000);};
function swing(){if(phase!=='play')return;if(state==='serve'){doServe();return;}if(state!=='rally'||swingCD>0)return;swingT=0.26;swingCD=0.42;human.sw=0.25;sfx('throw');}
$('thr').onclick=swing;
var joy=null,jx=0,jz=0,keysDown={};
function joyOff(){joy=null;jx=0;jz=0;$('knob').style.transform='translate(0px,0px)';}
var JE=$('joy');
function joyMove(e){var r=JE.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),l=Math.sqrt(dx*dx+dy*dy),mx=Math.min(l,44);if(l>8){jx=dx/l;jz=dy/l;}else{jx=0;jz=0;}$('knob').style.transform='translate('+(l?dx/l*mx:0)+'px,'+(l?dy/l*mx:0)+'px)';}
JE.addEventListener('pointerdown',function(e){if(phase!=='play'||cardOpen)return;e.preventDefault();joy={id:e.pointerId};try{JE.setPointerCapture(e.pointerId);}catch(er){}joyMove(e);});
JE.addEventListener('pointermove',function(e){if(joy&&e.pointerId===joy.id)joyMove(e);});
function jend(e){if(joy&&e.pointerId===joy.id)joyOff();}
JE.addEventListener('pointerup',jend);JE.addEventListener('pointercancel',jend);JE.addEventListener('lostpointercapture',jend);
window.addEventListener('keydown',function(e){keysDown[e.key]=1;if(e.key===' '||e.code==='Space'){e.preventDefault();if(!e.repeat)swing();}});window.addEventListener('keyup',function(e){keysDown[e.key]=0;});
function clampP(p){var sg=p.team?-1:1;[p.o.pos,p.o.target].forEach(function(v){v.x=Math.max(-CW-2.6,Math.min(CW+2.6,v.x));var a=Math.max(0.7,Math.min(CD+3.6,v.z*sg));v.z=a*sg;});}
'''
LOOP=r'''
var cp=new THREE.Vector3(0,9,22),cl=new THREE.Vector3(0,0.8,-3),t=0,last=performance.now();
function chase(p,pr){var sg=p.team?-1:1;p.o.target.set(pr[0]+(p.team?-0.25:0.25),0,pr[2]+sg*0.45);}
function sim(dt){var b=ball;if(swingT>0)swingT-=dt;if(swingCD>0)swingCD-=dt;
if(state==='serve'){b.pos.set(human.o.pos.x+0.34,1.25+Math.abs(Math.sin(t*4))*0.5,human.o.pos.z-0.25);if(AUTO){stT+=dt;if(stT>0.9)doServe();}}
else{var pz=b.pos.z;b.vel.y-=G*dt;b.pos.x+=b.vel.x*dt;b.pos.y+=b.vel.y*dt;b.pos.z+=b.vel.z*dt;
if(pz*b.pos.z<=0&&pz!==b.pos.z&&b.pos.y<NH+BR&&Math.abs(b.pos.x)<CW+0.9){b.pos.z=pz>0?0.16:-0.16;b.vel.z*=-0.12;b.vel.x*=0.3;if(state==='rally')point(1-b.last,'네트에 걸렸습니다');}
if(b.pos.y<BR){b.pos.y=BR;if(state==='rally'&&b.live){var side=b.pos.z>0?0:1,inb=Math.abs(b.pos.x)<=CW+0.12&&Math.abs(b.pos.z)<=CD+0.12;
if(b.b===0){if(side===b.last)point(1-b.last,'네트를 넘기지 못했습니다');else if(!inb)point(1-b.last,'아웃!');else{b.b=1;sfx('pick');markR.material.opacity=0;}}else point(b.last,'공이 두 번 튀었습니다');}
b.vel.y=-b.vel.y*0.7;if(Math.abs(b.vel.y)<0.8)b.vel.y=0;b.vel.x*=0.74;b.vel.z*=0.74;}
if(Math.abs(b.pos.z)>CD+5.2){b.pos.z=(CD+5.2)*(b.pos.z>0?1:-1);b.vel.z*=-0.3;}if(Math.abs(b.pos.x)>CW+4.4){b.pos.x=(CW+4.4)*(b.pos.x>0?1:-1);b.vel.x*=-0.3;}}
var pr=null,rt=-1;if(state==='rally'&&b.live){rt=1-b.last;pr=predict();}
var ch=null;if(pr){var c=PL.filter(function(p){return p.team===rt;}),d0=Math.hypot(c[0].o.pos.x-pr[0],c[0].o.pos.z-pr[2]),d1=Math.hypot(c[1].o.pos.x-pr[0],c[1].o.pos.z-pr[2]);
if(rt===1)ch=d0<=d1?c[0]:c[1];else if(AUTO)ch=d0<=d1?c[0]:c[1];else if(d1<d0+0.6||d0>4.5)ch=c[1];}
PL.forEach(function(p){var o=p.o,sp=p.spd;if(p.cd>0)p.cd-=dt;if(p.react>0)p.react-=dt;
if(p.human&&!AUTO){if(state==='serve'){o.target.copy(o.pos);}else{var dx=jx,dz=jz;if(keysDown.ArrowLeft||keysDown.a)dx=-1;if(keysDown.ArrowRight||keysDown.d)dx=1;if(keysDown.ArrowUp||keysDown.w)dz=-1;if(keysDown.ArrowDown||keysDown.s)dz=1;var l=Math.sqrt(dx*dx+dz*dz);
if(l>0.01)o.target.set(o.pos.x+dx/l*1.2,0,o.pos.z+dz/l*1.2);else o.target.copy(o.pos);sp=6.8;}}
else if(state==='serve'){o.target.set(p.home[0],0,p.home[1]);}
else{if(ch===p){if(p.react<=0)chase(p,pr);}else if(state==='rally'){var hz=Math.abs(p.home[1])>CD*0.7?(p.team?-1:1)*(CD-0.8):p.home[1];o.target.set(p.home[0],0,hz);}else o.target.copy(o.pos);
var d=canHit(p);if(d&&p.cd<=0&&(b.b===1||(p.vol&&b.pos.y>0.55&&b.pos.y<2.0&&Math.abs(o.pos.z)<6.5))){p.cd=0.5;botAim(p);}}
clampP(p);step(o,dt,t,sp);clampP(p);o.model.rotation.y=p.team?0:Math.PI;
if(p.sw>0){p.sw-=dt;p.rk.rotation.x=-1.5+(1-Math.max(0,p.sw)/0.25)*2.3;}else p.rk.rotation.x+=(-0.3-p.rk.rotation.x)*Math.min(1,dt*10);});
if(!AUTO&&swingT>0){var hd=canHit(human);if(hd){swingT=0;humanHit(hd);}}
if(state==='point'){stT-=dt;if(stT<=0&&!over)resetPoint();}
b.m.position.copy(b.pos);b.sh.position.set(b.pos.x,0.01,b.pos.z);var ss=Math.max(0.5,1.3-b.pos.y*0.18);b.sh.scale.set(ss,ss,ss);
if(markR.material.opacity>0){var ms=1+Math.sin(t*10)*0.12;markR.scale.set(ms,ms,ms);}
$('thr').style.opacity=state==='serve'||swingCD<=0?1:0.5;$('thr').textContent=state==='serve'?'서브':'치기';}
function loop(now){var dt=Math.min(0.05,(now-last)/1000);last=now;t+=dt;
if(toastT>0){toastT-=dt;if(toastT<=0)$('toast').style.opacity=0;}
if(phase==='lobby'){lobbyT+=dt;FRIENDS.forEach(function(q){if(!q[3]&&lobbyT>q[2]){q[3]=true;joined.push([q[0],q[1],true]);party();sfx('join');toast(q[0]+'가 들어왔어요');}});if(AUTO&&joined.length>=2&&lobbyT>3.2)$('go').onclick();}
if(phase==='play')sim(dt);
else if(phase==='ready'||phase==='end'){PL.forEach(function(p){p.o.target.copy(p.o.pos);step(p.o,dt,t,0);p.o.model.rotation.y=p.team?0:Math.PI;if(phase==='end'&&(pts[0]>pts[1])===(p.team===0))p.o.g.position.y=Math.abs(Math.sin(t*6+p.o.ph))*0.5;});
ball.m.position.copy(ball.pos);}
var tall=window.innerWidth<window.innerHeight,hx=human?human.o.pos.x*0.3:Math.sin(t*0.2)*3;
if(tall){cp.set(hx,21,27);cl.set(hx,0,1.5);}else{cp.set(hx,7.4,19.6);cl.set(hx*0.6,0.3,0.6);}
cam.position.lerp(cp,Math.min(1,dt*4));cam.lookAt(cl);
renderer.render(scene,cam);requestAnimationFrame(loop);}
cam.position.copy(cp);requestAnimationFrame(loop);
'''
script=A2+HELP+COURT+TOON+GAME+STEP+LOOP+'''}
var booted=false;function go(){if(booted)return;booted=true;document.body.style.visibility='visible';boot();}
try{var txt=document.documentElement.textContent;Promise.all([document.fonts.load('400 40px Jua',txt),document.fonts.load('400 16px Jua','0123456789 ×·:/!?…')]).then(go,go);}catch(e){go();}
setTimeout(go,7000);
'''
open('index.html','w',encoding='utf-8').write(HEAD+script+'</script>\n</body>\n</html>\n')
open('chk.js','w',encoding='utf-8').write(script)
print(len(script))
