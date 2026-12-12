import os,re
os.chdir('/home/claude/tennis');ns={};exec(open('build.py',encoding='utf-8').read(),ns)
os.chdir('/home/claude/gym');gs={};exec(open('build.py',encoding='utf-8').read(),gs);os.chdir('/home/claude/vb')
HEAD,A2,HELP,TOON,STEP,PRE,PREFIX=[ns[k] for k in ['HEAD','A2','HELP','TOON','STEP','PRE','PREFIX']]
HUMAN=gs['HUMAN'];HT=HUMAN[HUMAN.index('function humanT(){'):HUMAN.index('teacher.g.remove(')]
def rep(s,a,b,n=1):
    assert s.count(a)==n,(s.count(a),a[:60]); return s.replace(a,b)
HEAD=rep(HEAD,'<title>테니스 체험판</title>','<title>배구 체험판</title>')
i=HEAD.index('<meta name="claude:search"');j=HEAD.index('>',i)+1
HEAD=HEAD[:i]+'<meta name="claude:search" content="체육 방탈출 게임의 방 입장용 3D 배구 체험판. 다섯 명씩 겨루는 5인 배구로, 받기와 토스, 점프 스파이크, 블로킹, 서브를 하며 자리를 돌아가면서 뛴다. 세 번 안에 넘기는 규칙으로 7점을 먼저 따면 이긴다.">'+HEAD[j:]
HEAD=rep(HEAD,'<span id="room">테니스</span>','<span id="room">배구</span>')
HEAD=rep(HEAD,'<span id="hu" style="color:#2f6fd0">우리 0</span><span id="ht">대</span><span id="he" style="color:#d0453a">상대 0</span><span id="hh">랠리 0</span><span>체력<i id="stb"><b id="stf"></b></i></span>','<span id="hu" style="color:#2f6fd0">우리 0</span><span id="ht">:</span><span id="he" style="color:#d0453a">0 상대</span><span id="hh">터치 0/3</span><span id="hp"></span>')
HEAD=rep(HEAD,'<h1>테<b>니</b>스</h1><p>복식 2 대 2 · 한 게임을 먼저 따면 방 문이 열립니다</p>','<h1>배<b>구</b></h1><p>5 대 5 · 7점을 먼저 따면 방 문이 열립니다</p>')
HEAD=rep(HEAD,'<div id="warn"></div>','''<div id="warn"></div><style>#hud{white-space:nowrap}#hp{color:#7a5cc4}#gauge #gz{left:62%!important;width:28%!important}#gauge #gr{left:92%!important}
@media (max-width:520px){#room{display:none}#hud{gap:7px;font-size:13px;padding:6px 8px}}</style>''')
SCENE=PRE+r'''
scene.background=new THREE.Color('#e9dcc4');
var room=new THREE.Group();scene.add(room);var L=8,W=4.5,NH=1.95,BR=0.23,G=15;
function flat(w,d,x,z,c,y){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshLambertMaterial({color:c}));m.rotation.x=-Math.PI/2;m.position.set(x,y||0,z);m.receiveShadow=true;room.add(m);return m;}
var wd=ctex(256,256,function(g,w,h){g.fillStyle='#d9a868';g.fillRect(0,0,w,h);for(var i=0;i<8;i++){g.fillStyle=i%2?'rgba(120,70,20,.10)':'rgba(255,255,255,.07)';g.fillRect(i*32,0,32,h);g.fillStyle='rgba(90,50,10,.25)';g.fillRect(i*32,0,2,h);g.fillRect(i*32,(i*53)%h,32,2);}},[8,10]);
var fl=new THREE.Mesh(new THREE.PlaneGeometry(34,40),new THREE.MeshLambertMaterial({map:wd}));fl.rotation.x=-Math.PI/2;fl.position.y=-0.01;room.add(fl);
flat(W*2+6,L*2+6,0,0,'#3f8f7b',0.002);flat(W*2,L*2,0,0,'#ee9d54',0.004);
function line(w,d,x,z){flat(w,d,x,z,'#ffffff',0.008);}
line(W*2+0.12,0.12,0,L);line(W*2+0.12,0.12,0,-L);line(0.12,L*2,W,0);line(0.12,L*2,-W,0);line(W*2,0.12,0,0);line(W*2,0.08,0,2.7);line(W*2,0.08,0,-2.7);
[-1,1].forEach(function(s){add(room,cyl(0.09,NH+0.35),'#3d6ad6',s*(W+0.55),(NH+0.35)/2,0);add(room,cyl(0.03,0.9),'#e2574c',s*W,NH+0.3,0);});
var nt=ctex(64,64,function(g,w,h){g.clearRect(0,0,w,h);g.strokeStyle='rgba(40,40,60,.9)';g.lineWidth=4;g.strokeRect(0,0,w,h);},[40,5]);
var net=new THREE.Mesh(new THREE.PlaneGeometry(W*2+1.1,1.0),new THREE.MeshBasicMaterial({map:nt,transparent:true,side:THREE.DoubleSide,depthWrite:false}));net.position.set(0,NH-0.5,0);room.add(net);
add(room,box(W*2+1.1,0.09,0.05),'#ffffff',0,NH,0);add(room,box(W*2+1.1,0.05,0.05),'#ffffff',0,NH-1.0,0);
/* 벽 */
var wt=ctex(512,256,function(g,w,h){g.fillStyle='#f4e7cc';g.fillRect(0,0,w,h);g.fillStyle='#b6d8ee';for(var i=0;i<5;i++){rr(g,26+i*98,24,70,84,8);g.fill();}g.fillStyle='#8a5733';g.fillRect(0,150,w,106);g.fillStyle='rgba(0,0,0,.12)';for(var k=0;k<16;k++)g.fillRect(k*32,150,3,106);});
pic(room,34,13,wt,0,6.5,-20);var w1=pic(room,40,13,wt,-17,6.5,0,Math.PI/2);var w2=pic(room,40,13,wt,17,6.5,0,-Math.PI/2);
pic(room,9,1.6,ctex(720,128,function(g,w,h){g.fillStyle='#2f2745';rr(g,4,4,w-8,h-8,24);g.fill();g.fillStyle='#f2c14e';g.font='78px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText('세 번 안에 넘겨라!',w/2,68);}),0,9.4,-19.9);
[-1,1].forEach(function(s){for(var r=0;r<3;r++)add(room,box(2.2,0.5,26),r%2?'#3d6ad6':'#5a86e0',s*(10.5+r*2.1),0.25+r*0.5,-1);});
/* 심판대 */
add(room,box(1.1,1.5,1.1),'#8a5733',-(W+1.6),0.75,0);add(room,box(1.3,0.12,1.3),'#c98f52',-(W+1.6),1.55,0);
'''
GAME=PREFIX+HT+r'''
var ROT=false;function VW(){return ROT?window.innerHeight:window.innerWidth;}function VH(){return ROT?window.innerWidth:window.innerHeight;}
var HASH=String(location.hash||''),AUTO=HASH.indexOf('auto')>=0,lobbyT=0,joined=[['나',0]],FRIENDS=[['여우',3,1.0],['고양이',1,1.8],['곰',2,2.6],['병아리',4,3.4]];
function party(){var e=$('party');e.textContent='';joined.forEach(function(q){var d=document.createElement('div'),s=document.createElement('span');d.appendChild(document.createTextNode(q[0]));s.textContent='준비 완료';d.appendChild(s);e.appendChild(d);});
var w=FRIENDS.filter(function(q){return !q[3];}).length;if(w){var d=document.createElement('div'),s=document.createElement('span');d.className='wait';d.appendChild(document.createTextNode('친구 '+w+'명'));s.textContent='오는 중…';d.appendChild(s);e.appendChild(d);}
$('go').textContent=joined.length>=2?'시작하기 ('+joined.length+'명 · 빈자리는 컴퓨터)':'친구를 기다리는 중…';}
party();
function tech(txt,cls){var e=$('tech');e.textContent=txt;e.className=cls||'';e.style.opacity=1;techT=1.3;}var techT=0;
function sg(v){return v<0?-1:1;}function g1(){return (Math.random()+Math.random()+Math.random()-1.5)*2;}
var ref=humanT();ref.position.set(-(W+1.6),1.61,0);ref.rotation.y=Math.PI/2;ref.scale.set(0.9,0.9,0.9);scene.add(ref);
var SLOT=[[-2.9,1.7],[0,1.5],[2.9,1.7],[2.3,5.6],[-2.3,5.6]],SN=['앞 왼쪽 · 공격','앞 가운데 · 세터','앞 오른쪽 · 공격','뒤 오른쪽 · 서브','뒤 왼쪽 · 수비'],NAMES=['나','여우','고양이','곰','병아리'],KIND=[0,3,1,2,4];
var P=[],me=null,score=[0,0],serving=0,state='idle',stT=0,touches=0,tSide=0,lastP=null,lastTeam=0,plan=null,setTarget=null,live=false,bkind='',blk=null,shake=0,cheer=0,charging=false,gp=0,gdir=1,rally=0,stat={sp:0,bl:0,rc:0};
function mk(team,slot,i){var s=team?-1:1,o=makeChar(team?'r':'b',SLOT[slot][0]*s,SLOT[slot][1]*s,team?(i+2)%5:KIND[i],8);o.sh.visible=true;o.face=team?0:Math.PI;o.model.rotation.y=o.face;if(!team){tag(o,NAMES[i],i===0?'#f2b632':'#4c6fd0');o.g.children.forEach(function(c){if(c.isSprite){c.position.y=1.5;c.scale.set(0.95,0.3,1);}});}
var p={o:o,team:team,slot:slot,jump:0,jy:0,cd:0,dash:0,dcd:0,sp:0,jumped:false,spiked:false};P.push(p);return p;}
[4,1,0,2,3].forEach(function(sl,i){mk(0,sl,i);});for(var q1=0;q1<5;q1++)mk(1,q1,q1);me=P[0];if(HASH.indexOf('srv')>=0){P[4].slot=4;me.slot=3;}
var ballT=ctex(128,64,function(g,w,h){g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#f2b632';g.fillRect(0,0,w,20);g.fillStyle='#3d6ad6';g.fillRect(0,44,w,20);});
var ball=new THREE.Mesh(new THREE.SphereGeometry(BR,18,12),new THREE.MeshLambertMaterial({map:ballT}));scene.add(ball);var bp=ball.position,bv=new THREE.Vector3();
var bsh=new THREE.Mesh(new THREE.CircleGeometry(0.26,16),new THREE.MeshBasicMaterial({color:'#000',transparent:true,opacity:0.3}));bsh.rotation.x=-Math.PI/2;scene.add(bsh);
function ring(c,r){var m=new THREE.Mesh(new THREE.RingGeometry(r,r+0.12,28),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:0.95,side:THREE.DoubleSide,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=0.03;scene.add(m);return m;}
var myRing=ring('#ffd34d',0.5),landR=ring('#ffffff',0.45);landR.visible=false;
function hud(){$('hu').textContent='우리 '+score[0];$('he').textContent=score[1]+' 상대';$('hh').textContent='터치 '+(tSide===0?touches:0)+'/3';$('hp').textContent=SN[me.slot];}
function labels(){$('thr').textContent=state==='serve'&&srv()===me?'서브':'점프';$('drp').textContent='받기';$('dsh').textContent='대시';$('lob').style.display='none';}
function srv(){for(var i=0;i<10;i++)if(P[i].team===serving&&P[i].slot===3)return P[i];}
function home(p){var s=p.team?-1:1;return [SLOT[p.slot][0]*s,SLOT[p.slot][1]*s];}
function pred(h){var d=bv.y*bv.y+2*G*(bp.y-h);if(d<0)return null;var t=(bv.y+Math.sqrt(d))/G;if(t<0)return null;return {x:bp.x+bv.x*t,z:bp.z+bv.z*t,t:t};}
function hitTo(p,tx,tz,hT,T,kind){bv.set((tx-bp.x)/T,(hT-bp.y+0.5*G*T*T)/T,(tz-bp.z)/T);if(p.team!==tSide){tSide=p.team;touches=0;}touches++;lastP=p;lastTeam=p.team;bkind=kind;blk=null;p.o.amp=1;p.cd=0.35;hud();planFor();}
function planFor(){plan=null;var a=pred(0.8);if(!a)return;var team=a.z>0?0:1,nt=(team===tSide?touches:0)+1,s=team?-1:1;
if(bkind==='set'&&setTarget&&setTarget.team===team){var b=pred(2.55);if(b){plan={team:team,ch:setTarget,x:b.x,z:b.z,t:b.t,h:2.55,atk:true};return;}}
var out=Math.abs(a.x)>W+0.5||Math.abs(a.z)>L+0.5,best=null,bd=99;P.forEach(function(p){if(p.team!==team||p===lastP)return;var d=Math.hypot(p.o.pos.x-a.x,p.o.pos.z-a.z);if(nt===2&&p.slot===1&&d<4.2)d-=3;if(d<bd){bd=d;best=p;}});
plan={team:team,ch:out&&(best!==me||AUTO)?null:best,x:a.x,z:a.z,t:a.t,h:0.8,atk:false,out:out};}
function spike(p,ax,depth,q,ai){var s=p.team?-1:1,T=0.56-0.12*q,tx=ax,tz=-s*depth;if(ai){var r=Math.random();if(r<0.1)tx=sg(ax||1)*(W+0.5+Math.random());}
for(var i=0;i<12;i++){var vz=(tz-bp.z)/T,tc=(0-bp.z)/vz,yc=bp.y+((0.25-bp.y+0.5*G*T*T)/T)*tc-0.5*G*tc*tc;if(yc>NH+0.22||(ai&&i===0&&Math.random()<0.06))break;T+=0.05;}
hitTo(p,tx,tz,0.25,T,'spike');bq=q;sfx('hit');shake=0.35+q*0.3;var vz2=bv.z,tc2=(0-bp.z)/vz2;blk={t:tc2,x:bp.x+bv.x*tc2,team:1-p.team};
var bb=null,bd=1.6;P.forEach(function(o){if(o.team===p.team||o.slot>2||(o===me&&!AUTO))return;var d=Math.abs(o.o.pos.x-blk.x);if(d<bd&&Math.abs(o.o.pos.z)<1.8){bd=d;bb=o;}});if(bb&&bb.jump<=0)bb.jump=0.55;}
var bq=0;
function aiHit(ch){var s=ch.team?-1:1,n=(ch.team===tSide?touches:0)+1;
if(plan.atk){spike(ch,(Math.random()<0.5?-1:1)*(1+Math.random()*2.6),3.2+Math.random()*3.8,0.5+Math.random()*0.4,true);return;}
if(bkind==='spike'){var pr=(ch.team?0.48:0.6)-(bq>0.85?0.14:0);if(Math.random()>pr){plan=null;ch.o.amp=1;ch.cd=0.6;if(ch.team===0)tech('리시브 실패…','foe');else tech('상대가 못 받았다!','best');return;}}
if(n===1){hitTo(ch,0.3*s+g1()*0.5,1.3*s+g1()*0.45,1.0,1.25,'pass');sfx('pick');}
else if(n===2){var c=P.filter(function(p){return p.team===ch.team&&p!==ch&&(p.slot===0||p.slot===2||(p.slot===1&&ch.slot!==1));}),a=c[Math.floor(Math.random()*c.length)];if(ch.team===0&&!AUTO&&c.indexOf(me)>=0&&Math.random()<0.7)a=me;
if(!a){hitTo(ch,g1()*2,-s*(3+Math.random()*3),0.3,1.35,'over');return;}setTarget=a;hitTo(ch,Math.max(-3.4,Math.min(3.4,a.o.pos.x*0.5+SLOT[a.slot][0]*s*0.45))+g1()*0.2,0.95*s,2.55,1.15,'set');sfx('pick');if(a===me)tech('나에게 토스! 점프해서 스파이크','best');}
else{hitTo(ch,g1()*2.2,-s*(3+Math.random()*3.2),0.3,1.35,'over');sfx('pick');}}
/* ---------- 내 조작 ---------- */
var joy=null,jx=0,jz=0,keysDown={};
function joyOff(){joy=null;jx=0;jz=0;$('knob').style.transform='translate(0px,0px)';}
var JE=$('joy');
function joyMove(e){var r=JE.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),l=Math.sqrt(dx*dx+dy*dy),mx=Math.min(l,44);if(ROT){var tq=dx;dx=dy;dy=-tq;}if(l>8){jx=dx/l;jz=dy/l;}else{jx=0;jz=0;}$('knob').style.transform='translate('+(l?dx/l*mx:0)+'px,'+(l?dy/l*mx:0)+'px)';}
JE.addEventListener('pointerdown',function(e){if(phase!=='play'||cardOpen)return;e.preventDefault();joy={id:e.pointerId};try{JE.setPointerCapture(e.pointerId);}catch(er){}joyMove(e);});
JE.addEventListener('pointermove',function(e){if(joy&&e.pointerId===joy.id)joyMove(e);});
function jend(e){if(joy&&e.pointerId===joy.id)joyOff();}JE.addEventListener('pointerup',jend);JE.addEventListener('pointercancel',jend);JE.addEventListener('lostpointercapture',jend);
function inDir(){var x=jx,z=jz;if(!joy){x=(keysDown.ArrowRight||keysDown.d?1:0)-(keysDown.ArrowLeft||keysDown.a?1:0);z=(keysDown.ArrowDown||keysDown.s?1:0)-(keysDown.ArrowUp||keysDown.w?1:0);var l=Math.hypot(x,z);if(l){x/=l;z/=l;}}return [x,z];}
function myBump(){if(!live||me.cd>0||lastP===me||bp.z<-0.2||bp.y>2.2)return;var d=Math.hypot(me.o.pos.x-bp.x,me.o.pos.z-bp.z);if(d>1.4){me.cd=0.3;me.o.amp=1;return;}
var n=(tSide===0?touches:0)+1,pf=Math.abs(bp.y-1.0)<0.55&&d<1.0,er=pf?0.18:0.65;if(bkind==='spike')stat.rc++;
if(n===1){hitTo(me,0.3+g1()*er,1.3+g1()*er,1.0,1.25,'pass');tech(pf?'완벽한 리시브!':'리시브',pf?'best':'');}
else if(n===2){var c=P.filter(function(p){return p.team===0&&p!==me&&(p.slot===0||p.slot===2||p.slot===1);}),a=null,bd=99;c.forEach(function(p){var dd=Math.abs(p.o.pos.x-me.o.pos.x);if(dd<bd&&dd>0.6){bd=dd;a=p;}});a=a||c[0];
if(a){setTarget=a;hitTo(me,Math.max(-3.4,Math.min(3.4,a.o.pos.x))+g1()*er*0.6,0.95,2.55,1.15,'set');tech(pf?'완벽한 토스!':'토스',pf?'best':'');}else hitTo(me,g1()*2,-(3+Math.random()*3),0.3,1.35,'over');}
else{hitTo(me,g1()*2,-(3.5+Math.random()*3),0.3,1.3,'over');tech('넘기기','');}sfx('pick');}
function press(k){if(phase!=='play'||cardOpen)return;if(k==='jump'){if(state==='serve'&&srv()===me){if(!charging){charging=true;gp=0;gdir=1;$('gauge').style.display='block';}}else if(state==='rally'&&me.jump<=0){me.jump=0.55;me.spiked=false;tone(420,0,0.06,'sine',0.05);}}
else if(k==='bump'){if(state==='rally')myBump();}else if(k==='dash'){if(me.dcd<=0){me.dash=0.4;me.dcd=1.8;sfx('throw');}}}
function release(){if(!charging)return;charging=false;$('gauge').style.display='none';if(state!=='serve'||srv()!==me)return;var d=inDir();doServe(me,gp,Math.abs(d[0])>0.3?sg(d[0])*2.8:g1()*1.6);}
function doServe(p,pw,ax){var s=p.team?-1:1;bp.set(p.o.pos.x,1.9,p.o.pos.z-s*0.3);live=true;state='rally';stT=0;tSide=p.team;touches=0;var z=-(1.6+pw*5.6),T=1.3-0.3*pw;if(pw>0.92)z=-(L+0.8+Math.random());hitTo(p,ax*s,z*s,0.3,T,'serve');touches=0;hud();sfx('throw');labels();note('');rally=0;}
[['thr','jump'],['drp','bump'],['dsh','dash']].forEach(function(q){var b=$(q[0]);b.addEventListener('pointerdown',function(e){e.preventDefault();press(q[1]);});if(q[1]==='jump'){b.addEventListener('pointerup',release);b.addEventListener('pointercancel',release);b.addEventListener('pointerleave',release);}});
window.addEventListener('keydown',function(e){keysDown[e.key]=1;if(e.repeat)return;var k=e.key.toLowerCase();if(e.key===' '||k==='v'||k==='ㅍ'){e.preventDefault();press('jump');}else if(k==='x'||k==='ㅌ'||k==='z'||k==='ㅋ')press('bump');else if(k==='c'||k==='ㅊ'||e.key==='Shift')press('dash');});
window.addEventListener('keyup',function(e){keysDown[e.key]=0;var k=e.key.toLowerCase();if(e.key===' '||k==='v'||k==='ㅍ')release();});
function note(s){var e=$('note');e.textContent=s;e.style.display=s?'block':'none';}
/* ---------- 경기 흐름 ---------- */
function setServe(){state='serve';stT=0;live=false;plan=null;setTarget=null;blk=null;touches=0;tSide=serving;lastP=null;P.forEach(function(p){var h=home(p);p.o.pos.set(h[0],0,h[1]);p.jump=0;p.cd=0;});var sv=srv(),s=sv.team?-1:1;sv.o.pos.set(2.3*s,0,(L+0.9)*s);P.forEach(function(p){p.o.target.copy(p.o.pos);p.o.face=p.team?0:Math.PI;});
hud();labels();if(sv===me&&!AUTO){note('서브 차례! 큰 버튼(V)을 누르고 있다가 초록에서 떼세요');}else note('');tech(serving===0?(sv===me?'내 서브':NAMES[P.indexOf(sv)]+'의 서브'):'상대 서브','');}
function point(team,msg){if(state!=='rally')return;state='point';stT=0;live=false;plan=null;score[team]++;tone(1900,0,0.25,'square',0.05);if(team===0){cheer=1.4;sfx('catch');banner('득점!',1100);}else{sfx('ouch');banner('실점…',1100);}tech(msg,team?'foe':'best');
if(serving!==team){serving=team;P.forEach(function(p){if(p.team===team)p.slot=(p.slot+1)%5;});}hud();}
function finish(){phase='end';$('pad').style.display='none';joyOff();$('joy').style.display='none';note('');var w=score[0]>score[1],body=score[0]+' : '+score[1]+'\n스파이크 득점 '+stat.sp+' · 블로킹 '+stat.bl+' · 스파이크 리시브 '+stat.rc;
if(w){sfx('win');confetti(140);cheer=5;banner('승리!',2200);setTimeout(function(){showCard('win','배구 승리!',body+'\n방 문이 열렸습니다!',[['다시 하기',function(){location.reload();}],['확인',null,1]],score[1]<=3?3:score[1]<=5?2:1);},2300);}
else{sfx('lose');banner('패배…',2000);setTimeout(function(){showCard('lock','배구 패배',body+'\n다시 도전해서 이기면 방 문이 열립니다.',[['다시 도전',function(){location.reload();},1]]);},2200);}}
$('snd').onclick=function(){muted=!muted;$('snd').textContent=muted?'소리 끔':'소리 켬';sfx('click');};
$('rot').onclick=function(){ROT=!ROT;document.body.className=ROT?'rot':'';fit();sfx('click');};
$('go').onclick=function(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}
if(joined.length<2){sfx('click');toast('친구가 한 명 이상 와야 시작할 수 있어요');return;}
sfx('join');$('title').style.display='none';$('top').style.display='flex';phase='ready';
showCard('info','5인 배구','세 번 안에 상대 코트로 넘깁니다. 보통 받기 → 토스 → 스파이크!\n\n· 받기(X): 공이 가까이 내려올 때 누릅니다. 첫 번째면 리시브, 두 번째면 토스가 됩니다.\n· 점프(V): 토스된 공이 내려올 때 점프하면 스파이크. 조이스틱으로 좌우·깊이를 정합니다.\n· 상대가 때릴 때 네트 앞에서 점프하면 블로킹.\n· 노란 고리가 뜨면 내 공입니다. 고리 자리로 가세요.\n· 서브권을 가져오면 자리를 한 칸씩 돕니다.\n· 7점을 먼저 따면 승리!',[['경기 시작',function(){phase='play';$('pad').style.display='flex';$('joy').style.display='block';setServe();},1]]);};
window.__dbg=function(){return [bp.x,bp.y,bp.z,bv.x,bv.y,bv.z].map(function(v){return v.toFixed(1);}).join(' ')+' # '+state+'|'+score.join(':')+'|'+phase+'|'+stat.sp+','+stat.bl+'|'+window.__st.join(',');};window.__st=[0,0,0,0];
'''
LOOP=r'''
var cp=new THREE.Vector3(0,6.4,13.4),cl=new THREE.Vector3(0,1.6,-1.5),tcp=new THREE.Vector3(),tcl=new THREE.Vector3(),t=0,last=performance.now();
function sim(dt){stT+=dt;if(techT>0){techT-=dt;if(techT<=0)$('tech').style.opacity=0;}
P.forEach(function(p){if(p.cd>0)p.cd-=dt;if(p.dcd>0)p.dcd-=dt;if(p.dash>0)p.dash-=dt;if(p.jump>0){p.jump-=dt;p.jy=1.15*Math.sin(Math.PI*Math.max(0,1-p.jump/0.55));if(p.jump<=0){p.jy=0;p.jumped=false;}}});
if(state==='serve'){var sv=srv();bp.set(sv.o.pos.x-0.3*(sv.team?-1:1),1.1+Math.abs(Math.sin(t*4))*0.4,sv.o.pos.z);if(sv===me&&!AUTO){if(charging){gp+=gdir*dt*1.2;if(gp>=1){gp=1;gdir=-1;}if(gp<=0){gp=0;gdir=1;}$('gf').style.width=gp*100+'%';$('gl').textContent=gp>0.92?'너무 세다!':gp>0.62?'지금!':'힘';}}
else if(stT>1.3){var r=Math.random();doServe(sv,r<0.06?0.97:0.45+Math.random()*0.42,g1()*2);}}
else if(state==='point'){ballFree(dt);if(stT>1.7){if(score[0]>=7||score[1]>=7){finish();return;}setServe();}}
else if(state==='rally'){rally+=dt;var pz=bp.z;ballFree(dt);
if(pz*bp.z<=0&&pz!==bp.z){if(bp.y<NH+BR*0.4&&Math.abs(bp.x)<W+0.6){bp.z=pz>0?0.2:-0.2;bv.z*=-0.12;bv.x*=0.3;bv.y=Math.min(bv.y,0);plan=null;blk=null;sfx('hit');tech('네트에 걸렸다','');}else{touches=0;hud();}}
if(blk){blk.t-=dt;if(blk.t<=0){var bx=blk.x,tm=blk.team,hit=null;P.forEach(function(p){if(p.team!==tm||p.slot>2&&p!==me)return;if(p.jy>0.35&&Math.abs(p.o.pos.x-bx)<0.95&&Math.abs(p.o.pos.z)<1.7){if(p===me&&!AUTO)hit=p;else if(!hit&&Math.random()<(tm?0.24:0.28))hit=p;}});blk=null;
if(hit){var s=hit.team?-1:1;bp.z=-s*0.3;bv.set(g1()*2,1.5,-s*(3.5+Math.random()*2));tSide=1-hit.team;touches=0;lastP=hit;lastTeam=hit.team;bkind='block';sfx('hit');shake=0.5;tech(hit.team===0?(hit===me?'내 블로킹!':'우리 블로킹!'):'상대 블로킹!',hit.team?'foe':'best');if(hit===me)stat.bl++;planFor();if(plan&&Math.random()<0.55)plan.ch=null;}}}
if(plan){plan.t-=dt;var ch=plan.ch;if(ch&&(ch!==me||AUTO)){if(plan.atk&&plan.t<0.27&&ch.jump<=0&&!ch.jumped){ch.jump=0.55;ch.jumped=true;}
if(plan.t<=0.02){var d=Math.hypot(ch.o.pos.x-bp.x,ch.o.pos.z-bp.z);if(d<1.1&&(!plan.atk||ch.jy>0.3))aiHit(ch);else if(plan.atk){bkind='pass';planFor();}else plan=null;}}
else if(ch===me&&plan.t<-0.5)plan=null;}
/* 내 스파이크 */
if(!AUTO&&me.jump>0&&!me.spiked&&me.jy>0.45&&live&&lastP!==me&&bp.z>-0.3&&bp.y>1.5&&bp.y<3.5&&Math.hypot(me.o.pos.x-bp.x,me.o.pos.z-bp.z)<1.4){me.spiked=true;var dd=inDir(),ax=dd[0]<-0.3?-(W-0.9):dd[0]>0.3?(W-0.9):(Math.random()<0.5?-1:1)*1.4,dp=dd[1]<-0.3?6.7:dd[1]>0.3?2.6:5,q=Math.min(1,me.jy/1.1);spike(me,ax,dp,q,false);mySp=true;tech(q>0.85?'강스파이크!':'스파이크!','best');}
if(bp.y<=BR+0.001&&state==='rally'){var inb=Math.abs(bp.x)<=W+BR&&Math.abs(bp.z)<=L+BR,side=bp.z>0?0:1,win=inb?1-side:1-lastTeam;if(win===0&&inb&&bkind==='spike'&&lastP===me)stat.sp++;window.__st[win]++;if(bkind==='spike')window.__st[2+win]++;
point(win,inb?(win===0?'상대 코트에 떨어졌다!':'우리 코트에 떨어졌다'):(win===0?'상대의 공이 나갔다!':'공이 밖으로 나갔다'));}}
/* 움직임 */
P.forEach(function(p){var s=p.team?-1:1,o=p.o,h=home(p);p.sp=4.9;
if(p===me&&!AUTO){var d=inDir();p.sp=p.dash>0?8.6:5.4;if(charging||state==='serve'&&srv()===me)p.sp=0;if(d[0]||d[1]){o.target.set(o.pos.x+d[0]*2,0,o.pos.z+d[1]*2);}else o.target.copy(o.pos);o.target.x=Math.max(-W-2.5,Math.min(W+2.5,o.target.x));o.target.z=Math.max(0.45,Math.min(L+2.5,o.target.z));return;}
if(state==='serve'||state==='point'){if(state==='point')o.target.set(h[0],0,h[1]);else o.target.copy(o.pos);return;}
if(plan&&plan.ch===p){o.target.set(plan.x,0,plan.z+(plan.atk?s*0.25:0));p.sp=5.6;}
else if(tSide===p.team&&touches>=1&&bp.z*s>0){if(p.slot===1&&lastP!==p)o.target.set(0.3*s,0,1.2*s);else if(p.slot===0||p.slot===2)o.target.set(h[0],0,2.3*s);else o.target.set(h[0],0,h[1]);}
else if(tSide!==p.team&&touches>=1&&p.slot<=2){var bx=Math.max(-3.6,Math.min(3.6,bp.x)),near=true;P.forEach(function(q){if(q.team===p.team&&q.slot<=2&&q!==p&&Math.abs(q.o.pos.x-bx)<Math.abs(o.pos.x-bx))near=false;});o.target.set(near?bx:h[0],0,0.85*s);}
else o.target.set(h[0],0,h[1]);
if(s>0)o.target.z=Math.max(0.5,o.target.z);else o.target.z=Math.min(-0.5,o.target.z);});
hudT-=dt;if(hudT<=0){hudT=0.2;labels();}}
var hudT=0,mySp=false;
function ballFree(dt){bv.y-=G*dt;bp.addScaledVector(bv,dt);if(bp.y<BR){bp.y=BR;if(state==='rally')return;bv.y=Math.abs(bv.y)*0.5;bv.x*=0.8;bv.z*=0.8;}ball.rotation.x-=bv.z*dt*2;ball.rotation.z+=bv.x*dt*2;}
function loop(now){var dt=Math.min(0.05,(now-last)/1000);last=now;t+=dt;
if(toastT>0){toastT-=dt;if(toastT<=0)$('toast').style.opacity=0;}
if(phase==='lobby'){lobbyT+=dt;FRIENDS.forEach(function(q){if(!q[3]&&lobbyT>q[2]){q[3]=true;joined.push([q[0],q[1]]);party();sfx('join');}});if(AUTO&&joined.length>=5&&lobbyT>3.8){$('go').onclick();$('btns').children[0].onclick();}}
if(phase==='play')sim(dt);else if(phase==='end')ballFree(dt);
if(cheer>0)cheer-=dt;
P.forEach(function(p,i){step(p.o,dt,t,phase==='play'?p.sp:0);if(state!=='serve'&&phase==='play'&&!step.w){}var fz=p.team?0:Math.PI;if(Math.abs(p.o.target.x-p.o.pos.x)+Math.abs(p.o.target.z-p.o.pos.z)<0.1){p.o.face+=norm(fz-p.o.face)*Math.min(1,dt*8);p.o.model.rotation.y=p.o.face;}
p.o.g.position.y=p.jy+(cheer>0&&p.team===0?Math.abs(Math.sin(t*9+i))*0.3:0);});
ball.position.copy(bp);bsh.position.set(bp.x,0.02,bp.z);var sc2=1/(1+bp.y*0.25);bsh.scale.set(sc2,sc2,sc2);
myRing.position.set(me.o.pos.x,0.03,me.o.pos.z);
if(plan&&state==='rally'&&plan.team===0){landR.visible=true;landR.position.set(plan.x,0.035,plan.z);var mine=plan.ch===me;landR.material.color.set(mine?'#ffd34d':'#ffffff');var rs=(mine?1.25:0.9)+Math.max(0,plan.t)*0.9;landR.scale.set(rs,rs,rs);}else landR.visible=false;
var tall=VW()<VH();if(tall){tcp.set(bp.x*0.2,state==='serve'&&serving===0?13:11.5,state==='serve'&&serving===0?24:20);tcl.set(bp.x*0.25,1.4,-2);}else if(state==='serve'&&serving===0){tcp.set(1,7.4,17.6);tcl.set(0.6,1.4,0);}else{tcp.set(bp.x*0.22,6.6,14.2);tcl.set(bp.x*0.3,1.5,-1.2);}
cp.lerp(tcp,Math.min(1,dt*3));cl.lerp(tcl,Math.min(1,dt*3));shake=Math.max(0,shake-dt*1.8);cam.position.set(cp.x+(Math.random()-0.5)*shake*0.4,cp.y+(Math.random()-0.5)*shake*0.4,cp.z);cam.lookAt(cl);
if(!window.__nr)renderer.render(scene,cam);requestAnimationFrame(loop);}
cam.position.copy(cp);requestAnimationFrame(loop);
'''
TAIL=open('/home/claude/boss/build.py',encoding='utf-8').read();K="script=A2+HELP+SCENE+TOON+GAME+STEP+LOOP+'''";TAIL=TAIL[TAIL.index(K)+len(K):];TAIL=TAIL[:TAIL.index("'''")]
script=A2+HELP+SCENE+TOON+GAME+STEP+LOOP+TAIL
open('index.html','w',encoding='utf-8').write(HEAD+script+'</script>\n</body>\n</html>\n')
open('chk.js','w',encoding='utf-8').write(script);print(len(script))
