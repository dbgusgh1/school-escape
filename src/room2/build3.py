import re
src=open('build.py',encoding='utf-8').read()
ns={}
exec(src[:src.index("A2=A.replace")],ns)
A,HELP,TOON,CHARS,STEP,HEAD,ROOM=[ns[k] for k in ['A','HELP','TOON','CHARS','STEP','HEAD','ROOM']]
def seg(s,a,b):
    i=s.index(a); j=s.index(b,i); return s[i:j]
PRE=ROOM[:ROOM.index('var room=')]
PRE=PRE.replace("dl.position.set(-10,10,4)","dl.position.set(-15,15,6)").replace("mapSize.set(1024,1024)","mapSize.set(2048,2048)").replace("sc.left=-13;sc.right=13;sc.top=12;sc.bottom=-12;sc.near=1;sc.far=45","sc.left=-20;sc.right=20;sc.top=18;sc.bottom=-18;sc.near=1;sc.far=60").replace("},[6,4.5]);","},[9,6.75]);")
assert 'sc.left=-20' in PRE and '[9,6.75]' in PRE
BOARD=seg(ROOM,'var boardT=','add(room,box(5.5,2.0,0.14)').replace('① ','1. ').replace('② 자물쇠 3개를 푼다','2. 자물쇠 5개를 푼다').replace('③ ','3. ').replace('단서 4개를 찾는다','쪽지 4장을 찾는다')
POST=seg(ROOM,'function poster(','pic(room,1.36,1.7,p1')
WIN=seg(ROOM,'var winT=','[-2.6,1.6].forEach')
DOORT=seg(ROOM,'var doorT=','pic(room,1.5,2.2,null')
TABLE=seg(ROOM,'function table(','table(-4,-1.8);')
BODY=seg(ROOM,'var body=new THREE.Group(),BM={};','body.position.set(')
CHEST=seg(ROOM,'var chest=','chest.position.set(')
CHARS=CHARS.replace("makeChar('b',0,3,0,0)","makeChar('b',0,5,0,0)").replace("makeChar('b',-3,2,3,10),makeChar('b',3,2.5,1,7),makeChar('b',1.5,4.3,2,8)","makeChar('b',-3,4.5,3,10),makeChar('b',3,5,1,7),makeChar('b',1.5,6.6,2,8)").replace("makeChar('r',0,-4.2,2,0)","makeChar('r',-1,-7.3,2,0)")
assert "makeChar('r',-1,-7.3,2,0)" in CHARS and "makeChar('b',0,5,0,0)" in CHARS
HEAD=HEAD.replace("html,body{margin:0;height:100%;overflow:hidden;background:#2a2340;","html{background:#2a2340}body{visibility:hidden}b,h1,h2,strong{font-weight:400}input{font:inherit;color:var(--ink)}\nhtml,body{margin:0;height:100%;overflow:hidden;background:#2a2340;")
HEAD=HEAD.replace("▼ 눌러서 계속","눌러서 계속")
HEAD=HEAD.replace('<span class="lk" id="l2">🔒</span></span><span id="ht">0:00</span>','<span class="lk" id="l2">🔒</span><span class="lk" id="l3">🔒</span><span class="lk" id="l4">🔒</span></span><span id="ht">0:00</span><span id="hs">살펴본 곳 0/26</span>')
HEAD=HEAD.replace('<p id="cb"></p><div id="btns"></div>','<p id="cb"></p><div id="hintbox"><div id="hints"></div><div id="hintT"></div></div><div id="inrow"><input id="ans" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="답을 써 주세요" aria-label="답"><button class="btn gold" id="ok">확인</button></div><div id="err"></div><div id="btns"></div>')
HEAD=HEAD.replace("#btns{display:flex;","""#ov.top{align-items:flex-start;padding-top:64px}
#hintbox{display:none;margin:0 20px 12px;background:#fff6d6;border:3px dashed var(--gold);border-radius:14px;padding:8px 12px;font-size:15px;line-height:1.55}
#hints div{margin-bottom:4px}#hintT{color:var(--violet);font-size:14px}
#inrow{display:none;gap:8px;margin:0 20px 6px}
#ans{flex:1;min-width:0;font-size:20px;padding:9px 12px;border:3px solid var(--ink);border-radius:14px;background:#fff;outline:none}
#ans:focus{border-color:var(--violet)}
#err{margin:0 20px 10px;min-height:20px;font-size:14px;color:#c0392b}
#look{position:absolute;left:50%;top:30%;transform:translateX(-50%);display:none;align-items:center;gap:14px;background:var(--paper);border:4px solid var(--ink);border-radius:22px;padding:14px 20px;box-shadow:0 6px 0 var(--ink);max-width:min(460px,90vw);font-size:17px;line-height:1.5;animation:pop .22s}
#mag{flex:none;position:relative;width:54px;height:54px}
#mag::before{content:"";position:absolute;left:2px;top:2px;width:30px;height:30px;border-radius:50%;border:6px solid var(--ink);background:#cfeaff}
#mag::after{content:"";position:absolute;left:34px;top:36px;width:22px;height:8px;border-radius:4px;background:var(--ink);transform:rotate(45deg);transform-origin:left center}
#look.busy #mag{animation:scan .9s ease-in-out infinite}
@keyframes scan{0%,100%{transform:translate(0,0) rotate(0)}25%{transform:translate(6px,-4px) rotate(8deg)}50%{transform:translate(0,4px) rotate(0)}75%{transform:translate(-6px,-4px) rotate(-8deg)}}
#lookt b{display:block;color:var(--violet);font-size:15px}
#btns{display:flex;""")
HEAD=HEAD.replace('<div id="banner"></div>','<div id="banner"></div><div id="look"><div id="mag"></div><div id="lookt"><b id="lookn"></b><span id="lookm"></span></div></div>')
for k in ['id="hs"','id="ans"','#look{','id="look"','body{visibility:hidden}']: assert k in HEAD,k

