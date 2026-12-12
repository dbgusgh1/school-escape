import os,re
os.chdir('/home/claude/tennis');ns={};exec(open('build.py',encoding='utf-8').read(),ns)
os.chdir('/home/claude/gym');gs={};exec(open('build.py',encoding='utf-8').read(),gs);os.chdir('/home/claude/pk')
HEAD,A2,HELP,TOON,STEP,PRE,PREFIX=[ns[k] for k in ['HEAD','A2','HELP','TOON','STEP','PRE','PREFIX']]
HUMAN=gs['HUMAN'];HT=HUMAN[HUMAN.index('function humanT(){'):HUMAN.index('teacher.g.remove(')]
def rep(s,a,b,n=1):
    assert s.count(a)==n,(s.count(a),a[:60]); return s.replace(a,b)
HEAD=rep(HEAD,'<title>테니스 체험판</title>','<title>승부차기 체험판</title>')
i=HEAD.index('<meta name="claude:search"');j=HEAD.index('>',i)+1
HEAD=HEAD[:i]+'<meta name="claude:search" content="체육 방탈출 게임 보스전의 배 공략 게임인 3D 축구 승부차기 체험판. 골대를 누른 채 조준하고 힘 막대에 맞춰 손을 떼어 슛을 하고, 골키퍼가 되어 체육 선생님의 슛을 몸을 날려 막는다. 다섯 번씩 차서 더 많이 넣으면 승리.">'+HEAD[j:]
HEAD=rep(HEAD,'<span id="room">테니스</span>','<span id="room">승부차기</span>')
HEAD=rep(HEAD,'<span id="hu" style="color:#2f6fd0">우리 0</span><span id="ht">대</span><span id="he" style="color:#d0453a">상대 0</span><span id="hh">랠리 0</span><span>체력<i id="stb"><b id="stf"></b></i></span>','<span id="hu" style="color:#2f6fd0">우리</span><span id="mu" class="mk"></span><span id="ht">0 : 0</span><span id="mt" class="mk"></span><span id="he" style="color:#d0453a">선생님</span>')
HEAD=rep(HEAD,'<h1>테<b>니</b>스</h1><p>복식 2 대 2 · 한 게임을 먼저 따면 방 문이 열립니다</p>','<h1>승부<b>차기</b></h1><p>체육 선생님과 다섯 번씩 · 더 많이 넣으면 배 격파!</p>')
HEAD=rep(HEAD,'<div id="warn"></div>','''<div id="warn"></div><div id="curve"><button class="btn" data-c="-1">↶ 왼쪽으로 감기</button><button class="btn on" data-c="0">똑바로</button><button class="btn" data-c="1">오른쪽으로 감기 ↷</button></div><div id="turn"></div>
<style>
.mk{letter-spacing:2px;font-size:15px;white-space:nowrap}.mk i{font-style:normal;color:#b9b2a2}.mk i.g{color:#2fa866}.mk i.x{color:#d0453a}
#hud{white-space:nowrap}
#curve{position:absolute;left:50%;bottom:104px;transform:translateX(-50%);display:none;gap:8px;white-space:nowrap}
#curve .btn{font-size:14px;padding:7px 11px;opacity:.8}#curve .btn.on{background:var(--gold);opacity:1}
#turn{position:absolute;left:50%;top:104px;transform:translateX(-50%);font-size:17px;color:#fff;background:rgba(47,39,69,.85);border-radius:999px;padding:5px 16px;display:none;white-space:nowrap;pointer-events:none}
#gauge{height:30px;width:min(360px,70%)}#gauge #gz{left:60%!important;width:26%!important}#gauge #gr{left:90%!important}#gauge span{line-height:24px}
#note{bottom:20px}
@media (max-width:520px){#curve .btn{font-size:12px;padding:6px 8px}#hud{gap:6px;font-size:14px;padding:6px 8px}.mk{font-size:12px;letter-spacing:0}}
</style>''')
SCENE=PRE+r'''
scene.background=new THREE.Color('#f3a77e');scene.fog=new THREE.Fog('#f3a77e',45,110);
var room=new THREE.Group();scene.add(room);var GZ=-11,GWH=4,GH=2.8,BR=0.17;
function flat(w,d,x,z,c,y){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshLambertMaterial({color:c}));m.rotation.x=-Math.PI/2;m.position.set(x,y||0,z);room.add(m);return m;}
var gt=ctex(64,256,function(g,w,h){for(var i=0;i<4;i++){g.fillStyle=i%2?'#58b368':'#4aa35b';g.fillRect(0,i*64,w,64);}speck(g,w,h,260,'rgba(255,255,255,.08)');speck(g,w,h,200,'rgba(0,60,20,.12)');},[1,7]);
var gr=new THREE.Mesh(new THREE.PlaneGeometry(52,70),new THREE.MeshLambertMaterial({map:gt}));gr.rotation.x=-Math.PI/2;gr.position.set(0,0,-4);room.add(gr);
flat(160,160,0,0,'#c9685a',-0.03);flat(160,60,0,-72,'#d9b98a',-0.02);
function line(w,d,x,z){flat(w,d,x,z,'#ffffff',0.012);}
line(40,0.14,0,GZ);line(22,0.14,0,GZ+16.5-11);line(0.14,5.5+0.14,-11,GZ+2.75);line(0.14,5.5+0.14,11,GZ+2.75);
line(10.4,0.14,0,GZ+3.2);line(0.14,3.2,-5.2,GZ+1.6);line(0.14,3.2,5.2,GZ+1.6);
var spot=new THREE.Mesh(new THREE.CircleGeometry(0.2,20),new THREE.MeshLambertMaterial({color:'#ffffff'}));spot.rotation.x=-Math.PI/2;spot.position.set(0,0.014,0);room.add(spot);
var arc=new THREE.Mesh(new THREE.RingGeometry(5.9,6.04,40,1,0.62,1.9),new THREE.MeshLambertMaterial({color:'#ffffff',side:THREE.DoubleSide}));arc.rotation.x=-Math.PI/2;arc.position.set(0,0.014,0);room.add(arc);
/* 골대 */
var PW='#ffffff';[-1,1].forEach(function(s){var p=add(room,cyl(0.09,GH),PW,s*GWH,GH/2,GZ);var b=add(room,cyl(0.05,1.9),PW,s*GWH,GH-0.5,GZ-0.8);b.rotation.x=-1.0;add(room,cyl(0.05,1.3),PW,s*GWH,0.65,GZ-1.6);});
var bar=add(room,cyl(0.09,GWH*2+0.18),PW,0,GH,GZ);bar.rotation.z=Math.PI/2;
function netT(rx,ry){return ctex(128,128,function(g,w,h){g.clearRect(0,0,w,h);g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=5;g.strokeRect(0,0,w,h);},[rx,ry]);}
function netP(w,h,rx,ry){return new THREE.Mesh(new THREE.PlaneGeometry(w,h,8,4),new THREE.MeshBasicMaterial({map:netT(rx,ry),transparent:true,side:THREE.DoubleSide,depthWrite:false,opacity:0.8}));}
var netB=netP(GWH*2,1.35,26,5);netB.position.set(0,0.66,GZ-1.6);room.add(netB);
var netS=netP(GWH*2,1.9,26,7);netS.position.set(0,GH-0.5,GZ-0.8);netS.rotation.x=-0.57;room.add(netS);
[-1,1].forEach(function(s){var n=netP(1.6,GH,6,9);n.position.set(s*GWH,GH/2,GZ-0.8);n.rotation.y=Math.PI/2;room.add(n);});
/* 학교, 담장, 나무 */
var bt=ctex(512,256,function(g,w,h){g.fillStyle='#f4e3c4';g.fillRect(0,0,w,h);g.fillStyle='#c9685a';g.fillRect(0,0,w,22);for(var r=0;r<3;r++)for(var c=0;c<10;c++){g.fillStyle=(r*7+c*3)%5===0?'#ffe08a':'#8fb6d6';rr(g,14+c*50,44+r*68,36,44,5);g.fill();g.strokeStyle='#2f2745';g.lineWidth=3;g.stroke();}});
tbox(room,56,13,6,bt,0,6.5,-46);add(room,box(8,3,1),'#b98a6a',0,14.2,-44.5);
pic(room,6.4,1.6,ctex(640,160,function(g,w,h){g.fillStyle='#2f2745';rr(g,4,4,w-8,h-8,24);g.fill();g.fillStyle='#f2c14e';g.font='86px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText('마지막 수행평가',w/2,84);}),0,14.2,-43.9);
add(room,box(90,1.6,0.5),'#b98a6a',0,0.8,-26);
[[-22,-30],[-15,-33],[14,-31],[22,-29],[-30,-24],[31,-25],[-26,-8],[27,-6],[-27,6],[28,8]].forEach(function(q,i){add(room,cyl(0.4,2.2),'#7a4a2b',q[0],1.1,q[1]);var c=new THREE.Mesh(new THREE.ConeGeometry(2.4,5,10),M(i%2?'#3f9a6c':'#4cb87a'));c.position.set(q[0],4.6,q[1]);room.add(c);});
var sun=new THREE.Mesh(new THREE.CircleGeometry(8,40),new THREE.MeshBasicMaterial({color:'#ffe08a',fog:false}));sun.position.set(-26,16,-100);room.add(sun);
/* 벤치와 광고판 */
[-1,1].forEach(function(s){var ad=ctex(512,96,function(g,w,h){g.fillStyle=s<0?'#3d6ad6':'#d0453a';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font='58px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText(s<0?'우리 모둠 파이팅!':'통과는 없다!',w/2,52);});var p=pic(room,9,1.2,ad,s*9.4,0.6,-5.5,-s*Math.PI/2);p.material.side=THREE.DoubleSide;});
'''
GAME=PREFIX+HT+r'''
var ROT=false;function VW(){return ROT?window.innerHeight:window.innerWidth;}function VH(){return ROT?window.innerWidth:window.innerHeight;}
var HASH=String(location.hash||''),AUTO=HASH.indexOf('auto')>=0,lobbyT=0,joined=[['나',0,true]],FRIENDS=[['여우',3,1.5],['고양이',1,2.8],['곰',2,4]];
function party(){var e=$('party');e.textContent='';joined.forEach(function(q){var d=document.createElement('div'),s=document.createElement('span');d.appendChild(document.createTextNode(q[0]));s.textContent='준비 완료';d.appendChild(s);e.appendChild(d);});
FRIENDS.forEach(function(q){if(q[3])return;var d=document.createElement('div'),s=document.createElement('span');d.className='wait';d.appendChild(document.createTextNode(q[0]));s.textContent='오는 중…';d.appendChild(s);e.appendChild(d);});
$('go').textContent=joined.length>=2?'시작하기 ('+joined.length+'명)':'친구를 기다리는 중…';}
var chars=[],fans=[];function mkC(kind,x,z,name,face){var o=makeChar('b',x,z,kind,8);o.sh.visible=true;o.face=face;o.model.rotation.y=face;if(name)tag(o,name,name==='나'?'#f2b632':'#4c6fd0');chars.push(o);return o;}
var me=mkC(0,-0.6,1.6,'',Math.PI);party();[[4,6.3,-7.2],[2,6.9,-5.6],[1,6.4,-4],[3,-6.9,-3.6],[4,-6.4,-8.6],[0,7,-2.4]].forEach(function(q){fans.push(mkC(q[0],q[1],q[2],'',q[1]>0?-Math.PI/2-0.4:Math.PI/2+0.4));});
function tech(txt,cls){var e=$('tech');e.textContent=txt;e.className=cls||'';e.style.opacity=1;techT=2.2;}var techT=0;
/* 선생님 */
var TS=1.2,T0=humanT(),tg=new THREE.Group();tg.add(T0);tg.scale.set(TS,TS,TS);tg.position.set(0,0,GZ+0.3);scene.add(tg);var BU=T0.userData;
BU.armsP.forEach(function(A){tadd(A,S,'#ffd34d',0,-0.86,0,0.115,0.125,0.115);});
/* 공 */
var ballT=ctex(128,64,function(g,w,h){g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#2f2745';[[16,16],[48,40],[80,14],[112,42],[32,56],[96,60],[64,6]].forEach(function(q){g.beginPath();g.arc(q[0],q[1],9,0,7);g.fill();});});
var ball=new THREE.Mesh(new THREE.SphereGeometry(BR,20,14),new THREE.MeshLambertMaterial({map:ballT}));scene.add(ball);var bp=ball.position,bv=new THREE.Vector3(),inGoal=false;bp.set(0,BR,0);
var bsh=new THREE.Mesh(new THREE.CircleGeometry(0.2,16),new THREE.MeshBasicMaterial({color:'#000',transparent:true,opacity:0.25}));bsh.rotation.x=-Math.PI/2;scene.add(bsh);
var ret=new THREE.Mesh(new THREE.TorusGeometry(0.3,0.045,8,28),new THREE.MeshBasicMaterial({color:'#ffd34d',depthTest:false,transparent:true}));ret.renderOrder=9;ret.visible=false;scene.add(ret);
var retD=new THREE.Mesh(new THREE.CircleGeometry(0.07,12),new THREE.MeshBasicMaterial({color:'#ffd34d',depthTest:false,transparent:true}));retD.renderOrder=9;ret.add(retD);
/* 상태 */
var st='idle',stT=0,ts=1,us=[],them=[],lastSide=0,shake=0,netPulse=0,cheer=0,over=false;
var aim={x:1.5,y:1.2},hold=false,gp=0,gdir=1,curveC=0,antS=0,showS=0,fl=null,K={x:0,a:0,y:0,up:0.35},kp=null,mk=null,tk=null,keys={};
function g1(){return (Math.random()+Math.random()+Math.random()-1.5)*2;}
function sg(v){return v<0?-1:1;}
function marks(el,a){el.textContent='';for(var i=0;i<Math.max(5,a.length);i++){var s=document.createElement('i');s.textContent=a[i]===1?'●':a[i]===0?'✕':'○';s.className=a[i]===1?'g':a[i]===0?'x':'';el.appendChild(s);}}
function sum(a){var n=0;a.forEach(function(v){n+=v;});return n;}
function hud(){marks($('mu'),us);marks($('mt'),them);$('ht').textContent=sum(us)+' : '+sum(them);}
function note(s){var e=$('note');e.textContent=s;e.style.display=s?'block':'none';}
function turn(s){var e=$('turn');e.textContent=s;e.style.display=s?'block':'none';}
function setCurve(c){curveC=c;[].forEach.call($('curve').children,function(b){b.className='btn'+(+b.getAttribute('data-c')===c?' on':'');});}
[].forEach.call($('curve').children,function(b){b.addEventListener('pointerdown',function(e){e.preventDefault();e.stopPropagation();setCurve(+b.getAttribute('data-c'));sfx('click');});});
/* ---------- 내가 찬다 ---------- */
function beginKick(){st='aimK';stT=0;ts=1;hold=false;fl=null;inGoal=false;bv.set(0,0,0);bp.set(0,BR,0);K={x:0,a:0,y:0,up:0.35};antS=0;showS=0;kp=null;
tg.position.set(0,0,GZ+0.3);tg.rotation.set(0,0,0);me.pos.set(-0.7,0,1.7);me.target.copy(me.pos);me.face=Math.PI;
$('curve').style.display='flex';turn((us.length+1)+'번째 슛 · 내가 찬다');note('골대를 누른 채 조준하고, 힘 막대가 초록일 때 손을 떼세요');}
function startHold(){hold=true;gp=0;gdir=1;$('gauge').style.display='block';
var n=us.length,pA=0.3+0.06*n;antS=0;if(Math.random()<pA)antS=(lastSide&&Math.random()<0.7)?lastSide:(Math.random()<0.5?-1:1);showS=antS*((n>=3&&Math.random()<0.3)?-1:1);}
function release(){if(!hold)return;hold=false;$('gauge').style.display='none';$('curve').style.display='none';note('');st='runK';stT=0;me.target.set(-0.14,0,0.42);}
function launchMine(){var p=gp,C=curveC,sp=0.1+Math.abs(p-0.74)*0.45+(p>0.88?(p-0.88)*5:0);if(C)sp*=1.4;
var tx=aim.x+g1()*sp,ty=Math.max(0.16,aim.y+g1()*sp*0.6+(p>0.9?(p-0.9)*14:0)),T=0.95-0.55*p,res;
if(Math.abs(tx)>GWH+0.14||ty>GH+0.14)res='miss';else if(Math.abs(tx)>GWH-0.14||ty>GH-0.14)res='post';else{
var xp=tx-C*1.0+g1()*0.35,avail=T-0.2,wrong=false,kx;
if(antS){if(sg(tx)===antS&&Math.abs(tx)>0.8)avail=T+0.12;else wrong=true;}
if(wrong)kx=antS*Math.min(3,4.6*(T+0.1));else{var mx=4.6*Math.max(0,avail);kx=Math.max(-mx,Math.min(mx,xp));}
var rx=ty>2.05?0.5:0.8;if(ty>2.3&&Math.abs(tx)>2.4)rx=0.3;res=Math.abs(tx-kx)<rx?'save':'goal';
var R=res==='save'?[tx,ty]:[kx,Math.min(ty,2.3)],a=sg(R[0])*Math.min(1.25,Math.abs(R[0])*0.45);
kp={bx:R[0]-Math.sin(a)*2.6,a:a,y:Math.max(0,R[1]-Math.cos(a)*2.6)*0.6,start:wrong||antS?0:0.2,dur:Math.max(0.15,T-(wrong||antS?0:0.2)),t:0};}
if(!kp)kp={bx:sg(tx)*1.2,a:sg(tx)*0.5,y:0,start:0.2,dur:Math.max(0.15,T-0.2),t:0};
lastSide=sg(tx);fl={mine:true,tx:tx,ty:ty,T:T,C:C,h:0.2+(1-p)*1.0,u:0,res:res,done:false};st='fly';stT=0;sfx('throw');tone(140,0,0.12,'square',0.09);me.amp=1;shake=0.15+p*0.2;}
/* ---------- 선생님이 찬다 ---------- */
function beginKeep(){st='runG';stT=0;ts=1;fl=null;inGoal=false;bv.set(0,0,0);bp.set(0,BR,0);mk={x:0,y:0.5,tx:0,ty:0.5,dive:false,dir:0,dk:0,tapped:false};
var n=them.length,side=Math.random()<0.5?-1:1,r=Math.random(),tx,ty=0.25+Math.random()*2.1,res='on';
if(Math.random()<0.18)tx=(Math.random()*2-1)*0.9;else tx=side*(1.2+Math.random()*2.4);
if(r<0.1){res='miss';if(Math.random()<0.5)tx=sg(tx||1)*(GWH+0.5+Math.random());else ty=GH+0.5+Math.random()*0.8;}else if(r<0.16){res='post';tx=sg(tx||1)*GWH;}
tk={tx:tx,ty:ty,T:Math.max(0.6,0.9-0.05*n),res:res,tell:sg(tx)*(Math.random()<0.75?1:-1)};
turn((them.length+1)+'번째 슛 · 내가 막는다');note('공이 날아올 곳을 눌러 몸을 날리세요. 선생님의 몸 방향이 힌트!');}
function launchTheirs(){fl={mine:false,tx:tk.tx,ty:tk.ty,T:tk.T,C:0,h:0.25,u:0,res:tk.res,done:false,auto:false};st='fly';stT=0;sfx('hit');shake=0.3;if(mk.tapped&&Math.abs(mk.tx-mk.x)>0.3){mk.dive=true;mk.dir=sg(mk.tx-mk.x);}}
function keepTap(q){if(!mk||!q)return;mk.tapped=true;mk.tx=Math.max(-GWH+0.2,Math.min(GWH-0.2,q[0]));mk.ty=Math.max(0.5,Math.min(GH-0.2,q[1]));if(st==='fly'){if(!mk.dive)sfx('pick');mk.dive=true;mk.dir=sg(mk.tx-mk.x);}}
/* ---------- 공 ---------- */
function arrive(){fl.done=true;var s=sg(fl.tx||1),msg;
if(fl.mine){if(fl.res==='goal'){us.push(1);banner('골!!',1500);sfx('win');confetti(70);netPulse=1;cheer=1.6;inGoal=true;bv.set(fl.tx/fl.T*0.25,-0.5,-5);tech(['"크윽… 제법이군!"','"이, 이럴 수가!"','"다음엔 안 속는다!"'][us.length%3],'best');}
else{us.push(0);if(fl.res==='save'){banner('막혔다!',1300);sfx('hit');bv.set(s*3.5,2.6,5.5);tech(['"하하! 다 보인다!"','"그 정도 슛으로는 안 된다!"','"같은 쪽만 차면 다 읽힌다!"'][us.length%3],'foe');}
else if(fl.res==='post'){banner('골대!',1300);tone(900,0,0.25,'triangle',0.1);tone(1350,0,0.3,'triangle',0.06);bv.set(-s*2.5,1.5,6);}
else{banner('빗나갔다!',1300);sfx('ouch');bv.set(fl.tx/fl.T*0.6,1.5,GZ/fl.T*0.5);}}shake=0.5;}
else{if(fl.res==='on'){var d=Math.hypot(mk.x-fl.tx,mk.y-fl.ty);if(d<0.85){them.push(0);banner('선방!!',1500);sfx('catch');confetti(70);cheer=1.6;bv.set(s*3,2.8,5);tech('"뭐?! 그걸 막아?!"','best');}
else{them.push(1);banner('실점…',1300);sfx('ouch');netPulse=1;inGoal=true;bv.set(fl.tx/fl.T*0.25,-0.5,-5);tech('"하하하! 수행평가는 냉정한 법!"','foe');}}
else{them.push(0);banner(fl.res==='post'?'골대! 살았다!':'선생님 실축!',1500);sfx('catch');cheer=1.2;if(fl.res==='post'){tone(900,0,0.25,'triangle',0.1);bv.set(-s*2.5,1.5,6);}else bv.set(fl.tx/fl.T*0.6,1.5,GZ/fl.T*0.5);tech('"이, 이건 바람 때문이다!"','best');}shake=0.5;}
hud();st='res';stT=0;turn('');note('');}
function ballUpd(dt){if(fl&&!fl.done){fl.u+=dt/fl.T;var u=Math.min(1,fl.u),k=4*u*(1-u);bp.set(fl.tx*u-fl.C*k,BR+(fl.ty-BR)*u+fl.h*k*(1-u*0.6),GZ*u);if(fl.u>0.5)ts=0.4;if(fl.u>=1)arrive();}
else if(st==='res'){bv.y-=9.8*dt;bp.addScaledVector(bv,dt);if(bp.y<BR){bp.y=BR;bv.y=-bv.y*0.45;bv.x*=0.75;bv.z*=0.75;}
if(inGoal){if(bp.z<GZ-1.35){bp.z=GZ-1.35;bv.z=0;bv.x*=0.2;}if(Math.abs(bp.x)>GWH-0.25){bp.x=sg(bp.x)*(GWH-0.25);bv.x=0;}}}
ball.rotation.x-=dt*14;ball.rotation.z+=dt*(fl?fl.C*10:0);bsh.position.set(bp.x,0.02,bp.z);var sc2=1/(1+bp.y*0.5);bsh.scale.set(sc2,sc2,sc2);}
/* ---------- 차례 ---------- */
function decided(){var nU=us.length,nT=them.length,gU=sum(us),gT=sum(them);if(nU<=5&&nT<=5){if(gU>gT+(5-nT))return 1;if(gT>gU+(5-nU))return -1;}if(nU===nT&&nU>=5&&gU!==gT)return gU>gT?1:-1;return 0;}
function nextTurn(){var d=decided();if(d){finish(d);return;}st='swap';stT=0;ts=1;swapTo=us.length>them.length?'keep':'kick';tech('',''),$('tech').style.opacity=0;
if(us.length===5&&them.length===5)banner('서든데스!',1400);}
var swapTo='kick';
function finish(d){over=true;st='end';turn('');note('');var gU=sum(us),gT=sum(them);
if(d>0){sfx('win');confetti(140);cheer=4;banner('승부차기 승리!',2200);setTimeout(function(){showCard('win','배 격파!','승부차기 '+gU+' : '+gT+' 로 이겼습니다.\n선생님이 배를 움켜쥐고 주저앉았습니다.',[['다시 하기',function(){location.reload();}],['확인',null,1]],gU-gT>=2?3:us.length<=5?2:1);},2400);}
else{sfx('lose');banner('패배…',2000);setTimeout(function(){showCard('lock','승부차기 패배','승부차기 '+gU+' : '+gT+' 로 졌습니다.\n"하하하! 다시 도전해 봐라!"',[['다시 도전',function(){location.reload();},1]]);},2200);}}
/* ---------- 입력 ---------- */
var cv=renderer.domElement,rc=new THREE.Raycaster();cv.style.touchAction='none';
function gp3(e){var lx=ROT?e.clientY:e.clientX,ly=ROT?window.innerWidth-e.clientX:e.clientY;if(e.pointerType==='touch')ly-=48;rc.setFromCamera({x:lx/VW()*2-1,y:-(ly/VH()*2-1)},cam);var o=rc.ray.origin,d=rc.ray.direction;if(d.z>-0.01)return null;var k=(GZ-o.z)/d.z;return [o.x+d.x*k,o.y+d.y*k];}
function setAim(q){if(!q)return;aim.x=Math.max(-GWH-0.3,Math.min(GWH+0.3,q[0]));aim.y=Math.max(0.2,Math.min(GH+0.3,q[1]));}
cv.addEventListener('pointerdown',function(e){e.preventDefault();if(phase!=='play'||over)return;var q=gp3(e);if(st==='aimK'&&!hold){setAim(q);startHold();try{cv.setPointerCapture(e.pointerId);}catch(x){}}else if(st==='runG'||(st==='fly'&&fl&&!fl.mine&&!fl.done))keepTap(q);});
cv.addEventListener('pointermove',function(e){if(st==='aimK')setAim(gp3(e));});
function up(){if(hold&&st==='aimK')release();}cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
window.addEventListener('keydown',function(e){var k=e.key.toLowerCase();keys[e.key]=1;if(phase!=='play'||over)return;if(k==='z'||k==='ㅋ')setCurve(-1);if(k==='x'||k==='ㅌ')setCurve(0);if(k==='c'||k==='ㅊ')setCurve(1);
if(e.key===' '){e.preventDefault();if(st==='aimK'&&!hold&&!e.repeat)startHold();}
if(st==='runG'||(st==='fly'&&fl&&!fl.mine&&!fl.done)){var hi=keys.ArrowUp?2.1:0.7;if(e.key==='ArrowLeft')keepTap([-2.7,hi]);if(e.key==='ArrowRight')keepTap([2.7,hi]);if(e.key==='ArrowDown'||e.key===' ')keepTap([mk.x,0.7]);if(e.key==='ArrowUp')keepTap([mk.tapped?mk.tx:mk.x,2.1]);}});
window.addEventListener('keyup',function(e){keys[e.key]=0;if(e.key===' ')up();});
$('snd').onclick=function(){muted=!muted;$('snd').textContent=muted?'소리 끔':'소리 켬';sfx('click');};
$('rot').onclick=function(){ROT=!ROT;document.body.className=ROT?'rot':'';fit();sfx('click');};
$('go').onclick=function(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}
if(joined.length<2){sfx('click');toast('친구가 한 명 이상 와야 시작할 수 있어요');return;}
sfx('join');$('title').style.display='none';$('top').style.display='flex';hud();phase='ready';
showCard('info','체육 선생님','"배를 노리겠다고? 승부차기로 덤벼라!"\n\n· 찰 때: 골대를 누른 채 조준 → 힘 막대가 초록일 때 손을 뗍니다. 너무 세면 공이 뜹니다.\n· 감아차기는 선생님을 속이지만 조금 덜 정확합니다.\n· 선생님은 방금 찬 쪽을 기억합니다. 방향을 바꿔 보세요.\n· 막을 때: 공이 올 곳을 눌러 몸을 날립니다. 선생님의 몸 방향이 힌트입니다.\n· 다섯 번씩 차서 더 많이 넣으면 승리!',[['시작!',function(){phase='play';banner('킥오프!',1100);beginKick();},1]]);};
window.__dbg=function(){return st+'|'+us.join('')+'|'+them.join('')+'|'+over;};
'''
LOOP=r'''
var cp=new THREE.Vector3(0,3.5,9),cl=new THREE.Vector3(0,1.4,GZ),tcp=new THREE.Vector3(),tcl=new THREE.Vector3(),t=0,last=performance.now(),autoT=0;
function lerp(a,b,k){return a+(b-a)*k;}
function sim(dt,rdt){stT+=rdt;if(techT>0){techT-=rdt;if(techT<=0)$('tech').style.opacity=0;}
if(st==='aimK'){var ks=3.2*rdt;if(keys.ArrowLeft)aim.x-=ks;if(keys.ArrowRight)aim.x+=ks;if(keys.ArrowUp)aim.y+=ks*0.7;if(keys.ArrowDown)aim.y-=ks*0.7;setAim([aim.x,aim.y]);
if(hold){gp+=gdir*rdt*1.25;if(gp>=1){gp=1;gdir=-1;}if(gp<=0){gp=0;gdir=1;}$('gf').style.width=(gp*100)+'%';$('gl').textContent=gp>0.9?'너무 세다!':gp>=0.6?'지금!':'힘';}
if(AUTO){if(!hold&&stT>0.7){setAim([(Math.random()<0.5?-1:1)*(2.4+Math.random()*1.1),0.5+Math.random()*1.6]);setCurve(Math.random()<0.3?(Math.random()<0.5?-1:1):0);startHold();autoT=0.5+Math.random()*0.22;}else if(hold&&gp>=autoT&&gdir>0)release();}}
else if(st==='runK'){if(stT>0.4)launchMine();}
else if(st==='runG'){var r=Math.min(1,stT/1.1);tg.position.set(lerp(0.9,0.28,r),0,lerp(2.9,0.62,r));tg.rotation.set(0,Math.PI-(stT>0.4?tk.tell*0.38*Math.min(1,(stT-0.4)*5):0),0);BU.legs[0].rotation.x=Math.sin(r*13)*0.6;BU.legs[1].rotation.x=-Math.sin(r*13)*0.6;BU.head.rotation.z=stT>0.4?-tk.tell*0.25:0;if(stT>1.1){BU.legs[0].rotation.x=0.3;BU.legs[1].rotation.x=-1.25;launchTheirs();}}
else if(st==='fly'){if(!fl.mine&&AUTO&&!fl.auto&&fl.u>0.18){fl.auto=true;if(Math.random()<0.55)keepTap([fl.tx,fl.ty]);else keepTap([(Math.random()*2-1)*3.5,0.5+Math.random()*1.8]);}}
else if(st==='res'){if(stT>0.7)ts=1;if(stT>2.3)nextTurn();}
else if(st==='swap'){var k=Math.min(1,stT/1.5),e=k*k*(3-2*k);BU.legs[0].rotation.x=Math.sin(stT*12)*0.5*(k<1?1:0);BU.legs[1].rotation.x=-BU.legs[0].rotation.x;BU.head.rotation.z=0;
if(swapTo==='keep'){tg.position.set(lerp(K.x,0.9,e)+Math.sin(e*Math.PI)*2.2,0,lerp(GZ+0.3,2.9,e));tg.rotation.set(0,k<0.9?0:Math.PI,0);me.target.set(0,0,GZ+0.35);}
else{tg.position.set(lerp(0.28,0,e)+Math.sin(e*Math.PI)*2.2,0,lerp(0.62,GZ+0.3,e));tg.rotation.set(0,k<0.9?Math.PI:0,0);me.target.set(-0.6,0,1.6);}
bp.set(0,BR,0);bv.set(0,0,0);if(k>=1){BU.legs[0].rotation.x=BU.legs[1].rotation.x=0;if(swapTo==='keep')beginKeep();else beginKick();}}
/* 선생님 골키퍼 자세 */
if(st==='aimK'||st==='runK'||(st==='fly'&&fl.mine)||(st==='res'&&fl&&fl.mine)){var tx2,ta=0,ty2=0,up=0.35;
if(kp&&st!=='aimK'&&st!=='runK'){kp.t+=dt;var kk=Math.max(0,Math.min(1,(kp.t-kp.start)/kp.dur));kk=1-(1-kk)*(1-kk);tx2=lerp(K.x0,kp.bx,kk);ta=kp.a*kk;ty2=kp.y*Math.sin(kk*Math.PI/2);up=lerp(0.35,1,kk);K.x=tx2;}
else{tx2=Math.sin(t*2.1)*0.3+(hold?showS*0.45:0);K.x+=(tx2-K.x)*Math.min(1,rdt*6);tx2=K.x;K.x0=K.x;}
tg.position.set(tx2,ty2,GZ+0.3);tg.rotation.set(0,0,-ta);BU.armsP[0].rotation.z=-(0.1+2.6*up);BU.armsP[1].rotation.z=0.1+2.6*up;BU.armsP[0].rotation.x=BU.armsP[1].rotation.x=0;BU.legs[0].rotation.z=-0.16;BU.legs[1].rotation.z=0.16;}
else{BU.armsP[0].rotation.z=-0.1;BU.armsP[1].rotation.z=0.1;BU.legs[0].rotation.z=BU.legs[1].rotation.z=0;}
/* 내 골키퍼 */
if(mk&&(st==='runG'||(fl&&!fl.mine&&(st==='fly'||st==='res')))){if(!(st==='res')){if(!mk.dive){var dx=mk.tx-mk.x,mv=3.6*dt;mk.x+=Math.max(-mv,Math.min(mv,dx));}else{var ddx=mk.tx-mk.x,ddy=mk.ty-mk.y,dd=Math.hypot(ddx,ddy),m2=6.5*dt;if(dd>m2){mk.x+=ddx/dd*m2;mk.y+=ddy/dd*m2;}else{mk.x=mk.tx;mk.y=mk.ty;}mk.dk=Math.min(1,mk.dk+dt*7);}}
else{mk.y=Math.max(0.5,mk.y-rdt*2.5);mk.dk=Math.max(0,mk.dk-rdt*1.5);}
me.pos.set(mk.x,0,GZ+0.35);me.target.copy(me.pos);me.face=0;}
ballUpd(dt);}
function loop(now){var rdt=Math.min(0.05,(now-last)/1000);last=now;var dt=rdt*ts;t+=rdt;
if(toastT>0){toastT-=rdt;if(toastT<=0)$('toast').style.opacity=0;}
if(phase==='lobby'){lobbyT+=rdt;FRIENDS.forEach(function(q,i){if(!q[3]&&lobbyT>q[2]){q[3]=true;joined.push([q[0],q[1],true]);fans.push(mkC(q[1],-6.2,[-7,-5.4,-1.9][i],q[0],Math.PI/2+0.4));party();sfx('join');}});if(AUTO&&joined.length>=4&&lobbyT>4.6){$('go').onclick();$('btns').children[0].onclick();}}
if(phase==='play'&&!over)sim(dt,rdt);else if(over){ballUpd(rdt);}
if(cheer>0)cheer-=rdt;if(netPulse>0)netPulse=Math.max(0,netPulse-rdt*2.2);netB.position.z=GZ-1.6-Math.sin(netPulse*Math.PI)*0.35;netB.position.x=inGoal?bp.x*0.08:0;
chars.forEach(function(o,i){step(o,rdt,t,o===me?9:0);if(o!==me){o.model.rotation.y=o.face;o.model.position.y=cheer>0?Math.abs(Math.sin(t*9+i))*0.35:0;}});
if(mk&&me.face===0&&(st==='runG'||st==='fly'||st==='res')&&fl!==null&&!fl.mine||(mk&&st==='runG')){me.model.rotation.y=0;me.g.position.y=Math.max(0,mk.y-0.5);me.model.rotation.z=-mk.dir*1.35*mk.dk;}else{me.g.position.y=0;}
if(over&&decided()<0){}
var tall=VW()<VH(),keepV=(st==='runG'||(fl&&!fl.mine&&(st==='fly'||st==='res'))||(st==='swap'&&swapTo==='keep'));
if(keepV){if(tall){tcp.set(2.6,5.2,10);tcl.set(0,1.2,GZ);}else{tcp.set(3.3,4.3,7.2);tcl.set(0,1.1,GZ);}}else{if(tall){tcp.set(0,3.4,6.4);tcl.set(0,1.7,GZ);}else{tcp.set(1.1,2.9,5.2);tcl.set(0,1.3,GZ);}}
if(fl&&st==='fly')tcl.x=bp.x*0.25;
var tz=tall?1:(keepV?1.2:1.35);if(Math.abs(cam.zoom-tz)>0.002){cam.zoom+=(tz-cam.zoom)*Math.min(1,rdt*3);cam.updateProjectionMatrix();}cp.lerp(tcp,Math.min(1,rdt*2.4));cl.lerp(tcl,Math.min(1,rdt*3));shake=Math.max(0,shake-rdt*1.6);cam.position.set(cp.x+(Math.random()-0.5)*shake*0.4,cp.y+(Math.random()-0.5)*shake*0.4,cp.z);cam.lookAt(cl);
if(st==='aimK'){ret.visible=true;ret.position.set(aim.x,aim.y,GZ);var rs=1+Math.sin(t*8)*0.08+(hold?gp*0.5:0);ret.scale.set(rs,rs,rs);ret.material.color.set(hold&&gp>0.9?'#ff5a4d':hold&&gp>=0.6?'#7be08f':'#ffd34d');ret.material.opacity=hold?1:0.6;}
else if(mk&&mk.tapped&&(st==='runG'||(st==='fly'&&fl&&!fl.mine))){ret.visible=true;ret.position.set(mk.tx,mk.ty,GZ);ret.scale.set(1.3,1.3,1.3);ret.material.color.set('#6fd3ff');ret.material.opacity=0.9;}else ret.visible=false;
if(!window.__nr)renderer.render(scene,cam);requestAnimationFrame(loop);}
cam.position.copy(cp);requestAnimationFrame(loop);
'''
TAIL=open('/home/claude/boss/build.py',encoding='utf-8').read();TAIL=TAIL[TAIL.index("script=A2+HELP+SCENE+TOON+GAME+STEP+LOOP+'''")+len("script=A2+HELP+SCENE+TOON+GAME+STEP+LOOP+'''"):];TAIL=TAIL[:TAIL.index("'''")]
TAIL=TAIL.replace("0123456789 ×·:/!?…●○♥✕①②","0123456789 ×·:/!?…●○✕↶↷→")
script=A2+HELP+SCENE+TOON+GAME+STEP+LOOP+TAIL
open('index.html','w',encoding='utf-8').write(HEAD+script+'</script>\n</body>\n</html>\n')
open('chk.js','w',encoding='utf-8').write(script);print(len(script))
