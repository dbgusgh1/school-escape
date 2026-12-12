
function boot(){
var wrap=document.getElementById('c');
var renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
wrap.appendChild(renderer.domElement);
var scene=new THREE.Scene();scene.background=new THREE.Color('#2a2340');
var cam=new THREE.PerspectiveCamera(50,1,0.1,320);
function fit(){var w=window.innerWidth,h=window.innerHeight;renderer.setSize(w,h);cam.aspect=w/h;cam.fov=window.FP?(w<h?86:72):(w<h?68:50);cam.updateProjectionMatrix();}
fit();window.addEventListener('resize',fit);
function M(c){return new THREE.MeshLambertMaterial({color:c});}
function add(g,geo,c,x,y,z,sx,sy,sz){var m=new THREE.Mesh(geo,M(c));m.position.set(x,y,z);if(sx)m.scale.set(sx,sy,sz);m.castShadow=true;m.receiveShadow=true;g.add(m);return m;}
var S=new THREE.SphereGeometry(1,24,18);
function box(w,h,d){return new THREE.BoxGeometry(w,h,d);}
function cyl(r,h){return new THREE.CylinderGeometry(r,r,h,24);}

var hemi=new THREE.HemisphereLight('#fff1e0','#6f6494',0.78);scene.add(hemi);
var dl=new THREE.DirectionalLight('#ffd3a0',0.72);dl.position.set(-10,10,4);dl.castShadow=true;dl.shadow.mapSize.set(1024,1024);
var sc=dl.shadow.camera;sc.left=-30;sc.right=30;sc.top=30;sc.bottom=-30;sc.near=1;sc.far=80;dl.shadow.bias=-0.0015;scene.add(dl);scene.add(dl.target);
function ctex(w,h,draw,rep){var c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);var t=new THREE.CanvasTexture(c);if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1]);}t.anisotropy=4;return t;}
function speck(g,w,h,n,col){g.fillStyle=col;for(var i=0;i<n;i++)g.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2,1+Math.random()*2);}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
var FONT='Jua, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
function TXM(t){return new THREE.MeshLambertMaterial({map:t});}
function tbox(g,w,h,d,t,x,y,z){var m=new THREE.Mesh(box(w,h,d),TXM(t));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;g.add(m);return m;}
function pic(g,w,h,t,x,y,z,ry,lit){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),lit?new THREE.MeshBasicMaterial({map:t}):TXM(t));m.position.set(x,y,z);m.rotation.y=ry||0;m.receiveShadow=!lit;g.add(m);return m;}
function wallT(rx){return ctex(512,512,function(g,w,h){g.fillStyle='#e7def0';g.fillRect(0,0,w,h);speck(g,w,h*0.62,500,'rgba(120,100,160,.10)');
g.fillStyle='#55477f';g.fillRect(0,h*0.64,w,h*0.36);for(var x=0;x<w;x+=64){g.fillStyle='rgba(0,0,0,.20)';g.fillRect(x,h*0.66,3,h*0.34);g.fillStyle='rgba(255,255,255,.10)';g.fillRect(x+3,h*0.66,2,h*0.34);}
g.fillStyle='#e0b040';g.fillRect(0,h*0.615,w,h*0.035);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,h*0.65,w,3);},[rx,1]);}
var winT=ctex(512,320,function(g,w,h){var gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#7463b8');gr.addColorStop(0.5,'#f39a6c');gr.addColorStop(1,'#ffd98f');g.fillStyle=gr;g.fillRect(0,0,w,h);
g.fillStyle='#fff3c4';g.beginPath();g.arc(350,210,44,0,7);g.fill();g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(140,90,90,18,0,0,7);g.fill();g.beginPath();g.ellipse(400,60,70,14,0,0,7);g.fill();
g.fillStyle='#4a3d74';g.fillRect(0,250,w,70);g.fillRect(40,200,90,60);g.fillRect(170,222,120,40);g.fillRect(420,190,70,70);g.fillStyle='#ffe9a8';for(var i=0;i<5;i++)g.fillRect(52+i*16,212,8,10);
g.strokeStyle='#fbf3e2';g.lineWidth=26;g.strokeRect(0,0,w,h);g.lineWidth=12;g.beginPath();g.moveTo(w/2,0);g.lineTo(w/2,h);g.moveTo(0,h/2);g.lineTo(w,h/2);g.stroke();});
var doorT=ctex(256,368,function(g,w,h){g.fillStyle='#8a5733';g.fillRect(0,0,w,h);g.strokeStyle='rgba(50,25,8,.25)';for(var i=0;i<40;i++){var x=Math.random()*w;g.beginPath();g.moveTo(x,0);g.lineTo(x+Math.random()*8-4,h);g.stroke();}
g.fillStyle='#6f4526';rr(g,30,200,196,140,12);g.fill();g.fillStyle='#bfe3f5';rr(g,54,34,148,120,12);g.fill();g.strokeStyle='#5b371c';g.lineWidth=10;rr(g,54,34,148,120,12);g.stroke();g.fillStyle='rgba(255,255,255,.5)';g.fillRect(70,48,26,90);});

