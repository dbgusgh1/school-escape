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
var carT=ctex(128,128,function(g,w,h){g.fillStyle='#4f8a80';g.fillRect(0,0,w,h);g.fillStyle='#5b9a8f';for(var i=0;i<2;i++)for(var j=0;j<2;j++){g.save();g.translate(32+i*64,32+j*64);g.rotate(Math.PI/4);g.fillRect(-15,-15,30,30);g.restore();}g.fillStyle='rgba(255,255,255,.06)';for(i=0;i<200;i++)g.fillRect(Math.random()*w,Math.random()*h,2,2);},[18,12]);
var woodT=ctex(256,256,function(g,w,h){var cs=['#b98a55','#b2834e','#c0935f','#ab7c48'];for(var r=0;r<8;r++)for(var k=-1;k<3;k++){g.fillStyle=cs[(r*3+k+7)%4];g.fillRect(k*128+r*37%128,r*32,128,32);}g.strokeStyle='rgba(60,35,10,.3)';g.lineWidth=2;for(r=0;r<=8;r++){g.beginPath();g.moveTo(0,r*32);g.lineTo(w,r*32);g.stroke();}},[12,2]);
function bookT(rows,rp){return ctex(512,256,function(g,w,h){g.fillStyle='#5b371c';g.fillRect(0,0,w,h);var cs=['#ef6a5e','#f2b632','#4cb87a','#4c8fe6','#8f74dc','#fbf3e2','#f08a3c','#c0392b','#2c6b58'],rh=h/rows;for(var r=0;r<rows;r++){var x=6;g.fillStyle='#3d2412';g.fillRect(0,(r+1)*rh-7,w,7);while(x<w-12){var bw=10+Math.random()*16,bh=rh*0.55+Math.random()*rh*0.3;g.fillStyle=cs[Math.floor(Math.random()*cs.length)];g.fillRect(x,(r+1)*rh-7-bh,bw,bh);g.fillStyle='rgba(0,0,0,.22)';g.fillRect(x+bw-3,(r+1)*rh-7-bh,3,bh);x+=bw+1.5;}}},rp);}
function slab(w,d,x,z,t,y){var m=new THREE.Mesh(box(w,0.4,d),TXM(t));m.position.set(x,(y||0)-0.2,z);m.receiveShadow=true;room.add(m);return m;}
slab(36.5,24.5,0,0,carT);
var floor=new THREE.Mesh(new THREE.PlaneGeometry(90,60),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));floor.rotation.x=-Math.PI/2;floor.position.y=0.001;room.add(floor);
var floor2=new THREE.Mesh(new THREE.PlaneGeometry(36,6),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));floor2.rotation.x=-Math.PI/2;floor2.position.set(0,1.5,-9);room.add(floor2);
function wall(w,h,d,x,z,rp){tbox(room,w,h,d,wallT(rp||Math.max(1,(w+d)/3.2)),x,h/2,z);add(room,box(w+0.14,0.24,d+0.14),'#e0b040',x,h+0.12,z);}
wall(36.5,5.4,0.5,0,-12.25);wall(0.5,5.4,6.4,-18.25,-9.05);wall(0.5,5.4,6.4,18.25,-9.05);wall(0.5,2.8,18.2,-18.25,3.15);wall(0.5,2.8,18.2,18.25,3.15);
var plat=new THREE.Mesh(box(36,1.5,6),M('#7a4a2b'));plat.position.set(0,0.75,-9);plat.receiveShadow=true;room.add(plat);
var ptop=new THREE.Mesh(new THREE.PlaneGeometry(36,6),TXM(woodT));ptop.rotation.x=-Math.PI/2;ptop.position.set(0,1.505,-9);ptop.receiveShadow=true;room.add(ptop);
pic(room,31,1.5,bookT(1,[5,1]),-2.5,0.75,-5.99);add(room,box(36,0.12,0.3),'#e0b040',0,1.5,-5.95);
for(var rx=-17.5;rx<=13;rx+=2.18)add(room,cyl(0.05,0.9),'#6f4526',rx,1.95,-6.05);add(room,box(31.2,0.09,0.12),'#a8703f',-2.4,2.42,-6.05);add(room,box(1.1,0.09,0.12),'#a8703f',17.5,2.42,-6.05);add(room,cyl(0.05,0.9),'#6f4526',17.1,1.95,-6.05);
for(var sk=0;sk<6;sk++){var st=add(room,box(3.8,(sk+1)*0.25,0.84),sk%2?'#a8703f':'#b98850',15,(sk+1)*0.125,-1.42-sk*0.833);st.castShadow=true;st.receiveShadow=true;}
add(room,box(0.14,0.9,5.2),'#6f4526',13,0.95,-3.5).rotation.x=-0.29;add(room,box(0.14,0.9,5.2),'#6f4526',17,0.95,-3.5).rotation.x=-0.29;
var OBJ=[];function obj(id,name,x,y,z,sx,sz,msg){OBJ.push({id:id,name:name,v:new THREE.Vector3(x,y,z),stand:[sx,sz],msg:msg,zone:z<-6?1:(x<1&&z<4.5)?2:0});}
function at(x,z,ry,y){var g=new THREE.Group();g.position.set(x,y||0,z);g.rotation.y=ry||0;room.add(g);return g;}
function sh(m){m.castShadow=true;return m;}
function sign(text,x,y,z,w,col){pic(room,w||1.3,0.4,ctex(360,110,function(g,W,Hh){g.fillStyle=col||'#fbf3e2';rr(g,4,4,W-8,Hh-8,18);g.fill();g.strokeStyle='#2f2745';g.lineWidth=8;g.stroke();g.fillStyle='#2f2745';g.font='52px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText(text,W/2,60);}),x,y,z);}
var G0,bkA=bookT(3,[2,1]),bkB=bookT(3,[2,1]);
[['체육사',-14,'옛날 체육 교과서가 꽂혀 있어요. 표지가 다 바랬어요.'],['올림픽',-10,'올림픽 화보집을 넘겨 봤어요. 사진만 가득해요.'],['구기 종목',-6,'축구, 농구, 배구 책이 뒤섞여 있어요.'],['육상',-2,'달리기 책 사이에 만화책이 숨어 있어요. 단서는 아니에요…']].forEach(function(q,i){var x=q[1];sh(add(room,box(1.0,2.3,8),'#7a4a2b',x,1.15,-0.5));pic(room,8,2.2,i%2?bkA:bkB,x-0.51,1.15,-0.5,-Math.PI/2);pic(room,8,2.2,i%2?bkB:bkA,x+0.51,1.15,-0.5,Math.PI/2);add(room,box(1.1,0.1,8.1),'#5b371c',x,2.33,-0.5);
sign(q[0],x,1.75,3.52,0.96,'#f2c14e');obj('sh'+i,q[0]+' 서가',x,1.3,3.6,x,4.5,q[2].replace(' 단서는 아니에요…',''));});
G0=at(-12.55,-2);[-0.28,0.28].forEach(function(z){var l=add(G0,box(0.07,2.5,0.07),'#c99a62',0.2,1.2,z);l.rotation.z=0.2;});[0.45,0.95,1.45,1.95].forEach(function(y){add(G0,box(0.06,0.06,0.6),'#c99a62',0.42-y*0.2,y,0);});
obj('ladder','사다리',-12.4,1.3,-2,-12,-0.6,'맨 위 칸까지 올라가 봤어요. 먼지만 한가득이에요.');
G0=at(-8,-3.2);sh(add(G0,box(0.8,0.08,1.2),'#8d93a8',0,0.35,0));add(G0,box(0.8,0.08,1.2),'#8d93a8',0,0.85,0);[[-0.36,-0.56],[0.36,-0.56],[-0.36,0.56],[0.36,0.56]].forEach(function(q){add(G0,box(0.05,1.0,0.05),'#6f7488',q[0],0.5,q[1]);});['#ef6a5e','#4c8fe6','#f2b632','#4cb87a'].forEach(function(c,i){add(G0,box(0.5,0.34,0.14),c,0,1.06,-0.4+i*0.26);});
obj('cart','책 수레',-8,0.9,-3.2,-8,-1.9,'반납된 책들이에요. 한 권씩 털어 봤지만 책갈피뿐이에요.');
G0=at(-4,0.4);[['#4c8fe6',0,0.1],['#ef6a5e',0.05,0.3],['#f2b632',-0.04,0.5],['#4cb87a',0.03,0.7],['#8f74dc',0.3,0.1],['#fbf3e2',0.32,0.28]].forEach(function(q,i){var b=add(G0,box(0.5,0.18,0.36),q[0],i<4?q[1]:0.55,q[2],i<4?0:0.3);b.rotation.y=i*0.4;b.castShadow=true;});
obj('pile','쌓인 책 더미',-4,0.5,0.5,-4,1.8,'맨 밑의 책까지 꺼내 봤어요. 다시 쌓느라 힘들었어요.');
G0=at(-16,-3.6);sh(add(G0,box(0.9,0.5,0.9),'#c0392b',0,0.45,0));add(G0,box(0.9,0.9,0.2),'#c0392b',0,0.9,-0.4);add(G0,box(0.6,0.02,0.6),'#fbf3e2',0.9,0.01,0.3);add(G0,cyl(0.05,1.2),'#2f2745',0.95,0.6,-0.3);add(G0,S,'#ffe08a',0.95,1.3,-0.3,0.22,0.16,0.22);
obj('nook','구석 의자',-16,0.8,-3.6,-16,-2.2,'방석 밑까지 들춰 봤어요. 과자 부스러기가 나왔어요.');
[-2.5,2.5].forEach(function(z,i){G0=at(7,z);sh(add(G0,box(4,0.12,1.6),'#c99a62',0,0.86,0));[[-1.8,-0.6],[1.8,-0.6],[-1.8,0.6],[1.8,0.6]].forEach(function(q){add(G0,box(0.1,0.82,0.1),'#8a5733',q[0],0.41,q[1]);});
add(G0,cyl(0.04,0.5),'#2f2745',0,1.17,0);add(G0,S,i?'#4cb87a':'#f2b632',0,1.48,0,0.26,0.14,0.26);add(G0,box(0.5,0.04,0.36),'#fbf3e2',-1.1,0.94,0.2);add(G0,box(0.46,0.06,0.34),'#4c8fe6',1.2,0.95,-0.2);
[-1.2,0,1.2].forEach(function(x){add(G0,S,'#ef6a5e',x,0.42,1.25,0.26,0.1,0.26);add(G0,S,'#ef6a5e',x,0.42,-1.25,0.26,0.1,0.26);});
obj('rt'+i,i?'창가 쪽 열람석':'안쪽 열람석',7,1.1,z,7,z+1.55,i?'누가 펼쳐 놓은 공책이 있어요. 낙서뿐이에요.':'책상 밑에 껌이 붙어 있어요. 못 본 걸로 해요.');});
G0=at(11.2,-4.9);add(G0,box(1.6,1.5,0.4),'#8a5733',0,0.75,0);[0.5,0.9,1.3].forEach(function(y,i){add(G0,box(1.4,0.02,0.34),'#fbf3e2',0,y,0.06).rotation.x=0.5;add(G0,cyl(0.02,1.5),'#6f4526',0,y+0.12,0.2).rotation.z=Math.PI/2;});
obj('news','신문 걸이',11.2,1.0,-4.8,11.2,-3.5,'오늘 자 신문이에요. 스포츠면만 누가 오려 갔어요.');
pic(room,2.6,1.5,ctex(416,240,function(g,w,h){g.fillStyle='#b98850';g.fillRect(0,0,w,h);g.strokeStyle='#6f4526';g.lineWidth=14;g.strokeRect(0,0,w,h);[['#fbf3e2',30,30,110,80],['#ffe37d',160,26,100,70],['#bfe6f2',280,34,104,84],['#ffd0c8',40,130,130,80],['#fbf3e2',200,120,90,90],['#d3f3e4',306,136,80,70]].forEach(function(q){g.fillStyle=q[0];g.fillRect(q[1],q[2],q[3],q[4]);g.fillStyle='rgba(0,0,0,.3)';for(var k=0;k<3;k++)g.fillRect(q[1]+10,q[2]+16+k*16,q[3]-20,4);g.fillStyle='#ef6a5e';g.beginPath();g.arc(q[1]+q[3]/2,q[2]+6,5,0,7);g.fill();});}),17.96,1.6,6,-Math.PI/2);
obj('board','게시판',17.9,1.6,6,16.5,6,'"이달의 다독왕"과 "도서관에서는 조용히" 안내문이에요.');
add(room,cyl(0.36,0.5),'#c9764a',16.9,0.25,2.2);add(room,S,'#4cb87a',16.9,0.95,2.2,0.45,0.5,0.45);add(room,S,'#3f9a6c',16.65,1.25,2.3,0.28,0.3,0.28);add(room,S,'#5fc78a',17.05,1.3,2.0,0.26,0.28,0.26);
obj('plant','화분',16.9,1.0,2.2,15.7,2.6,'잎사귀 사이를 뒤져 봤지만 흙뿐이에요.');
G0=at(-12,8.5);sh(add(G0,box(5,1.0,1.4),'#8a5733',0,0.5,0));add(G0,box(5.1,0.1,1.5),'#a8703f',0,1.05,0);add(G0,box(0.7,0.5,0.06),'#2f2745',-1.4,1.4,0);add(G0,box(0.2,0.2,0.2),'#2f2745',-1.4,1.15,0);add(G0,box(0.5,0.3,0.36),'#4c8fe6',0.4,1.25,0);add(G0,box(0.5,0.2,0.36),'#ef6a5e',0.42,1.5,0.02);add(G0,cyl(0.1,0.24),'#f2b632',1.6,1.22,0.2);sign('대출 · 반납',-12,0.55,9.22,2.2);
obj('desk','대출 반납대',-12,1.2,8.6,-12,10.3,'도장과 대출 카드가 있어요. 사서 선생님은 퇴근하셨나 봐요.');
G0=at(-5,9.6);add(G0,box(0.9,0.9,0.7),'#6f7488',0,0.45,0);add(G0,box(0.9,0.62,0.08),'#2f2745',0,1.3,-0.1);var scrM=add(G0,box(0.78,0.5,0.02),'#7fd0ff',0,1.3,-0.05);scrM.material=new THREE.MeshBasicMaterial({color:'#9fe0ff'});add(G0,box(0.7,0.05,0.3),'#2f2745',0,0.93,0.15);sign('도서 검색',-5,2.0,9.55,1.2,'#bfe6f2');
obj('pc','도서 검색대',-5,1.3,9.6,-5,8.2,'');
G0=at(-17.2,10.4);sh(add(G0,box(0.9,1.1,0.9),'#4c8fe6',0,0.55,0));add(G0,box(0.6,0.08,0.1),'#2f2745',0.46,0.85,0);
obj('drop','도서 반납함',-17.2,0.9,10.4,-15.9,10.2,'손을 넣어 봤어요. 텅 비어 있어요.');
G0=at(16.8,9.5);sh(add(G0,box(1.0,1.0,1.2),'#e6e2d8',0,0.5,0));add(G0,box(1.0,0.14,1.2),'#8d93a8',0,1.07,0);add(G0,box(0.3,0.03,0.5),'#fbf3e2',-0.56,0.6,0);
obj('copy','복사기',16.8,1.0,9.5,15.4,9.5,'복사 버튼을 눌러 봤어요. "용지 없음"이래요.');
G0=at(8,10.9);sh(add(G0,box(2.4,1.3,0.5),'#8a5733',0,0.65,0));[0.45,0.85].forEach(function(y){['#ef6a5e','#4c8fe6','#f2b632','#4cb87a','#8f74dc'].forEach(function(c,i){var mz=add(G0,box(0.38,0.34,0.03),c,-0.92+i*0.46,y+0.1,-0.27);mz.rotation.x=0.25;});});
obj('mag','잡지 진열대',8,1.0,10.8,8,9.5,'스포츠 잡지를 한 권씩 넘겨 봤어요. 광고만 많아요.');
sh(add(room,S,'#f08a3c',12.6,0.42,7,0.8,0.45,0.8));add(room,S,'#f4a259',12.6,0.75,6.7,0.55,0.4,0.4);
obj('bean','빈백 소파',12.6,0.7,7,11.3,7.7,'앉아 봤더니 너무 편해요. 겨우 일어났어요.');
var winT=ctex(512,320,function(g,w,h){var gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#7463b8');gr.addColorStop(0.5,'#f39a6c');gr.addColorStop(1,'#ffd98f');g.fillStyle=gr;g.fillRect(0,0,w,h);
g.fillStyle='#fff3c4';g.beginPath();g.arc(350,210,44,0,7);g.fill();g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(140,90,90,18,0,0,7);g.fill();g.beginPath();g.ellipse(400,60,70,14,0,0,7);g.fill();
g.fillStyle='#4a3d74';g.fillRect(0,250,w,70);g.fillRect(40,200,90,60);g.fillRect(170,222,120,40);g.fillRect(420,190,70,70);g.fillStyle='#ffe9a8';for(var i=0;i<5;i++)g.fillRect(52+i*16,212,8,10);
g.strokeStyle='#fbf3e2';g.lineWidth=26;g.strokeRect(0,0,w,h);g.lineWidth=12;g.beginPath();g.moveTo(w/2,0);g.lineTo(w/2,h);g.moveTo(0,h/2);g.lineTo(w,h/2);g.stroke();});

pic(room,2.7,1.7,winT,-17.96,1.72,7,Math.PI/2,true);add(room,box(0.16,0.1,2.9),'#fbf3e2',-17.92,0.83,7);
obj('win0','창문',-17.9,1.7,7,-16.6,7,'창문은 잠겨 있어요. 운동장에 가로등이 켜졌어요.');
sh(add(room,box(0.9,0.6,0.7),'#c99a62',3,0.3,10.9));add(room,box(0.5,0.08,0.3),'#ef6a5e',2.9,0.64,10.9);add(room,S,'#4c8fe6',3.2,0.7,10.85,0.12,0.12,0.12);sign('분실물',3,0.32,11.26,0.8);
obj('lost','분실물 상자',3,0.6,10.9,3,9.7,'실내화 한 짝, 줄넘기, 이름 없는 필통이 있어요.');
/* 2층 */
var UP=1.5,BM={},BX=4,BZ=-11.9;
var mapT=ctex(1024,512,function(g,w,h){g.fillStyle='#8fc9e8';g.fillRect(0,0,w,h);g.fillStyle='#8ccf8a';g.strokeStyle='#3f8a5a';g.lineWidth=4;
function blob(p){g.beginPath();g.moveTo(p[0],p[1]);for(var i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fill();g.stroke();}
blob([70,110,150,70,270,80,300,140,250,200,230,250,190,270,150,220,100,190]);blob([250,290,320,280,370,330,350,420,310,470,280,400,260,340]);
blob([470,110,520,90,560,100,580,140,540,170,490,160]);blob([470,200,560,190,610,250,590,350,550,410,510,360,480,280]);
blob([590,90,700,60,860,70,930,110,900,170,880,150,870,210,820,240,760,230,720,270,660,210,610,170]);blob([850,330,930,320,960,370,920,400,860,390]);
g.fillStyle='#fbf3e2';g.fillRect(0,0,w,44);g.fillStyle='#2f2745';g.font='32px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText('세계 지도 · 올림픽이 열린 도시',w/2,24);
g.font='26px '+FONT;g.textAlign='left';[['아테네',0.566,0.289,8,26],['파리',0.506,0.228,-66,-14],['로스앤젤레스',0.172,0.311,-60,34],['서울',0.853,0.292,14,-12],['시드니',0.92,0.689,-92,8],['리우데자네이루',0.38,0.628,14,8]].forEach(function(q){g.fillStyle='#2f2745';g.fillText(q[0],q[1]*w+q[3],q[2]*h+q[4]);});});
add(room,box(7.3,3.8,0.12),'#6f4526',BX,3.2+0,BZ-0.3+0.02).position.set(BX,3.25,-11.97);pic(room,7,3.5,mapT,BX,3.25,-11.9,0,true);
var PINS=[['아테네','athens',0.566,0.289],['파리','paris',0.506,0.228],['로스앤젤레스','la',0.172,0.311],['서울','seoul',0.853,0.292],['시드니','sydney',0.92,0.689],['리우데자네이루','rio',0.38,0.628]].map(function(q){var px=BX+(q[2]-0.5)*7,py=3.25+1.75-q[3]*3.5,m=add(room,S,'#ef6a5e',px,py,-11.84,0.1,0.1,0.1);BM[q[1]]=[m];return [q[0],q[1],px-BX,py];});
obj('body','세계 지도',BX,3.2,-11.85,BX,-10.1,'도시마다 빨간 핀이 꽂혀 있어요.');
G0=at(-5,-11.4,0,UP);sh(add(G0,box(2.6,2.2,0.7),'#5b371c',0,1.1,0));pic(G0,2.4,2.0,bookT(3,[1,1]),0,1.1,0.36);add(G0,box(2.7,0.1,0.8),'#3d2412',0,2.25,0);
obj('old','고서 선반',-5,2.8,-11.3,-5,-9.9,'아주 오래된 책이에요. 넘기다가 찢어질 뻔했어요.');
[[10.4,3.2],[11.6,3.5],[12.8,3.1]].forEach(function(q,i){add(room,box(0.9,0.74,0.06),'#6f4526',q[0],q[1],-11.96);pic(room,0.76,0.6,ctex(128,100,function(g,w,h){g.fillStyle=['#d9cfb8','#c9d6c0','#d6c6b6'][i];g.fillRect(0,0,w,h);g.fillStyle='#8a7a66';g.fillRect(0,64,w,36);for(var k=0;k<5;k++){g.fillStyle='#5a4a3a';g.beginPath();g.arc(18+k*23,52,7,0,7);g.fill();g.fillRect(12+k*23,58,12,22);}}),q[0],q[1],-11.92);});
obj('photo','옛날 체육대회 사진',11.6,3.3,-11.9,11.6,-10.2,'흑백 사진 속 학생들이 줄다리기를 하고 있어요.');
G0=at(15.4,-9.6,-0.6,UP);sh(add(G0,box(1.1,0.5,1.0),'#8f74dc',0,0.45,0));add(G0,box(1.1,1.0,0.24),'#8f74dc',0,0.95,-0.42);add(G0,box(0.2,0.3,1.0),'#7a62c4',-0.55,0.8,0);add(G0,box(0.2,0.3,1.0),'#7a62c4',0.55,0.8,0);
obj('arm','안락의자',15.4,2.3,-9.6,14.2,-8.6,'쿠션 틈에 손을 넣어 봤어요. 동전 하나가 나왔어요.');
var chest=new THREE.Group();
add(chest,box(1.5,0.8,1),'#7a4a2b',0,0.4,0);add(chest,cyl(0.5,1.5),'#8a5733',0,0.8,0).rotation.z=Math.PI/2;
add(chest,box(1.56,0.12,1.06),'#e0b040',0,0.8,0);add(chest,box(0.14,0.84,1.04),'#e0b040',-0.5,0.42,0);add(chest,box(0.14,0.84,1.04),'#e0b040',0.5,0.42,0);add(chest,S,'#e0b040',0,0.75,0.52,0.16,0.2,0.06);
chest.position.set(-16.4,UP,-9.6);chest.rotation.y=0.5;room.add(chest);obj('chest','낡은 상자',-16.4,2.4,-9.6,-15.2,-8.7,'뚜껑을 열어 보니 오래된 호루라기만 있어요.');
G0=at(-9.4,-11.5,0,UP);sh(add(G0,box(0.8,2.6,0.6),'#6f4526',0,1.3,0));var cf=add(G0,cyl(0.3,0.06),'#fbf3e2',0,2.1,0.31);cf.rotation.x=Math.PI/2;add(G0,box(0.03,0.2,0.02),'#2f2745',0,2.16,0.35);add(G0,cyl(0.1,0.03),'#f2c14e',0,1.0,0.32).rotation.x=Math.PI/2;add(G0,box(0.03,0.7,0.02),'#f2c14e',0,1.35,0.32);
obj('gclock','괘종시계',-9.4,3.2,-11.4,-9.4,-10.1,'똑딱, 똑딱. 추만 흔들리고 있어요.');
add(room,box(3.2,0.03,2.2),'#c0392b',4,1.52,-9.2);add(room,box(2.8,0.035,1.8),'#f2c14e',4,1.52,-9.2);
var dg=at(0,0,0,UP);
var doorT=ctex(256,368,function(g,w,h){g.fillStyle='#8a5733';g.fillRect(0,0,w,h);g.strokeStyle='rgba(50,25,8,.25)';for(var i=0;i<40;i++){var x=Math.random()*w;g.beginPath();g.moveTo(x,0);g.lineTo(x+Math.random()*8-4,h);g.stroke();}
g.fillStyle='#6f4526';rr(g,30,200,196,140,12);g.fill();g.fillStyle='#bfe3f5';rr(g,54,34,148,120,12);g.fill();g.strokeStyle='#5b371c';g.lineWidth=10;rr(g,54,34,148,120,12);g.stroke();g.fillStyle='rgba(255,255,255,.5)';g.fillRect(70,48,26,90);});

pic(dg,1.5,2.2,null,-13,1.15,-11.985).material=new THREE.MeshBasicMaterial({color:'#fff0b8'});
var doorP=new THREE.Group();doorP.position.set(-13.8,0,-11.93);dg.add(doorP);
var doorM=new THREE.Mesh(box(1.6,2.3,0.12),TXM(doorT));doorM.position.set(0.8,1.15,0);doorM.castShadow=true;doorP.add(doorM);
add(doorP,S,'#e0b040',1.42,1.1,0.1,0.07,0.07,0.07);
add(dg,box(1.9,0.16,0.2),'#e0b040',-13,2.38,-11.91);add(dg,box(0.14,2.4,0.2),'#e0b040',-13.88,1.2,-11.91);add(dg,box(0.14,2.4,0.2),'#e0b040',-12.12,1.2,-11.91);
sign('나가는 문',-13,UP+2.66,-11.96,1.2);

var OB=[[-18,13.1,-6.3,-5.7],[16.9,18,-6.3,-5.7],[12.75,13.1,-6,-1],[16.9,17.25,-6,-1],[-14.5,-13.5,-4.5,3.5],[-10.5,-9.5,-4.5,3.5],[-6.5,-5.5,-4.5,3.5],[-2.5,-1.5,-4.5,3.5],[5,9,-3.3,-1.7],[5,9,1.7,3.3],[-14.5,-9.5,7.8,9.2]];
function blocked(x,z){if(!(x>=-17.4&&x<=17.4&&z>=-11.5&&z<=11.6))return true;for(var i=0;i<OB.length;i++){var o=OB[i];if(x>o[0]-0.32&&x<o[1]+0.32&&z>o[2]-0.32&&z<o[3]+0.32)return true;}return false;}
function los(x0,z0,x1,z1){var d=Math.hypot(x1-x0,z1-z0),n=Math.ceil(d/0.25);for(var i=1;i<=n;i++){var k=i/n;if(blocked(x0+(x1-x0)*k,z0+(z1-z0)*k))return false;}return true;}
var GS=0.5,GXN=71,GZN=48,FREE=[];
function gx(i){return -17.5+i*GS;}function gz(j){return -11.75+j*GS;}
(function(){for(var j=0;j<GZN;j++)for(var i=0;i<GXN;i++)FREE.push(!blocked(gx(i),gz(j)));})();
function nearCell(x,z){var bi=-1,bd=1e9;if(!(x===x&&z===z))return 35+24*GXN;var ci=Math.round((x+17.5)/GS),cj=Math.round((z+11.75)/GS);
for(var r=0;r<12&&bi<0;r++)for(var j=cj-r;j<=cj+r;j++)for(var i=ci-r;i<=ci+r;i++){if(i<0||j<0||i>=GXN||j>=GZN||!FREE[i+j*GXN])continue;var d=(gx(i)-x)*(gx(i)-x)+(gz(j)-z)*(gz(j)-z);if(d<bd){bd=d;bi=i+j*GXN;}}
return bi<0?35+24*GXN:bi;}
function route(x0,z0,x1,z1){if(blocked(x1,z1)){var c=nearCell(x1,z1);x1=gx(c%GXN);z1=gz(Math.floor(c/GXN));}
if(!blocked(x0,z0)&&los(x0,z0,x1,z1))return [[x1,z1]];
var s=nearCell(x0,z0),e=nearCell(x1,z1),nx=new Int32Array(GXN*GZN).fill(-2),q=[e],h=0;nx[e]=-1;
while(h<q.length&&nx[s]===-2){var c=q[h++],ci=c%GXN,cj=Math.floor(c/GXN);for(var dj=-1;dj<=1;dj++)for(var di=-1;di<=1;di++){if(!di&&!dj)continue;var i=ci+di,j=cj+dj;if(i<0||j<0||i>=GXN||j>=GZN)continue;var n=i+j*GXN;if(!FREE[n]||nx[n]!==-2)continue;if(di&&dj&&(!FREE[ci+di+cj*GXN]||!FREE[ci+(cj+dj)*GXN]))continue;nx[n]=c;q.push(n);}}
if(nx[s]===-2)return [[x1,z1]];var pts=[],c2=s,guard=0;while(c2!==-1&&guard++<4000){pts.push([gx(c2%GXN),gz(Math.floor(c2/GXN))]);c2=nx[c2];}pts.push([x1,z1]);
var out=[],cur=[x0,z0],k=0;if(blocked(x0,z0)){out.push(pts[0]);cur=pts[0];k=1;}
while(k<pts.length){var m=pts.length-1;while(m>k&&!los(cur[0],cur[1],pts[m][0],pts[m][1]))m--;out.push(pts[m]);cur=pts[m];k=m+1;}return out;}
function floorY(x,z){if(z<-6)return 1.5;if(x>13.1&&x<16.9&&z<-1)return 1.5*(-1-z)/5;return 0;}

function goTo(o,x,z){var r=route(o.pos.x,o.pos.z,x,z),q=r.shift();o.path=r;o.target.set(q[0],0,q[1]);}
function walk(o,dt,t,sp){var m=step(o,dt,t,sp);if(!m&&o.path&&o.path.length){var q=o.path.shift();o.target.set(q[0],0,q[1]);return true;}return m;}
function clampPt(x,z){x=Math.max(-17.3,Math.min(17.3,x));z=Math.max(-11.4,Math.min(11.5,z));if(blocked(x,z)){var c=nearCell(x,z);return [gx(c%GXN),gz(Math.floor(c/GXN))];}return [x,z];}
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
var player=makeChar('b',0,7,0,0);player.face=Math.PI;
var npcs=[makeChar('b',-3,6.4,3,10),makeChar('b',3,7,1,7),makeChar('b',1.5,8.6,2,8)];
var teacher=makeChar('r',1,-2.5,2,0);teacher.face=0;teacher.g.scale.set(1,1,1);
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
{topic:'고대 올림픽',text:'고대 올림픽은 기원전 776년, 그리스의 올림피아에서 처음 열렸습니다. 4년마다 한 번씩 열렸고, 대회 기간에는 전쟁도 멈췄다고 합니다.'},
{topic:'근대 올림픽',text:'근대 올림픽 제1회 대회는 1896년 그리스 아테네에서 열렸습니다. 프랑스의 쿠베르탱이 올림픽을 다시 살리자고 제안했습니다.'},
{topic:'우리나라의 올림픽',text:'1988년 서울에서 제24회 하계 올림픽이 열렸습니다. 2018년에는 평창에서 동계 올림픽이 열렸습니다.'},
{topic:'올림픽의 상징',text:'오륜기의 동그라미 다섯 개는 다섯 대륙을 뜻합니다. 올림픽 표어는 "더 빨리, 더 높이, 더 힘차게 — 다 함께"입니다.'}];
(function(){function pick(z){var a=OBJ.filter(function(o){return o.zone===z&&!o.clue&&o.id!=='body'&&o.id!=='pc';});return a[Math.floor(Math.random()*a.length)];}var ord=[0,1,2,0].sort(function(){return Math.random()-0.5;});CLUES.forEach(function(c,k){var o=pick(ord[k]);o.clue=c;c.at=o;});})();
var DOOR={id:'door',name:'나가는 문',v:new THREE.Vector3(-13,2.8,-11.85),stand:[-13,-10.4]};
DOOR.gem=new THREE.Mesh(new THREE.OctahedronGeometry(0.24),new THREE.MeshLambertMaterial({color:'#f2c14e',emissive:'#8a6a10'}));DOOR.gem.position.set(-13,4.8,-11.5);DOOR.gem.visible=false;scene.add(DOOR.gem);
DOOR.halo=new THREE.Sprite(new THREE.SpriteMaterial({map:haloT,color:'#ffe08a',transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));DOOR.halo.position.copy(DOOR.gem.position);DOOR.halo.visible=false;scene.add(DOOR.halo);
var spark=new THREE.Sprite(new THREE.SpriteMaterial({map:haloT,color:'#fff2b0',transparent:true,depthWrite:false,depthTest:false,blending:THREE.AdditiveBlending}));spark.visible=false;scene.add(spark);var sparkL=0;
var PARTS=PINS.map(function(q){return {name:q[0],key:q[1],v:new THREE.Vector3(BX+q[2],q[3],-11.8)};});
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
var pcT=-99;function trigger(o){if(done)return;
if(o.id==='pc'){see(o);hud();sfx('look');var rs=CLUES.filter(function(c){return !c.found;});if(!rs.length){showCard('info','도서 검색대','검색어: 체육의 역사\n\n검색 결과가 없습니다. 쪽지를 이미 다 찾았습니다.',[['확인',null,1]]);return;}
if(gt-pcT<40){showCard('info','도서 검색대','화면이 꺼져 있습니다. '+Math.ceil(40-(gt-pcT))+'초 뒤에 다시 켜집니다.',[['확인',null,1]]);return;}
pcT=gt;var c9=rs[Math.floor(Math.random()*rs.length)];showCard('info','도서 검색대','검색어: 체육의 역사\n\n검색 결과 1건\n자료가 있는 곳: '+c9.at.name+'\n\n화면이 지직거리더니 꺼졌습니다. 40초 뒤에 다시 검색할 수 있습니다.',[['확인',null,1]]);return;}
if(o.id==='door'){if(found<4){showCard('info','잠긴 문','자물쇠가 다섯 개 달려 있습니다. 서가와 열람석, 2층에 숨겨진 쪽지 4장을 모두 모아야 문제를 읽을 수 있습니다. (지금 '+found+'/4)',[['알겠어요']]);return;}askLock();return;}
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
{kind:'체육',who:'me',q:'근대 올림픽 제1회 대회가 열린 도시는 어디일까요?',ans:['아테네','그리스아테네','아테네그리스'],hints:['모둠 수첩에서 [근대 올림픽 쪽지]를 다시 읽어 보세요.','그리스의 수도입니다.','세 글자이고 "아"로 시작해 "네"로 끝납니다.']},
{kind:'수학',who:'me',q:MA+' × '+MB+' 의 값은 얼마일까요?',ans:[MS],hints:['답은 '+MS.length+'자리 수입니다. 종이에 세로셈으로 풀어 보세요.','앞의 두 자리는 '+MS.slice(0,2)+'입니다.','끝자리만 빼고 알려 드립니다: '+MS.slice(0,-1)+'□ 끝자리는 '+(MA%10)+' × '+(MB%10)+'의 일의 자리입니다.']},
{kind:'상식',who:'me',q:gk[0],ans:gk[1],hints:gk[2]},
{kind:'체육',who:'friend',q:'고대 올림픽이 처음 열린 해는 기원전 몇 년일까요?'},
{kind:'체육',who:'model',q:'1988년에 하계 올림픽이 열린 도시를 2층 세계 지도에서 직접 눌러 보세요.',hints:['모둠 수첩에서 [우리나라의 올림픽 쪽지]를 다시 읽어 보세요.','지도의 오른쪽, 아시아를 살펴보세요.','우리나라의 수도입니다.']}];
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
else if(L.who==='friend'){var n=npcs[0];showCard('lock',title+' · '+NAMES[n.kind]+' 차례',L.q+'\n\n이 문제는 '+NAMES[n.kind]+'만 답을 쓸 수 있습니다. 실제 게임에서는 친구에게 수첩 내용을 말로 알려 줘야 합니다.',[['"기원전 776년이야!" 하고 알려 주기',function(){unlockNext(NAMES[n.kind]+'가 776년이라고 썼어요. 정답!');},1]]);}
else showCard('lock',title+' · 모둠 전체',L.q,[['2층 세계 지도로 가기',function(){focus=true;L.shown=nHints(L);$('look').style.display='none';goTo(player,BX,-9.4);npcs.forEach(function(n,i){n.job=null;n.queue=[];n.hold=true;goTo(n,BX-1.6+i*1.4,-8.2);});$('note').textContent='세계 지도에서 알맞은 도시의 핀을 누르세요';},1]]);}
function submit(){var L=curLock;if(!L)return;var v=normAns($('ans').value);if(!v){$('err').textContent='답을 먼저 써 주세요.';return;}
if(L.ans.some(function(a){return normAns(a)===v;})){var m=NTH[locks]+' 자물쇠가 열렸어요!';hideCard();unlockNext(m);}
else{wrong++;sfx('wrong');card.className='lock';void card.offsetWidth;card.className='lock bad';$('err').textContent='틀렸습니다. 다시 생각해 보세요.';$('ans').value='';}}
$('ok').onclick=submit;$('ans').onkeydown=function(e){if(e.key==='Enter')submit();};$('ans').oninput=function(){$('err').textContent='';};
function flash(key,col){BM[key].forEach(function(m){flashes.push({m:m,c:m.material.color.clone(),t:0.7});m.material.color.set(col);});}
function pickPart(pt){if(pt.name==='서울'){focus=false;locks=5;done=true;hud();sfx('unlock');BM.seoul.forEach(function(m){m.material.color.set('#ffd34d');m.material.emissive=new THREE.Color('#7a5a00');});
$('note').style.display='none';
setTimeout(function(){doorOpen=true;DOOR.gem.visible=false;DOOR.halo.visible=false;phase='done';banner('탈출 성공!',2400);confetti(90);sfx('win');
all.forEach(function(o,i){o.hold=true;o.job=null;o.queue=[];goTo(o,-13+((i%2)?0.55:-0.55),-10.6+i*0.5);});},700);
setTimeout(function(){var s=Math.floor(clock),st=wrong===0?3:wrong<=2?2:1;showCard('win','도서관 탈출!','걸린 시간 '+Math.floor(s/60)+'분 '+(s%60)+'초 · 틀린 횟수 '+wrong+'번 · 살펴본 곳 '+seen+'곳\n\n세 번째 열쇠 조각을 얻었습니다. 실제 게임에서는 이제 복도로 나가 다음 방을 찾습니다.',[['확인',null,1]],st);},3600);}
else{wrong++;sfx('wrong');flash(pt.key,'#6f6494');toast('거기는 '+pt.name+'입니다. 다시 찾아보세요');}}
function scr(v){var q=v.clone().project(cam);return [(q.x+1)/2*window.innerWidth,(1-q.y)/2*window.innerHeight,q.z];}
function nearest(list,e,r){var best=null,bd=r;list.forEach(function(it){var s=scr(it.v);if(s[2]>1)return;var d=Math.hypot(s[0]-e.clientX,s[1]-e.clientY);if(d<bd){bd=d;best=it;}});return best;}
var mode=0,VN=['위','뒤','눈'];
$('vw').onclick=function(){sfx('click');mode=(mode+1)%3;$('vw').textContent='시점: '+VN[mode];};
$('nb').onclick=function(){sfx('click');var L=curLock;notebook(L?askLock:null);};
$('snd').onclick=function(){muted=!muted;$('snd').textContent=muted?'소리 끔':'소리 켬';sfx('click');};
$('fs').onclick=function(){try{var d=document,el=d.documentElement;if(d.fullscreenElement){d.exitFullscreen();}else{var p=el.requestFullscreen&&el.requestFullscreen();if(p&&p.catch)p.catch(function(){toast('이 화면에서는 전체 화면을 쓸 수 없어요');});else if(!el.requestFullscreen)toast('이 화면에서는 전체 화면을 쓸 수 없어요');}}catch(e){toast('이 화면에서는 전체 화면을 쓸 수 없어요');}};
$('go').onclick=function(){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}sfx('unlock');$('title').style.display='none';phase='intro';
say(['쉿! 도서관에서는 조용히 해라. 테니스 좀 쳤다고 우쭐대기는.','이번 수행평가 주제는 체육의 역사다. 쪽지 4장을 책 사이사이에 숨겨 두었다.','서가 골목과 열람석, 계단 위 2층까지 다 뒤져야 할 거다.','못 찾겠으면 도서 검색대라도 써 보든가. 자물쇠 5개를 풀기 전에는 못 나간다. 하하하!'],function(){phase='play';started=true;goTo(teacher,1,6.4);$('top').style.display='flex';$('note').style.display='block';$('note').textContent='서가, 열람석, 2층의 물건을 눌러서 살펴보세요. 쪽지 4장이 숨어 있습니다';banner('도서관',1500);hud();});};
var ray=new THREE.Raycaster(),mp=new THREE.Vector2();
renderer.domElement.addEventListener('pointerdown',function(e){if(cardOpen||!started||looking)return;
if(focus){var pt=nearest(PARTS,e,48);if(pt){pickPart(pt);return;}}
if(lookT>0&&lookT<90){lookT=0;$('look').style.display='none';}
if(!done&&!focus){var it=nearest(OBJ.concat([DOOR]),e,58);if(it){sfx('step');pend=it;goTo(player,it.stand[0],it.stand[1]);ring.position.set(it.stand[0],0.03,it.stand[1]);ringL=0.7;return;}}
mp.x=(e.clientX/window.innerWidth)*2-1;mp.y=-(e.clientY/window.innerHeight)*2+1;
ray.setFromCamera(mp,cam);var hh=ray.intersectObject(floor),h2=ray.intersectObject(floor2);if(h2.length&&h2[0].point.z<-6.2)hh=h2;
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
if(focus){var ML=LOCKS[4],mn=nHints(ML);if(mn!==ML.shown){ML.shown=mn;if(mn>0){toast('힌트 '+mn+'. '+ML.hints[mn-1]);sfx('clue');if(mn>=3)flash('seoul','#ffd34d');}}}
if(found<4&&gt-lastFind>60&&sparkL<=0){var rest=CLUES.filter(function(c){return !c.found;}),c0=rest[Math.floor(Math.random()*rest.length)];spark.position.copy(c0.at.v);spark.visible=true;sparkL=4;arrT=1.2;arrTo=c0.at;lastFind=gt-30;toast('어디선가 무언가 반짝였어요');sfx('clue');}}
clock+=dt;if(Math.floor(clock)!==Math.floor(clock-dt))hud();}
if(arrT>0){arrT-=dt;var ap=player.pos,ax=arrTo.v.x,az=arrTo.v.z,wp9=route(ap.x,ap.z,arrTo.stand[0],arrTo.stand[1]);if(wp9.length>1||Math.hypot(wp9[0][0]-ap.x,wp9[0][1]-ap.z)>0.6){ax=wp9[0][0];az=wp9[0][1];}var afx=Math.sin(player.face),afz=Math.cos(player.face),fp=mode===2&&!focus;arrow.position.set(ap.x+(fp?afx*2.4:0),(fp?1.5:3.0)+floorY(ap.x,ap.z)+Math.sin(t*14)*0.08,ap.z+(fp?afz*2.4:0));arrow.rotation.y=Math.atan2(ax-ap.x,az-ap.z);arrow.visible=true;if(arrT<=0)arrow.visible=false;}
if(sparkL>0){sparkL-=dt;var ss=1.6+Math.sin(t*12)*0.7;spark.scale.set(ss,ss,1);if(sparkL<=0)spark.visible=false;}
if(lookT>0&&lookT<90){lookT-=dt;if(lookT<=0)$('look').style.display='none';}
if(toastT>0){toastT-=dt;if(toastT<=0)$('toast').style.opacity=0;}
if(dlgLines.length){var L=dlgLines[dlgI];if(dlgC<L.length){dlgT+=dt;if(dlgT>0.035){dlgT=0;dlgC++;$('line').textContent=L.slice(0,dlgC);if(dlgC%2===0)sfx('talk');}}}
if(DOOR.gem.visible){DOOR.gem.rotation.y=t*1.5;var gy=3.3+Math.sin(t*2.5)*0.12;DOOR.gem.position.y=gy;DOOR.halo.position.y=gy;var hs=1.3+Math.sin(t*4)*0.15;DOOR.halo.scale.set(hs,hs,1);}
if(ringL>0){ringL-=dt;var rs=1+(0.7-ringL)*1.2;ring.scale.set(rs,rs,rs);ring.material.opacity=Math.max(0,ringL/0.7)*0.9;}
for(var fi=flashes.length-1;fi>=0;fi--){var f=flashes[fi];f.t-=dt;if(f.t<=0){f.m.material.color.copy(f.c);flashes.splice(fi,1);}}
if(doorOpen)doorP.rotation.y+=(-1.95-doorP.rotation.y)*Math.min(1,dt*3);
npcs.forEach(function(o){var moving=walk(o,dt,t,3.0);if(!moving){if(o.job){o.jt=(o.jt||0)+dt;if(o.jt>1.0){o.jt=0;if(o.job.clue&&!o.job.clue.found)mark(o.job,NAMES[o.kind]);else see(o.job);nextJob(o);o.wait=1.5;hud();}}
else if(!o.hold&&started){o.wait-=dt;if(o.wait<0){o.wait=1.5+Math.random()*3;goTo(o,(Math.random()*2-1)*15,4.8+Math.random()*6);}}}});
walk(teacher,dt,t,2.4);(function(){var u=teacher.model.userData,sw=Math.sin((teacher.wp||0)*0.55)*(teacher.amp||0);u.legs[0].rotation.x=sw*0.55;u.legs[1].rotation.x=-sw*0.55;u.armsP[0].rotation.x=-sw*0.45;u.armsP[1].rotation.x=sw*0.45;teacher.model.rotation.z=0;})();
if(!walk(player,dt,t,4.8)&&pend){var q=pend;pend=null;trigger(q);}
[player,teacher].concat(npcs).forEach(function(o){o.g.position.y=floorY(o.pos.x,o.pos.z);});var fy=player.g.position.y;
var p=player.pos,fx=Math.sin(player.face),fz=Math.cos(player.face),tall=window.innerWidth<window.innerHeight;
if(phase==='title'){tp.set(Math.sin(t*0.16)*22,tall?26:17,(tall?36:27)+Math.cos(t*0.16)*3);tl.set(0,1.2,-2);}
else if(phase==='intro'){tp.set(3.2,1.9,tall?3.4:1.5);tl.set(1,1.75,-2.5);}
else if(phase==='done'){tp.set(-9.2,tall?7.6:5.8,tall?-4.2:-6.0);tl.set(-13,2.6,-11.6);}
else if(focus){tp.set(BX,3.7,BZ+(tall?8.2:6.2));tl.set(BX,3.2,BZ);}
else if(mode===0){tp.set(p.x,(tall?15:11.5)+fy,p.z+(tall?13:10.5));tl.set(p.x,0.5+fy,p.z-0.8);}
else if(mode===1){tp.set(p.x-fx*4,2.7+fy,p.z-fz*4);tl.set(p.x+fx*2,1.0+fy,p.z+fz*2);}
else{tp.set(p.x+fx*0.3,1.15+fy,p.z+fz*0.3);tl.set(p.x+fx*5,1.0+fy,p.z+fz*5);}
player.g.visible=!(phase==='play'&&mode===2&&!focus);
var k=Math.min(1,dt*(mode===2&&phase==='play'?10:3.5));cp.lerp(tp,k);cl.lerp(tl,k);cam.position.copy(cp);cam.lookAt(cl);
renderer.render(scene,cam);requestAnimationFrame(loop);}
requestAnimationFrame(loop);
}
var booted=false;function go(){if(booted)return;booted=true;document.body.style.visibility='visible';boot();}
try{var txt=document.documentElement.textContent;Promise.all([document.fonts.load('400 40px Jua',txt),document.fonts.load('400 16px Jua','0123456789 ×·:/!?')]).then(go,go);}catch(e){go();}
setTimeout(go,7000);
