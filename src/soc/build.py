import os,re
os.chdir('/home/claude/tennis');ns={};exec(open('build.py',encoding='utf-8').read(),ns);os.chdir('/home/claude/soc')
HEAD,A2,HELP,TOON,STEP,PRE,PREFIX=[ns[k] for k in ['HEAD','A2','HELP','TOON','STEP','PRE','PREFIX']]
def rep(s,a,b,n=1):
    assert s.count(a)==n,(s.count(a),a[:60]); return s.replace(a,b)
HEAD=rep(HEAD,'<title>테니스 체험판</title>','<title>축구 체험판</title>')
i=HEAD.index('<meta name="claude:search"');j=HEAD.index('>',i)+1
HEAD=HEAD[:i]+'<meta name="claude:search" content="체육 방탈출 게임의 방 입장용 3D 축구 체험판. 여섯 명씩 넓은 운동장에서 겨루는 6 대 6 축구로, 조이스틱으로 달리고 패스, 띄우기, 슛, 태클, 대시 버튼으로 모둠 친구들과 함께 골을 넣는다. 2분 30초 동안 더 많이 넣은 팀이 이긴다.">'+HEAD[j:]
HEAD=rep(HEAD,'<span id="room">테니스</span>','<span id="room">축구</span>')
HEAD=rep(HEAD,'<span id="hu" style="color:#2f6fd0">우리 0</span><span id="ht">대</span><span id="he" style="color:#d0453a">상대 0</span><span id="hh">랠리 0</span><span>체력<i id="stb"><b id="stf"></b></i></span>','<span id="hu" style="color:#2f6fd0">우리 0</span><span id="ht">:</span><span id="he" style="color:#d0453a">0 상대</span><span id="hh">2:30</span><span>대시<i id="stb"><b id="stf"></b></i></span>')
HEAD=rep(HEAD,'<h1>테<b>니</b>스</h1><p>복식 2 대 2 · 한 게임을 먼저 따면 방 문이 열립니다</p>','<h1>축<b>구</b></h1><p>6 대 6 · 2분 30초 동안 더 많이 넣으면 방 문이 열립니다</p>')
HEAD=rep(HEAD,'<div id="warn"></div>','''<div id="warn"></div><canvas id="mm" width="168" height="264"></canvas>
<style>#mm{position:absolute;right:10px;top:58px;width:84px;height:132px;border:3px solid var(--ink);border-radius:10px;background:#4aa35b;display:none;box-shadow:0 3px 0 var(--ink);pointer-events:none;opacity:.92}
#hud{white-space:nowrap}#gauge{bottom:150px}@media (max-width:520px){#hud{gap:7px;font-size:14px;padding:6px 8px}#mm{width:64px;height:100px}}</style>''')
SCENE=PRE+r'''
scene.background=new THREE.Color('#9fd6f2');scene.fog=new THREE.Fog('#9fd6f2',60,150);
var room=new THREE.Group();scene.add(room);var L=32,W=19,GW=4.2,GHT=2.6,BR=0.24,G=18;
function flat(w,d,x,z,c,y){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshLambertMaterial({color:c}));m.rotation.x=-Math.PI/2;m.position.set(x,y||0,z);room.add(m);return m;}
var gt=ctex(64,256,function(g,w,h){for(var i=0;i<4;i++){g.fillStyle=i%2?'#58b368':'#4aa35b';g.fillRect(0,i*64,w,64);}speck(g,w,h,260,'rgba(255,255,255,.08)');speck(g,w,h,200,'rgba(0,60,20,.12)');},[1,5]);
var gr=new THREE.Mesh(new THREE.PlaneGeometry(W*2+10,L*2+12),new THREE.MeshLambertMaterial({map:gt}));gr.rotation.x=-Math.PI/2;room.add(gr);
flat(240,240,0,0,'#c9685a',-0.04);
function line(w,d,x,z){flat(w,d,x,z,'#ffffff',0.012);}
line(W*2,0.16,0,L);line(W*2,0.16,0,-L);line(0.16,L*2,W,0);line(0.16,L*2,-W,0);line(W*2,0.16,0,0);
var cc=new THREE.Mesh(new THREE.RingGeometry(5.4,5.56,48),new THREE.MeshLambertMaterial({color:'#ffffff'}));cc.rotation.x=-Math.PI/2;cc.position.y=0.012;room.add(cc);
[-1,1].forEach(function(s){line(22,0.16,0,s*(L-9));line(0.16,9,-11,s*(L-4.5));line(0.16,9,11,s*(L-4.5));line(11,0.16,0,s*(L-3.5));line(0.16,3.5,-5.5,s*(L-1.75));line(0.16,3.5,5.5,s*(L-1.75));
var sp=new THREE.Mesh(new THREE.CircleGeometry(0.2,16),new THREE.MeshLambertMaterial({color:'#ffffff'}));sp.rotation.x=-Math.PI/2;sp.position.set(0,0.013,s*(L-7));room.add(sp);});
function netT(rx,ry){return ctex(128,128,function(g,w,h){g.clearRect(0,0,w,h);g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=5;g.strokeRect(0,0,w,h);},[rx,ry]);}
function netP(w,h,rx,ry){return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:netT(rx,ry),transparent:true,side:THREE.DoubleSide,depthWrite:false,opacity:0.8}));}
[-1,1].forEach(function(s){var z=s*L;[-1,1].forEach(function(q){add(room,cyl(0.1,GHT),'#ffffff',q*GW,GHT/2,z);add(room,cyl(0.05,GHT),'#ffffff',q*GW,GHT/2,z+s*1.7);var n=netP(1.7,GHT,6,8);n.position.set(q*GW,GHT/2,z+s*0.85);n.rotation.y=Math.PI/2;room.add(n);});
var b=add(room,cyl(0.1,GW*2+0.2),'#ffffff',0,GHT,z);b.rotation.z=Math.PI/2;var nb=netP(GW*2,GHT,26,8);nb.position.set(0,GHT/2,z+s*1.7);room.add(nb);var nt=netP(GW*2,1.7,26,6);nt.rotation.x=Math.PI/2;nt.position.set(0,GHT,z+s*0.85);room.add(nt);});
/* 울타리 */
var FC=['#3d6ad6','#f2b632','#d0453a','#4cb87a'];
for(var i=0;i<16;i++){var zz=-L+2+i*4;[-1,1].forEach(function(s){add(room,box(0.3,0.9,3.9),FC[(i+(s>0?1:0))%4],s*(W+0.7),0.45,zz);});}
for(var k=0;k<4;k++){[-1,1].forEach(function(s){[-1,1].forEach(function(q){if(k<4)add(room,box(3.6,0.9,0.3),FC[(k+(s>0?2:0))%4],q*(GW+2.1+k*3.72),0.45,s*(L+0.7));});});}
/* 학교와 나무 */
var bt=ctex(512,256,function(g,w,h){g.fillStyle='#f4e3c4';g.fillRect(0,0,w,h);g.fillStyle='#c9685a';g.fillRect(0,0,w,22);for(var r=0;r<3;r++)for(var c=0;c<10;c++){g.fillStyle=(r*7+c*3)%5===0?'#ffe08a':'#8fb6d6';rr(g,14+c*50,44+r*68,36,44,5);g.fill();g.strokeStyle='#2f2745';g.lineWidth=3;g.stroke();}});
tbox(room,70,14,7,bt,0,7,-L-26);
for(var a=0;a<22;a++){var tx=(a%2?-1:1)*(W+7+((a*7)%5)*1.6),tz=-L-8+a*3.6;add(room,cyl(0.4,2.2),'#7a4a2b',tx,1.1,tz);var cn=new THREE.Mesh(new THREE.ConeGeometry(2.4,5,10),M(a%3?'#3f9a6c':'#4cb87a'));cn.position.set(tx,4.6,tz);room.add(cn);}
[[-18,30],[10,34],[26,22],[-30,40]].forEach(function(q){var c=add(room,S,'#ffffff',q[0],26,-L-60+q[1],7,2.2,3);c.material=new THREE.MeshBasicMaterial({color:'#ffffff',fog:false});});
'''
GAME=PREFIX+r'''
var ROT=false;function VW(){return ROT?window.innerHeight:window.innerWidth;}function VH(){return ROT?window.innerWidth:window.innerHeight;}
var HASH=String(location.hash||''),AUTO=HASH.indexOf('auto')>=0,lobbyT=0,joined=[['나',0]],FRIENDS=[['여우',3,0.9],['고양이',1,1.6],['곰',2,2.3],['병아리',4,3.0],['토순이',0,3.7]];
function party(){var e=$('party');e.textContent='';joined.forEach(function(q){var d=document.createElement('div'),s=document.createElement('span');d.appendChild(document.createTextNode(q[0]));s.textContent='준비 완료';d.appendChild(s);e.appendChild(d);});
var w=FRIENDS.filter(function(q){return !q[3];}).length;if(w){var d=document.createElement('div'),s=document.createElement('span');d.className='wait';d.appendChild(document.createTextNode('친구 '+w+'명'));s.textContent='오는 중…';d.appendChild(s);e.appendChild(d);}
$('go').textContent=joined.length>=2?'시작하기 ('+joined.length+'명 · 빈자리는 컴퓨터)':'친구를 기다리는 중…';}
party();
function tech(txt,cls){var e=$('tech');e.textContent=txt;e.className=cls||'';e.style.opacity=1;techT=1.3;}var techT=0;
function sg(v){return v<0?-1:1;}function g1(){return (Math.random()+Math.random()+Math.random()-1.5)*2;}
var HOME=[[0,L-1.3],[-7,17],[7,17],[0,5],[-8,-7],[8,-7]],P=[],me=null,owner=null,passTo=null,lastKick=null,lastTeam=0,score=[0,0],clock=150,golden=false,frz=0,state='idle',shake=0,cheer=0,callT=0,charging=false,chT=0,tgt=null,tgtT=0;
var NAMES=['토순이','곰','고양이','나','여우','병아리'],KIND=[0,2,1,0,3,4],RK=[1,4,2,3,0,2];
function mk(team,role){var s=team?-1:1,h=HOME[role],o=makeChar(team?'r':'b',h[0]*s,h[1]*s,team?RK[role]:KIND[role],8);o.sh.visible=true;o.face=team?0:Math.PI;o.model.rotation.y=o.face;
if(!team)tag(o,NAMES[role],role===3?'#f2b632':'#4c6fd0');var dk=new THREE.Mesh(new THREE.RingGeometry(0.46,0.7,24),new THREE.MeshBasicMaterial({color:team?'#ff3b2e':'#2f7bff',transparent:true,opacity:0.85,side:THREE.DoubleSide}));dk.rotation.x=-Math.PI/2;dk.position.y=0.05;o.g.add(dk);var p={o:o,team:team,role:role,gk:role===0,hx:h[0]*s,hz:h[1]*s,cd:0,stun:0,tack:0,noTake:0,dash:0,dcd:0,sp:0,hold:0,rk:9,think:Math.random()};P.push(p);return p;}
for(var r0=0;r0<6;r0++)mk(0,r0);for(var r1=0;r1<6;r1++)mk(1,r1);me=P[3];
var ballT=ctex(128,64,function(g,w,h){g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#2f2745';[[16,16],[48,40],[80,14],[112,42],[32,56],[96,60],[64,6]].forEach(function(q){g.beginPath();g.arc(q[0],q[1],9,0,7);g.fill();});});
var ball=new THREE.Mesh(new THREE.SphereGeometry(BR,18,12),new THREE.MeshLambertMaterial({map:ballT}));scene.add(ball);var bp=ball.position,bv=new THREE.Vector3();bp.set(0,BR,0);
var bsh=new THREE.Mesh(new THREE.CircleGeometry(0.28,16),new THREE.MeshBasicMaterial({color:'#000',transparent:true,opacity:0.28}));bsh.rotation.x=-Math.PI/2;scene.add(bsh);
function ring(c,r){var m=new THREE.Mesh(new THREE.RingGeometry(r,r+0.12,28),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:0.9,side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.y=0.04;scene.add(m);return m;}
var myRing=ring('#ffd34d',0.78),tgRing=ring('#6fd3ff',0.52),bRing=ring('#ffffff',0.36);tgRing.visible=false;
function hud(){$('hu').textContent='우리 '+score[0];$('he').textContent=score[1]+' 상대';var s=Math.max(0,Math.ceil(clock));$('hh').textContent=golden?'골든골':Math.floor(s/60)+':'+(s%60<10?'0':'')+s%60;}
function labels(){var has=owner===me;$('thr').textContent=has?'슛':'태클';$('drp').textContent=has?'패스':'패스 줘!';$('lob').textContent='띄우기';$('dsh').textContent='대시';}
function lane(ax,az,bx,bz,team){var m=99;P.forEach(function(q){if(q.team===team||q.stun>0)return;var dx=bx-ax,dz=bz-az,l=dx*dx+dz*dz,k=l?((q.o.pos.x-ax)*dx+(q.o.pos.z-az)*dz)/l:0;k=Math.max(0.08,Math.min(1,k));var d=Math.hypot(q.o.pos.x-ax-dx*k,q.o.pos.z-az-dz*k);if(d<m)m=d;});return m;}
function nearOpp(p){var m=99,b=null;P.forEach(function(q){if(q.team===p.team||q.gk)return;var d=Math.hypot(q.o.pos.x-p.o.pos.x,q.o.pos.z-p.o.pos.z);if(d<m){m=d;b=q;}});return [m,b];}
function pickPass(p,dx,dz,minDot){var best=null,bs=-99,s=p.team?-1:1;P.forEach(function(q){if(q===p||q.team!==p.team||q.stun>0)return;var vx=q.o.pos.x-p.o.pos.x,vz=q.o.pos.z-p.o.pos.z,d=Math.hypot(vx,vz);if(d<3||d>34)return;var dot=(vx*dx+vz*dz)/d;if(dot<minDot)return;
var ln=lane(p.o.pos.x,p.o.pos.z,q.o.pos.x,q.o.pos.z,p.team),sc=dot*8+Math.min(ln,5)*1.6-Math.abs(d-12)*0.12+(-vz*s)*0.12-(q.gk?7:0);if(sc>bs){bs=sc;best=q;q.ln=ln;}});return best;}
function kick(p,vx,vy,vz,to){owner=null;p.noTake=0.45;p.cd=0.5;bp.y=BR+0.02;bv.set(vx,vy,vz);passTo=to||null;lastKick=p;lastTeam=p.team;p.o.amp=1;if(p===me){charging=false;$('gauge').style.display='none';labels();}}
function doPass(p,q,lob){var tt=0.5,dx0=q.o.target.x-q.o.pos.x,dz0=q.o.target.z-q.o.pos.z,l0=Math.hypot(dx0,dz0)||1,ld=Math.min(l0,q.sp*tt*0.7),ax=q.o.pos.x+dx0/l0*ld,az=q.o.pos.z+dz0/l0*ld,dx=ax-bp.x,dz=az-bp.z,d=Math.hypot(dx,dz)||1;
if(lob){var tf=0.85+d*0.035;kick(p,dx/tf,G*tf/2,dz/tf,q);}else{var sp=Math.min(22,10+d*0.6);kick(p,dx/d*sp,0,dz/d*sp,q);}sfx('throw');}
function doShoot(p,pow,aimx,noise){var s=p.team?-1:1,gz=-s*L,dx=aimx-bp.x,dz=gz-bp.z,d=Math.hypot(dx,dz),a=Math.atan2(dx,dz)+g1()*noise,sp=18+pow*11;kick(p,Math.sin(a)*sp,(1.2+pow*4.2)*Math.min(1,d/15),Math.cos(a)*sp,null);sfx('hit');shake=0.2+pow*0.25;}
function keeperOf(team){return P[team*6];}
function take(p){owner=p;passTo=null;bv.set(0,0,0);p.cd=Math.max(p.cd,0.3);p.hold=0;lastTeam=p.team;if(p===me||lastKick===me)labels();if(p===me)sfx('pick');}
/* ---------- 컴퓨터 판단 ---------- */
function clampT(v,p){v.x=Math.max(-W+0.6,Math.min(W-0.6,v.x));v.z=Math.max(-L+0.6,Math.min(L-0.6,v.z));}
function gkAI(p,dt){var s=p.team?-1:1,lz=s*(L-1.3),o=p.o;p.sp=5.6;
if(owner===p){p.hold+=dt;o.target.set(o.pos.x,0,lz);if(p.hold>0.9){var q=pickPass(p,0,-s,0.1);if(q)doPass(p,q,q.ln<2.2||Math.hypot(q.o.pos.x-o.pos.x,q.o.pos.z-o.pos.z)>15);else{kick(p,g1()*4,8,-s*17,null);sfx('throw');}}return;}
if(!owner&&bv.z*s>4){var tt=(lz-bp.z)/bv.z;if(tt>0&&tt<1.3){var px=bp.x+bv.x*tt;if(Math.abs(px)<GW+1.3){o.target.set(Math.max(-GW,Math.min(GW,px)),0,lz);p.sp=p.team?7.8:8.8;return;}}}
var gd=Math.hypot(bp.x,bp.z-s*L);if(!owner&&gd<8&&bv.length()<9){o.target.set(bp.x,0,bp.z);p.sp=6.5;return;}
o.target.set(Math.max(-GW*0.85,Math.min(GW*0.85,bp.x*0.45)),0,lz);}
function startTackle(p){p.tack=0.3;p.rolled=false;p.cd=1.25;}
function ai(p,dt){var s=p.team?-1:1,o=p.o,gz=-s*L,px=o.pos.x,pz=o.pos.z;p.sp=p.team?5.6:5.8;
if(p.gk){gkAI(p,dt);return;}
if(owner===p){p.sp=5.2;var gd=Math.hypot(px,pz-gz),no=nearOpp(p),nd=no[0];
if(gd<17&&Math.abs(px)<12&&p.cd<=0&&(gd<9||Math.random()<dt*1.5)){var k=keeperOf(1-p.team);doShoot(p,0.45+Math.random()*0.45,(k.o.pos.x>0?-1:1)*GW*0.7,p.team?0.115:0.085);return;}
if(p.team===0&&p!==me&&callT>0&&!AUTO&&p.cd<=0&&lane(px,pz,me.o.pos.x,me.o.pos.z,0)>1.1){callT=0;doPass(p,me,false);return;}
if(p.cd<=0&&(nd<2.8||Math.random()<dt*0.35)){var q=pickPass(p,0,-s,nd<2.8?-0.2:0.45);if(q&&(q.ln>1.6||nd<1.8)){doPass(p,q,q.ln<1.6);return;}}
var tx=px*0.55-px,tz=gz-pz,l=Math.hypot(tx,tz)||1;tx/=l;tz/=l;if(nd<4.2&&no[1]){var ax=px-no[1].o.pos.x,az=pz-no[1].o.pos.z,al=Math.hypot(ax,az)||1;tx+=ax/al*0.9;tz+=az/al*0.4;}
o.target.set(px+tx*2,0,pz+tz*2);clampT(o.target);return;}
if(passTo===p&&!owner){o.target.set(bp.x+bv.x*0.25,0,bp.z+bv.z*0.25);p.sp+=0.6;clampT(o.target);return;}
var mine=owner?owner.team===p.team:(passTo?passTo.team===p.team:lastTeam===p.team);
if(!owner&&p.rk===0&&!(passTo&&passTo.team===p.team)){o.target.set(bp.x+bv.x*0.3,0,bp.z+bv.z*0.3);clampT(o.target);return;}
if(mine){if(p.role>=4){o.target.set(p.hx*0.85+Math.sin(t*0.5+p.role*2)*2.5,0,s>0?Math.max(-L+5,Math.min(bp.z-9,p.hz)):Math.min(L-5,Math.max(bp.z+9,p.hz)));}
else o.target.set(p.hx*0.9+bp.x*0.2,0,p.hz+bp.z*0.5-s*4);clampT(o.target);return;}
if(p.rk===0){var gx=0-bp.x,gzz=s*L-bp.z,gl=Math.hypot(gx,gzz)||1;o.target.set(bp.x+gx/gl*0.35,0,bp.z+gzz/gl*0.35);p.sp+=0.3;
if(owner&&!owner.gk&&p.cd<=0&&Math.hypot(px-bp.x,pz-bp.z)<1.5)startTackle(p);return;}
if(p.rk===1){o.target.set(bp.x+(0-bp.x)*0.32,0,bp.z+(s*L-bp.z)*0.32);clampT(o.target);return;}
o.target.set(p.hx*0.9+bp.x*0.25,0,p.hz+bp.z*0.5+s*2);clampT(o.target);}
/* ---------- 내 조작 ---------- */
var joy=null,jx=0,jz=0,keysDown={};
function joyOff(){joy=null;jx=0;jz=0;$('knob').style.transform='translate(0px,0px)';}
var JE=$('joy');
function joyMove(e){var r=JE.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),l=Math.sqrt(dx*dx+dy*dy),mx=Math.min(l,44);if(ROT){var tq=dx;dx=dy;dy=-tq;}if(l>8){jx=dx/l;jz=dy/l;}else{jx=0;jz=0;}$('knob').style.transform='translate('+(l?dx/l*mx:0)+'px,'+(l?dy/l*mx:0)+'px)';}
JE.addEventListener('pointerdown',function(e){if(phase!=='play'||cardOpen)return;e.preventDefault();joy={id:e.pointerId};try{JE.setPointerCapture(e.pointerId);}catch(er){}joyMove(e);});
JE.addEventListener('pointermove',function(e){if(joy&&e.pointerId===joy.id)joyMove(e);});
function jend(e){if(joy&&e.pointerId===joy.id)joyOff();}JE.addEventListener('pointerup',jend);JE.addEventListener('pointercancel',jend);JE.addEventListener('lostpointercapture',jend);
function inDir(){var x=jx,z=jz;if(!joy){x=(keysDown.ArrowRight||keysDown.d?1:0)-(keysDown.ArrowLeft||keysDown.a?1:0);z=(keysDown.ArrowDown||keysDown.s?1:0)-(keysDown.ArrowUp||keysDown.w?1:0);var l=Math.hypot(x,z);if(l){x/=l;z/=l;}}return [x,z];}
function faceDir(){var d=inDir();if(d[0]||d[1])return d;return [Math.sin(me.o.face),Math.cos(me.o.face)];}
function press(k){if(phase!=='play'||state!=='play'||me.stun>0)return;
if(k==='shoot'){if(owner===me){charging=true;chT=0;$('gauge').style.display='block';}else if(me.cd<=0){startTackle(me);sfx('throw');}}
else if(k==='pass'||k==='lob'){if(owner===me){var d=faceDir(),q=pickPass(me,d[0],d[1],0.3)||pickPass(me,d[0],d[1],-0.3);if(q)doPass(me,q,k==='lob');else{kick(me,d[0]*14,k==='lob'?6:0,d[1]*14,null);sfx('throw');}}else{callT=1.3;tech('패스!','best');sfx('pick');}}
else if(k==='dash'){if(me.dcd<=0){me.dash=0.45;me.dcd=2.2;sfx('throw');}}}
function release(){if(!charging)return;charging=false;$('gauge').style.display='none';if(owner!==me)return;var d=inDir(),k=keeperOf(1),pow=Math.min(1,chT/0.8),ax=Math.abs(d[0])>0.35?sg(d[0])*GW*0.72:(k.o.pos.x>0?-1:1)*GW*0.7;doShoot(me,pow,ax,0.045+pow*0.035);}
[['thr','shoot'],['drp','pass'],['lob','lob'],['dsh','dash']].forEach(function(q){var b=$(q[0]);b.addEventListener('pointerdown',function(e){e.preventDefault();press(q[1]);});if(q[1]==='shoot'){b.addEventListener('pointerup',release);b.addEventListener('pointercancel',release);b.addEventListener('pointerleave',release);}});
window.addEventListener('keydown',function(e){keysDown[e.key]=1;if(e.repeat)return;var k=e.key.toLowerCase();if(e.key===' '||k==='v'||k==='ㅍ'){e.preventDefault();press('shoot');}else if(k==='x'||k==='ㅌ')press('pass');else if(k==='z'||k==='ㅋ')press('lob');else if(k==='c'||k==='ㅊ'||e.key==='Shift')press('dash');});
window.addEventListener('keyup',function(e){keysDown[e.key]=0;var k=e.key.toLowerCase();if(e.key===' '||k==='v'||k==='ㅍ')release();});
/* ---------- 경기 흐름 ---------- */
function kickoff(team){P.forEach(function(p){p.o.pos.set(p.hx,0,p.hz);if(p.role>=4)p.o.pos.z=p.team?-3:3;if(p.role===3)p.o.pos.set(p.team===team?0:0,0,p.team===team?(p.team?-0.7:0.7):(p.team?-6:6));p.o.target.copy(p.o.pos);p.o.face=p.team?0:Math.PI;p.stun=p.tack=p.noTake=p.dash=0;p.cd=p.team===team?0.6:2.6;});
bp.set(0,BR,0);bv.set(0,0,0);passTo=null;take(P[team*6+3]);charging=false;$('gauge').style.display='none';state='ready';frz=1.1;labels();}
function goal(team){score[team]++;hud();state='goal';frz=2.8;owner=null;shake=0.6;if(team===0){banner('골!!',1800);sfx('win');confetti(90);cheer=2.6;}else{banner('실점…',1600);sfx('ouch');}
tech(lastKick&&lastKick.team===team&&team===0?NAMES[lastKick.role]+'의 골!':team?'상대 팀의 골':'골!',team?'foe':'best');scorer=team;}
var scorer=0;
function finish(){phase='end';$('pad').style.display='none';joyOff();$('joy').style.display='none';$('mm').style.display='none';var w=score[0]>score[1];
if(w){sfx('win');confetti(140);cheer=5;banner('승리!',2200);setTimeout(function(){showCard('win','축구 승리!',score[0]+' : '+score[1]+' 로 이겼습니다.\n방 문이 열렸습니다!',[['다시 하기',function(){location.reload();}],['확인',null,1]],score[0]-score[1]>=2?3:golden?1:2);},2300);}
else{sfx('lose');banner('패배…',2000);setTimeout(function(){showCard('lock','축구 패배',score[0]+' : '+score[1]+' 로 졌습니다.\n다시 도전해서 이기면 방 문이 열립니다.',[['다시 도전',function(){location.reload();},1]]);},2200);}}
$('snd').onclick=function(){muted=!muted;$('snd').textContent=muted?'소리 끔':'소리 켬';sfx('click');};
$('rot').onclick=function(){ROT=!ROT;document.body.className=ROT?'rot':'';fit();sfx('click');};
$('go').onclick=function(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}
if(joined.length<2){sfx('click');toast('친구가 한 명 이상 와야 시작할 수 있어요');return;}
sfx('join');$('title').style.display='none';$('top').style.display='flex';hud();phase='ready';
showCard('info','6 대 6 축구','위쪽 골대로 공격합니다. 노란 고리가 나, 하늘색 고리가 패스 받을 친구입니다.\n\n· 공이 있을 때: 패스(X) · 띄우기(Z) · 슛(V, 길게 누르면 더 세게)\n· 공이 없을 때: 태클(V) · "패스 줘!"(X)\n· 대시(C)는 잠깐 빨라집니다. 막대가 차면 다시 쓸 수 있습니다.\n· 울타리가 있어서 공이 밖으로 나가지 않습니다.\n· 2분 30초 동안 더 많이 넣으면 승리, 비기면 골든골!',[['킥오프!',function(){phase='play';$('pad').style.display='flex';$('joy').style.display='block';$('mm').style.display='block';banner('킥오프!',1000);kickoff(0);},1]]);};
window.__dbg=function(){return state+'|'+score.join(':')+'|'+Math.round(clock)+'|'+phase+'|'+window.__st.join(',');};window.__st=[0,0,0,0,0,0];
'''
LOOP=r'''
var cp=new THREE.Vector3(0,16,L+6),cl=new THREE.Vector3(0,0,L-12),tcp=new THREE.Vector3(),tcl=new THREE.Vector3(),t=0,last=performance.now(),mmN=0,MM=$('mm').getContext('2d');
function sim(dt){if(techT>0){techT-=dt;if(techT<=0)$('tech').style.opacity=0;}if(callT>0)callT-=dt;
if(state==='ready'||state==='goal'){frz-=dt;P.forEach(function(p){p.sp=0;p.o.target.copy(p.o.pos);});if(owner)bp.set(owner.o.pos.x,BR,owner.o.pos.z+(owner.team?0.6:-0.6));else ballFree(dt,true);
if(frz<=0){if(state==='goal'){if(golden||clock<=0){finish();return;}kickoff(1-scorer);}else state='play';}return;}
clock-=dt;if(clock<=0&&!golden){if(score[0]!==score[1]){hud();finish();return;}golden=true;banner('골든골!',1500);tech('먼저 넣는 팀이 이깁니다','best');}
if(Math.floor(clock)!==Math.floor(clock+dt))hud();
/* 순위 */
[0,1].forEach(function(tm){var a=P.filter(function(p){return p.team===tm&&!p.gk&&p.stun<=0&&(AUTO||p!==me);});a.forEach(function(p){p.d=Math.hypot(p.o.pos.x-bp.x-bv.x*0.2,p.o.pos.z-bp.z-bv.z*0.2);p.rk=9;});a.sort(function(x,y){return x.d-y.d;});a.forEach(function(p,i){p.rk=i;});});
P.forEach(function(p){if(p.cd>0)p.cd-=dt;if(p.noTake>0)p.noTake-=dt;if(p.dcd>0)p.dcd-=dt;if(p.dash>0)p.dash-=dt;
if(p.stun>0){p.stun-=dt;p.sp=0;p.o.target.copy(p.o.pos);return;}
if(p===me&&!AUTO){var d=inDir();p.sp=p.dash>0?9.6:owner===me?5.7:6.3;if(charging){chT+=dt;p.sp*=0.6;$('gf').style.width=Math.min(100,chT/0.8*100)+'%';$('gl').textContent=chT>0.55?'강슛!':'힘 모으는 중';if(owner!==me){charging=false;$('gauge').style.display='none';}}
if(d[0]||d[1]){p.o.target.set(p.o.pos.x+d[0]*2,0,p.o.pos.z+d[1]*2);clampT(p.o.target);}else p.o.target.copy(p.o.pos);}
else ai(p,dt);
if(p.tack>0){p.tack-=dt;p.sp=10.5;p.o.target.set(p.o.pos.x+Math.sin(p.o.face)*2,0,p.o.pos.z+Math.cos(p.o.face)*2);clampT(p.o.target);
if(!p.rolled&&owner&&owner.team!==p.team&&!owner.gk&&Math.hypot(p.o.pos.x-bp.x,p.o.pos.z-bp.z)<1.05){p.rolled=true;var pr=p===me&&!AUTO?0.85:(owner===me&&!AUTO?0.42:0.5);if(Math.random()<pr){owner.stun=0.55;owner.noTake=0.7;if(owner===me){charging=false;$('gauge').style.display='none';}take(p);sfx('hit');window.__st[2+p.team]++;}else{p.stun=0.5;p.tack=0;}}}});
$('stf').style.width=Math.round(100*(1-Math.max(0,me.dcd)/2.2))+'%';
/* 서로 겹치지 않게 */
for(var i=0;i<12;i++)for(var j=i+1;j<12;j++){var a=P[i].o.pos,b=P[j].o.pos,dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz);if(d<0.62&&d>0.001){var k=(0.62-d)/2/d;a.x-=dx*k;a.z-=dz*k;b.x+=dx*k;b.z+=dz*k;}}
/* 공 */
if(owner){var o=owner.o;bp.set(o.pos.x+Math.sin(o.face)*0.62,BR,o.pos.z+Math.cos(o.face)*0.62);bp.x=Math.max(-W+BR,Math.min(W-BR,bp.x));bp.z=Math.max(-L+BR,Math.min(L-BR,bp.z));ball.rotation.x-=dt*owner.sp*1.5;}
else{ballFree(dt);if(state!=='play')return;var best=null,bd=9;P.forEach(function(p){if(p.stun>0||p.noTake>0)return;var d=Math.hypot(p.o.pos.x-bp.x,p.o.pos.z-bp.z),rad=p.gk?1.3:(p===passTo?1.25:0.9),hh=p.gk?2.5:1.25;if(d<rad&&bp.y<hh&&d<bd){bd=d;best=p;}});
if(best){var sp=bv.length();if(best.gk){var s=best.team?-1:1;if(bv.z*s>6){window.__st[4+best.team]++;}if(sp>20&&Math.random()<0.3){bv.set(bv.x*0.3+g1()*3,3.5,-bv.z*0.35);best.noTake=0.4;sfx('hit');}else{take(best);if(sp>12){sfx('catch');if(best.team===1)tech('골키퍼에게 막혔다!','foe');else tech('우리 골키퍼 선방!','best');}}}
else if(sp>17&&best!==passTo&&lastKick&&lastKick.team!==best.team){bv.set(bv.x*-0.25+g1()*2,2.5,bv.z*-0.25+g1()*2);best.noTake=0.35;sfx('hit');}else take(best);}}}
function ballFree(dt,noGoal){if(bp.y>BR+0.01||bv.y>0)bv.y-=G*dt;bp.addScaledVector(bv,dt);if(bp.y<BR){bp.y=BR;if(bv.y<-2.5){bv.y*=-0.5;}else bv.y=0;}
var f=Math.exp(-(bp.y<=BR+0.02?0.75:0.12)*dt);bv.x*=f;bv.z*=f;
if(Math.abs(bp.x)>W-BR){bp.x=sg(bp.x)*(W-BR);bv.x*=-0.6;}
if(Math.abs(bp.z)>L){if(Math.abs(bp.x)<GW-0.1&&bp.y<GHT-0.1){if(noGoal){if(Math.abs(bp.z)>L+1.4){bp.z=sg(bp.z)*(L+1.4);bv.set(0,bv.y,0);}}else{var tm=bp.z<0?0:1;window.__st[tm]++;goal(tm);}}else if(!noGoal||Math.abs(bp.x)>=GW){bp.z=sg(bp.z)*L;bv.z*=-0.6;}}
ball.rotation.x-=bv.z*dt*2;ball.rotation.z+=bv.x*dt*2;}
function drawMM(){var g=MM,w=168,h=264;g.clearRect(0,0,w,h);g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=3;g.strokeRect(6,6,w-12,h-12);g.beginPath();g.moveTo(6,h/2);g.lineTo(w-6,h/2);g.stroke();g.fillStyle='#fff';g.fillRect(w/2-18,0,36,6);g.fillRect(w/2-18,h-6,36,6);
function X(x){return w/2+x/W*(w/2-8);}function Z(z){return h/2+z/L*(h/2-8);}
P.forEach(function(p){g.fillStyle=p===me?'#ffd34d':p.team?'#ef6a5e':'#4c8fe6';g.beginPath();g.arc(X(p.o.pos.x),Z(p.o.pos.z),p===me?8:6,0,7);g.fill();if(p===me){g.strokeStyle='#2f2745';g.lineWidth=2;g.stroke();}});
g.fillStyle='#fff';g.strokeStyle='#2f2745';g.lineWidth=2;g.beginPath();g.arc(X(bp.x),Z(bp.z),5,0,7);g.fill();g.stroke();}
function loop(now){var dt=Math.min(0.05,(now-last)/1000);last=now;t+=dt;
if(toastT>0){toastT-=dt;if(toastT<=0)$('toast').style.opacity=0;}
if(phase==='lobby'){lobbyT+=dt;FRIENDS.forEach(function(q){if(!q[3]&&lobbyT>q[2]){q[3]=true;joined.push([q[0],q[1]]);party();sfx('join');}});if(AUTO&&joined.length>=6&&lobbyT>4.2){$('go').onclick();$('btns').children[0].onclick();}}
if(phase==='play')sim(dt);else if(phase==='end')ballFree(dt,true);
if(cheer>0)cheer-=dt;
P.forEach(function(p,i){step(p.o,dt,t,phase==='play'?p.sp:0);p.o.pos.x=Math.max(-W+0.4,Math.min(W-0.4,p.o.pos.x));p.o.pos.z=Math.max(-L+0.3,Math.min(L-0.3,p.o.pos.z));
p.o.model.rotation.x=p.tack>0?0.5:p.stun>0?-0.35:0;if(p.stun>0)p.o.model.rotation.z=Math.sin(t*22)*0.18;if(cheer>0&&p.team===0)p.o.model.position.y=Math.abs(Math.sin(t*9+i))*0.3;});
ball.position.copy(bp);bsh.position.set(bp.x,0.03,bp.z);var sc2=1/(1+bp.y*0.35);bsh.scale.set(sc2,sc2,sc2);
myRing.position.set(me.o.pos.x,0.04,me.o.pos.z);var rs=1+Math.sin(t*6)*0.06;myRing.scale.set(rs,rs,rs);bRing.position.set(bp.x,0.035,bp.z);bRing.visible=!owner&&bp.y>1;
if(owner===me&&phase==='play'){tgtT-=dt;if(tgtT<=0){tgtT=0.12;var fd=faceDir();tgt=pickPass(me,fd[0],fd[1],0.3)||pickPass(me,fd[0],fd[1],-0.3);}if(tgt){tgRing.visible=true;tgRing.position.set(tgt.o.pos.x,0.04,tgt.o.pos.z);}else tgRing.visible=false;}else tgRing.visible=false;
var tall=VW()<VH(),fx=me.o.pos.x*0.6+bp.x*0.4,fz=me.o.pos.z*0.7+bp.z*0.3;fz=Math.max(me.o.pos.z-6,Math.min(me.o.pos.z+5,fz));fx=Math.max(-W+4,Math.min(W-4,fx));
if(tall){tcp.set(fx*0.8,19,fz+17);tcl.set(fx*0.8,0,fz-5);}else{tcp.set(fx*0.75,12,fz+12.5);tcl.set(fx*0.75,0,fz-3.5);}
cp.lerp(tcp,Math.min(1,dt*3));cl.lerp(tcl,Math.min(1,dt*3.5));shake=Math.max(0,shake-dt*1.6);cam.position.set(cp.x+(Math.random()-0.5)*shake*0.5,cp.y+(Math.random()-0.5)*shake*0.5,cp.z);cam.lookAt(cl);
if(phase==='play'&&(mmN++%3===0))drawMM();
if(!window.__nr)renderer.render(scene,cam);requestAnimationFrame(loop);}
cam.position.copy(cp);requestAnimationFrame(loop);
'''
TAIL=open('/home/claude/boss/build.py',encoding='utf-8').read();K="script=A2+HELP+SCENE+TOON+GAME+STEP+LOOP+'''";TAIL=TAIL[TAIL.index(K)+len(K):];TAIL=TAIL[:TAIL.index("'''")]
script=A2+HELP+SCENE+TOON+GAME+STEP+LOOP+TAIL
open('index.html','w',encoding='utf-8').write(HEAD+script+'</script>\n</body>\n</html>\n')
open('chk.js','w',encoding='utf-8').write(script);print(len(script))
