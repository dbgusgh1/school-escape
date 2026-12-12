import os,re
os.chdir('/home/claude/tennis');ns={};exec(open('build.py',encoding='utf-8').read(),ns);os.chdir('/home/claude/bob')
HEAD,A2,HELP,TOON,STEP,PRE,PREFIX=[ns[k] for k in ['HEAD','A2','HELP','TOON','STEP','PRE','PREFIX']]
def rep(s,a,b,n=1):
    assert s.count(a)==n,(s.count(a),a[:60]); return s.replace(a,b)
HEAD=rep(HEAD,'<title>테니스 체험판</title>','<title>봅슬레이 체험판</title>')
i=HEAD.index('<meta name="claude:search"');j=HEAD.index('>',i)+1
HEAD=HEAD[:i]+'<meta name="claude:search" content="체육 방탈출 게임의 방 입장용 3D 봅슬레이 체험판. 왼발 오른발 버튼을 번갈아 눌러 썰매를 밀고, 때맞춰 올라탄 뒤, 얼음 트랙의 파란 길을 따라 좌우로 조종해 컴퓨터 썰매보다 먼저 도착하면 이긴다.">'+HEAD[j:]
HEAD=rep(HEAD,'<span id="room">테니스</span>','<span id="room">봅슬레이</span>')
HEAD=rep(HEAD,'<span id="hu" style="color:#2f6fd0">우리 0</span><span id="ht">대</span><span id="he" style="color:#d0453a">상대 0</span><span id="hh">랠리 0</span><span>체력<i id="stb"><b id="stf"></b></i></span>','<span id="hu">0.00초</span><span id="ht" style="color:#2f6fd0">0 km/h</span><span id="he"></span>')
HEAD=rep(HEAD,'<h1>테<b>니</b>스</h1><p>복식 2 대 2 · 한 게임을 먼저 따면 방 문이 열립니다</p>','<h1>봅슬<b>레이</b></h1><p>컴퓨터 썰매보다 먼저 도착하면 방 문이 열립니다</p>')
HEAD=rep(HEAD,'<button class="btn" id="rot">화면 돌리기</button>','<button class="btn" id="tilt">기울여 조종</button><button class="btn" id="rot">화면 돌리기</button>')
HEAD=rep(HEAD,'<div id="warn"></div>','''<div id="warn"></div><div id="pg"><i id="pgf"></i><b id="pgc">컴</b><b id="pgm">나</b></div>
<button class="btn sbtn" id="bl">왼발</button><button class="btn sbtn" id="br">오른발</button><button class="btn gold" id="bb">탑승!</button><div id="big"></div>
<style>
#hud{white-space:nowrap}#he.a{color:#2fa866}#he.b{color:#d0453a}
#pg{position:absolute;left:50%;top:60px;transform:translateX(-50%);width:min(520px,70%);height:10px;border-radius:6px;background:rgba(47,39,69,.55);border:2px solid #fff;display:none;pointer-events:none}
#pg b{position:absolute;top:-9px;width:26px;height:26px;margin-left:-13px;border-radius:50%;border:2px solid var(--ink);font-weight:400;font-size:13px;line-height:22px;text-align:center;box-sizing:border-box}
#pgm{background:#ffd34d;color:var(--ink);z-index:2}#pgc{background:#ef6a5e;color:#fff}
.sbtn{position:absolute;bottom:22px;width:116px;height:116px;border-radius:50%;font-size:24px;padding:0;display:none;touch-action:none;-webkit-user-select:none;user-select:none}
#bl{left:20px}#br{right:20px}.sbtn.on{background:var(--gold)}
#bb{position:absolute;left:50%;bottom:34px;transform:translateX(-50%);font-size:28px;padding:16px 40px;border-radius:22px;display:none;animation:bob .5s ease-in-out infinite;touch-action:none}
#big{position:absolute;left:0;right:0;top:22%;text-align:center;font-size:clamp(70px,18vw,150px);color:#fff;text-shadow:0 5px 0 var(--ink),4px 4px 0 var(--ink),-4px 4px 0 var(--ink),4px -3px 0 var(--ink),-4px -3px 0 var(--ink);pointer-events:none;display:none}
#gauge{bottom:150px}#gauge #gz{left:80%!important;width:20%!important}#gauge #gr{display:none}
@media (max-width:520px){#room{display:none}#hud{gap:8px;font-size:14px;padding:6px 8px}.sbtn{width:96px;height:96px;font-size:20px}#top .btn{font-size:12px;padding:6px 8px}}
</style>''')
SCENE=PRE+r'''
scene.background=new THREE.Color('#bfe2f7');scene.fog=new THREE.Fog('#d6ecfa',70,330);cam.far=700;cam.updateProjectionMatrix();
var room=new THREE.Group();scene.add(room);
var DS=1.5,RR=3.2,PM=1.15,PE=1.42,C1=0.0935,C2=2.2,C3=2.6,TOL=0.18;
var SEG=[[90,0],[14,.04],[10,0],[26,-.04],[8,0],[26,.04],[12,0],[30,-.036],[10,0],[32,.034],[20,0],[36,-.03],[12,0],[38,.028],[30,0],[44,-.025],[14,0],[48,.023],[16,0],[52,-.021],[40,0],[56,.02],[18,0],[58,-.019],[20,0],[60,.018],[24,0],[62,-.0175],[20,0],[30,.0175],[170,0]];
var TL=0;SEG.forEach(function(q){TL+=q[0];});var FIN=TL-110,N=Math.floor(TL/DS)+1,cx=[],cy=[],cz=[],th=[],kk=[],ust=[],vr=[],kraw=[];
(function(){var i,j,s,a=0,x=0,y=0,z=0;for(i=0;i<N;i++){s=i*DS;var acc=0,k=0;for(j=0;j<SEG.length;j++){if(s<acc+SEG[j][0]){k=SEG[j][1];break;}acc+=SEG[j][0];}kraw.push(k);}
for(i=0;i<N;i++){var m=0,c=0;for(j=-4;j<=4;j++){if(kraw[i+j]!==undefined){m+=kraw[i+j];c++;}}kk.push(m/c);}
for(i=0;i<N;i++){s=i*DS;cx.push(x);cy.push(y);cz.push(z);th.push(a);a+=kk[i]*DS;x+=Math.sin(a)*DS;z-=Math.cos(a)*DS;y-=slopeAt(s)*DS;}
var v=13;for(i=0;i<N;i++){s=i*DS;if(s>58&&s<FIN)v+=(18*slopeAt(s)+0.5-0.0007*v*v)/v*DS;vr.push(v);var q=0.55*C1/C2*kk[i]*v*v;ust.push(-Math.max(-0.8,Math.min(0.8,q)));}})();
function slopeAt(s){return s<70?0.085:s>FIN+15?-0.012:0.055;}
var _v=new THREE.Vector3();
function PT(s,u,out,lift){var f=Math.max(0,Math.min(N-1.001,s/DS)),i=Math.floor(f),t=f-i,a=th[i]+(th[i+1]-th[i])*t,ph=u*PM,r=RR-(lift||0),sx=Math.sin(ph)*r,sy=RR-Math.cos(ph)*r;
out.set(cx[i]+(cx[i+1]-cx[i])*t+Math.cos(a)*sx,cy[i]+(cy[i+1]-cy[i])*t+sy,cz[i]+(cz[i+1]-cz[i])*t+Math.sin(a)*sx);return a;}
function lerpA(arr,s){var f=Math.max(0,Math.min(N-1.001,s/DS)),i=Math.floor(f);return arr[i]+(arr[i+1]-arr[i])*(f-i);}
/* 트랙 */
(function(){var M2=15,pos=[],uv=[],idx=[],i,j;for(i=0;i<N;i++){for(j=0;j<M2;j++){var ph=-PE+2*PE*j/(M2-1);pos.push(cx[i]+Math.cos(th[i])*Math.sin(ph)*RR,cy[i]+RR-Math.cos(ph)*RR,cz[i]+Math.sin(th[i])*Math.sin(ph)*RR);uv.push(j/(M2-1),i*DS/6);}}
for(i=0;i<N-1;i++)for(j=0;j<M2-1;j++){var a=i*M2+j,b=a+M2;idx.push(a,b,a+1,a+1,b,b+1);}
var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
var tx=ctex(128,128,function(c,w,h){c.fillStyle='#cfe8f8';c.fillRect(0,0,w,h);c.fillStyle='#b4d9f2';c.fillRect(0,0,w,12);c.fillStyle='#e6f5ff';c.fillRect(0,64,w,6);speck(c,w,h,160,'rgba(255,255,255,.9)');speck(c,w,h,90,'rgba(120,170,210,.25)');},[1,1]);tx.wrapS=tx.wrapT=THREE.RepeatWrapping;
room.add(new THREE.Mesh(g,new THREE.MeshLambertMaterial({map:tx,side:THREE.DoubleSide})));
/* 가장자리 띠, 파란 길, 눈밭 */
function strip(fa,fb,colf,mat){var p=[],cl=[],ix=[],o1=new THREE.Vector3(),o2=new THREE.Vector3(),c=new THREE.Color();for(var i=0;i<N;i++){fa(i,o1);fb(i,o2);p.push(o1.x,o1.y,o1.z,o2.x,o2.y,o2.z);c.set(colf(i));cl.push(c.r,c.g,c.b,c.r,c.g,c.b);if(i<N-1){var a=i*2;ix.push(a,a+2,a+1,a+1,a+2,a+3);}}
var g2=new THREE.BufferGeometry();g2.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g2.setAttribute('color',new THREE.Float32BufferAttribute(cl,3));g2.setIndex(ix);g2.computeVertexNormals();var m=new THREE.Mesh(g2,mat);room.add(m);return m;}
[-1,1].forEach(function(sd){strip(function(i,o){PT(i*DS,sd*PE/PM,o,0.02);},function(i,o){PT(i*DS,sd*(PE-0.16)/PM,o,0.03);},function(i){return Math.floor(i/5)%2?'#e2574c':'#ffffff';},new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide}));});
strip(function(i,o){PT(i*DS,ust[i]-TOL,o,0.04);},function(i,o){PT(i*DS,ust[i]+TOL,o,0.04);},function(i){return i*DS>FIN?'#ffffff':'#3aa8ff';},new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,transparent:true,opacity:0.42,depthWrite:false}));
strip(function(i,o){o.set(cx[i]-Math.cos(th[i])*46,cy[i]-0.25,cz[i]-Math.sin(th[i])*46);},function(i,o){o.set(cx[i]+Math.cos(th[i])*46,cy[i]-0.25,cz[i]+Math.sin(th[i])*46);},function(i){return '#f7fbff';},new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}));})();
/* 나무 */
(function(){var n=Math.floor(TL/5),tg=new THREE.CylinderGeometry(0.3,0.38,1.6,7),cg=new THREE.ConeGeometry(1.7,4.4,8),sg2=new THREE.ConeGeometry(1.2,2.2,8),a=new THREE.InstancedMesh(tg,M('#7a4a2b'),n),b=new THREE.InstancedMesh(cg,M('#2f8a5f'),n),c=new THREE.InstancedMesh(sg2,M('#ffffff'),n),d=new THREE.Object3D();
for(var i=0;i<n;i++){var s=i*5+Math.random()*4,k=Math.min(N-1,Math.floor(s/DS)),sd=i%2?1:-1,lat=sd*(7.5+Math.random()*Math.random()*34),sc=0.8+Math.random()*0.9,x=cx[k]+Math.cos(th[k])*lat,z=cz[k]+Math.sin(th[k])*lat,y=cy[k]-0.25;
d.scale.set(sc,sc,sc);d.position.set(x,y+0.8*sc,z);d.updateMatrix();a.setMatrixAt(i,d.matrix);d.position.y=y+3.6*sc;d.updateMatrix();b.setMatrixAt(i,d.matrix);d.position.y=y+5.0*sc;d.updateMatrix();c.setMatrixAt(i,d.matrix);}
room.add(a);room.add(b);room.add(c);})();
/* 산과 문 */
[[-260,40,-200,90],[240,30,-420,120],[-300,10,-700,140],[280,-20,-900,110],[0,-40,-1250,170],[-180,60,60,80],[200,70,120,100]].forEach(function(q){var m=new THREE.Mesh(new THREE.ConeGeometry(q[3],q[3]*1.1,7),new THREE.MeshLambertMaterial({color:'#dfeefa',fog:false}));m.position.set(q[0],q[1]-30,q[2]);room.add(m);var c=new THREE.Mesh(new THREE.ConeGeometry(q[3]*0.42,q[3]*0.47,7),new THREE.MeshLambertMaterial({color:'#ffffff',fog:false}));c.position.set(q[0],q[1]-30+q[3]*0.32,q[2]);room.add(c);});
function arch(s,txt,col){var k=Math.floor(s/DS),g=new THREE.Group();g.position.set(cx[k],cy[k],cz[k]);g.rotation.y=-th[k];add(g,box(0.5,6.4,0.5),col,-4.6,3.2,0);add(g,box(0.5,6.4,0.5),col,4.6,3.2,0);add(g,box(9.8,1.5,0.5),col,0,6.2,0);
if(txt){var p=pic(g,9,1.3,ctex(576,84,function(c,w,h){c.fillStyle=col;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='64px '+FONT;c.textAlign='center';c.textBaseline='middle';c.fillText(txt,w/2,46);}),0,6.2,0.27,0,true);}room.add(g);return g;}
arch(4,'출 발','#3d6ad6');arch(FIN,'도 착','#d0453a');[250,450,650,850].forEach(function(s){arch(s,'','#f2b632');});
(function(){var k=Math.floor(FIN/DS),p=[],c=[],ix=[];for(var j=0;j<10;j++){var o=new THREE.Vector3(),o2=new THREE.Vector3(),o3=new THREE.Vector3(),o4=new THREE.Vector3(),u0=(-1+j*0.2),u1=u0+0.2;PT(FIN,u0,o,0.05);PT(FIN,u1,o2,0.05);PT(FIN+1.6,u0,o3,0.05);PT(FIN+1.6,u1,o4,0.05);var b=p.length/3;p.push(o.x,o.y,o.z,o2.x,o2.y,o2.z,o3.x,o3.y,o3.z,o4.x,o4.y,o4.z);var cl=j%2?0.1:1;for(var q=0;q<4;q++)c.push(cl,cl,cl);ix.push(b,b+2,b+1,b+1,b+2,b+3);}
var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.setIndex(ix);room.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide})));})();
'''
GAME=PREFIX+r'''
var ROT=false;function VW(){return ROT?window.innerHeight:window.innerWidth;}function VH(){return ROT?window.innerWidth:window.innerHeight;}
var HASH=String(location.hash||''),AUTO=HASH.indexOf('auto')>=0,lobbyT=0,joined=[['나',0]],FRIENDS=[['여우',3,1.2],['고양이',1,2.2],['곰',2,3.2]];
function party(){var e=$('party');e.textContent='';joined.forEach(function(q){var d=document.createElement('div'),s=document.createElement('span');d.appendChild(document.createTextNode(q[0]));s.textContent='준비 완료';d.appendChild(s);e.appendChild(d);});
FRIENDS.forEach(function(q){if(q[3])return;var d=document.createElement('div'),s=document.createElement('span');d.className='wait';d.appendChild(document.createTextNode(q[0]));s.textContent='오는 중…';d.appendChild(s);e.appendChild(d);});
$('go').textContent=joined.length>=2?'시작하기 ('+joined.length+'명)':'친구를 기다리는 중…';}
party();
function tech(txt,cls){var e=$('tech');e.textContent=txt;e.className=cls||'';e.style.opacity=1;techT=1.3;}var techT=0;
function sg(v){return v<0?-1:1;}
function mkSled(col,ghost){var g=new THREE.Group();add(g,S,col,0,0.42,0,0.62,0.4,1.95);add(g,S,col,0,0.36,-1.5,0.5,0.3,0.7);add(g,box(0.9,0.3,2.4),'#2f2745',0,0.66,0.25);add(g,box(1.0,0.12,2.6),'#ffd34d',0,0.5,0.2);
[-1,1].forEach(function(s){add(g,box(0.08,0.1,3.4),'#c9d2de',s*0.48,0.05,0);add(g,box(0.06,0.2,0.06),'#c9d2de',s*0.48,0.16,-1);add(g,box(0.06,0.2,0.06),'#c9d2de',s*0.48,0.16,1);});
if(ghost){for(var i=0;i<4;i++){add(g,S,'#ef6a5e',0,0.92,-0.55+i*0.52,0.24,0.24,0.24);}g.traverse(function(m){if(m.material){m.material=m.material.clone();m.material.transparent=true;m.material.opacity=0.55;m.castShadow=false;}});}
scene.add(g);return g;}
var sled=mkSled('#3d7df0'),gsled=mkSled('#d0453a',true),crew=[];
[[0,'나'],[3,''],[1,''],[2,'']].forEach(function(q,i){var o=makeChar('b',0,0,q[0],8);scene.remove(o.g);sled.add(o.g);o.sh.visible=false;o.model.rotation.y=Math.PI;o.g.position.set((i%2?0.95:-0.95),0,1.2+Math.floor(i/2)*1.1);o.bx=o.g.position.x;o.bz=o.g.position.z;crew.push(o);});
var spark=[];for(var si=0;si<14;si++){var sm=new THREE.Mesh(new THREE.SphereGeometry(0.09,6,5),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true}));sm.visible=false;scene.add(sm);spark.push({m:sm,v:new THREE.Vector3(),t:0});}
function burst(p,col,n){for(var i=0,c=0;i<spark.length&&c<n;i++){var q=spark[i];if(q.t>0)continue;q.t=0.5;q.m.visible=true;q.m.position.copy(p);q.m.material.color.set(col);q.v.set((Math.random()-0.5)*5,2+Math.random()*3,(Math.random()-0.5)*5);c++;}}
var me={s:6,u:0,v:0,hitT:0,on:false},gh={s:6,u:0,v:0,hitT:0,on:false,v0:10.6+Math.random()*1.2,ph:Math.random()*6,done:0},state='idle',stT=0,clock=0,myT=0,ghT=0,lastFoot=0,boarded=false,boardK=0,steerIn=0,steer=0,keys={},holdL=false,holdR=false,tiltOn=false,tiltV=0,shake=0,stat={hits:0,on:0,tot:0,vmax:0},autoTap=0,autoB=45+Math.random()*4,autoPh=Math.random()*6;
function stepSled(o,dt,st){var k=lerpA(kk,o.s),us=lerpA(ust,o.s);o.u+=(-C1*k*o.v*o.v-C2*o.u+st*C3)*dt;o.hit=false;if(o.hitT>0)o.hitT-=dt;
if(Math.abs(o.u)>1){o.u=sg(o.u)*0.9;if(o.hitT<=0){o.v*=0.84;o.hitT=0.6;o.hit=true;}}
var dev=Math.abs(o.u-us);o.on=dev<TOL;var acc=18*slopeAt(o.s)+(o.on?0.5:-Math.min(1.5,3*(dev-TOL)))-0.0007*o.v*o.v;if(o.s>FIN)acc=-11;o.v=Math.max(o.s>FIN?0:4,o.v+acc*dt);o.s=Math.min(TL-4,o.s+o.v*dt);}
function aiSteer(o,amp,ph){var k=lerpA(kk,o.s),us=lerpA(ust,o.s),tg=us+amp*(Math.sin(clock*0.9+ph)+0.6*Math.sin(clock*2.3+ph*2)),ff=(C1*k*o.v*o.v+C2*tg)/C3;return Math.max(-1,Math.min(1,ff+5*(tg-o.u)));}
function foot(side){if(state!=='push'||boarded)return;if(side!==lastFoot){lastFoot=side;me.v=Math.min(13.5,me.v+0.62);tone(side>0?330:262,0,0.05,'triangle',0.06);crew.forEach(function(o,i){o.hop=1;});}$('bl').className='btn sbtn'+(side<0?' on':'');$('br').className='btn sbtn'+(side>0?' on':'');}
function board(auto){if(state!=='push'||boarded||me.s<38)return;boarded=true;$('bb').style.display='none';var d=Math.abs(me.s-47);
if(auto){me.v*=0.85;tech('탑승이 늦었다! 속도가 줄었습니다','foe');sfx('ouch');}else if(d<4.5){me.v+=0.8;tech('완벽한 탑승!','best');sfx('catch');}else{tech('탑승!','');sfx('join');}
state='ride';$('bl').textContent='◀';$('br').textContent='▶';$('bl').className=$('br').className='btn sbtn';note('파란 길을 따라가면 빨라집니다. 커브에서는 바깥으로 밀리니 안쪽으로!');setTimeout(function(){note('');},4500);}
function note(s){var e=$('note');e.textContent=s;e.style.display=s?'block':'none';}
function hold(side,on){if(side<0)holdL=on;else holdR=on;if(on&&state==='push')foot(side);if(state==='ride'){$('bl').className='btn sbtn'+(holdL?' on':'');$('br').className='btn sbtn'+(holdR?' on':'');}}
[['bl',-1],['br',1]].forEach(function(q){var b=$(q[0]);b.addEventListener('pointerdown',function(e){e.preventDefault();try{b.setPointerCapture(e.pointerId);}catch(x){}hold(q[1],true);});['pointerup','pointercancel','lostpointercapture'].forEach(function(n){b.addEventListener(n,function(){hold(q[1],false);});});});
$('bb').addEventListener('pointerdown',function(e){e.preventDefault();board(false);});
window.addEventListener('keydown',function(e){if(e.repeat)return;var k=e.key.toLowerCase();if(e.key==='ArrowLeft'||k==='a'||k==='ㅁ')hold(-1,true);if(e.key==='ArrowRight'||k==='d'||k==='ㅇ')hold(1,true);if(e.key===' '||e.key==='ArrowUp'||k==='w'){e.preventDefault();board(false);}});
window.addEventListener('keyup',function(e){var k=e.key.toLowerCase();if(e.key==='ArrowLeft'||k==='a'||k==='ㅁ')hold(-1,false);if(e.key==='ArrowRight'||k==='d'||k==='ㅇ')hold(1,false);});
function onTilt(e){var a=(screen.orientation&&typeof screen.orientation.angle==='number')?screen.orientation.angle:(window.orientation||0),v;if(ROT)v=e.beta;else if(a===90)v=e.beta;else if(a===270||a===-90)v=-e.beta;else v=e.gamma;if(v===null||v===undefined)return;tiltV=Math.max(-1,Math.min(1,v/22));}
$('tilt').onclick=function(){sfx('click');if(tiltOn){tiltOn=false;window.removeEventListener('deviceorientation',onTilt);$('tilt').textContent='기울여 조종';return;}
function on(){tiltOn=true;tiltV=0;window.addEventListener('deviceorientation',onTilt);$('tilt').textContent='기울이기 켬';toast('휴대폰을 좌우로 기울여 조종합니다');}
try{if(window.DeviceOrientationEvent&&typeof DeviceOrientationEvent.requestPermission==='function'){DeviceOrientationEvent.requestPermission().then(function(r){if(r==='granted')on();else toast('기울기 사용이 허용되지 않았어요');}).catch(function(){toast('이 기기에서는 기울이기를 쓸 수 없어요');});}else if(window.DeviceOrientationEvent)on();else toast('이 기기에서는 기울이기를 쓸 수 없어요');}catch(x){toast('이 기기에서는 기울이기를 쓸 수 없어요');}};
$('snd').onclick=function(){muted=!muted;$('snd').textContent=muted?'소리 끔':'소리 켬';sfx('click');};
$('rot').onclick=function(){ROT=!ROT;document.body.className=ROT?'rot':'';fit();cam.far=700;cam.updateProjectionMatrix();sfx('click');};
function big(s){var e=$('big');e.textContent=s;e.style.display=s?'block':'none';}
function fmt(v){return v.toFixed(2)+'초';}
function finish(){state='end';phase='end';$('bl').style.display=$('br').style.display='none';var w=myT<ghT,d=Math.abs(myT-ghT),pct=Math.round(100*stat.on/Math.max(1,stat.tot));
var body='내 기록 '+fmt(myT)+' · 컴퓨터 '+fmt(ghT)+'\n'+(w?d.toFixed(2)+'초 빨랐습니다!':d.toFixed(2)+'초 늦었습니다.')+'\n\n최고 속도 '+Math.round(stat.vmax*3)+' km/h · 파란 길 유지 '+pct+'% · 벽에 부딪힘 '+stat.hits+'번';
if(w){sfx('win');confetti(140);banner('승리!',2000);setTimeout(function(){showCard('win','봅슬레이 승리!',body+'\n방 문이 열렸습니다!',[['다시 하기',function(){location.reload();}],['확인',null,1]],stat.hits===0&&pct>=70?3:stat.hits<=2?2:1);},2000);}
else{sfx('lose');banner('패배…',1800);setTimeout(function(){showCard('lock','봅슬레이 패배',body+'\n다시 도전해서 이기면 방 문이 열립니다.',[['다시 도전',function(){location.reload();},1]]);},1900);}}
$('go').onclick=function(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}
if(joined.length<2){sfx('click');toast('친구가 한 명 이상 와야 시작할 수 있어요');return;}
sfx('join');$('title').style.display='none';$('top').style.display='flex';phase='ready';
showCard('info','봅슬레이','컴퓨터(빨간 썰매)와 같은 트랙에서 동시에 출발합니다.\n\n① 밀기: 왼발·오른발 버튼(← →)을 번갈아 빠르게 눌러 썰매를 밉니다.\n② 탑승: "탑승!" 버튼(스페이스)이 뜨면 눌러 올라탑니다. 때를 잘 맞추면 더 빨라집니다.\n③ 조종: ◀ ▶ 를 눌러 얼음 위 파란 길을 따라갑니다. 길 위에 있으면 빨라지고, 벗어나면 느려지고, 벽에 부딪히면 크게 느려집니다.\n\n먼저 도착하면 승리!',[['출발선으로',function(){phase='play';state='count';stT=0;$('pg').style.display='block';$('bl').style.display=$('br').style.display='block';},1]]);};
window.__dbg=function(){return state+'|'+myT.toFixed(2)+'|'+ghT.toFixed(2)+'|'+Math.round(me.s)+'|'+Math.round(me.v)+'|'+stat.hits+'|'+Math.round(100*stat.on/Math.max(1,stat.tot))+'|'+gh.done;};
'''
LOOP=r'''
var t=0,last=performance.now(),cpos=new THREE.Vector3(),clook=new THREE.Vector3(),p1=new THREE.Vector3(),p2=new THREE.Vector3(),mtx=new THREE.Matrix4(),vx=new THREE.Vector3(),vy=new THREE.Vector3(),vz=new THREE.Vector3(),camInit=false,baseFov=50,lastC=-1,gst={on:0,tot:0};
function place(g,o){var a=PT(o.s,o.u,p1,0.02),ph=o.u*PM;vx.set(Math.cos(a)*Math.cos(ph),Math.sin(ph),Math.sin(a)*Math.cos(ph));vy.set(-Math.cos(a)*Math.sin(ph),Math.cos(ph),-Math.sin(a)*Math.sin(ph));vz.set(-Math.sin(a),0,Math.cos(a));mtx.makeBasis(vx,vy,vz);g.quaternion.setFromRotationMatrix(mtx);g.position.copy(p1);}
function sim(dt){stT+=dt;if(techT>0){techT-=dt;if(techT<=0)$('tech').style.opacity=0;}
if(state==='count'){var c=3-Math.floor(stT);if(c!==lastC){lastC=c;if(c>0){big(String(c));tone(440,0,0.12,'square',0.06);}else{big('출발!');tone(880,0,0.3,'square',0.07);state='push';stT=0;setTimeout(function(){big('');},700);note('왼발·오른발을 번갈아 빠르게!');}}return;}
clock+=dt;
/* 컴퓨터 */
if(!gh.done){if(gh.s<47){gh.v=Math.min(gh.v0,gh.v+3.1*dt);gh.s+=gh.v*dt;}else{stepSled(gh,dt,aiSteer(gh,0.255,gh.ph));gst.tot++;if(gh.on)gst.on++;}if(gh.s>=FIN){gh.done=1;ghT=clock-(gh.s-FIN)/Math.max(1,gh.v);}}else stepSled(gh,dt,aiSteer(gh,0,0));
/* 나 */
if(state==='push'){me.v=Math.max(0,me.v-1.2*dt);me.s+=me.v*dt;if(AUTO){autoTap-=dt;if(autoTap<=0){autoTap=0.14;foot(lastFoot>0?-1:1);}if(me.s>autoB)board(false);}
if(me.s>=38&&!boarded){$('bb').style.display='block';note('지금 탑승!');}if(me.s>60)board(true);}
else if(state==='ride'||state==='brake'){var inp=(holdR?1:0)-(holdL?1:0);if(tiltOn&&!inp)inp=tiltV;if(AUTO)inp=aiSteer(me,0.22,autoPh);steer+=(inp-steer)*Math.min(1,dt*7);stepSled(me,dt,steer);
if(state==='ride'){stat.tot++;if(me.on)stat.on++;if(me.v>stat.vmax)stat.vmax=me.v;if(me.hit){stat.hits++;shake=0.7;sfx('hit');tech('벽에 쾅! 속도가 줄었습니다','foe');PT(me.s,me.u,p2,0.3);burst(p2,'#ffd34d',8);}
if(me.s>=FIN){state='brake';myT=clock-(me.s-FIN)/Math.max(1,me.v);banner('도착!',1200);sfx('catch');note('');}}}
if(state==='brake'&&gh.done&&me.v<1&&stT>1){finish();return;}
if(state==='brake'&&!gh.done&&clock-myT>12){gh.done=1;ghT=clock;}
/* 화면 표시 */
$('hu').textContent=fmt(myT||clock);$('ht').textContent=Math.round(me.v*3)+' km/h';var gap=(me.s-gh.s)/Math.max(8,me.v),he=$('he');if(state==='ride'){he.textContent=(gap>=0?'앞섬 ':'뒤짐 ')+Math.abs(gap).toFixed(1)+'초';he.className=gap>=0?'a':'b';}
$('pgm').style.left=Math.min(100,me.s/FIN*100)+'%';$('pgc').style.left=Math.min(100,gh.s/FIN*100)+'%';
$('warn').style.boxShadow='inset 0 0 90px 30px rgba(58,168,255,'+(state==='ride'&&me.on?0.28:0)+')';}
function loop(now){var dt=Math.min(0.05,(now-last)/1000);last=now;t+=dt;
if(toastT>0){toastT-=dt;if(toastT<=0)$('toast').style.opacity=0;}
if(phase==='lobby'){lobbyT+=dt;FRIENDS.forEach(function(q){if(!q[3]&&lobbyT>q[2]){q[3]=true;joined.push([q[0],q[1]]);party();sfx('join');}});if(AUTO&&joined.length>=4&&lobbyT>3.6){$('go').onclick();$('btns').children[0].onclick();}}
if(phase==='play')sim(dt);
place(sled,me);place(gsled,gh);gsled.visible=Math.abs(gh.s-me.s)>3||Math.abs(gh.u-me.u)>0.4;
boardK+=((boarded?1:0)-boardK)*Math.min(1,dt*6);crew.forEach(function(o,i){if(o.hop>0)o.hop-=dt*5;var run=boarded?0:Math.abs(Math.sin(t*(4+me.v)+i*1.6))*0.18*Math.min(1,me.v/3);
o.g.position.set(o.bx*(1-boardK),run+boardK*0.34+Math.sin(boardK*Math.PI)*0.9,o.bz*(1-boardK)+(-0.5+i*0.5)*boardK);var sc=1-boardK*0.42;o.g.scale.set(sc,sc,sc);o.model.rotation.x=boarded?0:0.25;});
spark.forEach(function(q){if(q.t>0){q.t-=dt;q.v.y-=9*dt;q.m.position.addScaledVector(q.v,dt);q.m.material.opacity=Math.max(0,q.t*2);if(q.t<=0)q.m.visible=false;}});
if(state==='ride'&&me.on&&Math.random()<dt*14){PT(me.s-1.6,me.u,p2,0.1);burst(p2,'#bfe6ff',1);}
/* 카메라 */
var tall=VW()<VH(),back=state==='count'||state==='idle'?13:state==='push'?10.5:7,hi=(tall?3.6:2.7)+(boarded?0:1.6);var a=PT(me.s-back,me.u*0.55,p2,0);p2.y+=hi+RR*0.0;PT(me.s+12,me.u*0.35,p1,0);p1.y+=0.9;
if(!camInit){cpos.copy(p2);clook.copy(p1);camInit=true;}cpos.lerp(p2,Math.min(1,dt*7));clook.lerp(p1,Math.min(1,dt*8));shake=Math.max(0,shake-dt*2);var sh=shake+(state==='ride'?Math.max(0,me.v-26)*0.004:0);
cam.position.set(cpos.x+(Math.random()-0.5)*sh,cpos.y+(Math.random()-0.5)*sh,cpos.z+(Math.random()-0.5)*sh);cam.up.set(-Math.cos(a)*Math.sin(me.u*PM)*0.35,1,-Math.sin(a)*Math.sin(me.u*PM)*0.35).normalize();cam.lookAt(clook);
var bf=(tall?68:50)+Math.min(16,Math.max(0,me.v-12)*0.5);if(Math.abs(cam.fov-bf)>0.05){cam.fov+=(bf-cam.fov)*Math.min(1,dt*4);cam.updateProjectionMatrix();}
if(!window.__nr)renderer.render(scene,cam);requestAnimationFrame(loop);}
requestAnimationFrame(loop);
'''
TAIL=open('/home/claude/boss/build.py',encoding='utf-8').read();K="script=A2+HELP+SCENE+TOON+GAME+STEP+LOOP+'''";TAIL=TAIL[TAIL.index(K)+len(K):];TAIL=TAIL[:TAIL.index("'''")]
TAIL=TAIL.replace("0123456789 ×·:/!?…●○♥✕①②","0123456789 ×·:/!?…◀▶①②③")
script=A2+HELP+SCENE+TOON+GAME+STEP+LOOP+TAIL
open('index.html','w',encoding='utf-8').write(HEAD+script+'</script>\n</body>\n</html>\n')
open('chk.js','w',encoding='utf-8').write(script);print(len(script))
