import os,re
here=os.getcwd()
os.chdir('/home/claude/room2')
ns={}
exec(open('build3.py',encoding='utf-8').read(),ns)
os.chdir(here)
G=lambda k:ns[k]
HEAD,PRE,GAME,LOOP,A2,HELP,TOON,CHARS,STEP,BOARD,POST,WIN,DOORT,CHEST=[G(k) for k in ['HEAD','PRE','GAME','LOOP','A2','HELP','TOON','CHARS','STEP','BOARD','POST','WIN','DOORT','CHEST']]
def rep(s,a,b,n=1):
    assert s.count(a)==n,(s.count(a),a[:60]); return s.replace(a,b)
DOORT2=DOORT
PRE2=rep(PRE,"sc.left=-20;sc.right=20;sc.top=18;sc.bottom=-18;sc.near=1;sc.far=60","sc.left=-42;sc.right=42;sc.top=30;sc.bottom=-30;sc.near=1;sc.far=95")
ROOM3=PRE2+r'''
var room=new THREE.Group();scene.add(room);
var woodT=ctex(256,256,function(g,w,h){var cs=['#c9985a','#c29052','#cfa166','#bb8a4c'];for(var r=0;r<8;r++)for(var k=-1;k<3;k++){g.fillStyle=cs[(r*3+k+7)%4];g.fillRect(k*128+r*37%128,r*32,128,32);}g.strokeStyle='rgba(60,35,10,.25)';g.lineWidth=2;for(r=0;r<=8;r++){g.beginPath();g.moveTo(0,r*32);g.lineTo(w,r*32);g.stroke();}},[14,9]);
var concT=ctex(128,128,function(g,w,h){g.fillStyle='#8b8f9a';g.fillRect(0,0,w,h);for(var i=0;i<260;i++){g.fillStyle='rgba('+(Math.random()<0.5?'255,255,255':'0,0,0')+',.06)';g.fillRect(Math.random()*w,Math.random()*h,3,3);}g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=2;g.strokeRect(0,0,w,h);},[4,6]);
var tileT=ctex(128,128,function(g,w,h){g.fillStyle='#cfe6ea';g.fillRect(0,0,w,h);g.fillStyle='#b5d6dc';g.fillRect(0,0,64,64);g.fillRect(64,64,64,64);g.strokeStyle='#ffffff';g.lineWidth=4;g.strokeRect(0,0,64,64);g.strokeRect(64,64,64,64);g.strokeRect(64,0,64,64);g.strokeRect(0,64,64,64);},[5,8]);
function slab(w,d,x,z,t){var m=new THREE.Mesh(box(w,0.4,d),TXM(t));m.position.set(x,-0.2,z);m.receiveShadow=true;room.add(m);return m;}
slab(40.5,26.5,0,0,woodT);slab(11.2,18.2,25.6,-4,concT);slab(9.2,16.2,-24.6,-5,tileT);
var floor=new THREE.Mesh(new THREE.PlaneGeometry(90,60),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));floor.rotation.x=-Math.PI/2;floor.position.y=0.001;room.add(floor);
function wall(w,h,d,x,z,rp){tbox(room,w,h,d,wallT(rp||Math.max(1,(w+d)/3.2)),x,h/2,z);add(room,box(w+0.14,0.24,d+0.14),'#e0b040',x,h+0.12,z);}
wall(40.5,4.2,0.5,0,-13.25);
wall(0.5,2.8,7.8,20.25,-9.1);wall(0.5,2.8,15.8,20.25,5.1);wall(0.5,2.8,7.8,-20.25,-9.1);wall(0.5,2.8,15.8,-20.25,5.1);
wall(11.2,2.8,0.5,25.9,-13.25);wall(0.5,2.8,18.5,31.25,-4);
wall(9.2,2.8,0.5,-24.9,-13.25);wall(0.5,2.8,16.5,-29.25,-5);
[[20.25,-4],[-20.25,-4]].forEach(function(q){add(room,box(0.6,0.3,2.6),'#e0b040',q[0],2.65,q[1]);});
function sign(text,x,z,ry){pic(room,1.5,0.42,ctex(360,100,function(g,w,h){g.fillStyle='#fbf3e2';rr(g,4,4,w-8,h-8,18);g.fill();g.strokeStyle='#2f2745';g.lineWidth=8;g.stroke();g.fillStyle='#2f2745';g.font='54px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText(text,w/2,54);}),x,2.2,z,ry);}
sign('용구 창고',19.96,-6.6,-Math.PI/2);sign('화장실',-19.96,-6.6,Math.PI/2);
function fl(w,d,x,z,c){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({color:c||'#ffffff',transparent:true,opacity:0.8,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,0.012,z);room.add(m);return m;}
fl(32,0.14,0,-6);fl(32,0.14,0,11.5);fl(0.14,17.5,-16,2.75);fl(0.14,17.5,16,2.75);fl(0.14,17.5,0,2.75);
function ringF(r,x,z,a0,a1){var m=new THREE.Mesh(new THREE.RingGeometry(r,r+0.14,40,1,a0||0,a1||Math.PI*2),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.8,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,0.012,z);room.add(m);}
ringF(2,0,2.75);ringF(5.2,-16,2.75,-Math.PI/2,Math.PI);ringF(5.2,16,2.75,Math.PI/2,Math.PI);
fl(4.6,0.12,-13.7,0.6);fl(4.6,0.12,-13.7,4.9);fl(0.12,4.3,-11.4,2.75);fl(4.6,0.12,13.7,0.6);fl(4.6,0.12,13.7,4.9);fl(0.12,4.3,11.4,2.75);
var OBJ=[];function obj(id,name,x,y,z,sx,sz,msg){OBJ.push({id:id,name:name,v:new THREE.Vector3(x,y,z),stand:[sx,sz],msg:msg,zone:x>20?1:x<-20?2:0});}
function at(x,z,ry){var g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;room.add(g);return g;}
function sh(m){m.castShadow=true;return m;}
var G0;
/* 무대 */
sh(add(room,box(14,0.8,3.4),'#8a5733',0,0.4,-11.3));add(room,box(14.1,0.1,3.5),'#a8703f',0,0.82,-11.3);[-5.5,5.5].forEach(function(x){add(room,box(1.2,0.27,0.8),'#6f4526',x,0.13,-9.3);add(room,box(1.2,0.54,0.4),'#6f4526',x,0.27,-9.5);});
[-6.2,-5.2,5.2,6.2].forEach(function(x,i){add(room,box(0.9,3.3,0.2),i%2?'#c0392b':'#d9534f',x,2.5,-12.9);});add(room,box(14,0.7,0.3),'#c0392b',0,3.85,-12.8);
pic(room,9,2.6,ctex(512,160,function(g,w,h){g.fillStyle='#3f3463';g.fillRect(0,0,w,h);g.fillStyle='#f2c14e';g.font='64px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText('마지막 수행평가',w/2,60);g.fillStyle='#fbf3e2';g.font='34px '+FONT;g.fillText('통과해야 집에 갈 수 있다',w/2,120);}),0,2.3,-12.96);
obj('stage','무대 커튼',-5.7,2.2,-12.6,-5.7,-8.6,'커튼 뒤를 들춰 봤지만 벽뿐이에요.');
G0=at(4,-10.6);sh(add(G0,box(0.9,1.1,0.6),'#6f4526',0,1.37,0));add(G0,box(1.0,0.08,0.7),'#a8703f',0,1.95,0);add(G0,cyl(0.02,0.3),'#2f2745',0,2.12,0);add(G0,S,'#2f2745',0,2.3,0,0.06,0.06,0.06);
obj('podium','단상',4,1.9,-10.6,4,-8.6,'마이크에 대고 "아, 아" 해 봤어요. 꺼져 있어요.');
/* 뒷벽 */
'''+BOARD+r'''
add(room,box(3.5,2.0,0.14),'#a8703f',-11.6,1.62,-12.95);pic(room,3.3,1.76,boardT,-11.6,1.62,-12.87);add(room,box(3.5,0.1,0.3),'#a8703f',-11.6,0.62,-12.87);
obj('board','작전판',-11.6,1.5,-12.8,-11.6,-11.3,'지난 경기 작전이 지워지다 말았어요.');
G0=at(-8.4,-12.2);sh(add(G0,box(1.5,1.2,0.6),'#2f2745',0,0.6,0));add(G0,box(1.4,0.08,0.3),'#fbf3e2',0,0.78,0.42);add(G0,box(1.5,0.1,0.34),'#2f2745',0,0.72,0.42);add(G0,box(0.7,0.1,0.4),'#6f4526',0,0.45,1.0);add(G0,box(0.6,0.45,0.08),'#6f4526',0,0.22,1.0);
obj('piano','피아노',-8.4,1.0,-12.0,-8.4,-10.4,'건반을 눌러 봤어요. 도— 소리만 나요.');
'''+POST+r'''
pic(room,1.36,1.7,p1,14.8,1.62,-12.98);obj('p1','체력 요소 포스터',14.8,1.6,-12.9,14.8,-11.4,'포스터 뒤를 들춰 봤지만 벽뿐이에요.');
pic(room,0.9,0.9,ctex(160,160,function(g,w){g.fillStyle='#fbf3e2';g.beginPath();g.arc(80,80,72,0,7);g.fill();g.strokeStyle='#2f2745';g.lineWidth=10;g.stroke();g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(80,80);g.lineTo(104,112);g.stroke();g.lineWidth=5;g.beginPath();g.moveTo(80,80);g.lineTo(36,104);g.stroke();for(var i=0;i<12;i++){var a=i*Math.PI/6;g.fillStyle='#2f2745';g.beginPath();g.arc(80+Math.sin(a)*58,80-Math.cos(a)*58,4,0,7);g.fill();}}),8.8,3.2,-12.98);
obj('clock','벽시계',8.8,3.2,-12.9,8.8,-11.2,'5시 10분. 배가 고파요.');
add(room,box(3.2,2.2,0.6),'#7a4a2b',11.6,1.1,-12.7);
pic(room,3.0,2.0,ctex(512,340,function(g,w,h){g.fillStyle='#5b371c';g.fillRect(0,0,w,h);for(var r=0;r<3;r++){g.fillStyle='#3d2412';g.fillRect(0,r*112+100,w,12);for(var k=0;k<4;k++){var x=62+k*128,y=r*112+100;g.fillStyle=['#f2c14e','#d9dde6','#d08a4a'][(r+k)%3];g.fillRect(x-14,y-12,28,12);g.fillRect(x-4,y-34,8,22);g.beginPath();g.moveTo(x-24,y-76);g.lineTo(x+24,y-76);g.lineTo(x+14,y-34);g.lineTo(x-14,y-34);g.closePath();g.fill();g.strokeStyle='#2f2745';g.lineWidth=3;g.stroke();}}}),11.6,1.1,-12.39);
obj('shelf','트로피 진열장',11.6,1.3,-12.4,11.6,-11.0,'"제3회 학급 피구 대회 준우승". 먼지가 뽀얗게 앉았어요.');
add(room,box(0.75,0.55,0.2),'#ffffff',17.4,1.7,-12.9);add(room,box(0.34,0.1,0.04),'#4cb87a',17.4,1.7,-12.78);add(room,box(0.1,0.34,0.04),'#4cb87a',17.4,1.7,-12.78);
obj('aid','구급상자',17.4,1.7,-12.8,17.4,-11.4,'얼음 주머니와 압박 붕대가 들어 있어요.');
'''+DOORT+r'''
pic(room,1.5,2.2,null,-15,1.15,-12.985).material=new THREE.MeshBasicMaterial({color:'#fff0b8'});
var doorP=new THREE.Group();doorP.position.set(-15.8,0,-12.93);room.add(doorP);
var doorM=new THREE.Mesh(box(1.6,2.3,0.12),TXM(doorT));doorM.position.set(0.8,1.15,0);doorM.castShadow=true;doorP.add(doorM);
add(doorP,S,'#e0b040',1.42,1.1,0.1,0.07,0.07,0.07);
add(room,box(1.9,0.16,0.2),'#e0b040',-15,2.38,-12.91);add(room,box(0.14,2.4,0.2),'#e0b040',-15.88,1.2,-12.91);add(room,box(0.14,2.4,0.2),'#e0b040',-14.12,1.2,-12.91);
pic(room,1.2,0.36,ctex(320,96,function(g,w,h){g.fillStyle='#fbf3e2';rr(g,4,4,w-8,h-8,18);g.fill();g.strokeStyle='#2f2745';g.lineWidth=8;g.stroke();g.fillStyle='#2f2745';g.font='56px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText('나가는 문',w/2,52);}),-15,2.66,-12.98);
/* 농구 골대 */
function hoop(sg){var x=sg*19.9;add(room,box(0.12,1.3,1.9),'#fbf3e2',x-sg*0.1,2.0,2.75);add(room,box(0.07,0.46,0.66),'#ef6a5e',x-sg*0.18,1.75,2.75);var rim=new THREE.Mesh(new THREE.TorusGeometry(0.34,0.035,8,24),M('#f08a3c'));rim.rotation.x=Math.PI/2;rim.position.set(x-sg*0.56,1.52,2.75);room.add(rim);
var net=new THREE.Mesh(new THREE.CylinderGeometry(0.33,0.2,0.42,12,1,true),new THREE.MeshBasicMaterial({color:'#ffffff',wireframe:true}));net.position.set(x-sg*0.56,1.3,2.75);room.add(net);}
hoop(1);hoop(-1);
obj('hoopR','오른쪽 농구 골대',19.3,1.6,2.75,17.6,2.75,'그물을 흔들어 봤지만 아무것도 안 떨어져요.');
obj('hoopL','왼쪽 농구 골대',-19.3,1.6,2.75,-17.6,2.75,'골대 뒤 벽까지 더듬어 봤어요. 아무것도 없어요.');
'''+WIN+r'''
pic(room,2.7,1.7,winT,-19.96,1.72,9,Math.PI/2,true);add(room,box(0.16,0.1,2.9),'#fbf3e2',-19.92,0.83,9);
obj('win0','창문',-19.9,1.7,9,-18.4,9,'창문은 잠겨 있어요. 운동장 골대만 덩그러니 서 있어요.');
/* 강당 바닥 */
G0=at(-6,11.7);add(G0,box(2.8,0.12,1.1),'#8a5733',0,0.9,0);[[-1.2,-0.4],[1.2,-0.4],[-1.2,0.4],[1.2,0.4]].forEach(function(q){add(G0,box(0.12,0.86,0.12),'#6f4526',q[0],0.43,q[1]);});add(G0,box(1.1,0.5,0.1),'#2f2745',-0.4,1.22,0);add(G0,box(0.44,0.4,0.03),'#ef6a5e',-0.66,1.22,-0.06);add(G0,box(0.44,0.4,0.03),'#4c8fe6',-0.14,1.22,-0.06);add(G0,box(0.5,0.04,0.36),'#fbf3e2',0.8,0.98,0);
obj('desk','기록석',-6,1.1,11.7,-6,10.2,'넘기는 점수판과 호루라기, 기록지가 있어요.');
G0=at(-13,-2.5);[[2.0,'#8a5733'],[1.8,'#fbf3e2'],[1.6,'#8a5733'],[1.4,'#fbf3e2']].forEach(function(q,i){sh(add(G0,box(1.0+(3-i)*0.14,0.3,q[0]),q[1],0,0.15+i*0.3,0));});sh(add(G0,box(0.9,0.16,1.5),'#ef6a5e',0,1.28,0));add(G0,box(1.6,0.1,0.9),'#4c8fe6',0,0.05,-1.7);
obj('t0','뜀틀',-13,1.2,-2.5,-11.4,-2.5,'한 단씩 들어 봤지만 속이 텅 비었어요.');
G0=at(-8,7);sh(add(G0,box(3.4,0.14,0.3),'#c99a62',0,0.62,0));add(G0,box(0.14,0.6,0.5),'#6f7488',-1.4,0.3,0);add(G0,box(0.14,0.6,0.5),'#6f7488',1.4,0.3,0);
obj('t1','평균대',-8,0.8,7,-8,8.4,'밑을 들여다봤지만 먼지뿐이에요.');
G0=at(14,-8.6);['#4c8fe6','#4cb87a','#4c8fe6','#ef6a5e'].forEach(function(c,i){sh(add(G0,box(2.2,0.2,1.5),c,(i%2)*0.08,0.1+i*0.2,0));});
obj('t2','매트 더미',14,0.8,-8.6,14,-6.9,'매트 사이사이를 들춰 봤지만 아무것도 없어요.');
G0=at(-17.4,11.4);add(G0,box(0.14,1.5,0.14),'#6f7488',-0.6,0.75,0);add(G0,box(0.14,1.5,0.14),'#6f7488',0.6,0.75,0);add(G0,box(1.4,0.1,0.1),'#6f7488',0,1.45,0);
['#ef6a5e','#f2b632','#4cb87a','#4c8fe6'].forEach(function(c,i){var h=new THREE.Mesh(new THREE.TorusGeometry(0.55,0.035,8,28),M(c));h.position.set(-0.45+i*0.3,0.92,0);h.rotation.y=Math.PI/2;G0.add(h);});
obj('t3','훌라후프 걸이',-17.4,1.0,11.4,-15.8,11.2,'후프를 하나씩 돌려 봤지만 그냥 동그라미예요.');
G0=at(8,7.5);add(G0,cyl(0.05,1.6),'#6f7488',-2.6,0.8,0);add(G0,cyl(0.05,1.6),'#6f7488',2.6,0.8,0);add(G0,cyl(0.3,0.08),'#55477f',-2.6,0.04,0);add(G0,cyl(0.3,0.08),'#55477f',2.6,0.04,0);
var bn=new THREE.Mesh(new THREE.PlaneGeometry(5.2,0.6,26,3),new THREE.MeshBasicMaterial({color:'#ffffff',wireframe:true,side:THREE.DoubleSide}));bn.position.set(0,1.25,0);G0.add(bn);add(G0,box(5.2,0.06,0.04),'#fbf3e2',0,1.56,0);
obj('t4','배드민턴 네트',8,1.2,7.5,8,9.1,'그물코 사이로 반대편만 보여요.');
[[3.4,-1.2],[4.1,-0.7],[3.9,-1.5],[4.6,-1.1]].forEach(function(q,i){var c=new THREE.Mesh(new THREE.ConeGeometry(0.2,0.5,16),M(i%2?'#f08a3c':'#ef6a5e'));c.position.set(q[0],0.27,q[1]);c.castShadow=true;room.add(c);add(room,box(0.46,0.04,0.46),'#f08a3c',q[0],0.02,q[1]);});
obj('t5','고깔 더미',4,0.5,-1.1,4,0.6,'고깔을 하나씩 뒤집어 봤지만 텅 비었어요.');
sh(add(room,S,'#8f74dc',16.5,0.6,10.8,0.6,0.6,0.6));obj('globe','짐볼',16.5,0.8,10.8,15.2,9.8,'굴려 봤더니 통통 튀기만 해요.');
[-2,0,2].forEach(function(dx,i){var x=-4+dx;add(room,box(0.06,0.8,0.06),'#6f7488',x,0.4,-3.3);add(room,box(0.06,0.8,0.06),'#6f7488',x,0.4,-2.5);add(room,box(0.06,0.1,0.86),i%2?'#2f2745':'#fbf3e2',x,0.8,-2.9);add(room,box(0.5,0.05,0.06),'#6f7488',x+0.2,0.03,-3.3);add(room,box(0.5,0.05,0.06),'#6f7488',x+0.2,0.03,-2.5);});
obj('boxes','허들',-4,0.7,-2.9,-4,-1.4,'넘어 봤어요. 아무 일도 없었어요.');
G0=at(-19.4,-10);add(G0,box(0.7,1.3,0.7),'#f3eee6',0,0.65,0);var jug=new THREE.Mesh(cyl(0.26,0.6),new THREE.MeshLambertMaterial({color:'#7fd0ff',transparent:true,opacity:0.6}));jug.position.set(0,1.6,0);G0.add(jug);add(G0,box(0.08,0.1,0.12),'#ef6a5e',0.38,1.0,-0.12);add(G0,box(0.08,0.1,0.12),'#4c8fe6',0.38,1.0,0.12);
obj('sink','정수기',-19.4,1.2,-10,-18,-10,'물이 꼴꼴꼴. 컵 받침에는 아무것도 없어요.');
G0=at(19.3,9.5);sh(add(G0,box(0.7,0.12,4.4),'#c99a62',0,0.5,0));[-1.8,0,1.8].forEach(function(z){add(G0,box(0.6,0.5,0.12),'#6f7488',0,0.25,z);});add(G0,box(0.3,0.26,0.6),'#4c8fe6',0,0.69,-1.2);add(G0,cyl(0.09,0.3),'#4cb87a',0,0.71,0.8);
obj('bench','선수 벤치',19.3,0.8,9.5,17.8,9.5,'누가 두고 간 수건과 물병이 있어요.');
add(room,cyl(0.36,0.7),'#8d93a8',-18.9,0.35,5.6);add(room,cyl(0.39,0.06),'#6f7488',-18.9,0.72,5.6);
obj('trash','쓰레기통',-18.9,0.8,5.6,-17.6,5.6,'빈 이온 음료 병만 가득해요.');
/* 용구 창고 */
var BM={};
G0=at(25.6,-12.4);add(G0,box(2.6,0.08,0.7),'#6f7488',0,0.55,0);add(G0,box(2.6,0.08,0.7),'#6f7488',0,1.25,0);[[-1.25,-0.3],[1.25,-0.3],[-1.25,0.3],[1.25,0.3]].forEach(function(q){add(G0,box(0.08,1.6,0.08),'#55477f',q[0],0.8,q[1]);});
function ballT(bg,draw){return ctex(128,64,function(g,w,h){g.fillStyle=bg;g.fillRect(0,0,w,h);draw(g,w,h);});}
function ball(key,x,y,r,t,sx){var m=new THREE.Mesh(S,TXM(t));m.position.set(25.6+x,y,-12.35);m.scale.set(r*(sx||1),r,r);m.castShadow=true;room.add(m);BM[key]=[m];return m;}
ball('bb',-0.8,1.59,0.3,ballT('#e8782e',function(g,w,h){g.strokeStyle='#2f2745';g.lineWidth=3;g.beginPath();g.moveTo(0,h/2);g.lineTo(w,h/2);g.moveTo(w/4,0);g.lineTo(w/4,h);g.moveTo(w*3/4,0);g.lineTo(w*3/4,h);g.stroke();}));
ball('sc',0,1.57,0.28,ballT('#ffffff',function(g,w,h){g.fillStyle='#2f2745';for(var i=0;i<8;i++)for(var j=0;j<3;j++){g.beginPath();g.arc(i*16+(j%2?8:0)+4,10+j*22,5.5,0,7);g.fill();}}));
ball('vb',0.8,1.56,0.27,ballT('#fbf3e2',function(g,w,h){g.fillStyle='#f2b632';g.fillRect(0,8,w,14);g.fillStyle='#4c8fe6';g.fillRect(0,40,w,14);}));
ball('rg',-0.8,0.86,0.22,ballT('#a8703f',function(g,w,h){g.fillStyle='#fbf3e2';g.fillRect(0,h/2-3,w,6);}),1.5);
ball('tn',0,0.76,0.13,ballT('#cfe94a',function(g,w,h){g.strokeStyle='#ffffff';g.lineWidth=4;g.beginPath();g.moveTo(0,16);g.bezierCurveTo(40,40,88,24,w,48);g.stroke();}));
ball('dg',0.8,0.86,0.26,ballT('#ff9fb2',function(g,w,h){g.fillStyle='#ffffff';g.fillRect(0,h/2-5,w,10);}));
obj('body','공 보관대',25.6,1.3,-12.4,25.6,-10.6,'공들이 가지런히 놓여 있어요.');
pic(room,1.36,1.7,p2,22.2,1.5,-12.98);obj('p2','운동의 순서 포스터',22.2,1.5,-12.9,22.2,-11.3,'테이프 자국만 남아 있어요.');
G0=at(29.2,-12.2);add(G0,cyl(0.4,0.9),'#4f8f88',0,0.45,0);[[-0.15,0.1,0.2],[0.12,-0.1,-0.15],[0.05,0.2,0.1]].forEach(function(q,i){var r=add(G0,cyl(0.03,0.9),'#fbf3e2',q[0],1.2,q[1]);r.rotation.z=q[2];var hd=add(G0,S,['#ef6a5e','#4c8fe6','#f2b632'][i],q[0]-q[2]*0.9,1.8,q[1],0.16,0.22,0.03);});
obj('rackets','배드민턴 라켓 통',29.2,1.3,-12.2,29.2,-10.6,'라켓 줄이 하나 끊어져 있어요.');
G0=at(21.3,-11.6);[-0.3,0.3].forEach(function(x){var l=add(G0,box(0.08,2.6,0.08),'#c99a62',x,1.25,0);l.rotation.x=-0.25;});[0.4,0.9,1.4,1.9].forEach(function(y){add(G0,box(0.6,0.06,0.06),'#c99a62',0,y,-0.3+ (2.5-y)*0.25*0.5);});
obj('ladder','사다리',21.3,1.3,-11.8,22.4,-10.2,'올라가 봤더니 천장에 거미줄만 있어요.');
G0=at(23.2,-7.4);sh(add(G0,box(1.6,0.7,1.1),'#4c8fe6',0,0.55,0));[[-0.7,-0.45],[0.7,-0.45],[-0.7,0.45],[0.7,0.45]].forEach(function(q){add(G0,cyl(0.1,0.1),'#2f2745',q[0],0.1,q[1]).rotation.x=Math.PI/2;});[['#e8782e',-0.4,0.1],['#ffffff',0.1,-0.15],['#ff9fb2',0.45,0.2],['#f2b632',-0.05,0.3]].forEach(function(q){add(G0,S,q[0],q[1],1.0,q[2],0.26,0.26,0.26);});
obj('cart','공 수레',23.2,1.0,-7.4,23.2,-5.8,'공을 다 꺼내 봤어요. 다시 담느라 힘들었어요.');
add(room,box(0.7,2.3,4.2),'#6f7488',30.7,1.15,-6.5);[0.5,1.15,1.8].forEach(function(y){add(room,box(0.74,0.06,4.2),'#55477f',30.7,y,-6.5);});[[-8,0.75,'#c99a62'],[-7,0.75,'#b98850'],[-5.6,0.75,'#d4a970'],[-7.6,1.42,'#d4a970'],[-6,1.42,'#c99a62'],[-5,1.42,'#b98850'],[-6.8,2.05,'#c99a62']].forEach(function(q){add(room,box(0.56,0.44,0.8),q[2],30.62,q[1],q[0]);});
obj('store','물품 선반',30.4,1.3,-6.5,28.9,-6.5,'상자마다 열어 봤어요. 조끼, 호루라기, 초시계뿐이에요.');
add(room,box(0.1,0.1,1.8),'#8a5733',30.92,1.7,-1.2);['#ef6a5e','#f2b632','#4cb87a','#4c8fe6','#8f74dc'].forEach(function(c,i){add(room,box(0.05,0.9,0.05),c,30.86,1.22,-1.8+i*0.3);add(room,box(0.07,0.2,0.07),'#2f2745',30.86,0.7,-1.8+i*0.3);});
obj('plant','줄넘기 걸이',30.8,1.3,-1.2,29.3,-1.2,'줄넘기가 엉켜 있어요. 풀다가 포기했어요.');
G0=at(30.5,2.6);add(G0,box(0.8,0.1,1.8),'#6f7488',0,0.45,0);add(G0,box(0.8,0.1,1.8),'#6f7488',0,0.95,0);add(G0,box(0.1,1.0,0.1),'#55477f',0,0.5,-0.85);add(G0,box(0.1,1.0,0.1),'#55477f',0,0.5,0.85);
[[0.6,'#ef6a5e'],[1.05,'#4c8fe6']].forEach(function(q){[-0.6,0,0.6].forEach(function(z){add(G0,box(0.36,0.08,0.14),'#2f2745',0,q[0]+0.12,z);add(G0,S,q[1],-0.18,q[0]+0.12,z,0.1,0.1,0.1);add(G0,S,q[1],0.18,q[0]+0.12,z,0.1,0.1,0.1);});});
obj('fish','아령 선반',30.5,1.0,2.6,29.0,2.6,'하나 들어 봤다가 조용히 내려놨어요.');
'''+CHEST+r'''chest.position.set(22.4,0,2.6);chest.rotation.y=0.5;room.add(chest);obj('chest','용구 상자',22.4,0.9,2.6,23.6,1.6,'뚜껑을 열어 보니 바람 빠진 공 하나뿐이에요.');
G0=at(26.6,0.4);add(G0,box(0.06,1.2,0.06),'#6f7488',-0.4,0.6,0);add(G0,box(0.06,1.2,0.06),'#6f7488',0.4,0.6,0);add(G0,box(0.9,0.06,0.5),'#6f7488',0,0.03,0);sh(add(G0,box(1.2,0.7,0.08),'#2f2745',0,1.5,0));add(G0,box(0.5,0.56,0.03),'#ef6a5e',-0.29,1.5,0.05);add(G0,box(0.5,0.56,0.03),'#4c8fe6',0.29,1.5,0.05);
obj('flip','넘기는 점수판',26.6,1.4,0.4,26.6,2.0,'3 대 2에서 멈춰 있어요. 누가 이겼을까요?');
/* 화장실 */
[-27.6,-25.4,-23.2].forEach(function(x,i){add(room,box(0.08,2.1,2.2),'#7fb3bd',x-1.05,1.05,-11.9);if(i===2)add(room,box(0.08,2.1,2.2),'#7fb3bd',x+1.05,1.05,-11.9);var d=add(room,box(1.4,1.8,0.07),'#9ccbd4',x-0.3,1.05,-10.82);if(i===1){d.rotation.y=0.9;d.position.set(x-0.62,1.05,-10.4);}add(room,S,'#e0b040',x+0.25,1.0,-10.76,0.05,0.05,0.05);
add(room,box(0.5,0.42,0.6),'#ffffff',x,0.21,-12.3);add(room,box(0.5,0.6,0.2),'#ffffff',x,0.7,-12.7);
obj('wc'+i,['첫째','둘째','셋째'][i]+' 칸',x,1.1,-11.2,x,-9.4,['"사용 중"이라고 적혀 있는데 아무도 없어요.','휴지가 다 떨어졌어요. 큰일이에요.','벽에 낙서가 있어요. "체육 쌤 무서워"'][i]);});
[-7.2,-5.4].forEach(function(z){add(room,box(0.6,0.16,1.0),'#ffffff',-28.6,0.9,z);add(room,box(0.3,0.9,0.3),'#ffffff',-28.75,0.45,z);add(room,cyl(0.03,0.2),'#8d93a8',-28.85,1.08,z);});
var mir=new THREE.Mesh(new THREE.PlaneGeometry(3.2,1.0),new THREE.MeshBasicMaterial({color:'#bfe6f2'}));mir.position.set(-28.98,1.8,-6.3);mir.rotation.y=Math.PI/2;room.add(mir);add(room,box(0.06,1.1,3.3),'#fbf3e2',-29.0,1.8,-6.3);
obj('basin','세면대',-28.6,1.2,-6.3,-27.2,-6.3,'비누가 미끄덩. 물만 튀었어요.');
add(room,box(0.08,1.9,0.9),'#fbf3e2',-28.95,1.15,-1.2);var m2=new THREE.Mesh(new THREE.PlaneGeometry(0.76,1.76),new THREE.MeshBasicMaterial({color:'#cdeef7'}));m2.position.set(-28.9,1.15,-1.2);m2.rotation.y=Math.PI/2;room.add(m2);
obj('mirror','전신 거울',-28.9,1.3,-1.2,-27.4,-1.2,'거울 속의 내가 "빨리 찾아" 하는 것 같아요.');
add(room,box(0.3,0.4,0.5),'#f3eee6',-20.6,1.4,-9.6);add(room,box(0.1,0.06,0.3),'#8d93a8',-20.75,1.18,-9.6);
obj('dryer','손 건조기',-20.6,1.4,-9.6,-22,-9.6,'위이잉— 따뜻한 바람만 나와요.');
G0=at(-21.4,0.8);add(G0,cyl(0.3,0.5),'#f2b632',0,0.25,0);var mop=add(G0,cyl(0.03,1.7),'#c99a62',0.1,0.95,0);mop.rotation.z=-0.18;add(G0,box(0.5,0.1,0.14),'#8d93a8',0.5,0.05,0.3);
obj('mop','청소 도구',-21.4,0.9,0.8,-22.8,0.2,'대걸레가 아직 축축해요. 얼른 내려놨어요.');
add(room,cyl(0.3,0.6),'#8d93a8',-28.3,0.3,1.8);obj('bin','휴지통',-28.3,0.6,1.8,-27.0,1.4,'들여다보지 않는 게 좋겠어요.');
var DR={1:[[19,-4],[21.4,-4]],2:[[-19,-4],[-21.4,-4]]};
function area(x){return x>20.25?1:x<-20.25?2:0;}
function goTo(o,x,z){var a=area(o.pos.x),b=area(x),p=[];if(a!==b){if(a)p.push(DR[a][1],DR[a][0]);if(b)p.push(DR[b][0],DR[b][1]);}p.push([x,z]);var q=p.shift();o.path=p;o.target.set(q[0],0,q[1]);}
function walk(o,dt,t,sp){var m=step(o,dt,t,sp);if(!m&&o.path&&o.path.length){var q=o.path.shift();o.target.set(q[0],0,q[1]);return true;}return m;}
function clampPt(x,z){if(x>20.25)return [Math.max(21,Math.min(30.2,x)),Math.max(-12.2,Math.min(4.4,z))];if(x<-20.25)return [Math.max(-28.4,Math.min(-21,x)),Math.max(-12.2,Math.min(2.4,z))];return [Math.max(-19.3,Math.min(19.3,x)),Math.max(-12,Math.min(12.4,z))];}
'''
g=GAME
a=g.index("var CLUES=[");b=g.index("(function(){var idx=OBJ.map")
g=g[:a]+r'''var CLUES=[
{topic:'농구 규칙',text:'농구의 반칙\n· 트래블링: 공을 들고 세 걸음 이상 걷는 것\n· 더블 드리블: 드리블을 멈췄다가 다시 드리블하는 것\n농구는 한 팀 5명이 경기합니다.'},
{topic:'축구 규칙',text:'축구에서는 골키퍼를 뺀 선수가 손이나 팔로 공을 건드리면 핸드볼 반칙입니다. 골키퍼도 자기 팀 벌칙 구역 안에서만 손을 쓸 수 있습니다.'},
{topic:'배구 규칙',text:'배구는 한 팀 6명이 경기합니다. 공을 3번 안에 상대 코트로 넘겨야 하고, 한 사람이 두 번 연속으로 칠 수 없습니다.'},
{topic:'배드민턴 규칙',text:'배드민턴은 21점을 먼저 얻으면 한 게임을 이깁니다. 셔틀콕이 선 위에 떨어지면 코트 안에 떨어진 것으로 봅니다.'}];
'''+g[b:]
a=g.index("var BX=10,BZ=-7.4,PARTS=[");b=g.index("var ring=new THREE.Mesh")
g=g[:a]+"var BX=10,BZ=-7.4,PARTS=[['농구공','bb',-0.66,1.59],['축구공','sc',0,1.57],['배구공','vb',0.66,1.56],['럭비공','rg',-0.66,0.86],['테니스공','tn',0,0.76],['피구공','dg',0.66,0.86]].map(function(q){return {name:q[0],key:q[1],v:new THREE.Vector3(BX+q[2],q[3],BZ+0.05)};});\n"+g[b:]
g=rep(g,"['축구 경기에서 한 팀은 몇 명이 경기장에 나올까요?',['11','11명','열한명'],['골키퍼 한 명을 포함한 숫자입니다.','10보다 크고 12보다 작습니다.','골키퍼 1명에 나머지 10명을 더해 보세요.']]","['1분은 몇 초일까요?',['60','60초','육십','육십초'],['시계의 초침이 한 바퀴 도는 시간입니다.','50보다 크고 70보다 작습니다.','6에 0을 하나 붙여 보세요.']]")
g=rep(g,"{kind:'체육',who:'me',q:'오래달리기를 꾸준히 하면 길러지는 체력 요소는 무엇일까요?',ans:['심폐지구력'],hints:['모둠 수첩에서 [체력 요소 쪽지]를 다시 읽어 보세요.','쪽지에서 \"오래달리기\" 바로 앞에 적힌 말입니다.','다섯 글자이고 \"심\"으로 시작해 \"력\"으로 끝납니다.']}","{kind:'체육',who:'me',q:'농구에서 공을 들고 세 걸음 이상 걸으면 무슨 반칙일까요?',ans:['트래블링','트레블링','트래블링반칙','트레블링반칙','워킹'],hints:['모둠 수첩에서 [농구 규칙 쪽지]를 다시 읽어 보세요.','쪽지의 첫 번째 반칙 이름입니다.','네 글자이고 \"트\"로 시작해 \"링\"으로 끝납니다.']}")
g=rep(g,"q:'청소년에게 권하는 하루 신체 활동 시간은 얼마일까요?'","q:'배구에서 한 팀은 공을 몇 번 안에 상대 코트로 넘겨야 할까요?'")
g=rep(g,"q:'스쿼트를 할 때 가장 많이 쓰는 근육을 인체 모형에서 직접 눌러 보세요.',hints:['모둠 수첩에서 [근육 쪽지]를 다시 읽어 보세요.','다리 쪽을 살펴보세요.','무릎 위, 허벅지 앞쪽입니다.']","q:'골키퍼가 아닌 선수가 손으로 건드리면 반칙이 되는 공을 공 보관대에서 직접 눌러 보세요.',hints:['모둠 수첩에서 [축구 규칙 쪽지]를 다시 읽어 보세요.','보관대 위 칸을 살펴보세요.','흰 바탕에 검은 점이 있는 공입니다.']")
g=rep(g,"""[['"60분 이상이야!" 하고 알려 주기',function(){unlockNext(NAMES[n.kind]+'가 60분이라고 썼어요. 정답!');},1]]""","""[['"3번 안이야!" 하고 알려 주기',function(){unlockNext(NAMES[n.kind]+'가 3번이라고 썼어요. 정답!');},1]]""")
g=rep(g,"[['인체 모형으로 가기',","[['공 보관대로 가기',")
g=rep(g,"$('note').textContent='인체 모형에서 알맞은 근육을 누르세요';","$('note').textContent='공 보관대에서 알맞은 공을 누르세요';")
g=rep(g,"if(pt.name==='넙다리네갈래근'){","if(pt.name==='축구공'){")
g=rep(g,"BM.thigh.forEach(","BM.sc.forEach(")
g=rep(g,"showCard('win','과학실 탈출!',","showCard('win','체육관 탈출!',")
g=rep(g,"열쇠 조각 하나를 얻었습니다. 실제 게임에서는 여기서 이 방의 스포츠 게임이 열리고, 이기면 복도로 나갑니다.","두 번째 열쇠 조각을 얻었습니다. 실제 게임에서는 이제 복도로 나가 다음 방을 찾습니다.")
g=rep(g,"toast('거기는 '+pt.name+'이에요. 다시 찾아보세요');","toast('그건 '+pt.name+'이에요. 다시 찾아보세요');")
g=rep(g,"say(['거기 너희들! 수업 끝났다고 어디 가려고?','너희는 지금 과학실에 갇혔다. 지금부터 마지막 수행평가를 시작한다!','이 방 어딘가에 쪽지 4장을 숨겨 두었다. 구석구석 뒤져서 찾아라.','쪽지를 다 모으면 문에 달린 자물쇠 5개를 풀 수 있다. 통과해야 집에 갈 수 있다. 하하하!']","say(['오호, 피구를 이기고 여기까지 들어왔군. 제법인데?','하지만 체육관은 내 구역이다. 문은 이미 잠갔다!','이번 수행평가 주제는 경기 규칙이다. 쪽지 4장을 구석구석 숨겨 두었다.','쪽지를 다 모아서 자물쇠 5개를 풀어라. 규칙을 모르면 못 나간다. 하하하!']")
g=rep(g,"banner('과학실',1500)","banner('체육관',1500)")
L=rep(LOOP,"flash('thigh','#ffd34d')","flash('sc','#ffd34d')")
L=rep(L,"tl.set(BX,1.4,BZ);","tl.set(BX,1.2,BZ);")

