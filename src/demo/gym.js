
function boot(){
var wrap=document.getElementById('c');
var renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
wrap.appendChild(renderer.domElement);
var scene=new THREE.Scene();scene.background=new THREE.Color('#2a2340');
var cam=new THREE.PerspectiveCamera(50,1,0.1,100);
function fit(){var w=window.innerWidth,h=window.innerHeight;renderer.setSize(w,h);cam.aspect=w/h;cam.fov=w<h?68:50;cam.updateProjectionMatrix();}
fit();window.addEventListener('resize',fit);
function M(c){return new THREE.MeshLambertMaterial({color:c});}
function add(g,geo,c,x,y,z,sx,sy,sz){var m=new THREE.Mesh(geo,M(c));m.position.set(x,y,z);if(sx)m.scale.set(sx,sy,sz);m.castShadow=true;m.receiveShadow=true;g.add(m);return m;}
var S=new THREE.SphereGeometry(1,24,18);
function box(w,h,d){return new THREE.BoxGeometry(w,h,d);}
function cyl(r,h){return new THREE.CylinderGeometry(r,r,h,24);}

scene.add(new THREE.HemisphereLight('#fff1e0','#6f6494',0.78));
var dl=new THREE.DirectionalLight('#ffd3a0',0.72);dl.position.set(-15,15,6);dl.castShadow=true;dl.shadow.mapSize.set(2048,2048);
var sc=dl.shadow.camera;sc.left=-42;sc.right=42;sc.top=30;sc.bottom=-30;sc.near=1;sc.far=95;dl.shadow.bias=-0.0015;scene.add(dl);
function ctex(w,h,draw,rep){var c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);var t=new THREE.CanvasTexture(c);if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1]);}t.anisotropy=4;return t;}
function speck(g,w,h,n,col){g.fillStyle=col;for(var i=0;i<n;i++)g.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2,1+Math.random()*2);}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
var FONT='Jua, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
function TXM(t){return new THREE.MeshLambertMaterial({map:t});}
function tbox(g,w,h,d,t,x,y,z){var m=new THREE.Mesh(box(w,h,d),TXM(t));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;g.add(m);return m;}
function pic(g,w,h,t,x,y,z,ry,lit){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),lit?new THREE.MeshBasicMaterial({map:t}):TXM(t));m.position.set(x,y,z);m.rotation.y=ry||0;m.receiveShadow=!lit;g.add(m);return m;}
var floorT=ctex(256,256,function(g,w,h){var cs=['#a87c4e','#9f7446','#b08657','#977042'];
for(var r=0;r<4;r++)for(var k=-1;k<2;k++){g.fillStyle=cs[(r*2+k+5)%4];g.fillRect(k*128+r*45,r*64,128,64);}
g.strokeStyle='rgba(60,36,14,.16)';g.lineWidth=1;for(var i=0;i<70;i++){var y=Math.random()*h,x=Math.random()*w;g.beginPath();g.moveTo(x,y);g.lineTo(x+20+Math.random()*50,y+Math.random()*2-1);g.stroke();}
g.strokeStyle='rgba(50,28,10,.55)';g.lineWidth=2;for(r=0;r<4;r++){g.beginPath();g.moveTo(0,r*64);g.lineTo(w,r*64);g.stroke();for(k=-1;k<3;k++){var px=((k*128+r*45)%256+256)%256;g.beginPath();g.moveTo(px,r*64);g.lineTo(px,r*64+64);g.stroke();}}},[9,6.75]);
function wallT(rx){return ctex(512,512,function(g,w,h){g.fillStyle='#e7def0';g.fillRect(0,0,w,h);speck(g,w,h*0.62,500,'rgba(120,100,160,.10)');
g.fillStyle='#55477f';g.fillRect(0,h*0.64,w,h*0.36);for(var x=0;x<w;x+=64){g.fillStyle='rgba(0,0,0,.20)';g.fillRect(x,h*0.66,3,h*0.34);g.fillStyle='rgba(255,255,255,.10)';g.fillRect(x+3,h*0.66,2,h*0.34);}
g.fillStyle='#e0b040';g.fillRect(0,h*0.615,w,h*0.035);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,h*0.65,w,3);},[rx,1]);}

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
var boardT=ctex(1024,400,function(g,w,h){g.fillStyle='#2c5a50';g.fillRect(0,0,w,h);for(var i=0;i<26;i++){g.fillStyle='rgba(255,255,255,'+(0.02+Math.random()*0.03)+')';g.beginPath();g.ellipse(Math.random()*w,Math.random()*h,60+Math.random()*120,14+Math.random()*24,Math.random(),0,7);g.fill();}
g.fillStyle='rgba(255,255,255,.93)';g.textBaseline='middle';g.font='72px '+FONT;g.fillText('마지막 수행평가',44,70);
g.strokeStyle='#ffe37d';g.lineWidth=6;g.beginPath();g.moveTo(44,116);g.lineTo(560,112);g.stroke();
g.font='44px '+FONT;g.fillStyle='rgba(255,255,255,.9)';g.fillText('1. 쪽지 4장을 찾는다',52,176);g.fillText('2. 자물쇠 5개를 푼다',52,238);g.fillStyle='#ffb0a8';g.fillText('3. 통과해야 집에 간다!',52,300);
g.fillStyle='rgba(255,255,255,.65)';g.font='30px '+FONT;g.fillText('당번: 체육 선생님',52,362);
g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=7;g.lineCap='round';var x=800,y=150;g.beginPath();g.arc(x,y,30,0,7);g.stroke();
g.beginPath();g.moveTo(x,y+30);g.lineTo(x-8,y+110);g.lineTo(x+50,y+120);g.lineTo(x+40,y+190);g.moveTo(x-8,y+110);g.lineTo(x-58,y+128);g.lineTo(x-44,y+190);g.moveTo(x-4,y+60);g.lineTo(x+70,y+62);g.moveTo(x-4,y+60);g.lineTo(x-70,y+66);g.stroke();
g.fillStyle='#9fe1cb';g.font='34px '+FONT;g.textAlign='center';g.fillText('스쿼트!',x,372);});

