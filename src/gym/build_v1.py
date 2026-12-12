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
ROOM3=PRE+r'''
var room=new THREE.Group();scene.add(room);
var woodT=ctex(256,256,function(g,w,h){var cs=['#c9985a','#c29052','#cfa166','#bb8a4c'];for(var r=0;r<8;r++)for(var k=-1;k<3;k++){g.fillStyle=cs[(r*3+k+7)%4];g.fillRect(k*128+r*37%128,r*32,128,32);}g.strokeStyle='rgba(60,35,10,.25)';g.lineWidth=2;for(r=0;r<=8;r++){g.beginPath();g.moveTo(0,r*32);g.lineTo(w,r*32);g.stroke();}},[9,6.75]);
var floor=new THREE.Mesh(box(24,0.4,18),TXM(woodT));floor.position.set(0,-0.2,0);floor.receiveShadow=true;room.add(floor);
tbox(room,24,2.8,0.5,wallT(7.5),0,1.4,-9.2);tbox(room,0.5,2.8,18,wallT(6),-12.2,1.4,0);tbox(room,0.5,2.8,18,wallT(6),12.2,1.4,0);
add(room,box(24.9,0.3,0.7),'#e0b040',0,2.95,-9.2);add(room,box(0.7,0.3,18),'#e0b040',-12.2,2.95,0);add(room,box(0.7,0.3,18),'#e0b040',12.2,2.95,0);
add(room,box(24,0.22,0.12),'#3f3463',0,0.11,-8.92);add(room,box(0.12,0.22,18),'#3f3463',-11.92,0.11,0);add(room,box(0.12,0.22,18),'#3f3463',11.92,0.11,0);
function fl(w,d,x,z,c){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({color:c||'#ffffff',transparent:true,opacity:0.8,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,0.012,z);room.add(m);return m;}
fl(17,0.12,0,-5.2);fl(17,0.12,0,5.6);fl(0.12,10.8,-8.5,0.2);fl(0.12,10.8,8.5,0.2);fl(0.12,10.8,0,0.2);
var cc=new THREE.Mesh(new THREE.RingGeometry(1.5,1.62,40),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.8,depthWrite:false}));cc.rotation.x=-Math.PI/2;cc.position.set(0,0.012,0.2);room.add(cc);
var OBJ=[];function obj(id,name,x,y,z,sx,sz,msg){OBJ.push({id:id,name:name,v:new THREE.Vector3(x,y,z),stand:[sx,sz],msg:msg});}
'''+BOARD+r'''
add(room,box(5.5,2.0,0.14),'#a8703f',-1,1.62,-8.9);pic(room,5.2,1.72,boardT,-1,1.62,-8.82);add(room,box(5.5,0.1,0.3),'#a8703f',-1,0.66,-8.82);
add(room,box(0.28,0.07,0.1),'#ffffff',-2.6,0.74,-8.78);add(room,box(0.22,0.07,0.1),'#ffe37d',-2.1,0.74,-8.78);add(room,box(0.5,0.12,0.16),'#6c5a9a',0.6,0.77,-8.78);
obj('board','작전판',-1,1.5,-8.8,-1,-7.5,'지난 경기 작전이 지워지다 말았어요.');
'''+POST+r'''
pic(room,1.36,1.7,p1,-5.6,1.62,-8.94);obj('p1','체력 요소 포스터',-5.6,1.6,-8.9,-5.6,-7.6,'포스터 뒤를 들춰 봤지만 벽뿐이에요.');
pic(room,1.36,1.7,p2,6.6,1.62,-8.94);obj('p2','운동의 순서 포스터',6.6,1.6,-8.9,6.6,-7.6,'테이프 자국만 남아 있어요.');
add(room,box(0.12,1.3,1.9),'#fbf3e2',11.86,2.0,-5.4);add(room,box(0.06,0.5,0.7),'#ef6a5e',11.78,1.75,-5.4);add(room,box(0.07,0.42,0.6),'#fbf3e2',11.76,1.75,-5.4);
var rim=new THREE.Mesh(new THREE.TorusGeometry(0.34,0.035,8,24),M('#f08a3c'));rim.rotation.x=Math.PI/2;rim.position.set(11.4,1.52,-5.4);room.add(rim);
var net=new THREE.Mesh(new THREE.CylinderGeometry(0.33,0.2,0.42,12,1,true),new THREE.MeshBasicMaterial({color:'#ffffff',wireframe:true}));net.position.set(11.4,1.3,-5.4);room.add(net);
obj('hoop','농구 골대',11.4,1.6,-5.4,10.2,-5.4,'그물을 흔들어 봤지만 아무것도 안 떨어져요.');
add(room,box(2.8,0.12,1.3),'#8a5733',3.4,0.9,-6.9);[[-1.2,-0.5],[1.2,-0.5],[-1.2,0.5],[1.2,0.5]].forEach(function(q){add(room,box(0.12,0.86,0.12),'#6f4526',3.4+q[0],0.43,-6.9+q[1]);});
add(room,box(1.1,0.5,0.1),'#2f2745',3.0,1.22,-6.9);add(room,box(0.44,0.4,0.03),'#ef6a5e',2.74,1.22,-6.84);add(room,box(0.44,0.4,0.03),'#4c8fe6',3.26,1.22,-6.84);add(room,S,'#ef6a5e',4.2,1.02,-6.8,0.07,0.05,0.1);add(room,box(0.5,0.04,0.36),'#fbf3e2',4.2,0.98,-7.15);
obj('desk','기록석',3.4,1.1,-6.9,3.4,-5.7,'넘기는 점수판과 호루라기, 기록지가 있어요.');
pic(room,0.8,0.8,ctex(160,160,function(g,w){g.fillStyle='#fbf3e2';g.beginPath();g.arc(80,80,72,0,7);g.fill();g.strokeStyle='#2f2745';g.lineWidth=10;g.stroke();g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(80,80);g.lineTo(104,112);g.stroke();g.lineWidth=5;g.beginPath();g.moveTo(80,80);g.lineTo(36,104);g.stroke();for(var i=0;i<12;i++){var a=i*Math.PI/6;g.fillStyle='#2f2745';g.beginPath();g.arc(80+Math.sin(a)*58,80-Math.cos(a)*58,4,0,7);g.fill();}}),3.4,2.3,-8.93);
obj('clock','벽시계',3.4,2.3,-8.9,1.7,-7.8,'5시 10분. 배가 고파요.');
add(room,box(0.75,0.55,0.2),'#ffffff',8.3,1.7,-8.86);add(room,box(0.34,0.1,0.04),'#4cb87a',8.3,1.7,-8.74);add(room,box(0.1,0.34,0.04),'#4cb87a',8.3,1.7,-8.74);
obj('aid','구급상자',8.3,1.7,-8.8,8.3,-7.6,'얼음 주머니와 압박 붕대가 들어 있어요.');
'''+WIN+r'''
[-5,0,5].forEach(function(z,i){pic(room,2.7,1.7,winT,-11.94,1.72,z,Math.PI/2,true);add(room,box(0.16,0.1,2.9),'#fbf3e2',-11.9,0.83,z);
var pm=new THREE.Mesh(new THREE.PlaneGeometry(3.6,2.5),new THREE.MeshBasicMaterial({color:'#ffcf8a',transparent:true,opacity:0.2,depthWrite:false}));pm.rotation.x=-Math.PI/2;pm.rotation.z=0.28;pm.position.set(-9.1,0.014,z+0.9);room.add(pm);
obj('win'+i,'창문',-11.9,1.7,z,-10.6,z,['창문은 잠겨 있어요. 노을이 예쁘네요.','운동장 골대만 덩그러니 서 있어요.','창틀에 셔틀콕 깃털이 하나 끼어 있어요.'][i]);});
'''+DOORT2+r'''
pic(room,1.5,2.2,null,-9.5,1.15,-8.935).material=new THREE.MeshBasicMaterial({color:'#fff0b8'});
var doorP=new THREE.Group();doorP.position.set(-10.3,0,-8.88);room.add(doorP);
var doorM=new THREE.Mesh(box(1.6,2.3,0.12),TXM(doorT));doorM.position.set(0.8,1.15,0);doorM.castShadow=true;doorP.add(doorM);
add(doorP,S,'#e0b040',1.42,1.1,0.1,0.07,0.07,0.07);
add(room,box(1.9,0.16,0.2),'#e0b040',-9.5,2.38,-8.86);add(room,box(0.14,2.4,0.2),'#e0b040',-10.38,1.2,-8.86);add(room,box(0.14,2.4,0.2),'#e0b040',-8.62,1.2,-8.86);
pic(room,1.2,0.36,ctex(320,96,function(g,w,h){g.fillStyle='#fbf3e2';rr(g,4,4,w-8,h-8,18);g.fill();g.strokeStyle='#2f2745';g.lineWidth=8;g.stroke();g.fillStyle='#2f2745';g.font='56px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText('체육관',w/2,52);}),-9.5,2.66,-8.93);
function sh(m){m.castShadow=true;return m;}
[[2.0,0.3,'#8a5733'],[1.8,0.3,'#fbf3e2'],[1.6,0.3,'#8a5733'],[1.4,0.3,'#fbf3e2']].forEach(function(q,i){sh(add(room,box(1.0+ (3-i)*0.14,q[1],q[0]),q[2],-6,0.15+i*0.3,-2.6));});sh(add(room,box(0.9,0.16,1.5),'#ef6a5e',-6,1.28,-2.6));
obj('t0','뜀틀',-6,1.2,-2.6,-6,-0.6,'한 단씩 들어 봤지만 속이 텅 비었어요.');
sh(add(room,box(3.4,0.14,0.3),'#c99a62',0,0.62,-2.8));add(room,box(0.14,0.6,0.5),'#6f7488',-1.4,0.3,-2.8);add(room,box(0.14,0.6,0.5),'#6f7488',1.4,0.3,-2.8);
obj('t1','평균대',0,0.8,-2.8,0,-1.2,'밑을 들여다봤지만 먼지뿐이에요.');
['#4c8fe6','#4cb87a','#4c8fe6','#ef6a5e'].forEach(function(c,i){sh(add(room,box(2.2,0.2,1.5),c,6+(i%2)*0.08,0.1+i*0.2,-2.6));});
obj('t2','매트 더미',6,0.8,-2.6,6,-0.8,'매트 사이사이를 들춰 봤지만 납작한 공기뿐이에요.');
add(room,box(0.14,1.5,0.14),'#6f7488',-6.6,0.75,3);add(room,box(0.14,1.5,0.14),'#6f7488',-5.4,0.75,3);add(room,box(1.4,0.1,0.1),'#6f7488',-6,1.45,3);add(room,box(0.3,0.08,0.9),'#6f7488',-6.6,0.04,3);add(room,box(0.3,0.08,0.9),'#6f7488',-5.4,0.04,3);
['#ef6a5e','#f2b632','#4cb87a','#4c8fe6'].forEach(function(c,i){var h=new THREE.Mesh(new THREE.TorusGeometry(0.55,0.035,8,28),M(c));h.position.set(-6.45+i*0.3,0.92,3);h.rotation.y=Math.PI/2;room.add(h);});
obj('t3','훌라후프 걸이',-6,1.0,3,-6,4.6,'후프를 하나씩 돌려 봤지만 그냥 동그라미예요.');
add(room,cyl(0.05,1.6),'#6f7488',-1.8,0.8,3);add(room,cyl(0.05,1.6),'#6f7488',1.8,0.8,3);add(room,cyl(0.3,0.08),'#55477f',-1.8,0.04,3);add(room,cyl(0.3,0.08),'#55477f',1.8,0.04,3);
var bn=new THREE.Mesh(new THREE.PlaneGeometry(3.6,0.6,18,3),new THREE.MeshBasicMaterial({color:'#ffffff',wireframe:true,side:THREE.DoubleSide}));bn.position.set(0,1.25,3);room.add(bn);add(room,box(3.6,0.06,0.04),'#fbf3e2',0,1.56,3);
obj('t4','배드민턴 네트',0,1.2,3,0,4.6,'그물코 사이로 반대편만 보여요.');
[[5.6,2.8],[6.3,3.3],[6.1,2.5],[6.8,2.9]].forEach(function(q,i){var c=new THREE.Mesh(new THREE.ConeGeometry(0.2,0.5,16),M(i%2?'#f08a3c':'#ef6a5e'));c.position.set(q[0],0.27,q[1]);c.castShadow=true;room.add(c);add(room,box(0.46,0.04,0.46),'#f08a3c',q[0],0.02,q[1]);});
obj('t5','고깔 더미',6.2,0.5,2.9,6.2,4.6,'고깔을 하나씩 뒤집어 봤지만 텅 비었어요.');
var BM={};
add(room,box(2.2,0.08,0.7),'#6f7488',10,0.55,-7.4);add(room,box(2.2,0.08,0.7),'#6f7488',10,1.25,-7.4);[[-1.05,-0.3],[1.05,-0.3],[-1.05,0.3],[1.05,0.3]].forEach(function(q){add(room,box(0.08,1.6,0.08),'#55477f',10+q[0],0.8,-7.4+q[1]);});
function ballT(bg,draw){return ctex(128,64,function(g,w,h){g.fillStyle=bg;g.fillRect(0,0,w,h);draw(g,w,h);});}
function ball(key,x,y,r,t,sx){var m=new THREE.Mesh(S,TXM(t));m.position.set(10+x,y,-7.35);m.scale.set(r*(sx||1),r,r);m.castShadow=true;room.add(m);BM[key]=[m];return m;}
ball('bb',-0.66,1.59,0.3,ballT('#e8782e',function(g,w,h){g.strokeStyle='#2f2745';g.lineWidth=3;g.beginPath();g.moveTo(0,h/2);g.lineTo(w,h/2);g.moveTo(w/4,0);g.lineTo(w/4,h);g.moveTo(w*3/4,0);g.lineTo(w*3/4,h);g.stroke();}));
ball('sc',0,1.57,0.28,ballT('#ffffff',function(g,w,h){g.fillStyle='#2f2745';for(var i=0;i<8;i++)for(var j=0;j<3;j++){g.beginPath();g.arc(i*16+(j%2?8:0)+4,10+j*22,5.5,0,7);g.fill();}}));
ball('vb',0.66,1.56,0.27,ballT('#fbf3e2',function(g,w,h){g.fillStyle='#f2b632';g.fillRect(0,8,w,14);g.fillStyle='#4c8fe6';g.fillRect(0,40,w,14);}));
ball('rg',-0.66,0.86,0.22,ballT('#a8703f',function(g,w,h){g.fillStyle='#fbf3e2';g.fillRect(0,h/2-3,w,6);}),1.5);
ball('tn',0,0.76,0.13,ballT('#cfe94a',function(g,w,h){g.strokeStyle='#ffffff';g.lineWidth=4;g.beginPath();g.moveTo(0,16);g.bezierCurveTo(40,40,88,24,w,48);g.stroke();}));
ball('dg',0.66,0.86,0.26,ballT('#ff9fb2',function(g,w,h){g.fillStyle='#ffffff';g.fillRect(0,h/2-5,w,10);}));
obj('body','공 보관대',10,1.3,-7.4,8.8,-6.0,'공들이 가지런히 놓여 있어요.');
'''+CHEST+r'''chest.position.set(-7.6,0,7.4);chest.rotation.y=0.5;room.add(chest);obj('chest','용구 상자',-7.6,0.9,7.4,-6.5,6.3,'뚜껑을 열어 보니 바람 빠진 공 하나뿐이에요.');
add(room,box(0.7,1.3,0.7),'#f3eee6',-11.5,0.65,-2.5);var jug=new THREE.Mesh(cyl(0.26,0.6),new THREE.MeshLambertMaterial({color:'#7fd0ff',transparent:true,opacity:0.6}));jug.position.set(-11.5,1.6,-2.5);room.add(jug);add(room,box(0.08,0.1,0.12),'#ef6a5e',-11.12,1.0,-2.62);add(room,box(0.08,0.1,0.12),'#4c8fe6',-11.12,1.0,-2.38);
obj('sink','정수기',-11.5,1.2,-2.5,-10.4,-2.5,'물이 꼴꼴꼴. 컵 받침에는 아무것도 없어요.');
add(room,box(0.1,0.1,1.6),'#8a5733',-11.85,1.7,2.5);['#ef6a5e','#f2b632','#4cb87a','#4c8fe6','#8f74dc'].forEach(function(c,i){add(room,box(0.05,0.9,0.05),c,-11.78,1.22,1.9+i*0.3);add(room,box(0.07,0.2,0.07),'#2f2745',-11.78,0.7,1.9+i*0.3);});
obj('plant','줄넘기 걸이',-11.8,1.3,2.5,-10.4,2.5,'줄넘기가 엉켜 있어요. 풀다가 포기했어요.');
add(room,box(0.8,0.1,1.8),'#6f7488',-11.5,0.45,7.6);add(room,box(0.8,0.1,1.8),'#6f7488',-11.5,0.95,7.6);add(room,box(0.1,1.0,0.1),'#55477f',-11.5,0.5,6.75);add(room,box(0.1,1.0,0.1),'#55477f',-11.5,0.5,8.45);
[[0.6,'#ef6a5e'],[1.05,'#4c8fe6']].forEach(function(q){[7.0,7.6,8.2].forEach(function(z){add(room,box(0.14,0.08,0.36),'#2f2745',-11.5,q[0]+0.12,z).rotation.y=Math.PI/2;add(room,S,q[1],-11.68,q[0]+0.12,z,0.1,0.1,0.1);add(room,S,q[1],-11.32,q[0]+0.12,z,0.1,0.1,0.1);});});
obj('fish','아령 선반',-11.5,1.0,7.6,-10.4,7.4,'하나 들어 봤다가 조용히 내려놨어요.');
add(room,box(0.7,2.3,3.6),'#4f8f88',11.6,1.15,-1.6);
pic(room,3.6,2.3,ctex(512,330,function(g,w,h){g.fillStyle='#5fa8a0';g.fillRect(0,0,w,h);for(var i=0;i<6;i++){var x=i*w/6;g.strokeStyle='#2f2745';g.lineWidth=5;g.strokeRect(x+3,4,w/6-6,h-8);g.fillStyle='rgba(0,0,0,.25)';for(var k=0;k<4;k++)g.fillRect(x+20,26+k*12,w/6-40,5);g.fillStyle='#e0b040';g.fillRect(x+w/6-22,h/2-14,8,28);g.fillStyle='#fbf3e2';g.fillRect(x+22,96,w/6-44,22);}}),11.24,1.15,-1.6,-Math.PI/2);
obj('lock','사물함',11.3,1.3,-1.6,10.2,-1.6,'누군가의 실내화 한 짝이 들어 있어요.');
add(room,box(0.6,2.3,3.2),'#7a4a2b',11.62,1.15,3.8);
pic(room,3.0,2.1,ctex(512,360,function(g,w,h){g.fillStyle='#5b371c';g.fillRect(0,0,w,h);for(var r=0;r<3;r++){g.fillStyle='#3d2412';g.fillRect(0,r*120+104,w,12);for(var k=0;k<4;k++){var x=50+k*125+(r%2)*20,y=r*120+104;g.fillStyle=['#f2c14e','#d9dde6','#d08a4a'][(r+k)%3];g.fillRect(x-14,y-12,28,12);g.fillRect(x-4,y-34,8,22);g.beginPath();g.moveTo(x-24,y-78);g.lineTo(x+24,y-78);g.lineTo(x+14,y-34);g.lineTo(x-14,y-34);g.closePath();g.fill();g.strokeStyle='#2f2745';g.lineWidth=3;g.stroke();}}}),11.31,1.15,3.8,-Math.PI/2);
obj('shelf','트로피 진열장',11.3,1.3,3.8,10.2,3.8,'"제3회 학급 피구 대회 준우승". 먼지가 뽀얗게 앉았어요.');
add(room,cyl(0.36,0.7),'#8d93a8',11.1,0.35,7.7);add(room,cyl(0.39,0.06),'#6f7488',11.1,0.72,7.7);
obj('trash','쓰레기통',11.1,0.8,7.7,10.1,7.2,'빈 이온 음료 병만 가득해요.');
sh(add(room,S,'#8f74dc',7.4,0.6,7.2,0.6,0.6,0.6));
obj('globe','짐볼',7.4,0.8,7.2,6.4,6.3,'굴려 봤더니 통통 튀기만 해요.');
[2.6,3.4,4.2].forEach(function(x,i){add(room,box(0.06,0.8,0.06),'#6f7488',x-0.3,0.4,7.6);add(room,box(0.06,0.8,0.06),'#6f7488',x+0.3,0.4,7.6);add(room,box(0.74,0.1,0.06),i%2?'#2f2745':'#fbf3e2',x,0.8,7.6);add(room,box(0.06,0.05,0.5),'#6f7488',x-0.3,0.03,7.75);add(room,box(0.06,0.05,0.5),'#6f7488',x+0.3,0.03,7.75);});
obj('boxes','허들',3.4,0.7,7.6,3.4,6.4,'넘어 봤어요. 아무 일도 없었어요.');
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
H=HEAD.replace('<title>과학실 탈출 체험판</title>','<title>체육관 탈출 체험판</title>').replace('<span id="room">과학실</span>','<span id="room">체육관</span>').replace('마지막 수행평가 · 과학실 체험판','마지막 수행평가 · 체육관 체험판')
H=re.sub(r'(<meta name="claude:se[^>]*content=")[^"]*"',lambda m:m.group(1)+'체육 지식 방탈출 게임의 두 번째 방 체험판. 3D 체육관에서 동물 캐릭터를 움직여 물건 스물여섯 곳을 살펴보며 숨겨진 쪽지 네 장을 찾고, 경기 규칙·수학·상식 자물쇠 다섯 개를 풀어 문을 연다. 마지막 자물쇠는 공 보관대에서 알맞은 공을 고른다."',H)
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