import re as _re
def tgt(code):
    return _re.sub(r"(\b\w+)\.target\.set\((.*?),0,(.*?)\);",lambda m:"goTo(%s,%s,%s);"%(m.group(1),m.group(2),m.group(3)),code)
g=rep(g,"(function(){var idx=OBJ.map(function(o,i){return i;});for(var i=idx.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=idx[i];idx[i]=idx[j];idx[j]=x;}CLUES.forEach(function(c,k){OBJ[idx[k]].clue=c;c.at=OBJ[idx[k]];});})();","(function(){function pick(z){var a=OBJ.filter(function(o){return o.zone===z&&!o.clue&&o.id!=='body';});return a[Math.floor(Math.random()*a.length)];}var ord=[0,1,2,0].sort(function(){return Math.random()-0.5;});CLUES.forEach(function(c,k){var o=pick(ord[k]);o.clue=c;c.at=o;});})();")
g=rep(g,"var DOOR={id:'door',name:'문',v:new THREE.Vector3(-9.5,1.3,-8.8),stand:[-9.5,-7.3]};","var DOOR={id:'door',name:'나가는 문',v:new THREE.Vector3(-15,1.3,-12.85),stand:[-15,-11.3]};")
g=rep(g,"DOOR.gem.position.set(-9.5,3.3,-8.5)","DOOR.gem.position.set(-15,3.3,-12.5)")
g=rep(g,"var BX=10,BZ=-7.4,","var BX=25.6,BZ=-12.4,")
g=rep(g,"['농구공','bb',-0.66,1.59],['축구공','sc',0,1.57],['배구공','vb',0.66,1.56],['럭비공','rg',-0.66,0.86],['테니스공','tn',0,0.76],['피구공','dg',0.66,0.86]","['농구공','bb',-0.8,1.59],['축구공','sc',0,1.57],['배구공','vb',0.8,1.56],['럭비공','rg',-0.8,0.86],['테니스공','tn',0,0.76],['피구공','dg',0.8,0.86]")
g=rep(g,"player.target.set(8.4,0,-5.4);","player.target.set(BX,0,BZ+2.2);")
g=rep(g,"n.target.set(6.6+i*0.9,0,-4.4);","n.target.set(BX-1.6+i*1.4,0,BZ+3.6);")
g=rep(g,"o.target.set(-9.5+((i%2)?0.55:-0.55),0,-7.0+i*0.55);","o.target.set(-15+((i%2)?0.55:-0.55),0,-11.0+i*0.55);")
g=rep(g,"teacher.target.set(5.6,0,-5.6);","teacher.target.set(8.5,0,-8);")
g=rep(g,"var x=Math.max(-11.2,Math.min(10.9,hh[0].point.x)),z=Math.max(-7.9,Math.min(8.3,hh[0].point.z));","var cq=clampPt(hh[0].point.x,hh[0].point.z),x=cq[0],z=cq[1];")
g=rep(g,"쪽지를 다 모아서 자물쇠 5개를 풀어라.","강당, 용구 창고, 화장실까지 다 뒤져야 할 거다. 쪽지를 다 모아서 자물쇠 5개를 풀어라.")
g=rep(g,"방 안에 숨겨진 쪽지 4장을 모두 모아야","강당과 용구 창고, 화장실에 숨겨진 쪽지 4장을 모두 모아야")
g=rep(g,"방 안의 물건을 눌러서 하나씩 살펴보세요. 쪽지 4장이 숨어 있습니다","강당, 용구 창고, 화장실의 물건을 눌러서 살펴보세요. 쪽지 4장이 숨어 있습니다")
g=rep(g,"[['공 보관대로 가기',","[['용구 창고의 공 보관대로 가기',")
g=tgt(g)
L=rep(L,"o.target.set((Math.random()*2-1)*9.5,0,-4.5+Math.random()*12);","o.target.set((Math.random()*2-1)*17,0,-8+Math.random()*19);")
L=rep(L,"var moving=step(o,dt,t,2.0);","var moving=walk(o,dt,t,3.0);")
L=rep(L,"step(teacher,dt,t,2.0);","walk(teacher,dt,t,2.0);")
L=rep(L,"if(!step(player,dt,t,3.4)&&pend)","if(!walk(player,dt,t,4.8)&&pend)")
L=rep(L,"tp.set(Math.sin(t*0.16)*12,tall?13:9.5,(tall?19:15)+Math.cos(t*0.16)*2);tl.set(0,1.2,-2);","tp.set(Math.sin(t*0.16)*22,tall?26:17,(tall?36:27)+Math.cos(t*0.16)*3);tl.set(0,1.2,-2);")
L=rep(L,"tp.set(1.4,2.1,tall?-1.6:-3.4);tl.set(-1,1.75,-7.3);","tp.set(2.6,2.1,tall?-2.4:-4.2);tl.set(0,1.75,-8.2);")
L=rep(L,"tp.set(-5.4,tall?6:4.2,tall?-1.4:-3.2);tl.set(-9.5,1.1,-8.4);","tp.set(-10.9,tall?6:4.2,tall?-5.4:-7.2);tl.set(-15,1.1,-12.4);")
L=rep(L,"tp.set(tall?9:8.3,2.2,tall?-1.4:-3.2);tl.set(BX,1.2,BZ);","tp.set(BX,2.3,BZ+(tall?6.4:4.8));tl.set(BX,1.2,BZ);")
L=rep(L,"tp.set(p.x*0.86,tall?12:9.5,p.z*0.86+(tall?11:9.5));tl.set(p.x*0.86,0.5,p.z*0.86-0.6);","tp.set(p.x,tall?15:11.5,p.z+(tall?13:10.5));tl.set(p.x,0.5,p.z-0.8);")
L=rep(L,"spark.position.copy(c0.at.v);spark.visible=true;sparkL=4;","spark.position.copy(c0.at.v);spark.visible=true;sparkL=4;arrT=1.2;arrTo=c0.at;")
L=rep(L,"gt-lastFind>90&&sparkL<=0","gt-lastFind>60&&sparkL<=0")
L=rep(L,"if(sparkL>0){sparkL-=dt;","if(arrT>0){arrT-=dt;var ap=player.pos,ax=arrTo.v.x,az=arrTo.v.z,a1=area(ap.x),a2=area(ax);if(a1!==a2){var dq=a1?DR[a1][0]:DR[a2][0];ax=dq[0];az=dq[1];}var afx=Math.sin(player.face),afz=Math.cos(player.face),fp=mode===2&&!focus;arrow.position.set(ap.x+(fp?afx*2.4:0),(fp?1.5:3.0)+Math.sin(t*14)*0.08,ap.z+(fp?afz*2.4:0));arrow.rotation.y=Math.atan2(ax-ap.x,az-ap.z);arrow.visible=true;if(arrT<=0)arrow.visible=false;}\nif(sparkL>0){sparkL-=dt;")
L=rep(L,"var cp=new THREE.Vector3(0,11,17)","var arrT=0,arrTo=null,arrow=new THREE.Group();(function(){var mt=new THREE.MeshBasicMaterial({color:'#ffd34d',depthTest:false,transparent:true}),mo=new THREE.MeshBasicMaterial({color:'#2f2745',depthTest:false,transparent:true});var h=new THREE.Mesh(new THREE.ConeGeometry(0.34,0.6,4),mt);h.rotation.x=Math.PI/2;h.position.z=0.55;h.renderOrder=8;var b=new THREE.Mesh(new THREE.BoxGeometry(0.24,0.24,0.7),mt);b.position.z=-0.05;b.renderOrder=8;var ho=new THREE.Mesh(new THREE.ConeGeometry(0.44,0.76,4),mo);ho.rotation.x=Math.PI/2;ho.position.z=0.57;ho.renderOrder=7;var bo=new THREE.Mesh(new THREE.BoxGeometry(0.36,0.36,0.8),mo);bo.position.z=-0.07;bo.renderOrder=7;arrow.add(ho,bo,h,b);arrow.visible=false;scene.add(arrow);})();\nvar cp=new THREE.Vector3(0,11,17)")
L=tgt(L)
CHARS=rep(CHARS,"makeChar('r',-1,-7.3,2,0)","makeChar('r',0,-8.2,2,0)")