add(room,box(3.5,2.0,0.14),'#a8703f',-11.6,1.62,-12.95);pic(room,3.3,1.76,boardT,-11.6,1.62,-12.87);add(room,box(3.5,0.1,0.3),'#a8703f',-11.6,0.62,-12.87);
obj('board','작전판',-11.6,1.5,-12.8,-11.6,-11.3,'지난 경기 작전이 지워지다 말았어요.');
G0=at(-8.4,-12.2);sh(add(G0,box(1.5,1.2,0.6),'#2f2745',0,0.6,0));add(G0,box(1.4,0.08,0.3),'#fbf3e2',0,0.78,0.42);add(G0,box(1.5,0.1,0.34),'#2f2745',0,0.72,0.42);add(G0,box(0.7,0.1,0.4),'#6f4526',0,0.45,1.0);add(G0,box(0.6,0.45,0.08),'#6f4526',0,0.22,1.0);
obj('piano','피아노',-8.4,1.0,-12.0,-8.4,-10.4,'건반을 눌러 봤어요. 도— 소리만 나요.');
function poster(title,col,draw){return ctex(384,480,function(g,w,h){g.fillStyle='#fbf3e2';g.fillRect(0,0,w,h);g.fillStyle=col;g.fillRect(0,0,w,92);g.fillStyle='#fff';g.font='46px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText(title,w/2,48);g.strokeStyle='#2f2745';g.lineWidth=10;g.strokeRect(0,0,w,h);draw(g,w,h);});}
var p1=poster('체력 요소','#6c5a9a',function(g,w){var a=[['심폐지구력','#ef6a5e'],['근력','#f2b632'],['근지구력','#4cb87a'],['유연성','#4c8fe6'],['순발력','#8f74dc']];a.forEach(function(q,i){g.fillStyle=q[1];g.beginPath();g.arc(70,150+i*66,24,0,7);g.fill();g.fillStyle='#2f2745';g.font='38px '+FONT;g.textAlign='left';g.fillText(q[0],112,152+i*66);});});
var p2=poster('운동의 순서','#4cb87a',function(g,w){var a=['준비 운동','본 운동','정리 운동'],c=['#f2b632','#ef6a5e','#4c8fe6'];a.forEach(function(q,i){g.fillStyle=c[i];rr(g,62,128+i*112,260,72,22);g.fill();g.fillStyle='#fff';g.font='40px '+FONT;g.textAlign='center';g.fillText(q,w/2,166+i*112);if(i<2){g.fillStyle='#2f2745';g.beginPath();g.moveTo(w/2-18,208+i*112);g.lineTo(w/2+18,208+i*112);g.lineTo(w/2,232+i*112);g.fill();}});});
var p3=poster('물을 자주 마셔요','#4c8fe6',function(g,w){g.fillStyle='#7fd0ff';g.beginPath();g.moveTo(w/2,130);g.bezierCurveTo(w/2+120,290,w/2+96,410,w/2,410);g.bezierCurveTo(w/2-96,410,w/2-120,290,w/2,130);g.fill();g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.ellipse(w/2-34,320,14,30,0.4,0,7);g.fill();});

pic(room,1.36,1.7,p1,14.8,1.62,-12.98);obj('p1','체력 요소 포스터',14.8,1.6,-12.9,14.8,-11.4,'포스터 뒤를 들춰 봤지만 벽뿐이에요.');
pic(room,0.9,0.9,ctex(160,160,function(g,w){g.fillStyle='#fbf3e2';g.beginPath();g.arc(80,80,72,0,7);g.fill();g.strokeStyle='#2f2745';g.lineWidth=10;g.stroke();g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(80,80);g.lineTo(104,112);g.stroke();g.lineWidth=5;g.beginPath();g.moveTo(80,80);g.lineTo(36,104);g.stroke();for(var i=0;i<12;i++){var a=i*Math.PI/6;g.fillStyle='#2f2745';g.beginPath();g.arc(80+Math.sin(a)*58,80-Math.cos(a)*58,4,0,7);g.fill();}}),8.8,3.2,-12.98);
obj('clock','벽시계',8.8,3.2,-12.9,8.8,-11.2,'5시 10분. 배가 고파요.');
add(room,box(3.2,2.2,0.6),'#7a4a2b',11.6,1.1,-12.7);
pic(room,3.0,2.0,ctex(512,340,function(g,w,h){g.fillStyle='#5b371c';g.fillRect(0,0,w,h);for(var r=0;r<3;r++){g.fillStyle='#3d2412';g.fillRect(0,r*112+100,w,12);for(var k=0;k<4;k++){var x=62+k*128,y=r*112+100;g.fillStyle=['#f2c14e','#d9dde6','#d08a4a'][(r+k)%3];g.fillRect(x-14,y-12,28,12);g.fillRect(x-4,y-34,8,22);g.beginPath();g.moveTo(x-24,y-76);g.lineTo(x+24,y-76);g.lineTo(x+14,y-34);g.lineTo(x-14,y-34);g.closePath();g.fill();g.strokeStyle='#2f2745';g.lineWidth=3;g.stroke();}}}),11.6,1.1,-12.39);
obj('shelf','트로피 진열장',11.6,1.3,-12.4,11.6,-11.0,'"제3회 학급 피구 대회 준우승". 먼지가 뽀얗게 앉았어요.');
add(room,box(0.75,0.55,0.2),'#ffffff',17.4,1.7,-12.9);add(room,box(0.34,0.1,0.04),'#4cb87a',17.4,1.7,-12.78);add(room,box(0.1,0.34,0.04),'#4cb87a',17.4,1.7,-12.78);
obj('aid','구급상자',17.4,1.7,-12.8,17.4,-11.4,'얼음 주머니와 압박 붕대가 들어 있어요.');
var doorT=ctex(256,368,function(g,w,h){g.fillStyle='#8a5733';g.fillRect(0,0,w,h);g.strokeStyle='rgba(50,25,8,.25)';for(var i=0;i<40;i++){var x=Math.random()*w;g.beginPath();g.moveTo(x,0);g.lineTo(x+Math.random()*8-4,h);g.stroke();}
g.fillStyle='#6f4526';rr(g,30,200,196,140,12);g.fill();g.fillStyle='#bfe3f5';rr(g,54,34,148,120,12);g.fill();g.strokeStyle='#5b371c';g.lineWidth=10;rr(g,54,34,148,120,12);g.stroke();g.fillStyle='rgba(255,255,255,.5)';g.fillRect(70,48,26,90);});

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
var winT=ctex(512,320,function(g,w,h){var gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#7463b8');gr.addColorStop(0.5,'#f39a6c');gr.addColorStop(1,'#ffd98f');g.fillStyle=gr;g.fillRect(0,0,w,h);
g.fillStyle='#fff3c4';g.beginPath();g.arc(350,210,44,0,7);g.fill();g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(140,90,90,18,0,0,7);g.fill();g.beginPath();g.ellipse(400,60,70,14,0,0,7);g.fill();
g.fillStyle='#4a3d74';g.fillRect(0,250,w,70);g.fillRect(40,200,90,60);g.fillRect(170,222,120,40);g.fillRect(420,190,70,70);g.fillStyle='#ffe9a8';for(var i=0;i<5;i++)g.fillRect(52+i*16,212,8,10);
g.strokeStyle='#fbf3e2';g.lineWidth=26;g.strokeRect(0,0,w,h);g.lineWidth=12;g.beginPath();g.moveTo(w/2,0);g.lineTo(w/2,h);g.moveTo(0,h/2);g.lineTo(w,h/2);g.stroke();});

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
var chest=new THREE.Group();
add(chest,box(1.5,0.8,1),'#7a4a2b',0,0.4,0);add(chest,cyl(0.5,1.5),'#8a5733',0,0.8,0).rotation.z=Math.PI/2;
add(chest,box(1.56,0.12,1.06),'#e0b040',0,0.8,0);add(chest,box(0.14,0.84,1.04),'#e0b040',-0.5,0.42,0);add(chest,box(0.14,0.84,1.04),'#e0b040',0.5,0.42,0);add(chest,S,'#e0b040',0,0.75,0.52,0.16,0.2,0.06);
chest.position.set(22.4,0,2.6);chest.rotation.y=0.5;room.add(chest);obj('chest','용구 상자',22.4,0.9,2.6,23.6,1.6,'뚜껑을 열어 보니 바람 빠진 공 하나뿐이에요.');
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
var gd=new Uint8Array([170,170,170,225,225,225,255,255,255]);var gm=new THREE.DataTexture(gd,3,1,THREE.RGBFormat);gm.minFilter=gm.magFilter=THREE.NearestFilter;gm.needsUpdate=true;
function TM(c,ds){return new THREE.MeshToonMaterial({color:c,gradientMap:gm,side:ds?THREE.DoubleSide:THREE.FrontSide});}
var OM=new THREE.MeshBasicMaterial({color:'#4a3327',side:THREE.BackSide}),OT=0.022;
function tadd(g,geo,c,x,y,z,sx,sy,sz,no,ds){var m=new THREE.Mesh(geo,TM(c,ds));m.castShadow=true;m.position.set(x,y,z);sx=sx||1;sy=sy||1;sz=sz||1;m.scale.set(sx,sy,sz);
if(!no){if(!geo.boundingBox)geo.computeBoundingBox();var b=geo.boundingBox,o=new THREE.Mesh(geo,OM);o.scale.set(1+2*OT/((b.max.x-b.min.x)*sx),1+2*OT/((b.max.y-b.min.y)*sy),1+2*OT/((b.max.z-b.min.z)*sz));m.add(o);}
g.add(m);return m;}
var CAPA=Math.PI*0.6,capGeo=new THREE.SphereGeometry(1,32,20,0,Math.PI*2,0,CAPA),ringGeo=new THREE.TorusGeometry(Math.sin(CAPA),0.055,8,36),
capeGeo=new THREE.CylinderGeometry(0.3,0.56,0.6,28,1,true,Math.PI*0.22,Math.PI*1.56),trimGeo=new THREE.CylinderGeometry(0.565,0.585,0.07,28,1,true,Math.PI*0.22,Math.PI*1.56),
tipGeo=new THREE.ConeGeometry(0.11,0.26,16),keyGeo=new THREE.TorusGeometry(0.07,0.024,8,16),ubox=new THREE.BoxGeometry(1,1,1);
var HOOD={p:'#4b3f72',b:'#3f6fb5',g:'#3f9a6c',r:'#c0504a'},GOLD='#e0b040',CREAM='#fbf1e4',INK='#4a2c1a';
var earGeo=new THREE.ConeGeometry(0.16,0.3,18),beakGeo=new THREE.ConeGeometry(0.07,0.12,14),PI=Math.PI;
var upG=new THREE.SphereGeometry(1,28,12,0,PI*2,0,PI*0.6),loG=new THREE.SphereGeometry(1,28,12,0,PI*2,PI*0.56,PI*0.44),
bandG=new THREE.CylinderGeometry(1,1,1,28,1,true),discG=new THREE.CylinderGeometry(1,1,1,28),merG=new THREE.TorusGeometry(1,0.012,6,36),
skirtG=new THREE.CylinderGeometry(0.25,0.41,0.17,28,1,true),domeS=new THREE.SphereGeometry(1,28,12,0,PI*2,0,PI*0.36),domeM=new THREE.SphereGeometry(1,28,12,0,PI*2,0,PI*0.46),
arcG=new THREE.TorusGeometry(0.53,0.03,8,24,PI),floatG=new THREE.TorusGeometry(0.36,0.09,10,28),rackG=new THREE.TorusGeometry(0.12,0.018,6,20);
var FUR=['#fbf1e4','#f8cf9a','#cfa074','#f4a259','#ffe37d'],KCOL=['p','b','g','r'],TC={p:'#8f74dc',b:'#4c8fe6',g:'#4cb87a',r:'#ef6a5e'},WH='#ffffff',GRY='#8d93a8';
function fz(y){var k=(y-0.36)/0.32;return 0.285*Math.sqrt(Math.max(0,1-k*k));}
function shirt(g,c){tadd(g,upG,c,0,0.36,0,0.3,0.32,0.285);}
function pants(g,c){tadd(g,loG,c,0,0.36,0,0.3,0.32,0.285);}
function band(g,c,y,hh){var k=fz(y)/0.285*1.03;tadd(g,bandG,c,0,y,0,0.3*k,hh,0.285*k,true,true);}
function dots(g,c,ys,x){ys.forEach(function(y){tadd(g,S,c,x||0,y,fz(y)+0.004,0.02,0.02,0.012,true);});}
function hband(hd,c,y,hh){var k=Math.sqrt(1-Math.pow((y-1)/0.46,2))*1.03;tadd(hd,bandG,c,0,y,0,0.5*k,hh,0.46*k,true,true);}
function brim(hd,c){tadd(hd,S,c,0,1.2,0.5,0.25,0.03,0.2);}
var SLV=[1,1,1,1,0,1,1,1,0,1,1,0];
function critter(color,kind,outfit){var g=new THREE.Group(),tc=TC[color],hc=HOOD[color],f=FUR[kind],s,e,i,eyes=[],ears=[];
var slc=[tc,WH,WH,WH,f,WH,'#3f4a7a',tc,f,WH,tc,f][outfit];
var shoe=[WH,WH,INK,'#7a4a2b',null,WH,'#7a4a2b',WH,WH,null,INK,null][outfit]||(kind===4?'#f59a3c':f);
tadd(g,S,f,0,0.36,0,0.28,0.3,0.26);
var feet=[tadd(g,S,shoe,-0.14,0.07,0.08,0.12,0.07,0.16),tadd(g,S,shoe,0.14,0.07,0.08,0.12,0.07,0.16)],arms=[[],[]];
if(kind===0)tadd(g,S,f,0,0.24,-0.5,0.12,0.12,0.12);
if(kind===1){e=tadd(g,S,f,0.1,0.42,-0.54,0.06,0.26,0.06);e.rotation.x=-0.5;e.rotation.z=-0.3;}
if(kind===2)tadd(g,S,f,0,0.22,-0.48,0.09,0.09,0.09);
if(kind===3){e=tadd(g,S,f,0,0.36,-0.6,0.14,0.26,0.14);e.rotation.x=-0.8;e=tadd(g,S,'#fff6ea',0,0.5,-0.74,0.09,0.11,0.09);e.rotation.x=-0.8;}
if(kind===4){e=tadd(g,S,f,0,0.26,-0.5,0.06,0.12,0.05);e.rotation.x=-0.9;}
if(kind===4&&!SLV[outfit]){e=tadd(g,S,f,-0.3,0.4,0.12,0.06,0.13,0.1);e.rotation.z=-0.5;arms[0].push(e);e=tadd(g,S,f,0.3,0.4,0.12,0.06,0.13,0.1);e.rotation.z=0.5;arms[1].push(e);}
else{arms[0].push(tadd(g,S,slc,-0.27,0.44,0.17,0.09,0.105,0.09));arms[1].push(tadd(g,S,slc,0.27,0.44,0.17,0.09,0.105,0.09));
if(SLV[outfit]){arms[0].push(tadd(g,S,f,-0.29,0.38,0.23,0.055,0.055,0.055));arms[1].push(tadd(g,S,f,0.29,0.38,0.23,0.055,0.055,0.055));}}
var hd=new THREE.Group();g.add(hd);g.userData.head=hd;
tadd(hd,S,f,0,1.0,0,0.5,0.46,0.46);
for(s=-1;s<=1;s+=2){
if(kind===0){e=tadd(hd,S,f,s*0.64,0.84,0.04,0.11,0.3,0.09);e.rotation.z=s*0.4;ears.push([e,s*0.4]);e=tadd(hd,S,'#f6b8b0',s*0.65,0.82,0.11,0.055,0.2,0.03,true);e.rotation.z=s*0.4;ears.push([e,s*0.4]);}
if(kind===1){e=tadd(hd,earGeo,f,s*0.3,1.6,0.0,1,0.9,0.7);e.rotation.z=-s*0.35;ears.push([e,-s*0.35]);e=tadd(hd,earGeo,'#f6b8b0',s*0.3,1.58,0.06,0.55,0.55,0.4,true);e.rotation.z=-s*0.35;ears.push([e,-s*0.35]);}
if(kind===2){e=tadd(hd,S,f,s*0.4,1.5,0.02,0.15,0.15,0.1);ears.push([e,0]);tadd(hd,S,'#f1d2b0',s*0.4,1.5,0.09,0.08,0.08,0.04,true);}
if(kind===3){e=tadd(hd,earGeo,f,s*0.32,1.66,0.0,1.05,1.3,0.7);e.rotation.z=-s*0.3;ears.push([e,-s*0.3]);e=tadd(hd,earGeo,'#fff6ea',s*0.32,1.62,0.07,0.55,0.8,0.4,true);e.rotation.z=-s*0.3;ears.push([e,-s*0.3]);}
eyes.push(tadd(hd,S,'#3a2a22',s*0.2,0.93,0.402,0.055,0.068,0.03,true));
eyes.push(tadd(hd,S,WH,s*0.2-0.016,0.955,0.426,0.018,0.02,0.008,true));
tadd(hd,S,'#fcc3bb',s*0.31,0.84,0.335,0.08,0.045,0.018,true);}
if(kind===4){e=tadd(hd,beakGeo,'#f59a3c',0,0.86,0.47);e.rotation.x=PI/2;if(outfit!==2&&outfit!==3&&outfit!==11){e=tadd(hd,S,f,0,1.33,0.44,0.05,0.1,0.04);e.rotation.x=0.5;ears.push([e,0]);}}
else{if(kind>=2)tadd(hd,S,kind===3?'#fff6ea':'#f1d2b0',0,0.85,0.42,0.13,0.09,0.06,true);
tadd(hd,S,kind<2?'#f08a8a':INK,0,0.885,kind>=2?0.475:0.452,0.03,0.022,0.018,true);
tadd(hd,S,'#3a2a22',0,0.842,kind>=2?0.472:0.446,0.026,0.013,0.01,true);}
if(outfit===0){shirt(g,tc);pants(g,tc);band(g,WH,0.3,0.035);band(g,WH,0.62,0.05);dots(g,WH,[0.56,0.49,0.42,0.35]);}
if(outfit===1){shirt(g,WH);tadd(g,skirtG,tc,0,0.22,0,1,1,1,false,true);band(g,tc,0.62,0.04);hband(hd,tc,1.25,0.07);brim(hd,tc);
e=tadd(g,rackG,'#e86a5e',0.37,0.6,0.3,1,1,1,true);e.rotation.y=0.5;e=tadd(g,discG,WH,0.37,0.6,0.3,0.105,0.105,0.006,true);e.rotation.x=PI/2;e.rotation.z=-0.5;
e=tadd(g,discG,'#7a4a2b',0.32,0.44,0.27,0.016,0.16,0.016,true);e.rotation.z=-0.2;}
if(outfit===2){shirt(g,WH);pants(g,WH);for(i=0;i<6;i++){e=tadd(g,merG,tc,0,0.36,0,0.302,0.322,1,true);e.rotation.y=i*PI/6+0.26;}
band(g,INK,0.3,0.03);tadd(hd,domeM,tc,0,1.02,0,0.525,0.49,0.49);brim(hd,tc);tadd(hd,S,WH,0,1.51,0,0.04,0.025,0.04,true);
tadd(g,S,'#8a5733',-0.31,0.4,0.25,0.12,0.12,0.09);}
if(outfit===3){shirt(g,'#cdb47c');pants(g,'#8a6a45');band(g,'#7a4a2b',0.3,0.035);
for(s=-1;s<=1;s+=2)tadd(g,ubox,'#b39a63',s*0.12,0.47,fz(0.47)-0.02,0.09,0.08,0.04);dots(g,GOLD,[0.58,0.4]);
tadd(hd,discG,'#cdb47c',0,1.3,0,0.62,0.03,0.6);tadd(hd,domeS,'#cdb47c',0,1.03,0,0.5,0.5,0.47);hband(hd,'#7a4a2b',1.34,0.05);
e=tadd(g,discG,GRY,0.31,0.42,0.3,0.04,0.16,0.04);e.rotation.x=PI/2;tadd(g,S,'#ffe37d',0.31,0.42,0.39,0.045,0.045,0.02,true);}
if(outfit===4){tadd(g,capeGeo,hc,0,0.42,0,0.85,0.85,0.85,false,true);tadd(g,trimGeo,GOLD,0,0.165,0,0.85,0.85,0.85,true,true);
tadd(g,S,GOLD,0,0.63,0.24,0.075,0.085,0.05);tadd(g,S,INK,0,0.64,0.285,0.024,0.03,0.015,true);
var hg=new THREE.Group();hg.position.set(0,1.0,-0.02);hg.rotation.x=-1.05;hg.scale.set(0.585,0.585,0.585);
tadd(hg,capGeo,hc,0,0,0,1,1,1,false,true);e=tadd(hg,ringGeo,GOLD,0,Math.cos(CAPA),0,1,1,1,true);e.rotation.x=PI/2;hd.add(hg);
e=tadd(hd,S,GOLD,0,1.5,0.29,0.1,0.11,0.04);e.rotation.x=-1.0;e=tadd(hd,S,INK,0,1.515,0.325,0.032,0.038,0.02,true);e.rotation.x=-1.0;
tadd(g,keyGeo,GOLD,0.33,0.5,0.3,1.3,1.3,1.3,true);tadd(g,ubox,GOLD,0.33,0.34,0.3,0.04,0.2,0.04,true);tadd(g,ubox,GOLD,0.37,0.27,0.3,0.07,0.035,0.04,true);}
if(outfit===5){shirt(g,WH);pants(g,WH);band(g,'#c5c9d4',0.3,0.035);band(g,'#c5c9d4',0.62,0.05);
tadd(hd,S,'#c5c9d4',0,1.5,-0.06,0.34,0.19,0.34);tadd(hd,S,GRY,0,1.52,0.2,0.2,0.1,0.14,true);
e=tadd(g,discG,'#c5c9d4',0.33,0.6,0.42,0.012,0.56,0.012,true);e.rotation.x=1.15;tadd(g,S,tc,0.33,0.48,0.2,0.07,0.07,0.05);tadd(g,S,'#ef6a5e',0.33,0.715,0.675,0.025,0.025,0.025,true);}
if(outfit===6){shirt(g,'#3f4a7a');pants(g,GRY);band(g,INK,0.3,0.03);tadd(g,S,WH,0,0.63,0.17,0.14,0.05,0.1);
tadd(g,S,tc,-0.055,0.56,fz(0.56)+0.01,0.05,0.038,0.02);tadd(g,S,tc,0.055,0.56,fz(0.56)+0.01,0.05,0.038,0.02);tadd(g,S,tc,0,0.56,fz(0.56)+0.02,0.022,0.022,0.015,true);
dots(g,GOLD,[0.46,0.38]);tadd(g,ubox,tc,0,0.42,-0.33,0.32,0.32,0.16);tadd(g,ubox,WH,0,0.36,-0.42,0.18,0.12,0.03,true);}
if(outfit===7){shirt(g,tc);pants(g,GRY);band(g,tc,0.3,0.05);tadd(g,S,tc,0,0.66,-0.22,0.25,0.13,0.16);
tadd(g,S,tc,0,0.36,fz(0.36)-0.01,0.14,0.07,0.04);dots(g,WH,[0.56,0.5],-0.05);dots(g,WH,[0.56,0.5],0.05);
tadd(hd,arcG,'#3a3a4a',0,1.0,0,1,1,1,true);for(s=-1;s<=1;s+=2){tadd(hd,S,'#3a3a4a',s*0.52,1.0,0,0.07,0.16,0.16);tadd(hd,S,tc,s*0.585,1.0,0,0.02,0.09,0.09,true);}}
if(outfit===8){shirt(g,tc);pants(g,WH);band(g,WH,0.3,0.035);band(g,WH,0.62,0.04);hband(hd,WH,1.26,0.07);
tadd(g,S,'#f08a3c',0,0.34,0.4,0.14,0.14,0.14);e=tadd(g,merG,INK,0,0.34,0.4,0.142,0.142,1,true);e.rotation.y=PI/2;e=tadd(g,merG,INK,0,0.34,0.4,0.142,0.142,1,true);e.rotation.x=PI/2;}
if(outfit===9){shirt(g,WH);pants(g,WH);band(g,tc,0.33,0.055);tadd(g,S,tc,0,0.33,fz(0.33)+0.02,0.045,0.04,0.03);
tadd(g,ubox,tc,-0.04,0.25,fz(0.25)+0.03,0.03,0.11,0.02,true);tadd(g,ubox,tc,0.04,0.25,fz(0.25)+0.03,0.03,0.11,0.02,true);
for(s=-1;s<=1;s+=2){e=tadd(g,ubox,INK,s*0.055,0.53,fz(0.53)+0.004,0.028,0.17,0.02,true);e.rotation.z=s*0.55;}}
if(outfit===10){shirt(g,tc);pants(g,WH);band(g,WH,0.62,0.05);band(g,WH,0.31,0.03);
tadd(g,S,WH,0.34,0.13,0.3,0.13,0.13,0.13);[[0,0.13,0],[0.09,0.05,0.07],[-0.08,0.06,0.08],[0.02,-0.06,0.11],[0.1,0,-0.07]].forEach(function(q){tadd(g,S,INK,0.34+q[0],0.13+q[1],0.3+q[2],0.04,0.04,0.04,true);});}
if(outfit===11){pants(g,tc);e=tadd(g,floatG,'#ffd36b',0,0.4,0);e.rotation.x=PI/2;
tadd(hd,domeM,tc,0,1.02,0,0.525,0.49,0.49);hband(hd,INK,1.24,0.035);for(s=-1;s<=1;s+=2)tadd(hd,S,'#7fd0ff',s*0.15,1.24,0.41,0.095,0.075,0.04);}
eyes.forEach(function(m){m.userData.sy=m.scale.y;});feet.forEach(function(m){m.userData.b=m.position.clone();});arms.forEach(function(a){a.forEach(function(m){m.userData.b=m.position.clone();});});g.userData.feet=feet;g.userData.arms=arms;g.userData.eyes=eyes;g.userData.ears=ears;g.userData.bl=Math.random()*4;
return g;}
var use3d=true;
var shadowGeo=new THREE.CircleGeometry(0.55,24),shadowMat=new THREE.MeshBasicMaterial({color:'#5d616b'});
function makeChar(color,x,z,kind,outfit){var o={color:color,kind:kind,outfit:outfit,pos:new THREE.Vector3(x,0,z),target:new THREE.Vector3(x,0,z),face:Math.random()*6,view:'',wait:Math.random()*2,ph:Math.random()*6,g:new THREE.Group()};
var sh=new THREE.Mesh(shadowGeo,shadowMat);sh.rotation.x=-Math.PI/2;sh.position.y=0.03;o.g.add(sh);o.sh=sh;
var geo=new THREE.PlaneGeometry(1,1);geo.translate(0,0.5,0);
o.m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({transparent:false,alphaTest:0.45,side:THREE.DoubleSide}));o.g.add(o.m);
o.model=critter(color,kind,outfit);o.g.add(o.model);scene.add(o.g);return o;}
var player=makeChar('b',0,5,0,0);player.face=Math.PI;
var npcs=[makeChar('b',-3,4.5,3,10),makeChar('b',3,5,1,7),makeChar('b',1.5,6.6,2,8)];
var teacher=makeChar('r',0,-8.2,2,0);teacher.face=0;teacher.g.scale.set(1,1,1);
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
teacher.g.remove(teacher.model);teacher.model=humanT();teacher.g.add(teacher.model);

var all=[player].concat(npcs);all.concat([teacher]).forEach(function(o){o.sh.visible=false;});
var NAMES=['토끼','고양이','곰','여우','병아리'];
function $(id){return document.getElementById(id);}
function tag(o,text,col){var t=ctex(256,80,function(g){g.fillStyle=col;rr(g,6,8,244,62,31);g.fill();g.strokeStyle='#2f2745';g.lineWidth=6;g.stroke();g.fillStyle=col==='#f2b632'?'#2f2745':'#fff';g.font='38px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText(text,128,41);});
var sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false,transparent:true}));sp.scale.set(1.2,0.375,1);sp.position.y=2.2;sp.renderOrder=5;o.g.add(sp);}
tag(player,'나','#f2b632');npcs.forEach(function(n){tag(n,NAMES[n.kind],'#4c6fd0');});tag(teacher,'체육 선생님','#ef6a5e');teacher.g.children[teacher.g.children.length-1].position.y=2.7;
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
{topic:'농구 규칙',text:'농구의 반칙\n· 트래블링: 공을 들고 세 걸음 이상 걷는 것\n· 더블 드리블: 드리블을 멈췄다가 다시 드리블하는 것\n농구는 한 팀 5명이 경기합니다.'},
{topic:'축구 규칙',text:'축구에서는 골키퍼를 뺀 선수가 손이나 팔로 공을 건드리면 핸드볼 반칙입니다. 골키퍼도 자기 팀 벌칙 구역 안에서만 손을 쓸 수 있습니다.'},
{topic:'배구 규칙',text:'배구는 한 팀 6명이 경기합니다. 공을 3번 안에 상대 코트로 넘겨야 하고, 한 사람이 두 번 연속으로 칠 수 없습니다.'},
{topic:'배드민턴 규칙',text:'배드민턴은 21점을 먼저 얻으면 한 게임을 이깁니다. 셔틀콕이 선 위에 떨어지면 코트 안에 떨어진 것으로 봅니다.'}];
(function(){function pick(z){var a=OBJ.filter(function(o){return o.zone===z&&!o.clue&&o.id!=='body';});return a[Math.floor(Math.random()*a.length)];}var ord=[0,1,2,0].sort(function(){return Math.random()-0.5;});CLUES.forEach(function(c,k){var o=pick(ord[k]);o.clue=c;c.at=o;});})();
var DOOR={id:'door',name:'나가는 문',v:new THREE.Vector3(-15,1.3,-12.85),stand:[-15,-11.3]};
DOOR.gem=new THREE.Mesh(new THREE.OctahedronGeometry(0.24),new THREE.MeshLambertMaterial({color:'#f2c14e',emissive:'#8a6a10'}));DOOR.gem.position.set(-15,3.3,-12.5);DOOR.gem.visible=false;scene.add(DOOR.gem);
DOOR.halo=new THREE.Sprite(new THREE.SpriteMaterial({map:haloT,color:'#ffe08a',transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));DOOR.halo.position.copy(DOOR.gem.position);DOOR.halo.visible=false;scene.add(DOOR.halo);
var spark=new THREE.Sprite(new THREE.SpriteMaterial({map:haloT,color:'#fff2b0',transparent:true,depthWrite:false,depthTest:false,blending:THREE.AdditiveBlending}));spark.visible=false;scene.add(spark);var sparkL=0;
var BX=25.6,BZ=-12.4,PARTS=[['농구공','bb',-0.8,1.59],['축구공','sc',0,1.57],['배구공','vb',0.8,1.56],['럭비공','rg',-0.8,0.86],['테니스공','tn',0,0.76],['피구공','dg',0.8,0.86]].map(function(q){return {name:q[0],key:q[1],v:new THREE.Vector3(BX+q[2],q[3],BZ+0.05)};});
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
function nextJob(n){n.job=n.queue.shift()||null;if(n.job)goTo(n,n.job.stand[0]+0.6,n.job.stand[1]+0.4);}
function notebook(back){var s=CLUES.filter(function(c){return c.found;}).map(function(c){return '['+c.topic+' 쪽지]\n'+c.text;}).join('\n\n');
showCard('clue','모둠 수첩',s||'아직 찾은 쪽지가 없습니다.',[[typeof back==='function'?'문제로 돌아가기':'닫기',typeof back==='function'?back:null,1]]);}
function look(name,msg,busy){var e=$('look');e.style.display='flex';e.className=busy?'busy':'';$('lookn').textContent=name;$('lookm').textContent=msg;lookT=busy?99:2.4;}
function trigger(o){if(done)return;
if(o.id==='door'){if(found<4){showCard('info','잠긴 문','자물쇠가 다섯 개 달려 있습니다. 강당과 용구 창고, 화장실에 숨겨진 쪽지 4장을 모두 모아야 문제를 읽을 수 있습니다. (지금 '+found+'/4)',[['알겠어요']]);return;}askLock();return;}
looking=true;sfx('look');look(o.name,'살펴보는 중…',true);
setTimeout(function(){looking=false;
if(o.clue&&o.clue.found){look(o.name,'쪽지를 찾았던 곳이에요. 더는 없어요.');return;}
if(o.clue){$('look').style.display='none';
if(mine>=2){showCard('info','쪽지가 보이는데…','여기에 쪽지가 있습니다! 하지만 나는 이미 2장을 열었습니다. 한 사람은 2장까지만 열 수 있어서, 이 쪽지는 모둠 친구가 열어야 합니다.',[['친구를 불러오기',sendHelpers,1]]);return;}
mine++;mark(o);showCard('clue',o.name+'에서 쪽지 발견!','['+o.clue.topic+']\n'+o.clue.text,[['수첩에 적기',function(){if(mine>=2&&found<4)toast('나는 2장을 다 열었어요. 쪽지가 있는 곳을 찾으면 친구를 부르세요');},1]]);return;}
see(o);hud();sfx('nope');look(o.name,o.msg+' 단서가 아니에요.');},900);}
var MA=100+Math.floor(Math.random()*900),MB=11+Math.floor(Math.random()*89),MS=String(MA*MB);
var GK=[['올림픽 깃발에 그려진 동그라미는 모두 몇 개일까요?',['5','다섯','다섯개','5개'],['올림픽을 다른 말로 "오륜"이라고도 합니다.','"오"는 숫자를 뜻합니다.','한 손의 손가락 수와 같습니다.']],
['1분은 몇 초일까요?',['60','60초','육십','육십초'],['시계의 초침이 한 바퀴 도는 시간입니다.','50보다 크고 70보다 작습니다.','6에 0을 하나 붙여 보세요.']],
['무지개는 보통 몇 가지 색이라고 말할까요?',['7','7가지','일곱','일곱가지','7개'],['빨주노초파남보를 세어 보세요.','일주일의 날 수와 같습니다.','6보다 1 큽니다.']],
['한글을 만든 조선의 왕은 누구일까요?',['세종대왕','세종'],['만 원짜리 지폐에 그려진 분입니다.','이름이 "세"로 시작합니다.','"세종○왕"의 빈칸을 채워 보세요.']]];
var gk=GK[Math.floor(Math.random()*GK.length)];
var LOCKS=[
{kind:'체육',who:'me',q:'농구에서 공을 들고 세 걸음 이상 걸으면 무슨 반칙일까요?',ans:['트래블링','트레블링','트래블링반칙','트레블링반칙','워킹'],hints:['모둠 수첩에서 [농구 규칙 쪽지]를 다시 읽어 보세요.','쪽지의 첫 번째 반칙 이름입니다.','네 글자이고 "트"로 시작해 "링"으로 끝납니다.']},
{kind:'수학',who:'me',q:MA+' × '+MB+' 의 값은 얼마일까요?',ans:[MS],hints:['답은 '+MS.length+'자리 수입니다. 종이에 세로셈으로 풀어 보세요.','앞의 두 자리는 '+MS.slice(0,2)+'입니다.','끝자리만 빼고 알려 드립니다: '+MS.slice(0,-1)+'□ 끝자리는 '+(MA%10)+' × '+(MB%10)+'의 일의 자리입니다.']},
{kind:'상식',who:'me',q:gk[0],ans:gk[1],hints:gk[2]},
{kind:'체육',who:'friend',q:'배구에서 한 팀은 공을 몇 번 안에 상대 코트로 넘겨야 할까요?'},
{kind:'체육',who:'model',q:'골키퍼가 아닌 선수가 손으로 건드리면 반칙이 되는 공을 공 보관대에서 직접 눌러 보세요.',hints:['모둠 수첩에서 [축구 규칙 쪽지]를 다시 읽어 보세요.','보관대 위 칸을 살펴보세요.','흰 바탕에 검은 점이 있는 공입니다.']}];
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
else if(L.who==='friend'){var n=npcs[0];showCard('lock',title+' · '+NAMES[n.kind]+' 차례',L.q+'\n\n이 문제는 '+NAMES[n.kind]+'만 답을 쓸 수 있습니다. 실제 게임에서는 친구에게 수첩 내용을 말로 알려 줘야 합니다.',[['"3번 안이야!" 하고 알려 주기',function(){unlockNext(NAMES[n.kind]+'가 3번이라고 썼어요. 정답!');},1]]);}
else showCard('lock',title+' · 모둠 전체',L.q,[['용구 창고의 공 보관대로 가기',function(){focus=true;L.shown=nHints(L);$('look').style.display='none';goTo(player,BX,BZ+2.2);npcs.forEach(function(n,i){n.job=null;n.queue=[];n.hold=true;goTo(n,BX-1.6+i*1.4,BZ+3.6);});$('note').textContent='공 보관대에서 알맞은 공을 누르세요';},1]]);}
function submit(){var L=curLock;if(!L)return;var v=normAns($('ans').value);if(!v){$('err').textContent='답을 먼저 써 주세요.';return;}
if(L.ans.some(function(a){return normAns(a)===v;})){var m=NTH[locks]+' 자물쇠가 열렸어요!';hideCard();unlockNext(m);}
else{wrong++;sfx('wrong');card.className='lock';void card.offsetWidth;card.className='lock bad';$('err').textContent='틀렸습니다. 다시 생각해 보세요.';$('ans').value='';}}
$('ok').onclick=submit;$('ans').onkeydown=function(e){if(e.key==='Enter')submit();};$('ans').oninput=function(){$('err').textContent='';};
function flash(key,col){BM[key].forEach(function(m){flashes.push({m:m,c:m.material.color.clone(),t:0.7});m.material.color.set(col);});}
function pickPart(pt){if(pt.name==='축구공'){focus=false;locks=5;done=true;hud();sfx('unlock');BM.sc.forEach(function(m){m.material.color.set('#ffd34d');m.material.emissive=new THREE.Color('#7a5a00');});
$('note').style.display='none';
setTimeout(function(){doorOpen=true;DOOR.gem.visible=false;DOOR.halo.visible=false;phase='done';banner('탈출 성공!',2400);confetti(90);sfx('win');
all.forEach(function(o,i){o.hold=true;o.job=null;o.queue=[];goTo(o,-15+((i%2)?0.55:-0.55),-11.0+i*0.55);});},700);
setTimeout(function(){var s=Math.floor(clock),st=wrong===0?3:wrong<=2?2:1;showCard('win','체육관 탈출!','걸린 시간 '+Math.floor(s/60)+'분 '+(s%60)+'초 · 틀린 횟수 '+wrong+'번 · 살펴본 곳 '+seen+'곳\n\n두 번째 열쇠 조각을 얻었습니다. 복도로 나가 다음 방을 찾으세요.',[['복도로 나가기',function(){parent.postMessage('next','*');},1]],st);},3600);}
else{wrong++;sfx('wrong');flash(pt.key,'#6f6494');toast('그건 '+pt.name+'이에요. 다시 찾아보세요');}}
function scr(v){var q=v.clone().project(cam);return [(q.x+1)/2*window.innerWidth,(1-q.y)/2*window.innerHeight,q.z];}
function nearest(list,e,r){var best=null,bd=r;list.forEach(function(it){var s=scr(it.v);if(s[2]>1)return;var d=Math.hypot(s[0]-e.clientX,s[1]-e.clientY);if(d<bd){bd=d;best=it;}});return best;}
var mode=0,VN=['위','뒤','눈'];
$('vw').onclick=function(){sfx('click');mode=(mode+1)%3;$('vw').textContent='시점: '+VN[mode];};
$('nb').onclick=function(){sfx('click');var L=curLock;notebook(L?askLock:null);};
$('snd').onclick=function(){muted=!muted;$('snd').textContent=muted?'소리 끔':'소리 켬';sfx('click');};
$('fs').onclick=function(){try{var d=document,el=d.documentElement;if(d.fullscreenElement){d.exitFullscreen();}else{var p=el.requestFullscreen&&el.requestFullscreen();if(p&&p.catch)p.catch(function(){toast('이 화면에서는 전체 화면을 쓸 수 없어요');});else if(!el.requestFullscreen)toast('이 화면에서는 전체 화면을 쓸 수 없어요');}}catch(e){toast('이 화면에서는 전체 화면을 쓸 수 없어요');}};
$('go').onclick=function(){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}sfx('unlock');$('title').style.display='none';phase='intro';
say(['오호, 피구를 이기고 여기까지 들어왔군. 제법인데?','하지만 체육관은 내 구역이다. 문은 이미 잠갔다!','이번 수행평가 주제는 경기 규칙이다. 쪽지 4장을 구석구석 숨겨 두었다.','강당, 용구 창고, 화장실까지 다 뒤져야 할 거다. 쪽지를 다 모아서 자물쇠 5개를 풀어라. 규칙을 모르면 못 나간다. 하하하!'],function(){phase='play';started=true;goTo(teacher,8.5,-8);$('top').style.display='flex';$('note').style.display='block';$('note').textContent='강당, 용구 창고, 화장실의 물건을 눌러서 살펴보세요. 쪽지 4장이 숨어 있습니다';banner('체육관',1500);hud();});};
var ray=new THREE.Raycaster(),mp=new THREE.Vector2();
renderer.domElement.addEventListener('pointerdown',function(e){if(cardOpen||!started||looking)return;
if(focus){var pt=nearest(PARTS,e,48);if(pt){pickPart(pt);return;}}
if(lookT>0&&lookT<90){lookT=0;$('look').style.display='none';}
if(!done&&!focus){var it=nearest(OBJ.concat([DOOR]),e,58);if(it){sfx('step');pend=it;goTo(player,it.stand[0],it.stand[1]);ring.position.set(it.stand[0],0.03,it.stand[1]);ringL=0.7;return;}}
mp.x=(e.clientX/window.innerWidth)*2-1;mp.y=-(e.clientY/window.innerHeight)*2+1;
ray.setFromCamera(mp,cam);var hh=ray.intersectObject(floor);
if(hh.length){pend=null;var cq=clampPt(hh[0].point.x,hh[0].point.z),x=cq[0],z=cq[1];goTo(player,x,z);ring.position.set(x,0.03,z);ringL=0.7;sfx('step');}});
function norm(a){while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return a;}
function step(o,dt,t,speed){var dx=o.target.x-o.pos.x,dz=o.target.z-o.pos.z,d=Math.sqrt(dx*dx+dz*dz),walking=d>0.08;
if(walking){var st=Math.min(d,speed*dt);o.pos.x+=dx/d*st;o.pos.z+=dz/d*st;o.face+=norm(Math.atan2(dx,dz)-o.face)*Math.min(1,dt*7);o.wp=(o.wp||0)+st*5.2;}
o.amp=(o.amp||0)+((walking?1:0)-(o.amp||0))*Math.min(1,dt*8);
var A=o.amp,w=o.wp||0,sw=Math.sin(w)*A,idle=Math.sin(t*2.2+o.ph)*0.012*(1-A);
o.g.position.set(o.pos.x,0,o.pos.z);o.m.visible=false;
var md=o.model,u=md.userData;
md.rotation.y=o.face;md.rotation.z=sw*0.045;md.position.y=Math.abs(Math.cos(w))*0.022*A;md.scale.set(1-idle,1+idle,1-idle);
u.feet.forEach(function(m,i){var s=i?-1:1,b=m.userData.b;m.position.z=b.z+s*sw*0.11;m.position.y=b.y+Math.max(0,s*Math.cos(w))*0.06*A;});
u.arms.forEach(function(a,i){var s=i?1:-1;a.forEach(function(m){var b=m.userData.b;m.position.z=b.z+s*sw*0.07;m.position.y=b.y+Math.abs(sw)*0.012;});});
u.head.rotation.z=-sw*0.03+Math.sin(t*1.3+o.ph)*0.06*(1-A);u.head.position.y=Math.abs(Math.cos(w))*0.008*A;
u.bl-=dt;var bk=u.bl<0.12?0.12:1;if(u.bl<0)u.bl=2+Math.random()*3;
u.eyes.forEach(function(m){m.scale.y=m.userData.sy*bk;});
var wg=Math.sin(w*2)*0.05*A+Math.sin(t*3+o.ph)*0.04*(1-A);u.ears.forEach(function(a){a[0].rotation.z=a[1]+wg*(a[1]<0?-1:1);});
return walking;}