var corrT=ctex(256,256,function(g,w,h){g.fillStyle='#aab3b0';g.fillRect(0,0,w,h);g.fillStyle='#9ea8a5';g.fillRect(0,0,128,128);g.fillRect(128,128,128,128);speck(g,w,h,900,'rgba(40,50,60,.10)');speck(g,w,h,300,'rgba(255,255,255,.16)');g.strokeStyle='rgba(60,70,80,.35)';g.lineWidth=2;g.strokeRect(1,1,126,126);g.strokeRect(129,1,126,126);g.strokeRect(1,129,126,126);g.strokeRect(129,129,126,126);},[3,3]);
var lockT=ctex(256,256,function(g,w,h){g.fillStyle='#5fa8a0';g.fillRect(0,0,w,h);for(var i=0;i<4;i++){var x=i*64;g.strokeStyle='#2f2745';g.lineWidth=4;g.strokeRect(x+2,3,60,h-6);g.fillStyle='rgba(0,0,0,.25)';for(var k=0;k<4;k++)g.fillRect(x+14,22+k*11,36,5);g.fillStyle='#e0b040';g.fillRect(x+48,h/2-12,6,24);}});
var CS=8,HC=CS/2,WH=3.2,floorN=4,FL={},G=null;
function ck(a,b){return a+','+b;}
var LAY={4:function(s){var i;for(i=-8;i<=8;i++){s(i,-6);s(i,6);}for(i=-6;i<=6;i++)s(0,i);for(i=0;i<=5;i++)s(i,0);for(i=0;i<=6;i++)s(-4,i);},
3:function(s){var i;for(i=-8;i<=8;i++){s(i,-6);s(i,0);s(i,6);}for(i=-6;i<=6;i++){s(-8,i);s(8,i);}},
2:function(s){var i;for(i=-8;i<=8;i++){s(i,-6);s(i,0);s(i,6);}for(i=-6;i<=6;i++)s(0,i);},
1:function(s){var i;for(i=-8;i<=8;i++){s(i,-6);s(i,0);s(i,6);}for(i=-6;i<=6;i++){s(-8,i);s(0,i);s(8,i);}}};
function isC(a,b){return FL[floorN].cells[ck(a,b)]===1;}
function CL(){return FL[floorN].clist;}
function cellOf(v){return Math.round(v/CS);}
function walk(x,z){var m=0.8;return isC(cellOf(x-m),cellOf(z-m))&&isC(cellOf(x+m),cellOf(z-m))&&isC(cellOf(x-m),cellOf(z+m))&&isC(cellOf(x+m),cellOf(z+m));}
var room=new THREE.Group();scene.add(room);
var ground=new THREE.Mesh(new THREE.PlaneGeometry(260,210),new THREE.MeshLambertMaterial({color:'#221c36'}));ground.rotation.x=-Math.PI/2;ground.position.y=-0.32;room.add(ground);
var cg=new THREE.PlaneGeometry(CS,CS),cmat=new THREE.MeshLambertMaterial({color:'#efe9f5'}),lg=new THREE.PlaneGeometry(1.2,3.4),lmat=new THREE.MeshBasicMaterial({color:'#fff6d8'});
var fm=TXM(corrT),wm=TXM(wallT(2)),fg=box(CS,0.3,CS),wgx=box(CS+0.3,WH,0.3),wgz=box(0.3,WH,CS+0.3),capx=box(CS+0.5,0.16,0.5),capz=box(0.5,0.16,CS+0.5),capm=M('#e0b040');
var DIR={N:[0,-1],S:[0,1],E:[1,0],W:[-1,0]};
function wpos(a,b,d,off){var o=off===undefined?0.17:off;if(d==='N')return {x:a*CS,z:b*CS-HC+o,ry:0};if(d==='S')return {x:a*CS,z:b*CS+HC-o,ry:Math.PI};if(d==='E')return {x:a*CS+HC-o,z:b*CS,ry:-Math.PI/2};return {x:a*CS-HC+o,z:b*CS,ry:Math.PI/2};}
function signT(text,col,fg2){return ctex(384,112,function(g,w,h){g.fillStyle=col;rr(g,5,5,w-10,h-10,22);g.fill();g.strokeStyle='#2f2745';g.lineWidth=9;g.stroke();g.fillStyle=fg2||'#2f2745';g.font=(text.length>5?'46px ':'58px ')+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText(text,w/2,60);});}
function wallPic(w,h,t,a,b,d,y,lit){var p=wpos(a,b,d);return pic(G,w,h,t,p.x,y,p.z,p.ry,lit);}
function front(a,b,d,dist){var p=wpos(a,b,d,0),v=DIR[d];return [p.x-v[0]*dist,p.z-v[1]*dist];}
function takeWall(f,a,b,d){FL[f].free=FL[f].free.filter(function(w){return !(w[0]===a&&w[1]===b&&w[2]===d);});}
function wgroup(f,a,b,d){var g=new THREE.Group(),p=wpos(a,b,d);g.position.set(p.x,0,p.z);g.rotation.y=p.ry;FL[f].g.add(g);return g;}
var numM={};[4,3,2,1].forEach(function(f){numM[f]=new THREE.MeshBasicMaterial({map:ctex(256,256,function(g,w,h){g.clearRect(0,0,w,h);g.fillStyle='rgba(47,39,69,.55)';g.font='200px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText(f+'F',w/2,h/2+10);}),transparent:true,depthWrite:false});});
function buildFloor(f){var F={cells:{},clist:[],g:new THREE.Group(),free:[]};FL[f]=F;LAY[f](function(a,b){if(!F.cells[ck(a,b)]){F.cells[ck(a,b)]=1;F.clist.push([a,b]);}});room.add(F.g);F.g.visible=false;
F.clist.forEach(function(c,ci){var m=new THREE.Mesh(fg,fm);m.position.set(c[0]*CS,-0.15,c[1]*CS);m.receiveShadow=true;F.g.add(m);
var cm=new THREE.Mesh(cg,cmat);cm.rotation.x=Math.PI/2;cm.position.set(c[0]*CS,WH,c[1]*CS);F.g.add(cm);
var lm=new THREE.Mesh(lg,lmat);lm.rotation.x=Math.PI/2;lm.rotation.z=(F.cells[ck(c[0]+1,c[1])]||F.cells[ck(c[0]-1,c[1])])?Math.PI/2:0;lm.position.set(c[0]*CS,WH-0.02,c[1]*CS);F.g.add(lm);
if(ci%5===2){var nm=new THREE.Mesh(new THREE.PlaneGeometry(5,5),numM[f]);nm.rotation.x=-Math.PI/2;nm.position.set(c[0]*CS,0.012,c[1]*CS);F.g.add(nm);}
['N','S','E','W'].forEach(function(d){var v=DIR[d];if(F.cells[ck(c[0]+v[0],c[1]+v[1])])return;var p=wpos(c[0],c[1],d,0),ns=d==='N'||d==='S';
var w=new THREE.Mesh(ns?wgx:wgz,wm);w.position.set(p.x,WH/2,p.z);w.castShadow=true;w.receiveShadow=true;F.g.add(w);
var cp2=new THREE.Mesh(ns?capx:capz,capm);cp2.position.set(p.x,WH-0.08,p.z);F.g.add(cp2);F.free.push([c[0],c[1],d]);});});}
[4,3,2,1].forEach(buildFloor);
var doorMat=TXM(doorT),FEAT=[];
function mkDoor(f,a,b,d,name,col){takeWall(f,a,b,d);var g=wgroup(f,a,b,d);
var dm=new THREE.Mesh(new THREE.PlaneGeometry(1.8,2.25),doorMat);dm.position.set(0,1.13,0.01);g.add(dm);
add(g,box(2.1,0.16,0.14),'#e0b040',0,2.32,0.05);add(g,box(0.14,2.3,0.14),'#e0b040',-0.98,1.15,0.05);add(g,box(0.14,2.3,0.14),'#e0b040',0.98,1.15,0.05);
var sg=new THREE.Mesh(new THREE.PlaneGeometry(1.9,0.55),new THREE.MeshBasicMaterial({map:signT(name,col||'#fbf3e2')}));sg.position.set(0,2.72,0.06);g.add(sg);
return {g:g,sign:sg,at:front(a,b,d,1.5),name:name,floor:f};}
var ROOMS={4:[['과학실',2,-6,'N'],['체육관',-5,-6,'N'],['도서관',4,0,'N']],3:[['교실',-6,6,'S'],['교무실',5,-6,'N']],2:[['급식실',-3,-6,'S'],['보건실',3,6,'N'],['강당',-6,0,'N']],1:[['음악실',-6,-6,'N'],['운동장',6,6,'S']]};
[4,3,2,1].forEach(function(f){ROOMS[f].forEach(function(r){var d=mkDoor(f,r[1],r[2],r[3],r[0]);d.type='room';d.done=false;FEAT.push(d);});});
var gate=mkDoor(1,0,6,'S','교문','#f2b632');gate.type='gate';FEAT.push(gate);
[4,3,2,1].forEach(function(f){var j=mkDoor(f,-3,6,'S','체력 단련실','#ef6a5e');j.type='jail';FEAT.push(j);
takeWall(f,0,-6,'N');var g=wgroup(f,0,-6,'N');
add(g,box(1.0,2.2,0.08),'#c5c9d4',-0.52,1.1,0.03);add(g,box(1.0,2.2,0.08),'#b3b8c6',0.52,1.1,0.03);add(g,box(2.4,0.2,0.16),'#6f7488',0,2.32,0.05);add(g,box(0.16,2.3,0.16),'#6f7488',-1.12,1.15,0.05);add(g,box(0.16,2.3,0.16),'#6f7488',1.12,1.15,0.05);add(g,box(0.2,0.3,0.06),'#f2b632',1.45,1.2,0.04);
var sg=new THREE.Mesh(new THREE.PlaneGeometry(2.2,0.55),new THREE.MeshBasicMaterial({map:signT('엘리베이터','#4c8fe6','#fff')}));sg.position.set(0,2.75,0.06);g.add(sg);
FEAT.push({g:g,at:front(0,-6,'N',1.5),type:'elev',floor:f,name:'엘리베이터'});});
function mkStair(f,a,b,d,top){takeWall(f,a,b,d);var g=wgroup(f,a,b,d);
for(var i=0;i<5;i++)add(g,box(3.2,0.22,0.5),i%2?'#8d93a8':'#9ea4b6',0,0.11+i*0.2,(4-i)*0.5);
add(g,box(0.14,1.1,2.6),'#6f4526',-1.7,0.75,1.3);add(g,box(0.14,1.1,2.6),'#6f4526',1.7,0.75,1.3);
var sg=new THREE.Mesh(new THREE.PlaneGeometry(1.6,0.55),new THREE.MeshBasicMaterial({map:signT('계단','#4cb87a','#fff')}));sg.position.set(0,2.72,0.06);g.add(sg);
FEAT.push({g:g,at:front(a,b,d,3.3),type:'stair',top:top,floor:f,name:'계단'});}
mkStair(4,-8,-6,'W',4);mkStair(3,-8,-6,'W',4);mkStair(3,8,6,'E',3);mkStair(2,8,6,'E',3);mkStair(2,8,-6,'E',2);mkStair(1,8,-6,'E',2);
function fig(g,x,y,s,col){g.strokeStyle=col;g.fillStyle=col;g.lineWidth=14*s;g.lineCap='round';g.lineJoin='round';g.beginPath();g.arc(x,y-70*s,22*s,0,7);g.fill();
g.beginPath();g.moveTo(x,y-44*s);g.lineTo(x-6*s,y+20*s);g.lineTo(x-40*s,y+70*s);g.moveTo(x-6*s,y+20*s);g.lineTo(x+34*s,y+62*s);g.moveTo(x-2*s,y-24*s);g.lineTo(x+44*s,y-40*s);g.moveTo(x-2*s,y-24*s);g.lineTo(x-44*s,y-4*s);g.stroke();}
function sportT(title,col,draw){return ctex(384,512,function(g,w,h){g.fillStyle=col;g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.16)';g.beginPath();g.arc(w/2,270,150,0,7);g.fill();draw(g,w,h);
g.fillStyle='#fbf3e2';g.fillRect(0,h-104,w,104);g.fillStyle='#2f2745';g.font='60px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText(title,w/2,h-50);g.strokeStyle='#2f2745';g.lineWidth=12;g.strokeRect(0,0,w,h);});}
function ball(g,x,y,r,c1,c2,kind){g.fillStyle=c1;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle=c2;g.lineWidth=r*0.12;g.stroke();g.beginPath();
if(kind===0){for(var i=0;i<5;i++){var a=i*1.2566-1.57;g.moveTo(x+Math.cos(a)*r*0.38,y+Math.sin(a)*r*0.38);g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);}g.stroke();g.fillStyle=c2;g.beginPath();for(i=0;i<5;i++){a=i*1.2566-1.57;g.lineTo(x+Math.cos(a)*r*0.38,y+Math.sin(a)*r*0.38);}g.fill();}
else if(kind===1){g.moveTo(x-r,y);g.lineTo(x+r,y);g.moveTo(x,y-r);g.lineTo(x,y+r);g.stroke();g.beginPath();g.arc(x-r*1.1,y,r*0.9,-0.9,0.9);g.stroke();g.beginPath();g.arc(x+r*1.1,y,r*0.9,2.24,4.04);g.stroke();}
else{g.arc(x-r*0.9,y-r*0.2,r*1.1,-0.5,1.1);g.stroke();g.beginPath();g.arc(x+r*0.9,y+r*0.2,r*1.1,2.6,4.2);g.stroke();}}
var SP=[sportT('축구','#4cb87a',function(g,w){fig(g,150,250,1.5,'#fff');ball(g,270,340,44,'#fff','#2f2745',0);}),
sportT('농구','#f08a3c',function(g,w){fig(g,150,270,1.5,'#fff');ball(g,262,150,46,'#f6a04c','#2f2745',1);}),
sportT('배구','#4c8fe6',function(g,w){fig(g,150,280,1.5,'#fff');ball(g,262,140,46,'#fff','#f2b632',2);}),
sportT('테니스','#8f74dc',function(g,w){fig(g,140,270,1.5,'#fff');ball(g,290,150,30,'#d7ee5a','#fff',2);g.strokeStyle='#fff';g.lineWidth=12;g.beginPath();g.ellipse(232,210,34,46,0.6,0,7);g.stroke();}),
sportT('탁구','#ef6a5e',function(g,w){g.fillStyle='#2f2745';g.beginPath();g.arc(170,230,90,0,7);g.fill();g.fillStyle='#c0392b';g.beginPath();g.arc(170,230,78,0,7);g.fill();g.fillStyle='#c99a62';g.save();g.translate(228,300);g.rotate(0.78);g.fillRect(0,-18,100,36);g.restore();g.fillStyle='#fff';g.beginPath();g.arc(300,150,24,0,7);g.fill();}),
sportT('양궁','#3f9a6c',function(g,w){['#fff','#2f2745','#4c8fe6','#ef6a5e','#f2b632'].forEach(function(c,i){g.fillStyle=c;g.beginPath();g.arc(w/2,240,140-i*27,0,7);g.fill();});g.strokeStyle='#2f2745';g.lineWidth=10;g.beginPath();g.moveTo(w/2+6,236);g.lineTo(w/2+120,150);g.stroke();}),
sportT('달리기','#f2b632',function(g,w){fig(g,170,250,1.9,'#fff');g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=10;[200,240,280].forEach(function(y){g.beginPath();g.moveTo(30,y);g.lineTo(80,y);g.stroke();});}),
sportT('금메달','#55477f',function(g,w){g.fillStyle='#ef6a5e';g.beginPath();g.moveTo(130,40);g.lineTo(190,40);g.lineTo(210,200);g.lineTo(170,220);g.fill();g.fillStyle='#4c8fe6';g.beginPath();g.moveTo(254,40);g.lineTo(194,40);g.lineTo(174,200);g.lineTo(214,220);g.fill();g.fillStyle='#f2b632';g.beginPath();g.arc(w/2,290,88,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=10;g.stroke();g.fillStyle='#fff';g.font='96px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText('1',w/2,296);})];
function sloT(text,col){return ctex(768,160,function(g,w,h){g.fillStyle=col;rr(g,6,6,w-12,h-12,30);g.fill();g.strokeStyle='#2f2745';g.lineWidth=10;g.stroke();g.fillStyle='#fff';g.font='78px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText(text,w/2,86);});}
var SL=[sloT('준비 운동은 필수!','#ef6a5e'),sloT('하루 60분 움직이자','#4cb87a'),sloT('페어플레이 정신','#4c8fe6'),sloT('물을 자주 마셔요','#8f74dc'),sloT('오늘도 한 걸음 더','#f08a3c')];
var boardN=ctex(512,384,function(g,w,h){g.fillStyle='#a8703f';g.fillRect(0,0,w,h);g.fillStyle='#3f7a5c';g.fillRect(16,16,w-32,h-32);[['#fbf3e2',40,40,150,110,'체육대회'],['#ffe37d',210,60,130,100,'줄넘기'],['#f6b8b0',360,36,120,120,'급식'],['#bfe3f5',60,190,170,130,'스포츠클럽'],['#fbf3e2',270,200,190,120,'방과 후 금지']].forEach(function(q){g.fillStyle=q[0];g.fillRect(q[1],q[2],q[3],q[4]);g.fillStyle='#ef6a5e';g.beginPath();g.arc(q[1]+q[3]/2,q[2]+8,7,0,7);g.fill();g.fillStyle='#2f2745';g.font='26px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText(q[5],q[1]+q[3]/2,q[2]+q[4]/2+6);});});
var coneG=new THREE.ConeGeometry(0.24,0.56,14),glassM=new THREE.MeshLambertMaterial({color:'#bfe3f5',transparent:true,opacity:0.4});
var PROPS=[function(g){add(g,box(2.4,1.0,0.6),'#7a4a2b',0,0.5,0.42);var gl=new THREE.Mesh(box(2.4,1.0,0.6),glassM);gl.position.set(0,1.5,0.42);g.add(gl);add(g,box(2.5,0.1,0.7),'#7a4a2b',0,2.04,0.42);
[-0.7,0,0.7].forEach(function(x,i){add(g,cyl(0.1,0.1),'#7a4a2b',x,1.06,0.42);add(g,cyl(0.05,0.22),'#f2b632',x,1.2,0.42);add(g,S,'#f2b632',x,1.44+i%2*0.05,0.42,0.17,0.2,0.17);});},
function(g){add(g,box(2.6,0.12,0.6),'#c99a62',0,0.52,0.5);add(g,box(0.12,0.5,0.5),'#6f4526',-1.1,0.25,0.5);add(g,box(0.12,0.5,0.5),'#6f4526',1.1,0.25,0.5);add(g,S,'#4c8fe6',0.7,0.72,0.5,0.22,0.14,0.16);},
function(g){add(g,cyl(0.4,0.55),'#c9764a',0,0.28,0.62);add(g,S,'#4cb87a',0,1.05,0.62,0.52,0.6,0.52);add(g,S,'#3f9a6c',0.28,1.45,0.7,0.3,0.34,0.3);add(g,S,'#5fc78a',-0.24,1.5,0.56,0.28,0.3,0.28);},
function(g){[-0.7,0,0.7].forEach(function(x){add(g,coneG,'#f08a3c',x,0.3,0.7);add(g,cyl(0.17,0.08),'#ffffff',x,0.26,0.7);add(g,box(0.5,0.04,0.5),'#f08a3c',x,0.02,0.7);});},
function(g){add(g,box(1.5,0.08,0.8),'#8d93a8',0,0.3,0.6);[[-0.7,-0.35],[0.7,-0.35],[-0.7,0.35],[0.7,0.35]].forEach(function(q){add(g,cyl(0.03,0.9),'#8d93a8',q[0],0.55,0.6+q[1]);});add(g,box(1.5,0.05,0.8),'#8d93a8',0,1.0,0.6);
[['#ffffff',-0.4,0.55],['#f08a3c',0.1,0.57],['#f2b632',0.5,0.53],['#4c8fe6',-0.1,0.85],['#ef6a5e',0.35,0.86]].forEach(function(q){add(g,S,q[0],q[1],q[2],0.6+(q[1]*0.2),0.22,0.22,0.22);});},
function(g){add(g,box(0.8,1.25,0.6),'#f3eee6',0,0.63,0.45);add(g,box(0.6,0.3,0.05),'#4c8fe6',0,0.9,0.77);add(g,cyl(0.26,0.5),'#7fd0ff',0,1.5,0.45);add(g,S,'#ef6a5e',-0.15,0.62,0.77,0.05,0.05,0.03);add(g,S,'#4c8fe6',0.15,0.62,0.77,0.05,0.05,0.03);}];
[4,3,2,1].forEach(function(f){G=FL[f].g;FL[f].free.forEach(function(w,i){var k=(i+f)%6,n=Math.floor(i/6)+f;
if(k===0||k===4)wallPic(1.9,2.5,SP[(n+k)%SP.length],w[0],w[1],w[2],1.55);
else if(k===1){if(n%2)wallPic(5.6,2.0,lockT,w[0],w[1],w[2],1.02);else wallPic(3.0,2.2,boardN,w[0],w[1],w[2],1.6);}
else if(k===2)PROPS[n%PROPS.length](wgroup(f,w[0],w[1],w[2]));
else if(k===3)wallPic(3.2,1.8,winT,w[0],w[1],w[2],1.75,true);
else wallPic(5.2,1.08,SL[n%SL.length],w[0],w[1],w[2],2.0);});});
FL[4].g.visible=true;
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
var FUR=['#fbf1e4','#f8cf9a','#cfa074','#f4a259','#ffe37d','#a9c4a4'],KCOL=['p','b','g','r'],TC={p:'#8f74dc',b:'#4c8fe6',g:'#4cb87a',r:'#ef6a5e'},WH='#ffffff',GRY='#8d93a8';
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

function $(id){return document.getElementById(id);}
var player=makeChar('b',16,-48,0,0),buddy=makeChar('b',14,-48,3,10),yaw=Math.PI/2,NEED=3;player.sh.visible=false;buddy.sh.visible=false;player.face=Math.PI;
function tag(o,text,col){var t=ctex(256,80,function(g){g.fillStyle=col;rr(g,6,8,244,62,31);g.fill();g.strokeStyle='#2f2745';g.lineWidth=6;g.stroke();g.fillStyle=col==='#f2b632'?'#2f2745':'#fff';g.font='38px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText(text,128,41);});
var sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false,transparent:true}));sp.scale.set(1.2,0.375,1);sp.position.y=2.2;sp.renderOrder=5;o.g.add(sp);}
tag(player,'나','#f2b632');tag(buddy,'짝 여우','#4c6fd0');
var zombies=[];for(var zi=0;zi<6;zi++){var z=makeChar(['p','g','r','b'][zi%4],0,0,5,[6,0,7,10][zi%4]);z.sh.visible=false;var u=z.model.userData;
u.eyes[0].material.color.set('#f4f7e8');u.eyes[2].material.color.set('#f4f7e8');u.eyes[1].material.color.set('#3a2a22');u.eyes[3].material.color.set('#3a2a22');
u.arms.forEach(function(a){a.forEach(function(m){m.userData.b.z+=0.22;m.userData.b.y+=0.14;});});z.tc=[0,0];zombies.push(z);}
var AC=null,muted=false;
function tone(f,t0,d,type,v){if(!AC||muted)return;try{var o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime+t0;o.type=type||'triangle';o.frequency.value=f;g.gain.setValueAtTime(0.0001,n);g.gain.linearRampToValueAtTime(v||0.12,n+0.012);g.gain.exponentialRampToValueAtTime(0.0001,n+d);o.connect(g);g.connect(AC.destination);o.start(n);o.stop(n+d+0.03);}catch(e){}}
function sfx(n){if(n==='click')tone(720,0,0.06,'square',0.04);
if(n==='key')[660,880,1320].forEach(function(f,i){tone(f,i*0.08,0.2);});
if(n==='caught'){tone(220,0,0.25,'sawtooth',0.09);tone(165,0.15,0.3,'sawtooth',0.09);tone(110,0.32,0.45,'sawtooth',0.09);}
if(n==='floor'){tone(523,0,0.12);tone(392,0.12,0.2);}
if(n==='ding'){tone(988,0,0.3,'sine',0.1);}
if(n==='rep')tone(440+Math.random()*60,0,0.05,'square',0.04);
if(n==='free')[523,659,784,1047].forEach(function(f,i){tone(f,i*0.1,0.3);});
if(n==='win')[523,659,784,1047,1319,1568].forEach(function(f,i){tone(f,i*0.12,0.4);});
if(n==='beat')tone(70,0,0.12,'sine',0.16);}
var ov=$('ov'),card=$('card'),cardOpen=false,toastT=0,phase='title';
function showCard(kind,title,text,btns){card.className=kind;$('ct').textContent=title;$('cb').textContent=text;$('stars').style.display='none';var b=$('btns');b.textContent='';
btns.forEach(function(q){var e=document.createElement('button');e.className='btn'+(q[2]?' gold':'');e.appendChild(document.createTextNode(q[0]));e.onclick=function(){sfx('click');hideCard();if(q[1])q[1]();};b.appendChild(e);});
ov.style.display='flex';cardOpen=true;joyOff();}
function hideCard(){ov.style.display='none';cardOpen=false;}
function toast(s){var e=$('toast');e.textContent=s;e.style.opacity=1;toastT=2.8;}
function banner(s,ms){var e=$('banner');e.textContent=s;e.style.display='none';void e.offsetWidth;e.style.display='block';setTimeout(function(){e.style.display='none';},ms||1600);}
function confetti(n){var f=$('fx'),cs=['#f2b632','#ef6a5e','#4cb87a','#4c8fe6','#8f74dc','#ffffff'];for(var i=0;i<n;i++){var e=document.createElement('i');e.style.left=Math.random()*100+'%';e.style.background=cs[i%cs.length];e.style.animationDuration=(2.2+Math.random()*2.4)+'s';e.style.animationDelay=(Math.random()*0.9)+'s';f.appendChild(e);}setTimeout(function(){f.textContent='';},6000);}
var floorN=4,keys=1,caught=0,clock=0,started=false,done=false,safeT=0,elevCD=0,jailed=false,reps=0,near=null,dist={},pcell='',trail=[],beatT=0,speedT=0,freezeT=0,rushT=0,darkT=0,evT=45,whistles=0,ITEMS=[];
var doneT=signT('완료','#4cb87a','#fff');
function hud(){$('room').textContent=floorN+'층';$('hk').textContent='열쇠 '+keys+'/10';$('hz').textContent='잡힌 횟수 '+caught;var s=Math.floor(clock);$('ht').textContent=Math.floor(s/60)+':'+(s%60<10?'0':'')+s%60;}
function stairOn(s){return true;}
function bfs(){dist={};var pc=[cellOf(player.pos.x),cellOf(player.pos.z)];if(!isC(pc[0],pc[1]))return;var q=[pc];dist[ck(pc[0],pc[1])]=0;
while(q.length){var c=q.shift(),d0=dist[ck(c[0],c[1])];[[0,-1],[0,1],[1,0],[-1,0]].forEach(function(v){var a=c[0]+v[0],b=c[1]+v[1];if(isC(a,b)&&dist[ck(a,b)]===undefined){dist[ck(a,b)]=d0+1;q.push([a,b]);}});}}
function spawnZ(){bfs();var far=CL().filter(function(c){return (dist[ck(c[0],c[1])]||0)>=4;});zombies.forEach(function(z){var c=far[Math.floor(Math.random()*far.length)];z.pos.set(c[0]*CS,0,c[1]*CS);z.target.copy(z.pos);z.tc=[c[0],c[1]];z.g.position.copy(z.pos);});}
function setFloor(f,msg){floorN=f;[4,3,2,1].forEach(function(k){FL[k].g.visible=k===f;});FEAT.forEach(function(x){if(x.type==='friend')x.o.g.visible=x.floor===f&&!x.used;});pcell='';
spawnZ();safeT=4;trail=[];buddy.pos.copy(player.pos);buddy.target.copy(player.pos);hud();if(msg)banner(f+'층',1400);}
function goFloor(f){joyOff();var fd=$('fade');fd.textContent=f+'층';fd.style.opacity=1;sfx('floor');phase='move';setTimeout(function(){setFloor(f);setTimeout(function(){fd.style.opacity=0;phase='play';},450);},420);}
var awayRoom=null;window.addEventListener('message',function(e){if(e.data==='gymdone'&&awayRoom){var x=awayRoom;awayRoom=null;x.done=true;keys++;x.sign.material.map=doneT;x.sign.material.needsUpdate=true;phase='play';safeT=5;hud();sfx('key');toast('체육관 열쇠 조각을 얻었어요! ('+keys+'/10) 다음 방을 찾으세요');}});
function act(x){if(!x||cardOpen||jailed||phase!=='play')return;sfx('click');
if(x.type==='room'){if(x.done){toast(x.name+'의 열쇠는 이미 얻었어요');return;}
if(x.name==='체육관'){showCard('info','체육관','문 앞에 쪽지가 붙어 있습니다.\n\n"이 방에 들어오려면 피구에서 이겨라. — 체육 선생님"\n\n피구를 이기면 체육관 안으로 들어가 방탈출을 시작합니다. 방 안에 있는 동안은 좀비가 들어오지 못합니다.',[['피구 시작',function(){joyOff();phase='away';awayRoom=x;parent.postMessage('gym','*');},1],['아직 안 들어가기']]);return;}
showCard('info',x.name,'여기서 방탈출이 시작됩니다. 쪽지를 찾고 문제를 풀면 이 방의 스포츠 게임이 열립니다.\n\n체험판에서는 방 안을 건너뛰고 바로 열쇠 조각을 받습니다. 방 안에 있는 동안은 좀비가 들어오지 못합니다.',[['열쇠 받고 복도로 나가기',function(){x.done=true;keys++;x.sign.material.map=doneT;x.sign.material.needsUpdate=true;sfx('key');toast(x.name+' 열쇠 조각을 얻었어요! ('+keys+'/10)');safeT=3;hud();},1],['아직 안 들어가기']]);}
else if(x.type==='stair'){if(!stairOn(x)){toast('이 계단은 공사 중이라 막혀 있어요. 다른 계단을 찾아보세요');return;}goFloor(x.top===floorN?floorN-1:floorN+1);}
else if(x.type==='elev'){if(floorN===1){toast('여기가 1층이에요');return;}if(elevCD>0){toast('엘리베이터가 쉬는 중이에요. '+Math.ceil(elevCD)+'초 뒤에 다시 탈 수 있어요');return;}elevCD=30;sfx('ding');toast('엘리베이터는 한 층만 내려갑니다');goFloor(floorN-1);}
else if(x.type==='quiz'){var q=QZ[Math.floor(Math.random()*QZ.length)],os=[[q[1],1],[q[2],0],[q[3],0]].sort(function(){return Math.random()-0.5;});
showCard('lock','물음표 상자',q[0],os.map(function(o){return [o[0],function(){x.used=true;x.g.visible=false;if(o[1]){sfx('key');FEAT.forEach(function(y){if(y.floor===floorN)y.seen=true;});toast('정답! 이 층의 방과 계단이 지도에 모두 표시됩니다');}else{sfx('caught');rushT=8;toast('틀렸어요! 소리를 들은 좀비들이 8초 동안 몰려옵니다');}}];}));}
else if(x.type==='friend'){var rs=FEAT.filter(function(y){return y.floor===floorN&&y.type==='room'&&!y.done;}),r0=rs[0];if(r0)r0.seen=true;x.used=true;whistles++;$('wb').textContent='호루라기 '+whistles;sfx('key');
showCard('info','길 잃은 친구','"구해 줘서 고마워! 좀비를 피해 숨어 있었어."\n\n친구가 호루라기 하나를 주고'+(r0?', '+r0.name+'의 위치를 지도에 표시해 줬습니다.':' 먼저 계단으로 내려갔습니다.')+'\n호루라기를 불면 좀비들이 6초 동안 멈춥니다.',[['고마워!',function(){x.o.g.visible=false;},1]]);}
else if(x.type==='jail'){toast('체력 단련실이에요. 좀비에게 잡히면 여기로 끌려옵니다');}
else if(x.type==='gate'){if(keys<8){showCard('info','잠긴 교문','열쇠 조각이 8개 있어야 보스방에 들어갈 수 있습니다. 지금 '+keys+'개입니다. 다른 층의 방을 더 돌아보세요.',[['알겠어요',null,1]]);return;}
done=true;phase='done';sfx('win');confetti(90);banner('보스방 도착!',2400);setTimeout(function(){var s=Math.floor(clock);showCard('win','교문 앞 보스방','열쇠 '+keys+'개를 모아 1층 교문에 도착했습니다.\n걸린 시간 '+Math.floor(s/60)+'분 '+(s%60)+'초 · 잡힌 횟수 '+caught+'번\n\n실제 게임에서는 모둠 전원이 여기에 모이면 체육 선생님과의 보스전이 시작됩니다.',[['확인',null,1]]);},2500);}}
$('act').onclick=function(){act(near);};
function goJail(){jailed=true;caught++;reps=0;joyOff();sfx('caught');hud();$('jp').textContent='좀비에게 잡혔습니다! 폰을 흔들거나 아래 버튼을 눌러서 운동 '+NEED+'회를 채우면 나갈 수 있습니다.';$('jfill').style.width='0%';$('jn').textContent='0 / '+NEED;$('jail').style.display='flex';}
function rep(){if(!jailed)return;reps++;sfx('rep');$('jfill').style.width=Math.min(100,reps/NEED*100)+'%';$('jn').textContent=reps+' / '+NEED;
if(reps>=NEED){jailed=false;$('jail').style.display='none';sfx('free');var a=FEAT.filter(function(x){return x.type==='jail'&&x.floor===floorN;})[0].at;player.pos.set(a[0],0,a[1]+1.5);player.target.copy(player.pos);trail=[];buddy.pos.set(a[0]+1.2,0,a[1]+1.5);buddy.target.copy(buddy.pos);safeT=5;spawnZ();toast('체력 단련실에서 나왔어요! 5초 동안은 좀비가 못 잡아요');}}
$('jbtn').onclick=function(){try{if(window.DeviceMotionEvent&&DeviceMotionEvent.requestPermission&&!rep.asked){rep.asked=true;DeviceMotionEvent.requestPermission().catch(function(){});}}catch(e){}rep();};
var lastA=null,lastShake=0;
try{window.addEventListener('devicemotion',function(e){var a=e.accelerationIncludingGravity;if(!a||!jailed)return;var m=Math.sqrt(a.x*a.x+a.y*a.y+a.z*a.z);if(lastA!==null&&Math.abs(m-lastA)>9&&performance.now()-lastShake>220){lastShake=performance.now();rep();}lastA=m;});}catch(e){}
$('snd').onclick=function(){muted=!muted;$('snd').textContent=muted?'소리 끔':'소리 켬';sfx('click');};
$('go').onclick=function(){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}sfx('key');$('title').style.display='none';
showCard('info','복도로 나왔다!','4층 어딘가에 체육관이 있습니다. 먼저 체육관을 찾아보세요.\n\n복도에는 운동을 안 해서 몸이 굳어 버린 좀비들이 돌아다닙니다.\n\n· 내 눈으로 보는 화면입니다. 화면을 누른 채 위로 끌면 앞으로 걷고, 좌우로 끌면 몸을 돌립니다. (키보드는 방향키)\n· 좀비는 뒤에서도 옵니다. 오른쪽 위 지도의 빨간 점과 화면 가장자리의 붉은 빛을 보세요.\n· 방에 들어가 열쇠 조각을 모으세요. 8개가 있어야 1층 교문이 열립니다.\n· 계단은 층마다 열린 곳이 다릅니다. 엘리베이터는 한 번에 한 층만 내려갑니다.\n· 좀비에게 잡히면 체력 단련실로 끌려갑니다.\n· 층마다 복도 모양이 다릅니다. 방과 계단은 가까이 가야 지도에 나타납니다.\n· 복도에서 운동화, 호루라기, 물음표 상자, 길 잃은 친구를 만날 수 있습니다.',[['출발',function(){phase='play';started=true;$('top').style.display='flex';$('mini').style.display='block';$('note').style.display='block';$('note').textContent='위로 끌면 앞으로, 좌우로 끌면 방향을 돕니다';window.FP=true;fit();setFloor(4,true);FEAT[0].seen=true;FEAT[0].done=true;$('wb').style.display='block';FEAT[0].sign.material.map=doneT;FEAT[0].sign.material.needsUpdate=true;},1]]);};
var QZ=[['준비 운동을 하는 가장 큰 이유는 무엇일까요?','다치지 않으려고','살을 빼려고','시간을 채우려고'],['심폐지구력을 기르는 운동은 무엇일까요?','오래달리기','팔씨름','제자리멀리뛰기'],['운동하다 발목을 삐었을 때 가장 먼저 할 일은?','운동을 멈추고 쉰다','참고 계속 뛴다','뜨거운 물에 담근다'],['농구에서 공을 들고 세 걸음 넘게 걷는 반칙은?','트래블링','오프사이드','핸들링'],['배구에서 한 팀이 공을 넘기기 전까지 칠 수 있는 횟수는?','3번','2번','5번'],['올림픽은 몇 년마다 열릴까요?','4년','2년','5년'],['유연성을 기르는 데 좋은 운동은?','스트레칭','역도','단거리 달리기'],['운동할 때 물은 어떻게 마시는 게 좋을까요?','조금씩 자주','끝나고 한꺼번에','마시지 않는다']];
var qT=ctex(128,128,function(g,w,h){g.fillStyle='#f2b632';g.fillRect(0,0,w,h);g.strokeStyle='#2f2745';g.lineWidth=12;g.strokeRect(0,0,w,h);g.fillStyle='#fff';g.font='100px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText('?',w/2,h/2+6);}),qM=new THREE.MeshLambertMaterial({map:qT});
var haloT=ctex(64,64,function(g){var gr=g.createRadialGradient(32,32,2,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(0.4,'rgba(255,230,150,.5)');gr.addColorStop(1,'rgba(255,230,150,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);});
function freeCells(f,n){var cs=FL[f].clist.filter(function(c){var x=c[0]*CS,z=c[1]*CS;if(f===4&&Math.hypot(x-16,z+48)<20)return false;return !FEAT.some(function(y){return y.floor===f&&Math.hypot(y.at[0]-x,y.at[1]-z)<7;});}),out=[];
for(var k=0;k<n&&cs.length;k++)out.push(cs.splice(Math.floor(Math.random()*cs.length),1)[0]);return out;}
[4,3,2,1].forEach(function(f){var cs=freeCells(f,8);
cs.slice(0,2).forEach(function(c){var m=new THREE.Mesh(box(1,1,1),qM);m.position.set(c[0]*CS+1.5,1.25,c[1]*CS-1.2);m.castShadow=true;FL[f].g.add(m);FEAT.push({type:'quiz',floor:f,at:[c[0]*CS+1.5,c[1]*CS-1.2],g:m,name:'물음표 상자'});});
if(cs[2]){var fr=makeChar('r',cs[2][0]*CS-2,cs[2][1]*CS+2,(f+1)%5,[1,8,9,2][f-1]);fr.sh.visible=false;fr.g.visible=false;tag(fr,'길 잃은 친구','#ef6a5e');FEAT.push({type:'friend',floor:f,at:[fr.pos.x,fr.pos.z],o:fr,name:'길 잃은 친구'});}
cs.slice(3).forEach(function(c,k){var shoe=k%2===0,g=new THREE.Group();
if(shoe){add(g,box(0.34,0.2,0.8),'#4c8fe6',0,0.14,0);add(g,box(0.36,0.08,0.84),'#ffffff',0,0,0);add(g,S,'#4c8fe6',0,0.3,-0.2,0.17,0.2,0.2);}else{add(g,S,'#c5c9d4',0,0.1,0,0.3,0.26,0.2);add(g,box(0.2,0.16,0.4),'#ef6a5e',0,0.14,0.4);add(g,cyl(0.03,0.2),'#f2b632',0,0.42,0);}
var hl=new THREE.Sprite(new THREE.SpriteMaterial({map:haloT,color:shoe?'#9ad0ff':'#ffe08a',transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));hl.scale.set(2.2,2.2,1);g.add(hl);
g.position.set(c[0]*CS+(k%3-1)*1.8,1.1,c[1]*CS+(k%2?1.4:-1.4));FL[f].g.add(g);ITEMS.push({floor:f,g:g,shoe:shoe});});});
$('wb').onclick=function(){if(whistles<=0||phase!=='play'){toast('호루라기가 없어요');return;}whistles--;$('wb').textContent='호루라기 '+whistles;freezeT=6;tone(1800,0,0.5,'square',0.08);tone(2100,0.05,0.5,'square',0.06);toast('삐익! 좀비들이 6초 동안 멈춥니다');};
function dark(on){hemi.intensity=on?0.16:0.78;dl.intensity=on?0.08:0.72;lmat.color.set(on?'#4a4560':'#fff6d8');}
var joy=null,jx=0,jz=0,keysDown={};
function joyOff(){joy=null;jx=0;jz=0;$('joy').style.display='none';}
renderer.domElement.addEventListener('pointerdown',function(e){if(phase!=='play'||cardOpen||jailed)return;joy={id:e.pointerId,x:e.clientX,y:e.clientY};var j=$('joy');j.style.left=e.clientX+'px';j.style.top=e.clientY+'px';j.style.display='block';$('knob').style.transform='translate(0px,0px)';$('note').style.display='none';try{renderer.domElement.setPointerCapture(e.pointerId);}catch(er){}});
renderer.domElement.addEventListener('pointermove',function(e){if(!joy||e.pointerId!==joy.id)return;var dx=e.clientX-joy.x,dy=e.clientY-joy.y,l=Math.sqrt(dx*dx+dy*dy),mx=Math.min(l,50);if(l>10){jx=dx/l;jz=dy/l;}else{jx=0;jz=0;}$('knob').style.transform='translate('+(l?dx/l*mx:0)+'px,'+(l?dy/l*mx:0)+'px)';});
function pup(e){if(joy&&e.pointerId===joy.id)joyOff();}
renderer.domElement.addEventListener('pointerup',pup);renderer.domElement.addEventListener('pointercancel',pup);
window.addEventListener('keydown',function(e){keysDown[e.key]=1;if(e.key===' '||e.key==='Enter'){if(jailed)rep();else act(near);}});window.addEventListener('keyup',function(e){keysDown[e.key]=0;});
var mc=$('mini').getContext('2d');
function mini(){var g=mc,w=340,h=264,s=17,ox=w/2,oz=h/2;g.clearRect(0,0,w,h);g.fillStyle='#6c5a9a';CL().forEach(function(c){g.fillRect(ox+c[0]*s-s/2,oz+c[1]*s-s/2,s+0.5,s+0.5);});
FEAT.forEach(function(x){if(x.floor!==floorN||!x.seen||x.type==='quiz'||x.type==='friend')return;var px=ox+x.at[0]/CS*s,pz=oz+x.at[1]/CS*s;
g.fillStyle=x.type==='room'?(x.done?'#4cb87a':'#f2b632'):x.type==='gate'?'#ffffff':x.type==='stair'?'#9af0c0':x.type==='elev'?'#7fd0ff':'#ef6a5e';g.beginPath();g.arc(px,pz,6,0,7);g.fill();g.strokeStyle='#2f2745';g.lineWidth=2;g.stroke();});
zombies.forEach(function(z){if(z.pos.distanceTo(player.pos)<CS*4){g.fillStyle='#e03a2e';g.beginPath();g.arc(ox+z.pos.x/CS*s,oz+z.pos.z/CS*s,4.5,0,7);g.fill();}});
var px=ox+player.pos.x/CS*s,pz=oz+player.pos.z/CS*s;g.strokeStyle='#ffffff';g.lineWidth=4;g.beginPath();g.moveTo(px,pz);g.lineTo(px+Math.sin(yaw)*16,pz+Math.cos(yaw)*16);g.stroke();
g.fillStyle='#fff';g.beginPath();g.arc(px,pz,5.5,0,7);g.fill();g.strokeStyle='#2f2745';g.lineWidth=3;g.stroke();}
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

var cp=new THREE.Vector3(0,40,50),cl=new THREE.Vector3(0,0,0),tp=new THREE.Vector3(),tl=new THREE.Vector3(),t=0,last=performance.now(),tick=0;
cam.position.copy(cp);
function loop(now){var dt=Math.min(0.05,(now-last)/1000);last=now;t+=dt;var p=player.pos,run=phase==='play'&&!cardOpen&&!jailed;
if(toastT>0){toastT-=dt;if(toastT<=0)$('toast').style.opacity=0;}
if(run){clock+=dt;if(elevCD>0)elevCD-=dt;if(safeT>0)safeT-=dt;if(speedT>0)speedT-=dt;if(freezeT>0)freezeT-=dt;if(rushT>0)rushT-=dt;
if(darkT>0){darkT-=dt;if(darkT<=0){dark(false);toast('불이 다시 들어왔어요');}}
evT-=dt;if(evT<=0){evT=55+Math.random()*35;if(Math.random()<0.5){rushT=10;banner('종이 울렸다!',1600);tone(880,0,0.5,'sine',0.12);tone(660,0.5,0.7,'sine',0.12);toast('종소리를 들은 좀비들이 10초 동안 몰려옵니다');}else{darkT=10;dark(true);banner('정전!',1600);sfx('caught');toast('10초 동안 불이 꺼집니다. 지도를 보세요');}}
ITEMS.forEach(function(it){if(it.floor!==floorN||it.taken)return;it.g.rotation.y=t*2;it.g.position.y=1.1+Math.sin(t*3+it.g.position.x)*0.12;
if(Math.hypot(it.g.position.x-p.x,it.g.position.z-p.z)<1.5){it.taken=true;it.g.visible=false;sfx('key');if(it.shoe){speedT=10;toast('운동화를 신었어요! 10초 동안 빨라집니다');}else{whistles++;$('wb').textContent='호루라기 '+whistles;toast('호루라기를 주웠어요. 오른쪽 아래 버튼으로 불 수 있습니다');}}});
FEAT.forEach(function(x){if(x.type==='quiz'&&x.floor===floorN&&!x.used){x.g.rotation.y=t;x.g.position.y=1.25+Math.sin(t*2)*0.1;}if(x.type==='friend'&&x.floor===floorN&&!x.used)step(x.o,dt,t,0);});
var tr=jx,fw=-jz;if(keysDown.ArrowLeft||keysDown.a)tr=-1;if(keysDown.ArrowRight||keysDown.d)tr=1;if(keysDown.ArrowUp||keysDown.w)fw=1;if(keysDown.ArrowDown||keysDown.s)fw=-1;
if(Math.abs(tr)>0.22)yaw-=tr*2.3*dt;
var fxv=Math.sin(yaw),fzv=Math.cos(yaw);
if(Math.abs(fw)>0.2){var sp=fw>0?1.1:-0.8,nx=p.x+fxv*sp,nz=p.z+fzv*sp;if(walk(nx,nz))player.target.set(nx,0,nz);else if(walk(nx,p.z))player.target.set(nx,0,p.z);else if(walk(p.x,nz))player.target.set(p.x,0,nz);else player.target.copy(p);}else player.target.copy(p);
step(player,dt,t,(fw>0?7.6:4.6)*(speedT>0?1.45:1));
if(!trail.length||trail[trail.length-1].distanceTo(p)>0.45){trail.push(p.clone());if(trail.length>40)trail.shift();}
if(trail.length>4)buddy.target.copy(trail[trail.length-5]);step(buddy,dt,t,7.8);
var pk=ck(cellOf(p.x),cellOf(p.z));if(pk!==pcell){pcell=pk;bfs();}
var nearest=99;zombies.forEach(function(z,i){var zc=[cellOf(z.pos.x),cellOf(z.pos.z)],dz0=dist[ck(zc[0],zc[1])],chase=dz0!==undefined&&(dz0<=5||rushT>0)&&safeT<=0;
var arrived=Math.abs(z.pos.x-z.target.x)+Math.abs(z.pos.z-z.target.z)<0.15;
if(chase){if(dz0===0)z.target.copy(p);else if(arrived||z.mode!=='c'){var best=null,bd=dz0;[[0,-1],[0,1],[1,0],[-1,0]].forEach(function(v){var d1=dist[ck(zc[0]+v[0],zc[1]+v[1])];if(d1!==undefined&&d1<bd){bd=d1;best=[zc[0]+v[0],zc[1]+v[1]];}});if(best){z.tc=best;z.target.set(best[0]*CS+Math.sin(i*2.3)*2.4,0,best[1]*CS+Math.cos(i*1.7)*2.4);}}z.mode='c';}
else{if(arrived||z.mode==='c'){var opts=[];[[0,-1],[0,1],[1,0],[-1,0]].forEach(function(v){if(isC(zc[0]+v[0],zc[1]+v[1]))opts.push([zc[0]+v[0],zc[1]+v[1]]);});var o2=opts.filter(function(c){return !(z.pc&&c[0]===z.pc[0]&&c[1]===z.pc[1]);});if(!o2.length)o2=opts;var c2=o2[Math.floor(Math.random()*o2.length)];z.pc=zc;z.tc=c2;z.target.set(c2[0]*CS+Math.sin(i*2.3)*2.4,0,c2[1]*CS+Math.cos(i*1.7)*2.4);}z.mode='w';}
step(z,dt,t,freezeT>0?0:chase?(rushT>0?5.4:4.1):2.0);var dd=z.pos.distanceTo(p);if(dd<nearest)nearest=dd;if(dd<1.0&&safeT<=0&&!jailed)goJail();});
beatT-=dt;if(nearest<24&&beatT<=0){sfx('beat');beatT=nearest<11?0.38:0.7;}
$('danger').style.boxShadow='inset 0 0 90px 30px rgba(239,106,94,'+(nearest<20?Math.min(0.55,(20-nearest)/20*0.6).toFixed(2):0)+')';
player.g.visible=false;
near=null;var nd=4.4;FEAT.forEach(function(x){if(x.floor!==floorN||x.used)return;var d=Math.hypot(x.at[0]-p.x,x.at[1]-p.z);if(d<17)x.seen=true;if(d<nd){nd=d;near=x;}});
var ab=$('act');if(near){ab.style.display='block';ab.textContent=near.type==='quiz'?'물음표 상자 열기':near.type==='friend'?'친구에게 말 걸기':near.type==='room'?(near.done?near.name+' (완료)':near.name+' 들어가기'):near.type==='stair'?(stairOn(near)?(near.top===floorN?(floorN-1)+'층으로 내려가기':(floorN+1)+'층으로 올라가기'):'계단 (공사 중)'):near.type==='elev'?(elevCD>0?'엘리베이터 ('+Math.ceil(elevCD)+'초)':'엘리베이터 타기'):near.type==='gate'?'교문 열기':'체력 단련실';}else ab.style.display='none';
tick+=dt;if(tick>0.2){tick=0;mini();hud();}}
else{$('act').style.display='none';if(phase==='title'||phase==='done')zombies.forEach(function(z){step(z,dt,t,0);});}
var tall=window.innerWidth<window.innerHeight;
if(phase==='title'){tp.set(Math.sin(t*0.12)*45,tall?100:72,(tall?100:78)+Math.cos(t*0.12)*8);tl.set(0,0,0);}
else{tp.set(p.x,1.55+Math.abs(Math.sin(player.wp||0))*0.05*(player.amp||0),p.z);tl.set(p.x+Math.sin(yaw)*10,1.3,p.z+Math.cos(yaw)*10);}
if(phase==='title'){var k=Math.min(1,dt*2);cp.lerp(tp,k);cl.lerp(tl,k);}else{cp.copy(tp);cl.copy(tl);}cam.position.copy(cp);cam.lookAt(cl);
dl.position.set(p.x-14,18,p.z+7);dl.target.position.set(p.x,0,p.z);
renderer.render(scene,cam);requestAnimationFrame(loop);}
spawnZ();requestAnimationFrame(loop);
setTimeout(function(){
var DT=0;function at(ms,f){DT+=ms;setTimeout(function(){try{f();}catch(e){console.log('demo',e);}},DT);}
function cap(s){parent.postMessage('cap:'+s,'*');}
function btn(i){var b=$('btns').children[i||0];if(b)b.onclick();}

var gymF=FEAT.filter(function(x){return x.type==='room'&&x.name==='체육관';})[0],dst=0,dt0=0;
at(500,function(){$('go').onclick();btn(0);yaw=Math.PI/2;safeT=0;evT=999;
zombies.forEach(function(z,i){var q=i===0?[38,-48]:i===1?[45,-50]:i===2?[52,-46]:[64-(i%3)*8,48];z.pos.set(q[0],0,q[1]);z.target.copy(z.pos);z.g.position.copy(z.pos);z.tc=[cellOf(q[0]),cellOf(q[1])];z.mode='w';});pcell='';
cap('② 복도 · 운동을 안 해서 몸이 굳은 좀비들이 쫓아옵니다');dst=1;dt0=Date.now();
var iv=setInterval(function(){var el=(Date.now()-dt0)/1000,p=player.pos;
if(dst===1){if(el>1.4){dst=2;dt0=Date.now();}}
else if(dst===2){yaw=Math.PI/2-Math.PI*Math.min(1,el/0.9);if(el>=0.9){dst=3;cap('1인칭 시점으로 복도를 달려 다음 방을 찾습니다');}}
else if(dst===3){var dx=gymF.at[0]-p.x;yaw=-Math.PI/2+Math.max(-0.25,Math.min(0.25,(-48-p.z)*0.08));keysDown.ArrowUp=1;if(Math.abs(dx)<1.6){keysDown.ArrowUp=0;dst=4;dt0=Date.now();}}
else if(dst===4){yaw=-Math.PI/2-Math.PI/2*Math.min(1,el/0.6);if(el>=0.7){dst=5;clearInterval(iv);act(gymF);cap('체육관 문 앞에 도착! 들어가려면 스포츠 게임을 이겨야 합니다');setTimeout(function(){btn(0);},1800);}}
},30);});
},500);
}
var booted=false;function go(){if(booted)return;booted=true;document.body.style.visibility='visible';boot();}
try{var txt=document.documentElement.textContent;Promise.all([document.fonts.load('400 40px Jua',txt),document.fonts.load('400 16px Jua','0123456789 ×·:/!?F')]).then(go,go);}catch(e){go();}
setTimeout(go,7000);