ROOM2=PRE+r'''
var room=new THREE.Group();scene.add(room);
var floor=new THREE.Mesh(box(24,0.4,18),TXM(floorT));floor.position.set(0,-0.2,0);floor.receiveShadow=true;room.add(floor);
tbox(room,24,2.8,0.5,wallT(7.5),0,1.4,-9.2);tbox(room,0.5,2.8,18,wallT(6),-12.2,1.4,0);tbox(room,0.5,2.8,18,wallT(6),12.2,1.4,0);
add(room,box(24.9,0.3,0.7),'#e0b040',0,2.95,-9.2);add(room,box(0.7,0.3,18),'#e0b040',-12.2,2.95,0);add(room,box(0.7,0.3,18),'#e0b040',12.2,2.95,0);
add(room,box(24,0.22,0.12),'#3f3463',0,0.11,-8.92);add(room,box(0.12,0.22,18),'#3f3463',-11.92,0.11,0);add(room,box(0.12,0.22,18),'#3f3463',11.92,0.11,0);
var OBJ=[];function obj(id,name,x,y,z,sx,sz,msg){OBJ.push({id:id,name:name,v:new THREE.Vector3(x,y,z),stand:[sx,sz],msg:msg});}
'''+BOARD+r'''
add(room,box(5.5,2.0,0.14),'#a8703f',-1,1.62,-8.9);pic(room,5.2,1.72,boardT,-1,1.62,-8.82);add(room,box(5.5,0.1,0.3),'#a8703f',-1,0.66,-8.82);
add(room,box(0.28,0.07,0.1),'#ffffff',-2.6,0.74,-8.78);add(room,box(0.22,0.07,0.1),'#ffe37d',-2.1,0.74,-8.78);add(room,box(0.5,0.12,0.16),'#6c5a9a',0.6,0.77,-8.78);
obj('board','칠판',-1,1.5,-8.8,-1,-7.5,'분필 가루만 잔뜩 묻어 있어요.');
'''+POST+r'''
pic(room,1.36,1.7,p1,-5.6,1.62,-8.94);obj('p1','체력 요소 포스터',-5.6,1.6,-8.9,-5.6,-7.6,'포스터 뒤를 들춰 봤지만 벽뿐이에요.');
pic(room,1.36,1.7,p2,6.6,1.62,-8.94);obj('p2','운동의 순서 포스터',6.6,1.6,-8.9,6.6,-7.6,'테이프 자국만 남아 있어요.');
pic(room,1.36,1.7,p3,11.94,1.62,-5.4,-Math.PI/2);obj('p3','물 포스터',11.9,1.6,-5.4,10.6,-5.4,'보고 있으니 목이 말라요.');
add(room,box(2.8,0.12,1.3),'#8a5733',3.4,0.9,-6.9);[[-1.2,-0.5],[1.2,-0.5],[-1.2,0.5],[1.2,0.5]].forEach(function(q){add(room,box(0.12,0.86,0.12),'#6f4526',3.4+q[0],0.43,-6.9+q[1]);});
add(room,box(0.8,0.05,0.55),'#8d93a8',3.0,0.99,-6.85);var lap=add(room,box(0.8,0.5,0.05),'#55477f',3.0,1.22,-7.16);lap.rotation.x=-0.2;add(room,S,'#ef6a5e',4.2,1.06,-6.8,0.11,0.11,0.11);add(room,box(0.5,0.08,0.36),'#4c8fe6',4.1,1.0,-7.15);
obj('desk','선생님 책상',3.4,1.1,-6.9,3.4,-5.7,'출석부와 호루라기, 먹다 남은 사과가 있어요.');
pic(room,0.8,0.8,ctex(160,160,function(g,w){g.fillStyle='#fbf3e2';g.beginPath();g.arc(80,80,72,0,7);g.fill();g.strokeStyle='#2f2745';g.lineWidth=10;g.stroke();g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(80,80);g.lineTo(104,112);g.stroke();g.lineWidth=5;g.beginPath();g.moveTo(80,80);g.lineTo(36,104);g.stroke();for(var i=0;i<12;i++){var a=i*Math.PI/6;g.fillStyle='#2f2745';g.beginPath();g.arc(80+Math.sin(a)*58,80-Math.cos(a)*58,4,0,7);g.fill();}}),3.4,2.3,-8.93);
obj('clock','벽시계',3.4,2.3,-8.9,1.7,-7.8,'4시 40분. 집에 가고 싶어요.');
add(room,box(0.75,0.55,0.2),'#ffffff',8.3,1.7,-8.86);add(room,box(0.34,0.1,0.04),'#4cb87a',8.3,1.7,-8.74);add(room,box(0.1,0.34,0.04),'#4cb87a',8.3,1.7,-8.74);
obj('aid','구급상자',8.3,1.7,-8.8,8.3,-7.6,'밴드와 소독약, 붕대가 들어 있어요.');
'''+WIN+r'''
[-5,0,5].forEach(function(z,i){pic(room,2.7,1.7,winT,-11.94,1.72,z,Math.PI/2,true);add(room,box(0.16,0.1,2.9),'#fbf3e2',-11.9,0.83,z);
var pm=new THREE.Mesh(new THREE.PlaneGeometry(3.6,2.5),new THREE.MeshBasicMaterial({color:'#ffcf8a',transparent:true,opacity:0.2,depthWrite:false}));pm.rotation.x=-Math.PI/2;pm.rotation.z=0.28;pm.position.set(-9.1,0.012,z+0.9);room.add(pm);
obj('win'+i,'창문',-11.9,1.7,z,-10.6,z,['창문은 잠겨 있어요. 노을이 예쁘네요.','운동장에 아무도 없어요.','창틀에 먼지만 쌓여 있어요.'][i]);});
'''+DOORT+r'''
pic(room,1.5,2.2,null,-9.5,1.15,-8.935).material=new THREE.MeshBasicMaterial({color:'#fff0b8'});
var doorP=new THREE.Group();doorP.position.set(-10.3,0,-8.88);room.add(doorP);
var doorM=new THREE.Mesh(box(1.6,2.3,0.12),TXM(doorT));doorM.position.set(0.8,1.15,0);doorM.castShadow=true;doorP.add(doorM);
add(doorP,S,'#e0b040',1.42,1.1,0.1,0.07,0.07,0.07);
add(room,box(1.9,0.16,0.2),'#e0b040',-9.5,2.38,-8.86);add(room,box(0.14,2.4,0.2),'#e0b040',-10.38,1.2,-8.86);add(room,box(0.14,2.4,0.2),'#e0b040',-8.62,1.2,-8.86);
pic(room,1.2,0.36,ctex(320,96,function(g,w,h){g.fillStyle='#fbf3e2';rr(g,4,4,w-8,h-8,18);g.fill();g.strokeStyle='#2f2745';g.lineWidth=8;g.stroke();g.fillStyle='#2f2745';g.font='56px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText('과학실',w/2,52);}),-9.5,2.66,-8.93);
'''+TABLE+r'''
var TM2=['비커에 색 물이 담겨 있어요. 냄새는 맡지 마세요.','실험 도구만 가지런히 놓여 있어요.','누가 낙서를 해 놨어요. "체육 최고"','의자 밑까지 봤지만 껌뿐이에요.','비커 뒤에는 아무것도 없어요.','책상 서랍이 텅 비어 있어요.'];
[[-6,-2.6],[0,-2.6],[6,-2.6],[-6,3],[0,3],[6,3]].forEach(function(q,i){table(q[0],q[1]);obj('t'+i,'실험대',q[0],1.2,q[1],q[0],q[1]+2.2,TM2[i]);});
'''+BODY+r'''body.position.set(10,0,-7.4);room.add(body);obj('body','인체 모형',10,1.5,-7.4,8.8,-6.0,'모형이 근육을 뽐내며 서 있어요.');
'''+CHEST+r'''chest.position.set(-7.6,0,7.4);chest.rotation.y=0.5;room.add(chest);obj('chest','낡은 상자',-7.6,0.9,7.4,-6.5,6.3,'뚜껑을 열어 보니 거미줄만 있어요.');
add(room,box(0.9,0.9,1.7),'#f3eee6',-11.5,0.45,-2.5);add(room,box(0.6,0.1,1.0),'#8d93a8',-11.45,0.92,-2.5);add(room,cyl(0.04,0.4),'#8d93a8',-11.75,1.1,-2.5);add(room,box(0.3,0.05,0.06),'#8d93a8',-11.62,1.3,-2.5);
obj('sink','개수대',-11.5,1.0,-2.5,-10.4,-2.5,'물방울이 똑, 똑 떨어져요.');
add(room,cyl(0.36,0.5),'#c9764a',-11.3,0.25,2.5);add(room,S,'#4cb87a',-11.3,0.95,2.5,0.45,0.5,0.45);add(room,S,'#3f9a6c',-11.05,1.25,2.6,0.28,0.3,0.28);add(room,S,'#5fc78a',-11.45,1.3,2.3,0.26,0.28,0.26);
obj('plant','화분',-11.3,1.0,2.5,-10.2,2.5,'잎사귀 사이를 뒤져 봤지만 흙뿐이에요.');
add(room,box(0.9,0.8,1.7),'#8a5733',-11.5,0.4,7.6);var tank=new THREE.Mesh(box(0.7,0.62,1.4),new THREE.MeshLambertMaterial({color:'#7fd0ff',transparent:true,opacity:0.55}));tank.position.set(-11.5,1.12,7.6);room.add(tank);
add(room,S,'#f08a3c',-11.5,1.1,7.3,0.07,0.06,0.11);add(room,S,'#ef6a5e',-11.45,1.25,7.9,0.06,0.05,0.1);add(room,S,'#4cb87a',-11.6,0.95,7.6,0.05,0.14,0.05);
obj('fish','어항',-11.5,1.15,7.6,-10.4,7.4,'물고기가 뻐끔뻐끔. 아무 말도 안 해 줘요.');
add(room,box(0.7,2.3,3.6),'#4f8f88',11.6,1.15,-1.6);
pic(room,3.6,2.3,ctex(512,330,function(g,w,h){g.fillStyle='#5fa8a0';g.fillRect(0,0,w,h);for(var i=0;i<6;i++){var x=i*w/6;g.strokeStyle='#2f2745';g.lineWidth=5;g.strokeRect(x+3,4,w/6-6,h-8);g.fillStyle='rgba(0,0,0,.25)';for(var k=0;k<4;k++)g.fillRect(x+20,26+k*12,w/6-40,5);g.fillStyle='#e0b040';g.fillRect(x+w/6-22,h/2-14,8,28);g.fillStyle='#fbf3e2';g.fillRect(x+22,96,w/6-44,22);}}),11.24,1.15,-1.6,-Math.PI/2);
obj('lock','사물함',11.3,1.3,-1.6,10.2,-1.6,'누군가의 체육복이 구겨져 있어요. 냄새가 나요.');
add(room,box(0.6,2.3,3.2),'#7a4a2b',11.62,1.15,3.8);
pic(room,3.0,2.1,ctex(512,360,function(g,w,h){g.fillStyle='#5b371c';g.fillRect(0,0,w,h);var cs=['#ef6a5e','#f2b632','#4cb87a','#4c8fe6','#8f74dc','#fbf3e2','#f08a3c'];
for(var r=0;r<4;r++){var x=10;g.fillStyle='#3d2412';g.fillRect(0,r*90+80,w,10);while(x<w-20){var bw=14+Math.random()*20,bh=52+Math.random()*24;g.fillStyle=cs[Math.floor(Math.random()*cs.length)];g.fillRect(x,r*90+80-bh,bw,bh);g.fillStyle='rgba(0,0,0,.2)';g.fillRect(x+bw-3,r*90+80-bh,3,bh);x+=bw+2;}}}),11.31,1.15,3.8,-Math.PI/2);
obj('shelf','책장',11.3,1.3,3.8,10.2,3.8,'책을 몇 권 꺼내 봤지만 먼지만 날려요.');
add(room,cyl(0.36,0.7),'#8d93a8',11.1,0.35,7.7);add(room,cyl(0.39,0.06),'#6f7488',11.1,0.72,7.7);
obj('trash','쓰레기통',11.1,0.8,7.7,10.1,7.2,'구겨진 시험지가 있어요. 못 본 걸로 해요.');
add(room,cyl(0.4,0.08),'#7a4a2b',7.4,0.04,7.2);add(room,cyl(0.05,1.0),'#7a4a2b',7.4,0.5,7.2);add(room,S,'#4c8fe6',7.4,1.42,7.2,0.45,0.45,0.45);add(room,S,'#4cb87a',7.52,1.55,7.52,0.2,0.16,0.1);add(room,S,'#4cb87a',7.1,1.35,7.45,0.14,0.2,0.1);add(room,S,'#4cb87a',7.75,1.3,7.0,0.1,0.18,0.16);
obj('globe','지구본',7.4,1.4,7.2,6.4,6.3,'돌려 봤더니 빙글빙글 돌기만 해요.');
add(room,box(0.9,0.7,0.8),'#c99a62',2.9,0.35,7.5);add(room,box(0.7,0.6,0.7),'#b98850',3.8,0.3,7.7);add(room,box(0.7,0.55,0.65),'#d4a970',3.2,0.98,7.55);
obj('boxes','종이 상자',3.3,0.8,7.6,3.3,6.4,'빈 상자예요. 뽁뽁이만 들어 있어요.');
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
if(n==='look'){tone(520,0,0.07,'sine',0.05);tone(620,0.12,0.07,'sine',0.05);}
if(n==='nope')tone(330,0,0.12,'triangle',0.06);
if(n==='step')tone(1200,0,0.03,'sine',0.03);}
var ov=$('ov'),card=$('card'),cardOpen=false,toastT=0,phase='title',curLock=null;
function showCard(kind,title,text,btns,stars){curLock=null;ov.className='';$('inrow').style.display='none';$('hintbox').style.display='none';$('err').textContent='';card.className=kind;$('ct').textContent=title;$('cb').textContent=text;var b=$('btns');b.textContent='';
$('stars').style.display=stars?'block':'none';if(stars)$('stars').textContent='★★★'.slice(0,stars)+'☆☆☆'.slice(0,3-stars);
btns.forEach(function(q){var e=document.createElement('button');e.className='btn'+(q[2]?' gold':'');e.appendChild(document.createTextNode(q[0]));e.onclick=function(){sfx('click');hideCard();if(q[1])q[1]();};b.appendChild(e);});
ov.style.display='flex';cardOpen=true;}
function hideCard(){ov.style.display='none';cardOpen=false;curLock=null;try{$('ans').blur();}catch(e){}}
function toast(s){var e=$('toast');e.textContent=s;e.style.opacity=1;toastT=2.8;}
function banner(s,ms){var e=$('banner');e.textContent=s;e.style.display='none';void e.offsetWidth;e.style.display='block';setTimeout(function(){e.style.display='none';},ms||1600);}
function confetti(n){var f=$('fx'),cs=['#f2b632','#ef6a5e','#4cb87a','#4c8fe6','#8f74dc','#ffffff'];for(var i=0;i<n;i++){var e=document.createElement('i');e.style.left=Math.random()*100+'%';e.style.background=cs[i%cs.length];e.style.animationDuration=(2.2+Math.random()*2.4)+'s';e.style.animationDelay=(Math.random()*0.9)+'s';f.appendChild(e);}setTimeout(function(){f.textContent='';},6000);}
var dlgLines=[],dlgI=0,dlgC=0,dlgDone=null,dlgT=0;
function say(lines,done){dlgLines=lines;dlgI=0;dlgC=0;dlgDone=done;$('dlg').style.display='flex';$('line').textContent='';}
$('say').onclick=function(){if(!dlgLines.length)return;var L=dlgLines[dlgI];if(dlgC<L.length){dlgC=L.length;$('line').textContent=L;return;}sfx('click');dlgI++;dlgC=0;$('line').textContent='';
if(dlgI>=dlgLines.length){dlgLines=[];$('dlg').style.display='none';if(dlgDone)dlgDone();}};
var haloT=ctex(64,64,function(g){var gr=g.createRadialGradient(32,32,2,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(0.4,'rgba(255,230,150,.5)');gr.addColorStop(1,'rgba(255,230,150,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);});
var CLUES=[
{topic:'체력 요소',text:'건강 체력의 요소\n· 심폐지구력: 오래달리기, 왕복오래달리기\n· 근력·근지구력: 팔굽혀펴기, 윗몸말아올리기\n· 유연성: 앉아윗몸앞으로굽히기\n· 순발력: 제자리멀리뛰기'},
{topic:'근육',text:'넙다리네갈래근\n허벅지 앞쪽에 있는 큰 근육입니다. 무릎을 펼 때 힘을 냅니다. 스쿼트를 하거나 점프할 때 가장 많이 쓰입니다.'},
{topic:'신체 활동',text:'청소년은 하루에 60분 이상, 숨이 조금 찰 정도의 신체 활동을 하는 것이 좋습니다. 한 번에 다 하지 않고 나눠서 해도 됩니다.'},
{topic:'준비 운동',text:'준비 운동을 하면 체온과 심박수가 천천히 올라가서 다칠 위험이 줄어듭니다. 운동이 끝난 뒤에는 정리 운동으로 몸을 천천히 식힙니다.'}];
(function(){var idx=OBJ.map(function(o,i){return i;});for(var i=idx.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=idx[i];idx[i]=idx[j];idx[j]=x;}CLUES.forEach(function(c,k){OBJ[idx[k]].clue=c;c.at=OBJ[idx[k]];});})();
var DOOR={id:'door',name:'문',v:new THREE.Vector3(-9.5,1.3,-8.8),stand:[-9.5,-7.3]};
DOOR.gem=new THREE.Mesh(new THREE.OctahedronGeometry(0.24),new THREE.MeshLambertMaterial({color:'#f2c14e',emissive:'#8a6a10'}));DOOR.gem.position.set(-9.5,3.3,-8.5);DOOR.gem.visible=false;scene.add(DOOR.gem);
DOOR.halo=new THREE.Sprite(new THREE.SpriteMaterial({map:haloT,color:'#ffe08a',transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));DOOR.halo.position.copy(DOOR.gem.position);DOOR.halo.visible=false;scene.add(DOOR.halo);
var spark=new THREE.Sprite(new THREE.SpriteMaterial({map:haloT,color:'#fff2b0',transparent:true,depthWrite:false,depthTest:false,blending:THREE.AdditiveBlending}));spark.visible=false;scene.add(spark);var sparkL=0;
var BX=10,BZ=-7.4,PARTS=[['가슴 근육(큰가슴근)','chest',0,1.95,0.25],['배 근육(배곧은근)','abs',0,1.5,0.22],['위팔 근육','arm',-0.56,1.85,0.1],['위팔 근육','arm',0.56,1.85,0.1],['넙다리네갈래근','thigh',-0.2,0.98,0.17],['넙다리네갈래근','thigh',0.2,0.98,0.17],['종아리 근육(장딴지근)','calf',-0.2,0.45,0.1],['종아리 근육(장딴지근)','calf',0.2,0.45,0.1]].map(function(q){return {name:q[0],key:q[1],v:new THREE.Vector3(BX+q[2],q[3],BZ+q[4])};});
var ring=new THREE.Mesh(new THREE.RingGeometry(0.28,0.4,28),new THREE.MeshBasicMaterial({color:'#ffe08a',transparent:true,opacity:0,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.y=0.03;scene.add(ring);var ringL=0;
var found=0,mine=0,locks=0,wrong=0,seen=0,started=false,done=false,clock=0,pend=null,focus=false,helping=false,doorOpen=false,flashes=[],looking=false,lookT=0,lastFind=0,gt=0,hintTick=0;
function hud(){for(var i=0;i<4;i++)$('g'+i).className='gem'+(i<found?' on':'');for(i=0;i<5;i++){$('l'+i).className='lk'+(i<locks?' on':'');$('l'+i).textContent=i<locks?'🔓':'🔒';}
var s=Math.floor(clock);$('ht').textContent=Math.floor(s/60)+':'+(s%60<10?'0':'')+s%60;$('hs').textContent='살펴본 곳 '+seen+'/'+OBJ.length;}
function see(o){if(!o.seen){o.seen=true;seen++;}}
function mark(o,who){var c=o.clue;if(c.found)return;c.found=true;found++;see(o);lastFind=gt;hud();sfx('clue');
if(who)toast(who+'가 '+o.name+'에서 쪽지를 찾았어요!');
if(found===4){DOOR.gem.visible=true;DOOR.halo.visible=true;setTimeout(function(){toast('쪽지 4장을 모두 모았어요. 문으로 가세요!');$('note').textContent='문을 눌러 자물쇠를 풀어 보세요';},2900);}}
function sendHelpers(){if(helping)return;helping=true;var rest=CLUES.filter(function(c){return !c.found;}),dec=OBJ.filter(function(o){return !o.clue&&!o.seen;});
rest.forEach(function(c,i){var n=npcs[i%npcs.length],d=dec[Math.floor(Math.random()*dec.length)];n.queue=(n.queue||[]).concat(d?[d,c.at]:[c.at]);});
npcs.forEach(function(n){if(n.queue&&n.queue.length&&!n.job)nextJob(n);});}
function nextJob(n){n.job=n.queue.shift()||null;if(n.job)n.target.set(n.job.stand[0]+0.6,0,n.job.stand[1]+0.4);}
function notebook(back){var s=CLUES.filter(function(c){return c.found;}).map(function(c){return '['+c.topic+' 쪽지]\n'+c.text;}).join('\n\n');
showCard('clue','모둠 수첩',s||'아직 찾은 쪽지가 없습니다.',[[typeof back==='function'?'문제로 돌아가기':'닫기',typeof back==='function'?back:null,1]]);}
function look(name,msg,busy){var e=$('look');e.style.display='flex';e.className=busy?'busy':'';$('lookn').textContent=name;$('lookm').textContent=msg;lookT=busy?99:2.4;}
function trigger(o){if(done)return;
if(o.id==='door'){if(found<4){showCard('info','잠긴 문','자물쇠가 다섯 개 달려 있습니다. 방 안에 숨겨진 쪽지 4장을 모두 모아야 문제를 읽을 수 있습니다. (지금 '+found+'/4)',[['알겠어요']]);return;}askLock();return;}
looking=true;sfx('look');look(o.name,'살펴보는 중…',true);
setTimeout(function(){looking=false;
if(o.clue&&o.clue.found){look(o.name,'쪽지를 찾았던 곳이에요. 더는 없어요.');return;}
if(o.clue){$('look').style.display='none';
if(mine>=2){showCard('info','쪽지가 보이는데…','여기에 쪽지가 있습니다! 하지만 나는 이미 2장을 열었습니다. 한 사람은 2장까지만 열 수 있어서, 이 쪽지는 모둠 친구가 열어야 합니다.',[['친구를 불러오기',sendHelpers,1]]);return;}
mine++;mark(o);showCard('clue',o.name+'에서 쪽지 발견!','['+o.clue.topic+']\n'+o.clue.text,[['수첩에 적기',function(){if(mine>=2&&found<4)toast('나는 2장을 다 열었어요. 쪽지가 있는 곳을 찾으면 친구를 부르세요');},1]]);return;}
see(o);hud();sfx('nope');look(o.name,o.msg+' 단서가 아니에요.');},900);}
var MA=100+Math.floor(Math.random()*900),MB=11+Math.floor(Math.random()*89),MS=String(MA*MB);
var GK=[['올림픽 깃발에 그려진 동그라미는 모두 몇 개일까요?',['5','다섯','다섯개','5개'],['올림픽을 다른 말로 "오륜"이라고도 합니다.','"오"는 숫자를 뜻합니다.','한 손의 손가락 수와 같습니다.']],
['축구 경기에서 한 팀은 몇 명이 경기장에 나올까요?',['11','11명','열한명'],['골키퍼 한 명을 포함한 숫자입니다.','10보다 크고 12보다 작습니다.','골키퍼 1명에 나머지 10명을 더해 보세요.']],
['무지개는 보통 몇 가지 색이라고 말할까요?',['7','7가지','일곱','일곱가지','7개'],['빨주노초파남보를 세어 보세요.','일주일의 날 수와 같습니다.','6보다 1 큽니다.']],
['한글을 만든 조선의 왕은 누구일까요?',['세종대왕','세종'],['만 원짜리 지폐에 그려진 분입니다.','이름이 "세"로 시작합니다.','"세종○왕"의 빈칸을 채워 보세요.']]];
var gk=GK[Math.floor(Math.random()*GK.length)];
var LOCKS=[
{kind:'체육',who:'me',q:'오래달리기를 꾸준히 하면 길러지는 체력 요소는 무엇일까요?',ans:['심폐지구력'],hints:['모둠 수첩에서 [체력 요소 쪽지]를 다시 읽어 보세요.','쪽지에서 "오래달리기" 바로 앞에 적힌 말입니다.','다섯 글자이고 "심"으로 시작해 "력"으로 끝납니다.']},
{kind:'수학',who:'me',q:MA+' × '+MB+' 의 값은 얼마일까요?',ans:[MS],hints:['답은 '+MS.length+'자리 수입니다. 종이에 세로셈으로 풀어 보세요.','앞의 두 자리는 '+MS.slice(0,2)+'입니다.','끝자리만 빼고 알려 드립니다: '+MS.slice(0,-1)+'□ 끝자리는 '+(MA%10)+' × '+(MB%10)+'의 일의 자리입니다.']},
{kind:'상식',who:'me',q:gk[0],ans:gk[1],hints:gk[2]},
{kind:'체육',who:'friend',q:'청소년에게 권하는 하루 신체 활동 시간은 얼마일까요?'},
{kind:'체육',who:'model',q:'스쿼트를 할 때 가장 많이 쓰는 근육을 인체 모형에서 직접 눌러 보세요.',hints:['모둠 수첩에서 [근육 쪽지]를 다시 읽어 보세요.','다리 쪽을 살펴보세요.','무릎 위, 허벅지 앞쪽입니다.']}];
var NTH=['첫째','둘째','셋째','넷째','다섯째'];
function normAns(s){return String(s).replace(/[\s,.]/g,'').toLowerCase();}
function nHints(L){return L.hints&&L.t0!==undefined?Math.min(L.hints.length,Math.floor((gt-L.t0)/60)):0;}
function drawHints(){var L=curLock;if(!L||!L.hints)return;var n=nHints(L),hb=$('hints');
if(L.shown!==n){if(n>0&&L.shown!==-1)sfx('clue');L.shown=n;hb.textContent='';for(var i=0;i<n;i++){var d=document.createElement('div');d.textContent='힌트 '+(i+1)+'. '+L.hints[i];hb.appendChild(d);}}
$('hintT').textContent=n>=L.hints.length?'힌트를 모두 열었습니다.':'다음 힌트까지 '+(60-Math.floor((gt-L.t0)%60))+'초';}
function unlockNext(msg){locks++;hud();sfx('unlock');toast(msg);if(locks<5)setTimeout(askLock,1300);}
function askLock(){var L=LOCKS[locks],title=NTH[locks]+' 자물쇠 · '+L.kind;if(L.t0===undefined)L.t0=gt;
if(L.who==='me'){showCard('lock',title+' · 내 차례',L.q,[['모둠 수첩 보기',function(){notebook(askLock);}],['나중에 풀기']]);
curLock=L;L.shown=-1;ov.className='top';$('inrow').style.display='flex';$('hintbox').style.display='block';$('ans').value='';$('ans').inputMode=L.kind==='수학'?'numeric':'text';drawHints();try{$('ans').focus();}catch(e){}}
else if(L.who==='friend'){var n=npcs[0];showCard('lock',title+' · '+NAMES[n.kind]+' 차례',L.q+'\n\n이 문제는 '+NAMES[n.kind]+'만 답을 쓸 수 있습니다. 실제 게임에서는 친구에게 수첩 내용을 말로 알려 줘야 합니다.',[['"60분 이상이야!" 하고 알려 주기',function(){unlockNext(NAMES[n.kind]+'가 60분이라고 썼어요. 정답!');},1]]);}
else showCard('lock',title+' · 모둠 전체',L.q,[['인체 모형으로 가기',function(){focus=true;L.shown=nHints(L);$('look').style.display='none';player.target.set(8.4,0,-5.4);npcs.forEach(function(n,i){n.job=null;n.queue=[];n.hold=true;n.target.set(6.6+i*0.9,0,-4.4);});$('note').textContent='인체 모형에서 알맞은 근육을 누르세요';},1]]);}
function submit(){var L=curLock;if(!L)return;var v=normAns($('ans').value);if(!v){$('err').textContent='답을 먼저 써 주세요.';return;}
if(L.ans.some(function(a){return normAns(a)===v;})){var m=NTH[locks]+' 자물쇠가 열렸어요!';hideCard();unlockNext(m);}
else{wrong++;sfx('wrong');card.className='lock';void card.offsetWidth;card.className='lock bad';$('err').textContent='틀렸습니다. 다시 생각해 보세요.';$('ans').value='';}}
$('ok').onclick=submit;$('ans').onkeydown=function(e){if(e.key==='Enter')submit();};$('ans').oninput=function(){$('err').textContent='';};
function flash(key,col){BM[key].forEach(function(m){flashes.push({m:m,c:m.material.color.clone(),t:0.7});m.material.color.set(col);});}
function pickPart(pt){if(pt.name==='넙다리네갈래근'){focus=false;locks=5;done=true;hud();sfx('unlock');BM.thigh.forEach(function(m){m.material.color.set('#ffd34d');m.material.emissive=new THREE.Color('#7a5a00');});
$('note').style.display='none';
setTimeout(function(){doorOpen=true;DOOR.gem.visible=false;DOOR.halo.visible=false;phase='done';banner('탈출 성공!',2400);confetti(90);sfx('win');
all.forEach(function(o,i){o.hold=true;o.job=null;o.queue=[];o.target.set(-9.5+((i%2)?0.55:-0.55),0,-7.0+i*0.55);});},700);
setTimeout(function(){var s=Math.floor(clock),st=wrong===0?3:wrong<=2?2:1;showCard('win','과학실 탈출!','걸린 시간 '+Math.floor(s/60)+'분 '+(s%60)+'초 · 틀린 횟수 '+wrong+'번 · 살펴본 곳 '+seen+'곳\n\n열쇠 조각 하나를 얻었습니다. 실제 게임에서는 여기서 이 방의 스포츠 게임이 열리고, 이기면 복도로 나갑니다.',[['확인',null,1]],st);},3600);}
else{wrong++;sfx('wrong');flash(pt.key,'#6f6494');toast('거기는 '+pt.name+'이에요. 다시 찾아보세요');}}
function scr(v){var q=v.clone().project(cam);return [(q.x+1)/2*window.innerWidth,(1-q.y)/2*window.innerHeight,q.z];}
function nearest(list,e,r){var best=null,bd=r;list.forEach(function(it){var s=scr(it.v);if(s[2]>1)return;var d=Math.hypot(s[0]-e.clientX,s[1]-e.clientY);if(d<bd){bd=d;best=it;}});return best;}
var mode=0,VN=['위','뒤','눈'];
$('vw').onclick=function(){sfx('click');mode=(mode+1)%3;$('vw').textContent='시점: '+VN[mode];};
$('nb').onclick=function(){sfx('click');var L=curLock;notebook(L?askLock:null);};
$('snd').onclick=function(){muted=!muted;$('snd').textContent=muted?'소리 끔':'소리 켬';sfx('click');};
$('fs').onclick=function(){try{var d=document,el=d.documentElement;if(d.fullscreenElement){d.exitFullscreen();}else{var p=el.requestFullscreen&&el.requestFullscreen();if(p&&p.catch)p.catch(function(){toast('이 화면에서는 전체 화면을 쓸 수 없어요');});else if(!el.requestFullscreen)toast('이 화면에서는 전체 화면을 쓸 수 없어요');}}catch(e){toast('이 화면에서는 전체 화면을 쓸 수 없어요');}};
$('go').onclick=function(){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}sfx('unlock');$('title').style.display='none';phase='intro';
say(['거기 너희들! 수업 끝났다고 어디 가려고?','너희는 지금 과학실에 갇혔다. 지금부터 마지막 수행평가를 시작한다!','이 방 어딘가에 쪽지 4장을 숨겨 두었다. 구석구석 뒤져서 찾아라.','쪽지를 다 모으면 문에 달린 자물쇠 5개를 풀 수 있다. 통과해야 집에 갈 수 있다. 하하하!'],function(){phase='play';started=true;teacher.target.set(5.6,0,-5.6);$('top').style.display='flex';$('note').style.display='block';$('note').textContent='방 안의 물건을 눌러서 하나씩 살펴보세요. 쪽지 4장이 숨어 있습니다';banner('과학실',1500);hud();});};
var ray=new THREE.Raycaster(),mp=new THREE.Vector2();
renderer.domElement.addEventListener('pointerdown',function(e){if(cardOpen||!started||looking)return;
if(focus){var pt=nearest(PARTS,e,48);if(pt){pickPart(pt);return;}}
if(lookT>0&&lookT<90){lookT=0;$('look').style.display='none';}
if(!done&&!focus){var it=nearest(OBJ.concat([DOOR]),e,58);if(it){sfx('step');pend=it;player.target.set(it.stand[0],0,it.stand[1]);ring.position.set(it.stand[0],0.03,it.stand[1]);ringL=0.7;return;}}
mp.x=(e.clientX/window.innerWidth)*2-1;mp.y=-(e.clientY/window.innerHeight)*2+1;
ray.setFromCamera(mp,cam);var hh=ray.intersectObject(floor);
if(hh.length){pend=null;var x=Math.max(-11.2,Math.min(10.9,hh[0].point.x)),z=Math.max(-7.9,Math.min(8.3,hh[0].point.z));player.target.set(x,0,z);ring.position.set(x,0.03,z);ringL=0.7;sfx('step');}});
'''
LOOP=r'''
var cp=new THREE.Vector3(0,11,17),cl=new THREE.Vector3(0,1,-2),tp=new THREE.Vector3(),tl=new THREE.Vector3(),t=0,last=performance.now();
cam.position.copy(cp);
function loop(now){var dt=Math.min(0.05,(now-last)/1000);last=now;t+=dt;
if(started&&!done){gt+=dt;hintTick+=dt;if(hintTick>0.25){hintTick=0;if(curLock)drawHints();
if(focus){var ML=LOCKS[4],mn=nHints(ML);if(mn!==ML.shown){ML.shown=mn;if(mn>0){toast('힌트 '+mn+'. '+ML.hints[mn-1]);sfx('clue');if(mn>=3)flash('thigh','#ffd34d');}}}
if(found<4&&gt-lastFind>90&&sparkL<=0){var rest=CLUES.filter(function(c){return !c.found;}),c0=rest[Math.floor(Math.random()*rest.length)];spark.position.copy(c0.at.v);spark.visible=true;sparkL=4;lastFind=gt-30;toast('어디선가 무언가 반짝였어요');sfx('clue');}}
clock+=dt;if(Math.floor(clock)!==Math.floor(clock-dt))hud();}
if(sparkL>0){sparkL-=dt;var ss=1.6+Math.sin(t*12)*0.7;spark.scale.set(ss,ss,1);if(sparkL<=0)spark.visible=false;}
if(lookT>0&&lookT<90){lookT-=dt;if(lookT<=0)$('look').style.display='none';}
if(toastT>0){toastT-=dt;if(toastT<=0)$('toast').style.opacity=0;}
if(dlgLines.length){var L=dlgLines[dlgI];if(dlgC<L.length){dlgT+=dt;if(dlgT>0.035){dlgT=0;dlgC++;$('line').textContent=L.slice(0,dlgC);if(dlgC%2===0)sfx('talk');}}}
if(DOOR.gem.visible){DOOR.gem.rotation.y=t*1.5;var gy=3.3+Math.sin(t*2.5)*0.12;DOOR.gem.position.y=gy;DOOR.halo.position.y=gy;var hs=1.3+Math.sin(t*4)*0.15;DOOR.halo.scale.set(hs,hs,1);}
if(ringL>0){ringL-=dt;var rs=1+(0.7-ringL)*1.2;ring.scale.set(rs,rs,rs);ring.material.opacity=Math.max(0,ringL/0.7)*0.9;}
for(var fi=flashes.length-1;fi>=0;fi--){var f=flashes[fi];f.t-=dt;if(f.t<=0){f.m.material.color.copy(f.c);flashes.splice(fi,1);}}
if(doorOpen)doorP.rotation.y+=(-1.95-doorP.rotation.y)*Math.min(1,dt*3);
npcs.forEach(function(o){var moving=step(o,dt,t,2.0);if(!moving){if(o.job){o.jt=(o.jt||0)+dt;if(o.jt>1.0){o.jt=0;if(o.job.clue&&!o.job.clue.found)mark(o.job,NAMES[o.kind]);else see(o.job);nextJob(o);o.wait=1.5;hud();}}
else if(!o.hold&&started){o.wait-=dt;if(o.wait<0){o.wait=1.5+Math.random()*3;o.target.set((Math.random()*2-1)*9.5,0,-4.5+Math.random()*12);}}}});
step(teacher,dt,t,2.0);
if(!step(player,dt,t,3.4)&&pend){var q=pend;pend=null;trigger(q);}
var p=player.pos,fx=Math.sin(player.face),fz=Math.cos(player.face),tall=window.innerWidth<window.innerHeight;
if(phase==='title'){tp.set(Math.sin(t*0.16)*12,tall?13:9.5,(tall?19:15)+Math.cos(t*0.16)*2);tl.set(0,1.2,-2);}
else if(phase==='intro'){tp.set(1.4,2.1,tall?-1.6:-3.4);tl.set(-1,1.75,-7.3);}
else if(phase==='done'){tp.set(-5.4,tall?6:4.2,tall?-1.4:-3.2);tl.set(-9.5,1.1,-8.4);}
else if(focus){tp.set(tall?9:8.3,2.2,tall?-1.4:-3.2);tl.set(BX,1.4,BZ);}
else if(mode===0){tp.set(p.x*0.86,tall?12:9.5,p.z*0.86+(tall?11:9.5));tl.set(p.x*0.86,0.5,p.z*0.86-0.6);}
else if(mode===1){tp.set(p.x-fx*4,2.7,p.z-fz*4);tl.set(p.x+fx*2,1.0,p.z+fz*2);}
else{tp.set(p.x+fx*0.3,1.15,p.z+fz*0.3);tl.set(p.x+fx*5,1.0,p.z+fz*5);}
player.g.visible=!(phase==='play'&&mode===2&&!focus);
var k=Math.min(1,dt*(mode===2&&phase==='play'?10:3.5));cp.lerp(tp,k);cl.lerp(tl,k);cam.position.copy(cp);cam.lookAt(cl);
renderer.render(scene,cam);requestAnimationFrame(loop);}
requestAnimationFrame(loop);
'''
A2=A.replace('(function(){','function boot(){',1)
script=A2+HELP+ROOM2+TOON+CHARS+GAME+STEP+LOOP+'''}
var booted=false;function go(){if(booted)return;booted=true;document.body.style.visibility='visible';boot();}
try{var txt=document.documentElement.textContent;Promise.all([document.fonts.load('400 40px Jua',txt),document.fonts.load('400 16px Jua','0123456789 ×·:/!?')]).then(go,go);}catch(e){go();}
setTimeout(go,7000);
'''
html=HEAD+script+'</script>\n</body>\n</html>\n'
html=html.replace('노을이 드는 3D 과학실에서 동물 캐릭터를 움직여 단서 네 개를 찾고, 체력 요소와 근육에 관한 자물쇠 문제 세 개를 풀어 문을 연다.','노을이 드는 넓은 3D 과학실에서 동물 캐릭터를 움직여 물건 스물여섯 곳을 하나씩 살펴보며 숨겨진 쪽지 네 장을 찾고, 체육·수학·상식 주관식 자물쇠 다섯 개를 풀어 문을 연다. 1분마다 힌트가 열린다.')
open('index.html','w',encoding='utf-8').write(html)
open('chk.js','w',encoding='utf-8').write(script)
print(len(script), html.count('OBJ.length'))
