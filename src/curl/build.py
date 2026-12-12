import os,re
os.chdir('/home/claude/tennis');ns={};exec(open('build.py',encoding='utf-8').read(),ns);os.chdir('/home/claude/curl')
HEAD,A2,HELP,TOON,STEP,PRE,PREFIX=[ns[k] for k in ['HEAD','A2','HELP','TOON','STEP','PRE','PREFIX']]
def rep(s,a,b,n=1):
    assert s.count(a)==n,(s.count(a),a[:60]); return s.replace(a,b)
HEAD=rep(HEAD,'<title>테니스 체험판</title>','<title>컬링 체험판</title>')
i=HEAD.index('<meta name="claude:search"');j=HEAD.index('>',i)+1
HEAD=HEAD[:i]+'<meta name="claude:search" content="체육 방탈출 게임에서 방에 들어가기 전에 하는 컬링 체험판. 화면을 뒤로 당겼다 놓아 스톤을 던지고, 화면을 문지르거나 닦기 버튼을 연타해 얼음을 닦아 스톤을 더 멀리 보낸다. 상대 스톤을 쳐내는 테이크아웃이 되고, 모둠 친구와 번갈아 네 개씩 던져 하우스 중심에 더 가까운 팀이 이긴다.">'+HEAD[j:]
HEAD=rep(HEAD,'<span id="room">테니스</span>','<span id="room">컬링</span>')
HEAD=rep(HEAD,'<span id="hu" style="color:#2f6fd0">우리 0</span><span id="ht">대</span><span id="he" style="color:#d0453a">상대 0</span><span id="hh">랠리 0</span><span>체력<i id="stb"><b id="stf"></b></i></span>','<span id="hu" style="color:#a87400">우리 ●●●●</span><span id="ht">점수 없음</span><span id="he" style="color:#d0453a">상대 ●●●●</span><span id="hh"></span>')
HEAD=rep(HEAD,'<div class="prow"><button class="btn sb lobc" id="lob" data-k="Z">로브</button></div><div class="prow"><button class="btn xs" id="dsh" data-k="C">대시</button><button class="btn sb drpc" id="drp" data-k="X">드롭</button><button class="btn gold big" id="thr" data-k="V">드라이브</button></div>','<div class="prow"><button class="btn sb lobc" id="spn" data-k="Z">왼쪽 회전</button></div><div class="prow"><button class="btn gold big" id="thr" data-k="V">닦기</button></div>')
HEAD=rep(HEAD,'<h1>테<b>니</b>스</h1><p>복식 2 대 2 · 한 게임을 먼저 따면 방 문이 열립니다</p>','<h1>컬<b>링</b></h1><p>스톤 4개씩 · 하우스 중심에 더 가까우면 방 문이 열립니다</p>')
HEAD=rep(HEAD,"#pad .lobc{background:#e3dcff;margin-right:14px}","#pad .lobc{background:#e3dcff;margin-right:0;width:108px;height:58px;border-radius:20px !important;font-size:17px}\n#mini{position:absolute;right:12px;top:58px;width:118px;height:150px;border:3px solid var(--ink);border-radius:14px;background:#eaf6fd;box-shadow:0 3px 0 var(--ink);display:none;pointer-events:none}\n#gauge #gz{left:36% !important;width:20% !important}#gauge #gr{left:56% !important}")
HEAD=rep(HEAD,'<div id="warn"></div>','<div id="warn"></div><canvas id="mini" width="236" height="300"></canvas>')
RINK=PRE+r'''
scene.background=new THREE.Color('#cfe6f5');
var room=new THREE.Group();scene.add(room);
var TEE=-12,R=2.4,SR=0.36,HW=3,HACK=19,HOG=TEE+7.5,BACK=TEE-R-SR,MU=1.0,MUS=0.66,CURL=0.5;
function flat(w,d,x,z,c,y,basic){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),basic?new THREE.MeshBasicMaterial({color:c}):new THREE.MeshLambertMaterial({color:c}));m.rotation.x=-Math.PI/2;m.position.set(x,y||0,z);room.add(m);return m;}
flat(90,90,0,3,'#3f5f8a',-0.05);
var iceT=ctex(256,256,function(g,w,h){g.fillStyle='#f2f9fd';g.fillRect(0,0,w,h);for(var i=0;i<700;i++){g.fillStyle=Math.random()<0.5?'rgba(160,200,230,.25)':'rgba(255,255,255,.7)';g.fillRect(Math.random()*w,Math.random()*h,2,2);}},[2,12]);
var ice=new THREE.Mesh(new THREE.PlaneGeometry(HW*2,HACK-BACK+5),TXM(iceT));ice.rotation.x=-Math.PI/2;ice.position.set(0,0,(HACK+BACK)/2+0.5);room.add(ice);
function ring(r0,r1,c){var m=new THREE.Mesh(new THREE.RingGeometry(r0,r1,56),new THREE.MeshBasicMaterial({color:c}));m.rotation.x=-Math.PI/2;m.position.set(0,0.004,TEE);room.add(m);}
ring(R*0.67,R,'#e2574c');ring(R*0.34,R*0.67,'#ffffff');ring(R*0.1,R*0.34,'#3f7fc4');ring(0,R*0.1,'#ffffff');
function ln(w,d,x,z,c){flat(w,d,x,z,c||'#3b4a66',0.006,true);}
ln(0.05,HACK-BACK,0,(HACK+BACK)/2);ln(HW*2,0.05,0,TEE);ln(HW*2,0.12,0,HOG,'#e2574c');ln(HW*2,0.12,0,HACK-7.5,'#e2574c');ln(HW*2,0.06,0,TEE-R);
add(room,box(0.24,0.5,HACK-BACK+5.4),'#f2b632',-HW-0.12,0.25,(HACK+BACK)/2+0.5);add(room,box(0.24,0.5,HACK-BACK+5.4),'#f2b632',HW+0.12,0.25,(HACK+BACK)/2+0.5);add(room,box(HW*2+0.5,0.5,0.24),'#f2b632',0,0.25,BACK-2.1);
add(room,box(0.5,0.12,0.3),'#2f2745',-0.4,0.06,HACK+0.2);add(room,box(0.5,0.12,0.3),'#2f2745',0.4,0.06,HACK+0.2);
pic(room,7,1.4,ctex(800,160,function(g,w,h){g.fillStyle='#f2b632';rr(g,5,5,w-10,h-10,28);g.fill();g.strokeStyle='#2f2745';g.lineWidth=10;g.stroke();g.fillStyle='#2f2745';g.font='70px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText('마지막 수행평가 컬링',w/2,86);}),0,2.6,BACK-6.9);
add(room,box(30,5,0.4),'#55477f',0,2.5,BACK-7.2);
[0,1,2].forEach(function(k){add(room,box(1.2,0.7,30),k%2?'#6c5a9a':'#55477f',-HW-3-k*1.2,0.35+k*0.7,2);add(room,box(1.2,0.7,30),k%2?'#6c5a9a':'#55477f',HW+3+k*1.2,0.35+k*0.7,2);});
var crowdC=['#ef6a5e','#f2b632','#4cb87a','#4c8fe6','#8f74dc','#fbf1e4','#f4a259','#cfa074'];
for(var ci=0;ci<90;ci++){var rw=ci%3,sd=ci%2?1:-1,cz=-12+Math.floor(ci/6)*2.0+(rw%2)*0.6;add(room,S,crowdC[ci%8],sd*(HW+3+rw*1.2),1.15+rw*0.7,cz,0.32,0.36,0.34);add(room,S,crowdC[(ci+3)%8],sd*(HW+3+rw*1.2),1.72+rw*0.7,cz,0.28,0.28,0.3);}
'''
GAME=PREFIX+r'''
var ROT=false;function VW(){return ROT?window.innerHeight:window.innerWidth;}function VH(){return ROT?window.innerWidth:window.innerHeight;}
var NAMES=['토끼','고양이','곰','여우','병아리'],lobbyT=0,joined=[['나',0,true]],FRIENDS=[['여우',3,2.5],['고양이',1,5]];
var AUTO=String(location.hash||'').indexOf('auto')>=0;
var stones=[],cur=null,state='lobby',stT=0,turn=0,ORDER=[[1],[0,'여우'],[1],[0,'나'],[1],[0,'여우'],[1],[0,'나']],extra=false;
var aimA=0,aimP=0.5,spinD=-1,dragging=null,charging=false,chargeT=0,sweepE=0,sweeping=false,shake=0,callT=0,techT=0,hitAny=false,houseBefore=0,tk=0,swept=0,plan=null,cpuT=0,over=false;
var cylS=new THREE.CylinderGeometry(SR,SR*0.92,0.2,28),capG=new THREE.CylinderGeometry(SR*0.7,SR*0.7,0.06,24);
function mkStone(team){var g=new THREE.Group(),c=team?'#e2574c':'#f2b632';var b=new THREE.Mesh(cylS,M('#c3c8d4'));b.position.y=0.11;b.castShadow=true;g.add(b);var cp=new THREE.Mesh(capG,M(c));cp.position.y=0.24;g.add(cp);
var h=new THREE.Mesh(box(0.34,0.07,0.09),M(c));h.position.y=0.35;g.add(h);var h2=new THREE.Mesh(box(0.07,0.12,0.09),M(c));h2.position.set(-0.13,0.3,0);g.add(h2);
var sh=new THREE.Mesh(new THREE.CircleGeometry(SR*1.12,20),new THREE.MeshBasicMaterial({color:'#000000',transparent:true,opacity:0.18,depthWrite:false}));sh.rotation.x=-Math.PI/2;sh.position.y=0.008;g.add(sh);scene.add(g);
var s={team:team,g:g,pos:new THREE.Vector3(0,0,HACK-1),vel:new THREE.Vector3(0,0,0),spin:0,alive:true,rot:0,thrown:false};stones.push(s);return s;}
var DOTS=[];for(var di=0;di<34;di++){var dm=new THREE.Mesh(new THREE.CircleGeometry(0.09,10),new THREE.MeshBasicMaterial({color:'#2f6fd0',transparent:true,opacity:0.85,depthWrite:false}));dm.rotation.x=-Math.PI/2;dm.position.y=0.012;dm.visible=false;scene.add(dm);DOTS.push(dm);}
var endR=new THREE.Mesh(new THREE.RingGeometry(SR*0.9,SR*1.15,28),new THREE.MeshBasicMaterial({color:'#2f6fd0',transparent:true,opacity:0.9,depthWrite:false}));endR.rotation.x=-Math.PI/2;endR.position.y=0.013;endR.visible=false;scene.add(endR);
var LITE0=LITE;function mkC(col,kind,full){LITE=!full;var o=makeChar(col,0,30,kind,8);LITE=false;o.sh.visible=false;var br=new THREE.Group();br.position.set(0.36,0,0.3);var st=new THREE.Mesh(box(0.05,1.2,0.05),M('#8a5733'));st.position.y=0.62;st.rotation.x=0.5;br.add(st);var hd=new THREE.Mesh(box(0.5,0.1,0.16),M(col==='r'?'#e2574c':'#4c8fe6'));hd.position.set(0,0.06,0.36);br.add(hd);o.model.add(br);o.br=br;br.visible=false;return o;}
var me=mkC('b',0,true),fr=mkC('b',3,true),ct=mkC('b',1,true),en=[mkC('r',2,false),mkC('r',4,false),mkC('r',0,false)];
tag(me,'나','#f2b632');tag(fr,'여우','#4c6fd0');tag(ct,'고양이','#4c6fd0');
function party(){var e=$('party');e.textContent='';joined.forEach(function(q){var d=document.createElement('div'),s=document.createElement('span');d.appendChild(document.createTextNode(q[0]));s.textContent='준비 완료';d.appendChild(s);e.appendChild(d);});
FRIENDS.forEach(function(q){if(q[3])return;var d=document.createElement('div'),s=document.createElement('span');d.className='wait';d.appendChild(document.createTextNode(q[0]));s.textContent='오는 중…';d.appendChild(s);e.appendChild(d);});
$('go').textContent=joined.length>=2?'시작하기 ('+joined.length+'명)':'친구를 기다리는 중… (1명)';}
party();
function tech(txt,cls){var e=$('tech');e.textContent=txt;e.className=cls||'';e.style.opacity=1;techT=1.2;}
function inHouse(s){return s.alive&&Math.hypot(s.pos.x,s.pos.z-TEE)<=R+SR;}
function score(){var a=stones.filter(inHouse).sort(function(p,q){return Math.hypot(p.pos.x,p.pos.z-TEE)-Math.hypot(q.pos.x,q.pos.z-TEE);});if(!a.length)return [-1,0];var t=a[0].team,n=0;while(n<a.length&&a[n].team===t)n++;return [t,n];}
function left(team){var n=0;for(var i=turn;i<ORDER.length;i++)if(ORDER[i][0]===team)n++;return n;}
function hud(){function dots(n){return '●●●●'.slice(0,n)+'○○○○'.slice(0,4-n);}$('hu').textContent='우리 '+dots(Math.min(4,left(0)));$('he').textContent='상대 '+dots(Math.min(4,left(1)));var sc=score();$('ht').textContent=sc[0]<0?'점수 없음':(sc[0]?'상대 ':'우리 ')+sc[1]+'점';
var o=ORDER[turn];$('hh').textContent=state==='end'||!o?'':o[0]?'상대 차례':o[1]+' 차례';}
function simPath(x,z,vx,vz,spin,pts){var h=0.03,n=0,hit=null;while(n++<1400){var sp=Math.hypot(vx,vz);if(sp<0.06)break;var ux=vx/sp,uz=vz/sp,ns=Math.max(0,sp-MU*h),ac=spin*CURL*(1-Math.min(1,sp/9));vx+=-uz*ac*h;vz+=ux*ac*h;var s2=Math.hypot(vx,vz)||1;vx=vx/s2*ns;vz=vz/s2*ns;x+=vx*h;z+=vz*h;if(pts&&n%9===0)pts.push([x,z]);
if(Math.abs(x)>HW-SR*0.3||z<BACK-0.3){hit='out';break;}for(var i=0;i<stones.length;i++){var o=stones[i];if(!o.alive||o===cur)continue;if(Math.hypot(o.pos.x-x,o.pos.z-z)<SR*2){hit=o;break;}}if(hit)break;}
return {x:x,z:z,hit:hit,sp:Math.hypot(vx,vz)};}
function launchV(a,p){var sp=4.6+p*7.4;return [Math.sin(a)*sp,-Math.cos(a)*sp];}
function solve(tx,tz,spin,take){var best=null,bd=1e9;for(var pi=0;pi<=44;pi++){var p=take?0.74:0.2+pi*0.012;for(var ai=-30;ai<=30;ai++){var a=ai*0.0042,v=launchV(a,p),r=simPath(0,HACK-1,v[0],v[1],spin,null),d;
if(take)d=r.hit===take?Math.abs(r.x-take.pos.x)*0.2:9+Math.hypot(r.x-tx,r.z-tz);else d=Math.hypot(r.x-tx,r.z-tz)+(r.hit?4:0);if(d<bd){bd=d;best=[a,p];}}if(take)break;}return best;}
function startTurn(){if(turn>=ORDER.length){endEnd();return;}var o=ORDER[turn];cur=mkStone(o[0]);cur.pos.set(0,0,HACK-1);aimA=0;aimP=0.5;sweepE=0;hitAny=false;houseBefore=stones.filter(function(s){return s.team===1&&inHouse(s);}).length;plan=null;hud();
if(o[0]===1||o[1]!=='나'||AUTO){state='cpu';cpuT=1.5;var foe=o[0]===1,mine=stones.filter(function(s){return s.team!==o[0]&&inHouse(s);}).sort(function(p,q){return Math.hypot(p.pos.x,p.pos.z-TEE)-Math.hypot(q.pos.x,q.pos.z-TEE);}),sc=score(),sp=Math.random()<0.5?-1:1,r;
if(mine.length&&sc[0]!==o[0]&&Math.random()<(foe?0.55:0.5)){r=solve(mine[0].pos.x,mine[0].pos.z,sp,mine[0]);plan={a:r[0]+(Math.random()*2-1)*(foe?0.011:0.007),p:r[1],spin:sp,name:'테이크아웃'};}
else{var tx=(Math.random()*2-1)*0.9,tz=TEE+(Math.random()*1.4-0.4);r=solve(tx,tz,sp,null);plan={a:r[0]+(Math.random()*2-1)*(foe?0.012:0.006),p:r[1]*(foe?1:0.955)+(Math.random()*2-1)*(foe?0.022:0.012),spin:sp,name:'드로'};}
$('note').style.display='block';$('note').textContent=foe?'상대가 던집니다':o[1]+'가 던집니다. 스톤이 나가면 화면을 문지르거나 닦기 버튼을 연타해서 닦아 주세요';$('gauge').style.display='none';}
else{state='aim';$('note').style.display='block';$('note').textContent='화면을 아래로 당겼다 놓으면 던집니다. 좌우로 당기면 방향이 바뀝니다 (키보드: 방향키로 조준, V를 눌렀다 놓기)';}}
function release(a,p,spin,name){cur.vel.set(0,0,0);var v=launchV(a+(Math.random()*2-1)*0.003,Math.max(0.02,Math.min(1,p+(Math.random()*2-1)*0.008)));cur.vel.x=v[0];cur.vel.z=v[1];cur.spin=spin;cur.thrown=true;state='slide';sfx('throw');$('gauge').style.display='none';DOTS.forEach(function(d){d.visible=false;});endR.visible=false;
tech((name||(p>0.56?'테이크아웃':p<0.36?'가드':'드로'))+' · '+(spin<0?'왼쪽':'오른쪽')+' 회전',cur.team?'foe':'');if(cur.team===0){$('note').style.display='block';$('note').textContent='닦기! 화면을 좌우로 문지르거나 닦기 버튼(V)을 연타하세요. 닦으면 더 멀리, 더 곧게 갑니다';}}
function settle(){state='settle';stT=1.1;var t=cur.team,after=stones.filter(function(s){return s.team===1&&inHouse(s);}).length;
if(cur.alive&&!hitAny&&cur.pos.z>HOG){cur.alive=false;cur.g.visible=false;banner('호그 라인을 못 넘었어요',1300);}
else if(t===0&&after<houseBefore){tk+=houseBefore-after;banner('테이크아웃!',1300);sfx('catch');}
else if(t===0&&inHouse(cur)){banner(Math.hypot(cur.pos.x,cur.pos.z-TEE)<R*0.34?'한가운데!':'하우스 안착!',1200);sfx('catch');}
else if(t===1&&stones.filter(function(s){return s.team===0&&inHouse(s);}).length<ourBefore)banner('우리 스톤이 밀려났어요',1200);
turn++;hud();}
var ourBefore=0;
function endEnd(){var sc=score();if(sc[0]<0&&!extra){extra=true;ORDER.push([1],[0,'나']);toast('점수가 없어요! 연장으로 스톤을 한 개씩 더 던집니다');hud();startTurn();return;}
state='end';over=true;phase='end';$('pad').style.display='none';$('note').style.display='none';$('gauge').style.display='none';hud();var win=sc[0]===0;
var st='테이크아웃 '+tk+'번 · 닦은 시간 '+Math.round(swept)+'초';
if(win){sfx('win');confetti(90);banner('우리 '+sc[1]+'점!',2000);setTimeout(function(){showCard('win','컬링 승리!','하우스 중심에 우리 스톤이 더 가까웠습니다. 우리 팀 '+sc[1]+'점\n'+st+'\n\n방 문이 열렸습니다. 실제 게임에서는 이제 방 안으로 들어가 방탈출을 시작합니다.',[['다시 하기',function(){location.reload();}],['확인',null,1]],sc[1]>=3?3:sc[1]===2?2:1);},2100);}
else{sfx('lose');banner(sc[0]<0?'무승부…':'상대 '+sc[1]+'점',2000);setTimeout(function(){showCard('info','아쉽게 졌습니다',(sc[0]<0?'하우스 안에 스톤이 하나도 없었습니다.':'상대 스톤이 중심에 더 가까웠습니다.')+'\n'+st+'\n\n문은 아직 잠겨 있습니다. 다시 도전해 보세요.',[['다시 도전',function(){location.reload();},1]]);},2100);}}
$('snd').onclick=function(){muted=!muted;$('snd').textContent=muted?'소리 끔':'소리 켬';sfx('click');};
$('go').onclick=function(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}
if(joined.length<2){sfx('click');toast('혼자서는 시작할 수 없어요. 모둠 친구를 기다려 주세요');return;}
sfx('join');$('title').style.display='none';if(String(location.hash||'').indexOf('me1')>=0)ORDER.unshift([0,'나']);[[me,-HW-1.1,TEE+R+3],[fr,HW+1.1,TEE+R+3],[ct,HW+1.1,TEE+R+4.4],[en[0],-0.4,HACK+0.9],[en[1],0.9,BACK-1.3],[en[2],-0.9,BACK-1.3]].forEach(function(q){q[0].pos.set(q[1],0,q[2]);q[0].target.copy(q[0].pos);});phase='ready';$('top').style.display='flex';$('mini').style.display='block';hud();banner('준비…',900);setTimeout(function(){banner('시작!',900);phase='play';$('pad').style.display='flex';startTurn();},1000);};
function setSpin(d){spinD=d;$('spn').textContent=d<0?'왼쪽 회전':'오른쪽 회전';sfx('click');}
function sweepTap(){if(phase!=='play')return;if(state==='slide'&&cur&&cur.team===0){sweepE=Math.min(1,sweepE+0.27);}}
function hold(id,dn,up){var e=$(id);e.addEventListener('pointerdown',function(ev){ev.preventDefault();try{e.setPointerCapture(ev.pointerId);}catch(x){}dn();});if(up){e.addEventListener('pointerup',up);e.addEventListener('pointercancel',up);}}
function chargeOn(){if(phase==='play'&&state==='aim'){charging=true;chargeT=0;}else sweepTap();}
function chargeOff(){if(charging){charging=false;if(state==='aim')release(aimA,aimP,spinD);}}
hold('thr',chargeOn,chargeOff);hold('spn',function(){setSpin(-spinD);});
$('rot').onclick=function(){ROT=!ROT;document.body.className=ROT?'rot':'';fit();sfx('click');toast(ROT?'화면을 돌렸어요. 폰을 옆으로 잡으세요':'원래 방향으로 돌아왔어요');};
var keysDown={},cv=renderer.domElement;
function lxy(e){return ROT?[e.clientY,-e.clientX]:[e.clientX,e.clientY];}
cv.addEventListener('pointerdown',function(e){if(phase!=='play'||cardOpen)return;var q=lxy(e);if(state==='aim'){dragging={id:e.pointerId,x:q[0],y:q[1],ok:false};try{cv.setPointerCapture(e.pointerId);}catch(x){}}else dragging={id:e.pointerId,x:q[0],y:q[1],sw:true};});
cv.addEventListener('pointermove',function(e){if(!dragging||e.pointerId!==dragging.id)return;var q=lxy(e);if(dragging.sw){if(state==='slide'&&cur&&cur.team===0)sweepE=Math.min(1,sweepE+(Math.abs(q[0]-dragging.x)+Math.abs(q[1]-dragging.y))/420);dragging.x=q[0];dragging.y=q[1];return;}
if(state!=='aim')return;var dx=q[0]-dragging.x,dy=q[1]-dragging.y,m=Math.min(VW(),VH());aimP=Math.max(0,Math.min(1,dy/(m*0.42)));aimA=Math.max(-0.12,Math.min(0.12,-dx/(m*0.9)*0.24));dragging.ok=aimP>0.06;});
function pup(e){if(!dragging||e.pointerId!==dragging.id)return;var d=dragging;dragging=null;if(!d.sw&&state==='aim'&&d.ok)release(aimA,aimP,spinD);}
cv.addEventListener('pointerup',pup);cv.addEventListener('pointercancel',function(e){if(dragging&&e.pointerId===dragging.id)dragging=null;});
window.addEventListener('keydown',function(e){keysDown[e.key]=1;if(e.repeat)return;var k=e.key.toLowerCase();if(e.key===' '||e.code==='Space'||k==='v'||k==='ㅍ'){e.preventDefault();chargeOn();}else if(k==='z'||k==='ㅋ')setSpin(-1);else if(k==='x'||k==='ㅌ')setSpin(1);});
window.addEventListener('keyup',function(e){keysDown[e.key]=0;var k=e.key.toLowerCase();if(e.key===' '||e.code==='Space'||k==='v'||k==='ㅍ')chargeOff();});
var mg=$('mini').getContext('2d');
function mini(){var w=236,h=300,sc=40,ox=w/2,oy=118;mg.clearRect(0,0,w,h);mg.fillStyle='#eaf6fd';mg.fillRect(0,0,w,h);[[R,'#e2574c'],[R*0.67,'#ffffff'],[R*0.34,'#3f7fc4'],[R*0.1,'#ffffff']].forEach(function(q){mg.fillStyle=q[1];mg.beginPath();mg.arc(ox,oy,q[0]*sc,0,7);mg.fill();});
mg.strokeStyle='#3b4a66';mg.lineWidth=2;mg.beginPath();mg.moveTo(ox,0);mg.lineTo(ox,h);mg.moveTo(0,oy);mg.lineTo(w,oy);mg.stroke();
stones.forEach(function(s){if(!s.alive)return;var x=ox+s.pos.x*sc,y=oy+(s.pos.z-TEE)*sc;if(y>h+20)return;mg.fillStyle=s.team?'#e2574c':'#f2b632';mg.strokeStyle='#2f2745';mg.lineWidth=3;mg.beginPath();mg.arc(x,y,SR*sc,0,7);mg.fill();mg.stroke();});}
'''
LOOP=r'''
var cp=new THREE.Vector3(0,3.2,HACK+5),cl=new THREE.Vector3(0,0.3,HACK-10),tcp=new THREE.Vector3(),tcl=new THREE.Vector3(),t=0,last=performance.now(),predT=0,pred=null,miniT=0,swPh=0;
function clack(v){tone(900+Math.random()*200,0,0.05,'square',Math.min(0.16,0.04+v*0.012));tone(240,0,0.09,'triangle',Math.min(0.2,0.05+v*0.015));}
function physics(dt){var mv=false;stones.forEach(function(s){if(!s.alive)return;var sp=Math.hypot(s.vel.x,s.vel.z);if(sp<0.06){s.vel.set(0,0,0);return;}mv=true;var ux=s.vel.x/sp,uz=s.vel.z/sp,sw=s===cur&&sweeping&&s.team===0,ns=Math.max(0,sp-(sw?MUS:MU)*dt),ac=s.spin*CURL*(1-Math.min(1,sp/9))*(sw?0.35:1);
s.vel.x+=-uz*ac*dt;s.vel.z+=ux*ac*dt;var s2=Math.hypot(s.vel.x,s.vel.z)||1;s.vel.x=s.vel.x/s2*ns;s.vel.z=s.vel.z/s2*ns;s.pos.x+=s.vel.x*dt;s.pos.z+=s.vel.z*dt;s.rot+=s.spin*dt*(0.6+sp*0.25);
if(Math.abs(s.pos.x)>HW-SR*0.3||s.pos.z<BACK-0.3){s.alive=false;s.vel.set(0,0,0);s.g.visible=false;tone(160,0,0.12,'square',0.06);}});
for(var i=0;i<stones.length;i++)for(var j=i+1;j<stones.length;j++){var a=stones[i],b=stones[j];if(!a.alive||!b.alive)continue;var dx=b.pos.x-a.pos.x,dz=b.pos.z-a.pos.z,d=Math.hypot(dx,dz);if(d>=SR*2||d<1e-6)continue;var nx=dx/d,nz=dz/d,rv=(b.vel.x-a.vel.x)*nx+(b.vel.z-a.vel.z)*nz,ov=SR*2-d;a.pos.x-=nx*ov/2;a.pos.z-=nz*ov/2;b.pos.x+=nx*ov/2;b.pos.z+=nz*ov/2;
if(rv<0){var k=-(1+0.9)/2*rv;a.vel.x-=k*nx;a.vel.z-=k*nz;b.vel.x+=k*nx;b.vel.z+=k*nz;clack(-rv);shake=Math.min(0.5,shake+(-rv)*0.045);hitAny=true;if(-rv>3)tech('쾅!',(a===cur||b===cur)&&cur.team?'foe':'best');}}
return mv;}
function place(o,x,z,face,sp,dt){o.target.set(x,0,z);step(o,dt,t,sp||9);if(Math.hypot(o.pos.x-x,o.pos.z-z)<0.15)o.model.rotation.y=face;}
function sim(dt){if(techT>0){techT-=dt;if(techT<=0)$('tech').style.opacity=0;}sweepE=Math.max(0,sweepE-1.15*dt);
var canSw=state==='slide'&&cur&&cur.team===0&&cur.alive&&Math.hypot(cur.vel.x,cur.vel.z)>0.2;
if(AUTO&&canSw&&pred&&pred.z>TEE+0.6&&!pred.hit)sweepE=0.6;sweeping=canSw&&sweepE>0.2;if(sweeping){swept+=dt;swPh+=dt*22;if(Math.floor(swPh/3)!==Math.floor((swPh-dt*22)/3))tone(1500+Math.random()*500,0,0.04,'sawtooth',0.02);}
if(state==='aim'){if(keysDown.ArrowLeft||keysDown.a)aimA=Math.max(-0.12,aimA-0.05*dt);if(keysDown.ArrowRight||keysDown.d)aimA=Math.min(0.12,aimA+0.05*dt);
if(charging){chargeT+=dt;var ph=(chargeT/1.6)%2;aimP=ph<1?ph:2-ph;}
var showG=charging||dragging;$('gauge').style.display=showG?'block':'none';if(showG){$('gf').style.width=Math.round(aimP*100)+'%';$('gl').textContent=aimP>0.56?'테이크아웃 세기':aimP<0.36?'가드 세기':'드로 세기';}
var v=launchV(aimA,dragging||charging?aimP:0.43),pts=[],r=simPath(cur.pos.x,cur.pos.z,v[0],v[1],spinD,pts);DOTS.forEach(function(d,i){if(i<pts.length){d.visible=true;d.position.set(pts[i][0],0.012,pts[i][1]);}else d.visible=false;});endR.visible=!!(dragging||charging);endR.position.set(r.x,0.013,r.z);endR.material.color.set(r.hit&&r.hit!=='out'?'#e2574c':'#2f6fd0');}
else if(state==='cpu'){cpuT-=dt;if(cpuT<=0){ourBefore=stones.filter(function(s){return s.team===0&&inHouse(s);}).length;release(plan.a,plan.p,plan.spin,plan.name);}}
else if(state==='slide'){var mv=physics(dt);predT-=dt;if(predT<=0&&cur.alive){predT=0.15;pred=simPath(cur.pos.x,cur.pos.z,cur.vel.x,cur.vel.z,cur.spin,null);}
if(cur.team===0&&cur.alive&&Math.hypot(cur.vel.x,cur.vel.z)>0.6){callT-=dt;if(callT<=0&&pred){callT=0.9;var who=ORDER[turn][1]==='나'?'여우':'고양이';if(pred.hit&&pred.hit!=='out')tech(who+': 맞는다! 그대로!');else if(pred.hit==='out'||pred.z<TEE-1.4)tech(who+': 그만! 너무 세!','foe');else if(pred.z>TEE+0.9)tech(who+': 닦아! 닦아!','best');else tech(who+': 좋아, 그대로!');}}
if(!mv){settle();}}
else if(state==='settle'){physics(dt);stT-=dt;if(stT<=0)startTurn();}
stones.forEach(function(s){s.g.position.set(s.pos.x,0,s.pos.z);s.g.rotation.y=s.rot;});
var o=ORDER[Math.min(turn,ORDER.length-1)],sliding=state==='slide'&&cur&&cur.alive,ours=cur&&cur.team===0,thr=!o||o[0]?en[0]:(o[1]==='나'?me:fr),s1=o&&!o[0]&&o[1]==='나'?fr:me,s2=ct;
[me,fr,ct,en[0],en[1],en[2]].forEach(function(c){c.br.visible=false;});
if(state==='aim'||state==='cpu'){place(thr,cur.pos.x-0.95,cur.pos.z+0.35,Math.PI,9,dt);}
else place(thr,0.4*(thr===en[0]?-1:1),HACK+0.9,Math.PI,5,dt);
if(o&&!o[0]||ours){var cz=sliding?cur.pos.z:HACK-5,cx=sliding?cur.pos.x:0,wob=sweeping?Math.sin(swPh)*0.28:0;place(s1,cx-0.75+wob,cz-1.0,Math.PI,12,dt);place(s2,cx+0.75-wob,cz-1.5,Math.PI,12,dt);s1.br.visible=s2.br.visible=true;s1.br.rotation.y=sweeping?Math.sin(swPh)*0.9:0;s2.br.rotation.y=sweeping?-Math.sin(swPh)*0.9:0;
if(thr!==en[0]){place(en[0],-1.6,BACK-1.2,0,5,dt);}place(en[1],0,BACK-1.4,0,5,dt);place(en[2],1.6,BACK-1.2,0,5,dt);}
else{place(me,-HW-1.1,TEE+R+3,Math.PI/2,7,dt);place(fr,HW+1.1,TEE+R+3,-Math.PI/2,7,dt);place(ct,HW+1.1,TEE+R+4.4,-Math.PI/2,7,dt);place(en[1],0.9,BACK-1.3,0,5,dt);place(en[2],-0.9,BACK-1.3,0,5,dt);}
$('thr').textContent=state==='aim'?'던지기':'닦기';$('thr').style.opacity=state==='aim'||(state==='slide'&&ours)?1:0.5;
miniT-=dt;if(miniT<=0){miniT=0.1;mini();hud();}}
function loop(now){var dt=Math.min(0.05,(now-last)/1000);last=now;t+=dt;
if(toastT>0){toastT-=dt;if(toastT<=0)$('toast').style.opacity=0;}
if(phase==='lobby'){lobbyT+=dt;FRIENDS.forEach(function(q){if(!q[3]&&lobbyT>q[2]){q[3]=true;joined.push([q[0],q[1],true]);party();sfx('join');toast(q[0]+'가 들어왔어요');}});if(AUTO&&joined.length>=2&&lobbyT>3.2)$('go').onclick();}
if(phase==='play')sim(dt);else if(phase==='end'){stones.forEach(function(s){s.g.position.set(s.pos.x,0,s.pos.z);});[me,fr,ct].forEach(function(c){c.target.copy(c.pos);step(c,dt,t,0);if(score()[0]===0)c.g.position.y=Math.abs(Math.sin(t*6+c.ph))*0.5;});}
var tall=VW()<VH(),s=cur;
if(phase==='lobby'||phase==='ready'){tcp.set(Math.sin(t*0.2)*4,tall?16:9,TEE+(tall?18:13));tcl.set(0,0,TEE+1);}
else if(state==='aim'||state==='cpu'){tcp.set(0,tall?8.5:6.2,HACK+(tall?7.5:6.4));tcl.set(Math.sin(aimA)*9,0,HACK-(tall?10:7));}
else if((state==='slide')&&s&&s.alive&&s.pos.z>TEE+11){tcp.set(s.pos.x*0.5,tall?6:4,s.pos.z+(tall?8:6.2));tcl.set(s.pos.x*0.7,0.2,s.pos.z-7);}
else{tcp.set(0,tall?17:10.5,TEE+(tall?11:8.6));tcl.set(0,0,TEE+(tall?1.5:0.2));}
var k=Math.min(1,dt*(state==='slide'?3.2:2.4));cp.lerp(tcp,k);cl.lerp(tcl,k);shake=Math.max(0,shake-dt*1.6);
cam.position.set(cp.x+(Math.random()-0.5)*shake,cp.y+(Math.random()-0.5)*shake*0.6,cp.z);cam.lookAt(cl);
renderer.render(scene,cam);requestAnimationFrame(loop);}
cam.position.copy(cp);requestAnimationFrame(loop);
'''
script=A2+HELP+RINK+TOON+GAME+STEP+LOOP+'''}
var booted=false;function go(){if(booted)return;booted=true;document.body.style.visibility='visible';boot();}
try{var txt=document.documentElement.textContent;Promise.all([document.fonts.load('400 40px Jua',txt),document.fonts.load('400 16px Jua','0123456789 ×·:/!?…●○')]).then(go,go);}catch(e){go();}
setTimeout(go,7000);
'''
open('index.html','w',encoding='utf-8').write(HEAD+script+'</script>\n</body>\n</html>\n')
open('chk.js','w',encoding='utf-8').write(script)
print(len(script))