HUMAN=r"""teacher.g.scale.set(1,1,1);
function humanT(){var g=new THREE.Group(),SK='#dba577',RD='#c0392b',NV='#27335e',BK='#1f1a2b',eyes=[],legs=[],armsP=[],i,e;
[-1,1].forEach(function(sg){var L=new THREE.Group();L.position.set(sg*0.13,1.14,0);g.add(L);tadd(L,S,NV,0,-0.3,0,0.125,0.34,0.13);tadd(L,S,NV,0,-0.76,0,0.1,0.32,0.105);tadd(L,box(0.02,0.9,0.06),'#ffffff',sg*0.118,-0.5,0,1,1,1,true);tadd(L,S,'#ffffff',0,-1.08,0.07,0.1,0.065,0.19);legs.push(L);});
tadd(g,S,NV,0,1.14,0,0.26,0.16,0.17);
tadd(g,S,RD,0,1.48,0,0.29,0.36,0.19);tadd(g,S,RD,0,1.72,0,0.37,0.17,0.2);
tadd(g,box(0.03,0.62,0.02),'#ffffff',0,1.5,0.185,1,1,1,true);tadd(g,box(0.5,0.07,0.36),'#ffffff',0,1.2,0,1,1,1,true);
tadd(g,S,RD,0,1.9,0,0.12,0.06,0.11);
[-1,1].forEach(function(sg){var A=new THREE.Group();A.position.set(sg*0.4,1.76,0);A.rotation.z=sg*0.1;g.add(A);tadd(A,S,RD,0,-0.2,0,0.1,0.26,0.1);tadd(A,S,RD,0,-0.56,0,0.085,0.25,0.085);tadd(A,box(0.02,0.7,0.05),'#ffffff',sg*0.092,-0.36,0,1,1,1,true);tadd(A,S,SK,0,-0.84,0,0.075,0.085,0.075);armsP.push(A);});
tadd(g,cyl(0.07,0.12),SK,0,1.96,0);
var ln=new THREE.Mesh(new THREE.TorusGeometry(0.15,0.012,6,24),TM('#f2b632'));ln.rotation.x=1.15;ln.position.set(0,1.83,0.07);g.add(ln);
tadd(g,box(0.09,0.05,0.04),'#d9dde6',0,1.67,0.21);tadd(g,cyl(0.03,0.04),'#d9dde6',0.03,1.67,0.21).rotation.x=Math.PI/2;
var hd=new THREE.Group();hd.position.y=2.0;g.add(hd);var hi=new THREE.Group();hd.add(hi);
tadd(hi,S,SK,0,0.13,0,0.155,0.185,0.165);tadd(hi,box(0.23,0.11,0.2),SK,0,0.0,0.03);
tadd(hi,S,BK,0,0.235,-0.045,0.165,0.115,0.165);
[-1,1].forEach(function(sg){tadd(hi,S,SK,sg*0.16,0.12,0,0.028,0.045,0.03,true);
e=tadd(hi,box(0.052,0.02,0.012),BK,sg*0.062,0.15,0.156,1,1,1,true);e.userData.sy=1;eyes.push(e);
e=tadd(hi,box(0.1,0.034,0.022),BK,sg*0.064,0.192,0.158,1,1,1,true);e.rotation.z=sg*0.5;
e=tadd(hi,box(0.034,0.016,0.012),'#5a2a22',sg*0.054,0.012,0.135,1,1,1,true);e.rotation.z=-sg*0.7;
e=tadd(hi,box(0.012,0.05,0.012),'#b98058',sg*0.018,0.215,0.158,1,1,1,true);});
tadd(hi,S,'#c98f62',0,0.095,0.168,0.027,0.04,0.03,true);
tadd(hi,box(0.085,0.016,0.012),'#5a2a22',0,0.028,0.137,1,1,1,true);
tadd(hi,S,'#b98058',0,-0.01,0.09,0.12,0.07,0.07,true).visible=false;
g.userData={feet:[],arms:[[],[]],head:hi,eyes:eyes,ears:[],bl:2,legs:legs,armsP:armsP};return g;}
teacher.g.remove(teacher.model);teacher.model=humanT();teacher.g.add(teacher.model);"""
CHARS=rep(CHARS,"teacher.g.scale.set(1.45,1.45,1.45);",HUMAN)
g=rep(g,"tag(teacher,'체육 선생님','#ef6a5e');","tag(teacher,'체육 선생님','#ef6a5e');teacher.g.children[teacher.g.children.length-1].position.y=2.7;")
L=rep(L,"walk(teacher,dt,t,2.0);","walk(teacher,dt,t,2.4);(function(){var u=teacher.model.userData,sw=Math.sin((teacher.wp||0)*0.55)*(teacher.amp||0);u.legs[0].rotation.x=sw*0.55;u.legs[1].rotation.x=-sw*0.55;u.armsP[0].rotation.x=-sw*0.45;u.armsP[1].rotation.x=sw*0.45;teacher.model.rotation.z=0;})();")
L=rep(L,"tp.set(2.6,2.1,tall?-2.4:-4.2);tl.set(0,1.75,-8.2);","tp.set(2.2,1.9,tall?-2.6:-4.6);tl.set(0,1.75,-8.2);")
HEAD=rep(HEAD,'<div id="face"><i></i><i></i><u></u><s></s><em></em></div>','<div id="face"><svg viewBox="0 0 86 86" aria-hidden="true"><rect width="86" height="86" fill="#55477f"/><path d="M8 86c2-16 14-22 35-22s33 6 35 22z" fill="#c0392b" stroke="#2f2745" stroke-width="3"/><path d="M43 64v22" stroke="#fff" stroke-width="3"/><path d="M30 64q13 12 26 0" fill="none" stroke="#f2b632" stroke-width="3"/><rect x="38" y="72" width="10" height="6" rx="2" fill="#d9dde6" stroke="#2f2745" stroke-width="1.5"/><rect x="36" y="52" width="14" height="14" fill="#dba577" stroke="#2f2745" stroke-width="3"/><path d="M23 30c0-13 9-20 20-20s20 7 20 20v10c0 8-3 13-7 16h-26c-4-3-7-8-7-16z" fill="#dba577" stroke="#2f2745" stroke-width="3"/><path d="M22 30c-1-14 9-22 21-22s22 8 21 22c-3-7-7-10-21-10s-18 3-21 10z" fill="#1f1a2b"/><ellipse cx="21.5" cy="37" rx="3" ry="5" fill="#dba577" stroke="#2f2745" stroke-width="2"/><ellipse cx="64.500" cy="37" rx="3" ry="5" fill="#dba577" stroke="#2f2745" stroke-width="2"/><path d="M27 28l13 6M59 28l-13 6" stroke="#1f1a2b" stroke-width="5" stroke-linecap="round"/><path d="M41.500 27v5M44.500 27v5" stroke="#b98058" stroke-width="1.5"/><rect x="29" y="35.500" width="9" height="3" rx="1" fill="#1f1a2b"/><rect x="48" y="35.500" width="9" height="3" rx="1" fill="#1f1a2b"/><path d="M43 37v7h-3" fill="none" stroke="#b98058" stroke-width="2"/><path d="M34 52q9-6 18 0" fill="none" stroke="#5a2a22" stroke-width="3" stroke-linecap="round"/></svg></div>')
HEAD=rep(HEAD,"#face i{","#face{overflow:hidden}#face svg{position:absolute;inset:0;width:100%;height:100%;border-radius:50%}#face::before,#face::after{display:none}\n#face i{")
H=HEAD.replace('<title>과학실 탈출 체험판</title>','<title>체육관 탈출 체험판</title>').replace('<span id="room">과학실</span>','<span id="room">체육관</span>').replace('마지막 수행평가 · 과학실 체험판','마지막 수행평가 · 체육관 체험판')
H=re.sub(r'(<meta name="claude:se[^>]*content=")[^"]*"',lambda m:m.group(1)+'체육 지식 방탈출 게임의 두 번째 방 체험판. 넓은 강당과 용구 창고, 화장실로 이루어진 3D 체육관을 걸어 다니며 물건 마흔 곳을 살펴보고 숨겨진 쪽지 네 장을 찾고, 경기 규칙·수학·상식 자물쇠 다섯 개를 풀어 문을 연다. 마지막 자물쇠는 공 보관대에서 알맞은 공을 고른다."',H)
import re
script=A2+HELP+ROOM3+TOON+CHARS+g+STEP+L+'''}
var booted=false;function go(){if(booted)return;booted=true;document.body.style.visibility='visible';boot();}
try{var txt=document.documentElement.textContent;Promise.all([document.fonts.load('400 40px Jua',txt),document.fonts.load('400 16px Jua','0123456789 ×·:/!?')]).then(go,go);}catch(e){go();}
setTimeout(go,7000);
'''
html=H+script+'</script>\n</body>\n</html>\n'
open('index.html','w',encoding='utf-8').write(html)
open('chk.js','w',encoding='utf-8').write(script)
print(len(html))
for k in ['과학실','인체','근육','thigh','실험']:
    print(k,[html[m.start()-40:m.start()+40].replace('\n',' ') for m in re.finditer(k,html)][:6])