var arrT=0,arrTo=null,arrow=new THREE.Group();(function(){var mt=new THREE.MeshBasicMaterial({color:'#ffd34d',depthTest:false,transparent:true}),mo=new THREE.MeshBasicMaterial({color:'#2f2745',depthTest:false,transparent:true});var h=new THREE.Mesh(new THREE.ConeGeometry(0.34,0.6,4),mt);h.rotation.x=Math.PI/2;h.position.z=0.55;h.renderOrder=8;var b=new THREE.Mesh(new THREE.BoxGeometry(0.24,0.24,0.7),mt);b.position.z=-0.05;b.renderOrder=8;var ho=new THREE.Mesh(new THREE.ConeGeometry(0.44,0.76,4),mo);ho.rotation.x=Math.PI/2;ho.position.z=0.57;ho.renderOrder=7;var bo=new THREE.Mesh(new THREE.BoxGeometry(0.36,0.36,0.8),mo);bo.position.z=-0.07;bo.renderOrder=7;arrow.add(ho,bo,h,b);arrow.visible=false;scene.add(arrow);})();
var cp=new THREE.Vector3(0,11,17),cl=new THREE.Vector3(0,1,-2),tp=new THREE.Vector3(),tl=new THREE.Vector3(),t=0,last=performance.now();
cam.position.copy(cp);
function loop(now){var dt=Math.min(0.05,(now-last)/1000);last=now;t+=dt;
if(started&&!done){gt+=dt;hintTick+=dt;if(hintTick>0.25){hintTick=0;if(curLock)drawHints();
if(focus){var ML=LOCKS[4],mn=nHints(ML);if(mn!==ML.shown){ML.shown=mn;if(mn>0){toast('힌트 '+mn+'. '+ML.hints[mn-1]);sfx('clue');if(mn>=3)flash('sc','#ffd34d');}}}
if(found<4&&gt-lastFind>60&&sparkL<=0){var rest=CLUES.filter(function(c){return !c.found;}),c0=rest[Math.floor(Math.random()*rest.length)];spark.position.copy(c0.at.v);spark.visible=true;sparkL=4;arrT=1.2;arrTo=c0.at;lastFind=gt-30;toast('어디선가 무언가 반짝였어요');sfx('clue');}}
clock+=dt;if(Math.floor(clock)!==Math.floor(clock-dt))hud();}
if(arrT>0){arrT-=dt;var ap=player.pos,ax=arrTo.v.x,az=arrTo.v.z,a1=area(ap.x),a2=area(ax);if(a1!==a2){var dq=a1?DR[a1][0]:DR[a2][0];ax=dq[0];az=dq[1];}var afx=Math.sin(player.face),afz=Math.cos(player.face),fp=mode===2&&!focus;arrow.position.set(ap.x+(fp?afx*2.4:0),(fp?1.5:3.0)+Math.sin(t*14)*0.08,ap.z+(fp?afz*2.4:0));arrow.rotation.y=Math.atan2(ax-ap.x,az-ap.z);arrow.visible=true;if(arrT<=0)arrow.visible=false;}
if(sparkL>0){sparkL-=dt;var ss=1.6+Math.sin(t*12)*0.7;spark.scale.set(ss,ss,1);if(sparkL<=0)spark.visible=false;}
if(lookT>0&&lookT<90){lookT-=dt;if(lookT<=0)$('look').style.display='none';}
if(toastT>0){toastT-=dt;if(toastT<=0)$('toast').style.opacity=0;}
if(dlgLines.length){var L=dlgLines[dlgI];if(dlgC<L.length){dlgT+=dt;if(dlgT>0.035){dlgT=0;dlgC++;$('line').textContent=L.slice(0,dlgC);if(dlgC%2===0)sfx('talk');}}}
if(DOOR.gem.visible){DOOR.gem.rotation.y=t*1.5;var gy=3.3+Math.sin(t*2.5)*0.12;DOOR.gem.position.y=gy;DOOR.halo.position.y=gy;var hs=1.3+Math.sin(t*4)*0.15;DOOR.halo.scale.set(hs,hs,1);}
if(ringL>0){ringL-=dt;var rs=1+(0.7-ringL)*1.2;ring.scale.set(rs,rs,rs);ring.material.opacity=Math.max(0,ringL/0.7)*0.9;}
for(var fi=flashes.length-1;fi>=0;fi--){var f=flashes[fi];f.t-=dt;if(f.t<=0){f.m.material.color.copy(f.c);flashes.splice(fi,1);}}
if(doorOpen)doorP.rotation.y+=(-1.95-doorP.rotation.y)*Math.min(1,dt*3);
npcs.forEach(function(o){var moving=walk(o,dt,t,3.0);if(!moving){if(o.job){o.jt=(o.jt||0)+dt;if(o.jt>1.0){o.jt=0;if(o.job.clue&&!o.job.clue.found)mark(o.job,NAMES[o.kind]);else see(o.job);nextJob(o);o.wait=1.5;hud();}}
else if(!o.hold&&started){o.wait-=dt;if(o.wait<0){o.wait=1.5+Math.random()*3;goTo(o,(Math.random()*2-1)*17,-8+Math.random()*19);}}}});
walk(teacher,dt,t,2.4);(function(){var u=teacher.model.userData,sw=Math.sin((teacher.wp||0)*0.55)*(teacher.amp||0);u.legs[0].rotation.x=sw*0.55;u.legs[1].rotation.x=-sw*0.55;u.armsP[0].rotation.x=-sw*0.45;u.armsP[1].rotation.x=sw*0.45;teacher.model.rotation.z=0;})();
if(!walk(player,dt,t,8)&&pend){var q=pend;pend=null;trigger(q);}
var p=player.pos,fx=Math.sin(player.face),fz=Math.cos(player.face),tall=window.innerWidth<window.innerHeight;
if(phase==='title'){tp.set(Math.sin(t*0.16)*22,tall?26:17,(tall?36:27)+Math.cos(t*0.16)*3);tl.set(0,1.2,-2);}
else if(phase==='intro'){tp.set(2.2,1.9,tall?-2.6:-4.6);tl.set(0,1.75,-8.2);}
else if(phase==='done'){tp.set(-10.9,tall?6:4.2,tall?-5.4:-7.2);tl.set(-15,1.1,-12.4);}
else if(focus){tp.set(BX,2.3,BZ+(tall?6.4:4.8));tl.set(BX,1.2,BZ);}
else if(mode===0){tp.set(p.x,tall?15:11.5,p.z+(tall?13:10.5));tl.set(p.x,0.5,p.z-0.8);}
else if(mode===1){tp.set(p.x-fx*4,2.7,p.z-fz*4);tl.set(p.x+fx*2,1.0,p.z+fz*2);}
else{tp.set(p.x+fx*0.3,1.15,p.z+fz*0.3);tl.set(p.x+fx*5,1.0,p.z+fz*5);}
player.g.visible=!(phase==='play'&&mode===2&&!focus);
var k=Math.min(1,dt*(mode===2&&phase==='play'?10:3.5));cp.lerp(tp,k);cl.lerp(tl,k);cam.position.copy(cp);cam.lookAt(cl);
renderer.render(scene,cam);requestAnimationFrame(loop);}
requestAnimationFrame(loop);
setTimeout(function(){
var DT=0;function at(ms,f){DT+=ms;setTimeout(function(){try{f();}catch(e){console.log('demo',e);}},DT);}
function cap(s){parent.postMessage('cap:'+s,'*');}
function btn(i){var b=$('btns').children[i||0];if(b)b.onclick();}

function dlgSkip(){var n=0;while(dlgLines.length&&n++<40)$('say').onclick();}
function goObj(o){pend=o;goTo(player,o.stand[0],o.stand[1]);}
function ob(id){return OBJ.filter(function(o){return o.id===id;})[0];}
CLUES.forEach(function(c){c.at.clue=null;});['cart','piano','wc1','desk'].forEach(function(id,i){var o=ob(id);o.clue=CLUES[i];CLUES[i].at=o;});
at(400,function(){$('go').onclick();cap('④ 체육관 · 피구를 이기면 넓은 강당에서 다시 방탈출이 시작됩니다');});
at(2400,function(){dlgSkip();});
at(300,function(){goObj(ob('t5'));cap('강당, 용구 창고, 화장실을 돌아다니며 단서를 찾습니다');});
at(2500,function(){goObj(ob('cart'));});
at(3300,function(){cap('이 방의 주제는 경기 규칙 · 쪽지마다 종목별 규칙이 적혀 있습니다');});
at(2800,function(){btn(0);CLUES.forEach(function(c){if(!c.found)mark(c.at,'여우');});locks=4;hud();askLock();cap('마지막 자물쇠 · 알맞은 공을 직접 골라야 합니다');});
at(2300,function(){btn(0);});
at(1600,function(){pickPart(PARTS[0]);});
at(1400,function(){pickPart(PARTS[1]);cap('정답은 축구공! 문이 열리고 두 번째 열쇠 조각을 얻습니다');});
at(2800,function(){parent.postMessage('end','*');});
},500);
}
var booted=false;function go(){if(booted)return;booted=true;document.body.style.visibility='visible';boot();}
try{var txt=document.documentElement.textContent;Promise.all([document.fonts.load('400 40px Jua',txt),document.fonts.load('400 16px Jua','0123456789 ×·:/!?')]).then(go,go);}catch(e){go();}
setTimeout(go,7000);
