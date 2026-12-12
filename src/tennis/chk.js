function boot(){
var wrap=document.getElementById('c');
var renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));renderer.shadowMap.enabled=false;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
wrap.appendChild(renderer.domElement);
var scene=new THREE.Scene();scene.background=new THREE.Color('#2a2340');
var cam=new THREE.PerspectiveCamera(50,1,0.1,160);
function fit(){var w=(typeof VW==='function')?VW():window.innerWidth,h=(typeof VH==='function')?VH():window.innerHeight;renderer.setSize(w,h);cam.aspect=w/h;cam.fov=w<h?68:50;cam.updateProjectionMatrix();}
fit();window.addEventListener('resize',fit);
function M(c){return new THREE.MeshLambertMaterial({color:c});}
function add(g,geo,c,x,y,z,sx,sy,sz){var m=new THREE.Mesh(geo,M(c));m.position.set(x,y,z);if(sx)m.scale.set(sx,sy,sz);m.castShadow=true;m.receiveShadow=true;g.add(m);return m;}
var S=new THREE.SphereGeometry(1,24,18);
function box(w,h,d){return new THREE.BoxGeometry(w,h,d);}
function cyl(r,h){return new THREE.CylinderGeometry(r,r,h,24);}

scene.add(new THREE.HemisphereLight('#fff1e0','#6f6494',0.78));
var dl=new THREE.DirectionalLight('#ffd3a0',0.72);dl.position.set(-10,10,4);dl.castShadow=true;dl.shadow.mapSize.set(1024,1024);
var sc=dl.shadow.camera;sc.left=-13;sc.right=13;sc.top=12;sc.bottom=-12;sc.near=1;sc.far=45;dl.shadow.bias=-0.0015;scene.add(dl);
function ctex(w,h,draw,rep){var c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);var t=new THREE.CanvasTexture(c);if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1]);}t.anisotropy=4;return t;}
function speck(g,w,h,n,col){g.fillStyle=col;for(var i=0;i<n;i++)g.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2,1+Math.random()*2);}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
var FONT='Jua, "Apple SD Gothic Neo", "Malgun Gothic", sans-serif';
function TXM(t){return new THREE.MeshLambertMaterial({map:t});}
function tbox(g,w,h,d,t,x,y,z){var m=new THREE.Mesh(box(w,h,d),TXM(t));m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;g.add(m);return m;}
function pic(g,w,h,t,x,y,z,ry,lit){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),lit?new THREE.MeshBasicMaterial({map:t}):TXM(t));m.position.set(x,y,z);m.rotation.y=ry||0;m.receiveShadow=!lit;g.add(m);return m;}

scene.background=new THREE.Color('#bfe3f5');
var room=new THREE.Group();scene.add(room);
var CW=5.2,CD=10.8,SL=5.6,NH=0.95,G=9,BR=0.13;
var grassT=ctex(128,128,function(g,w,h){g.fillStyle='#6fb36a';g.fillRect(0,0,w,h);for(var i=0;i<500;i++){g.fillStyle=Math.random()<0.5?'rgba(255,255,255,.07)':'rgba(0,60,0,.1)';g.fillRect(Math.random()*w,Math.random()*h,2,3);}},[24,24]);
var gr=new THREE.Mesh(new THREE.PlaneGeometry(160,160),TXM(grassT));gr.rotation.x=-Math.PI/2;gr.position.y=-0.03;room.add(gr);
function flat(w,d,x,z,c,y){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshLambertMaterial({color:c}));m.rotation.x=-Math.PI/2;m.position.set(x,y||0,z);room.add(m);return m;}
var court=flat(CW*2+9,CD*2+11,0,0,'#3f9a78',-0.012);flat(CW*2,CD*2,0,0,'#3f7fc4',-0.006);
function line(w,d,x,z){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({color:'#ffffff'}));m.rotation.x=-Math.PI/2;m.position.set(x,0.004,z);room.add(m);}
var SW=CW-1.25;
line(CW*2+0.12,0.12,0,-CD);line(CW*2+0.12,0.12,0,CD);line(0.12,CD*2,-CW,0);line(0.12,CD*2,CW,0);line(0.1,CD*2,-SW,0);line(0.1,CD*2,SW,0);
line(SW*2,0.1,0,-SL);line(SW*2,0.1,0,SL);line(0.1,SL*2,0,0);line(0.1,0.4,0,CD-0.2);line(0.1,0.4,0,-CD+0.2);
var netT=ctex(256,64,function(g,w,h){g.clearRect(0,0,w,h);g.strokeStyle='rgba(30,30,40,.75)';g.lineWidth=1.5;for(var i=0;i<=w;i+=8){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.stroke();}for(i=0;i<=h;i+=8){g.beginPath();g.moveTo(0,i);g.lineTo(w,i);g.stroke();}g.fillStyle='#ffffff';g.fillRect(0,0,w,9);},[3,1]);
var net=new THREE.Mesh(new THREE.PlaneGeometry(CW*2+1.6,NH),new THREE.MeshBasicMaterial({map:netT,transparent:true,side:THREE.DoubleSide}));net.position.set(0,NH/2,0);room.add(net);
add(room,cyl(0.07,NH+0.15),'#2f2745',-CW-0.8,(NH+0.15)/2,0);add(room,cyl(0.07,NH+0.15),'#2f2745',CW+0.8,(NH+0.15)/2,0);
[[0,-CD-5.4,CW*2+9.4,0.2],[0,CD+5.4,CW*2+9.4,0.2]].forEach(function(q,i){if(i===0){add(room,box(q[2],2.6,q[3]),'#2c6b58',q[0],1.3,q[1]);}});
add(room,box(0.2,2.6,CD*2+11),'#2c6b58',-CW-4.6,1.3,0);add(room,box(0.2,2.6,CD*2+11),'#2c6b58',CW+4.6,1.3,0);
pic(room,8,1.5,ctex(800,150,function(g,w,h){g.fillStyle='#f2b632';rr(g,5,5,w-10,h-10,28);g.fill();g.strokeStyle='#2f2745';g.lineWidth=10;g.stroke();g.fillStyle='#2f2745';g.font='64px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText('마지막 수행평가 테니스',w/2,80);}),0,1.5,-CD-5.28);
[0,1,2].forEach(function(k){add(room,box(1.2,0.7,CD*2-2),k%2?'#6c5a9a':'#55477f',-CW-6-k*1.2,0.35+k*0.7,0);});
var crowdC=['#ef6a5e','#f2b632','#4cb87a','#4c8fe6','#8f74dc','#fbf1e4','#f4a259','#cfa074'];
for(var ci=0;ci<36;ci++){var rw=ci%3,cz=-8.6+Math.floor(ci/3)*1.56+(rw%2)*0.5;add(room,S,crowdC[ci%8],-CW-6-rw*1.2,1.15+rw*0.7,cz,0.32,0.36,0.34);add(room,S,crowdC[(ci+3)%8],-CW-6-rw*1.2,1.72+rw*0.7,cz,0.28,0.28,0.3);}
add(room,box(0.9,0.1,0.9),'#fbf3e2',CW+2.2,1.7,0);[[-0.4,-0.4],[0.4,-0.4],[-0.4,0.4],[0.4,0.4]].forEach(function(q){add(room,box(0.08,1.7,0.08),'#8d93a8',CW+2.2+q[0],0.85,q[1]);});add(room,box(0.9,0.8,0.08),'#fbf3e2',CW+2.6,2.1,0).rotation.y=Math.PI/2;
add(room,box(0.6,0.1,2.6),'#c99a62',CW+3.4,0.5,5);add(room,box(0.5,0.5,0.1),'#8d93a8',CW+3.4,0.25,4);add(room,box(0.5,0.5,0.1),'#8d93a8',CW+3.4,0.25,6);
[[-16,-20],[-6,-23],[7,-22],[17,-19],[20,-6],[21,9],[-22,12]].forEach(function(q,i){add(room,cyl(0.3,1.6),'#7a4a2b',q[0],0.8,q[1]);var c=new THREE.Mesh(new THREE.ConeGeometry(1.8,3.6,10),M(i%2?'#3f9a6c':'#4cb87a'));c.position.set(q[0],3.2,q[1]);room.add(c);});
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

function $(id){return document.getElementById(id);}
var earG2=new THREE.ConeGeometry(0.16,0.3,12);
function lite(color,kind){var g=new THREE.Group(),f=FUR[kind],tc=TC[color],e,s,eyes=[],ears=[],arms=[[],[]],feet;
tadd(g,S,tc,0,0.38,0,0.3,0.33,0.28,true);tadd(g,S,'#ffffff',0,0.62,0.02,0.24,0.07,0.22,true);
feet=[tadd(g,S,f,-0.14,0.07,0.08,0.12,0.07,0.16,true),tadd(g,S,f,0.14,0.07,0.08,0.12,0.07,0.16,true)];
arms[0].push(tadd(g,S,f,-0.31,0.46,0.14,0.09,0.1,0.09,true));arms[1].push(tadd(g,S,f,0.31,0.46,0.14,0.09,0.1,0.09,true));
var hd=new THREE.Group();g.add(hd);tadd(hd,S,f,0,1.0,0,0.5,0.46,0.46,true);
for(s=-1;s<=1;s+=2){
if(kind===0){e=tadd(hd,S,f,s*0.62,0.84,0.04,0.11,0.3,0.09,true);e.rotation.z=s*0.4;ears.push([e,s*0.4]);}
if(kind===1||kind===3){e=tadd(hd,earG2,f,s*0.3,1.6,0,1,kind===3?1.3:0.9,0.7,true);e.rotation.z=-s*0.33;ears.push([e,-s*0.33]);}
if(kind===2){e=tadd(hd,S,f,s*0.4,1.5,0.02,0.15,0.15,0.1,true);ears.push([e,0]);}
eyes.push(tadd(hd,S,'#3a2a22',s*0.2,0.93,0.402,0.06,0.075,0.03,true));tadd(hd,S,'#fcc3bb',s*0.31,0.84,0.335,0.08,0.045,0.018,true);}
if(kind===4){e=tadd(hd,earG2,'#f59a3c',0,0.86,0.47,0.45,0.4,0.45,true);e.rotation.x=Math.PI/2;}
eyes.forEach(function(m){m.userData.sy=m.scale.y;});feet.forEach(function(m){m.userData.b=m.position.clone();});arms.forEach(function(a){a.forEach(function(m){m.userData.b=m.position.clone();});});
g.userData={head:hd,eyes:eyes,ears:ears,feet:feet,arms:arms,bl:Math.random()*4};return g;}
var LITE=false,critter0=critter;critter=function(c,k,o){return LITE?lite(c,k):critter0(c,k,o);};
function tag(o,text,col){var t=ctex(256,80,function(g){g.fillStyle=col;rr(g,6,8,244,62,31);g.fill();g.strokeStyle='#2f2745';g.lineWidth=6;g.stroke();g.fillStyle=col==='#f2b632'?'#2f2745':'#fff';g.font='38px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText(text,128,41);});
var sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false,transparent:true}));sp.scale.set(1.3,0.4,1);sp.position.y=2.25;sp.renderOrder=5;o.g.add(sp);}
var AC=null,muted=false;
function tone(f,t0,d,type,v){if(!AC||muted)return;try{var o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime+t0;o.type=type||'triangle';o.frequency.value=f;g.gain.setValueAtTime(0.0001,n);g.gain.linearRampToValueAtTime(v||0.12,n+0.012);g.gain.exponentialRampToValueAtTime(0.0001,n+d);o.connect(g);g.connect(AC.destination);o.start(n);o.stop(n+d+0.03);}catch(e){}}
function sfx(n){if(n==='click')tone(720,0,0.06,'square',0.04);
if(n==='throw'){tone(520,0,0.08,'sine',0.07);tone(340,0.05,0.1,'sine',0.05);}
if(n==='hit'){tone(180,0,0.12,'square',0.08);tone(120,0.08,0.16,'square',0.06);}
if(n==='out')[660,494,392].forEach(function(f,i){tone(f,i*0.08,0.16);});
if(n==='ouch'){tone(220,0,0.2,'sawtooth',0.09);tone(150,0.14,0.3,'sawtooth',0.08);}
if(n==='catch')[784,1175].forEach(function(f,i){tone(f,i*0.07,0.16);});
if(n==='pick')tone(880,0,0.07,'triangle',0.07);
if(n==='join')[523,784].forEach(function(f,i){tone(f,i*0.09,0.16);});
if(n==='win')[523,659,784,1047,1319,1568].forEach(function(f,i){tone(f,i*0.12,0.4);});
if(n==='lose')[392,330,262].forEach(function(f,i){tone(f,i*0.2,0.4,'sawtooth',0.07);});}
var ov=$('ov'),card=$('card'),cardOpen=false,toastT=0,phase='lobby';
function showCard(kind,title,text,btns,stars){card.className=kind;$('ct').textContent=title;$('cb').textContent=text;$('stars').style.display=stars?'block':'none';if(stars)$('stars').textContent='★★★'.slice(0,stars)+'☆☆☆'.slice(0,3-stars);var b=$('btns');b.textContent='';
btns.forEach(function(q){var e=document.createElement('button');e.className='btn'+(q[2]?' gold':'');e.appendChild(document.createTextNode(q[0]));e.onclick=function(){sfx('click');ov.style.display='none';cardOpen=false;if(q[1])q[1]();};b.appendChild(e);});ov.style.display='flex';cardOpen=true;}
function toast(s){var e=$('toast');e.textContent=s;e.style.opacity=1;toastT=2.4;}
function banner(s,ms){var e=$('banner');e.textContent=s;e.style.display='none';void e.offsetWidth;e.style.display='block';setTimeout(function(){e.style.display='none';},ms||1500);}
function confetti(n){var f=$('fx'),cs=['#f2b632','#ef6a5e','#4cb87a','#4c8fe6','#8f74dc','#ffffff'];for(var i=0;i<n;i++){var e=document.createElement('i');e.style.left=Math.random()*100+'%';e.style.background=cs[i%cs.length];e.style.animationDuration=(2.2+Math.random()*2.4)+'s';e.style.animationDelay=(Math.random()*0.9)+'s';f.appendChild(e);}setTimeout(function(){f.textContent='';},6000);}

var NAMES=['토끼','고양이','곰','여우','병아리'],PL=[],human=null,friend=null,lobbyT=0,joined=[['나',0,true]],FRIENDS=[['여우',3,2.5]];
var AUTO=String(location.hash||'').indexOf('auto')>=0;
var pts=[0,0],state='lobby',stT=0,serveSide=1,swingT=0,swingCD=0,rallyN=0,maxRally=0,over=false;
var ball={pos:new THREE.Vector3(0,1,8),vel:new THREE.Vector3(0,0,0),last:-1,b:0,live:false,held:null};
ball.m=new THREE.Mesh(S,new THREE.MeshLambertMaterial({color:'#d9f23a',emissive:'#5a6a00'}));ball.m.scale.set(0.21,0.21,0.21);scene.add(ball.m);
ball.sh=new THREE.Mesh(new THREE.CircleGeometry(0.2,16),new THREE.MeshBasicMaterial({color:'#000000',transparent:true,opacity:0.3,depthWrite:false}));ball.sh.rotation.x=-Math.PI/2;scene.add(ball.sh);
var markR=new THREE.Mesh(new THREE.RingGeometry(0.32,0.46,24),new THREE.MeshBasicMaterial({color:'#ffe37d',transparent:true,opacity:0,depthWrite:false}));markR.rotation.x=-Math.PI/2;markR.position.y=0.012;scene.add(markR);
function mkP(team,x,z,kind,name){var o=makeChar(team?'r':'b',x,z,kind,1);o.face=team?0:Math.PI;o.model.rotation.y=o.face;o.sh.visible=true;
var rk=new THREE.Group();rk.position.set(0.4,0.48,0.12);var hdl=new THREE.Mesh(box(0.05,0.34,0.05),M('#2f2745'));hdl.position.y=0.17;rk.add(hdl);
var rim=new THREE.Mesh(new THREE.TorusGeometry(0.2,0.03,8,20),M(team?'#ef6a5e':'#4c8fe6'));rim.position.y=0.54;rim.scale.set(0.85,1.1,1);rk.add(rim);
var str=new THREE.Mesh(new THREE.CircleGeometry(0.18,14),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.45,side:THREE.DoubleSide}));str.position.y=0.54;str.scale.set(0.85,1.1,1);rk.add(str);rk.rotation.set(-0.3,0,-0.25);o.model.add(rk);
var p={o:o,team:team,human:false,home:[x,z],rk:rk,sw:0,cd:0,vol:false,name:name||'',reach:1.3,react:0,spd:team?4.2:4.3};PL.push(p);return p;}
function party(){var e=$('party');e.textContent='';joined.forEach(function(q){var d=document.createElement('div'),s=document.createElement('span');d.appendChild(document.createTextNode(q[0]));s.textContent='준비 완료';d.appendChild(s);e.appendChild(d);});
FRIENDS.forEach(function(q){if(q[3])return;var d=document.createElement('div'),s=document.createElement('span');d.className='wait';d.appendChild(document.createTextNode(q[0]));s.textContent='오는 중…';d.appendChild(s);e.appendChild(d);});
$('go').textContent=joined.length>=2?'시작하기 (나 + '+joined[1][0]+' 대 컴퓨터 2명)':'친구를 기다리는 중… (1명)';}
party();
function setup(){human=mkP(0,2.2,CD+0.5,0,'나');human.human=true;human.reach=1.6;tag(human.o,'나','#f2b632');
friend=mkP(0,-2.8,4.2,joined[1][1],joined[1][0]);tag(friend.o,joined[1][0],'#4c6fd0');
mkP(1,-3,-CD-0.2,2);mkP(1,2.8,-4.2,4);}
var PN=['0','15','30','40'];
function hud(){$('stf').style.width=Math.round(stam)+'%';var a=pts[0],b=pts[1],l0,l1,mid='대';if(a>=3&&b>=3){if(a===b){l0=l1='40';mid='듀스';}else{mid='어드밴티지';l0=a>b?'AD':'40';l1=b>a?'AD':'40';}}else{l0=PN[Math.min(3,a)];l1=PN[Math.min(3,b)];}
if(over){mid='게임';}$('hu').textContent='우리 '+l0;$('he').textContent='상대 '+l1;$('ht').textContent=mid;$('hh').textContent='랠리 '+rallyN;}
function place(p,x,z){p.o.pos.set(x,0,z);p.o.target.set(x,0,z);p.home=[x,z];p.sw=0;p.cd=0;}
function resetPoint(){faults=0;toServe();}
function toServe(){serveSide=((pts[0]+pts[1])%2===0)?1:-1;place(human,serveSide*2.2,CD+0.5);place(friend,-serveSide*2.8,4.2);place(PL[2],-serveSide*3,-CD-0.2);place(PL[3],serveSide*2.8,-4.2);
ball.held=human;ball.live=false;ball.vel.set(0,0,0);ball.b=0;ball.last=-1;rallyN=0;state='serve';stT=0;markR.material.opacity=0;hud();
charging=false;gaugeT=0;$('gauge').style.display='block';$('gf').style.width='0%';$('gl').textContent=faults?'세컨드 서브':'서브 세기';$('note').style.display='block';$('note').textContent='서브 버튼(V 또는 스페이스)을 누르고 있다가 놓으면 서브합니다. 초록 칸에서 놓으면 강한 서브!';}
var ROT=false;function VW(){return ROT?window.innerHeight:window.innerWidth;}function VH(){return ROT?window.innerWidth:window.innerHeight;}
var stam=100,dashT=0,faults=0,charging=false,chargeT=0,gaugeT=0,swType='drive',swPow=0,techT=0,STAT={},serveBall=false;
function tech(name,grade,foe){var e=$('tech');e.textContent=name+(grade?' · '+grade:'');e.className=foe?'foe':grade==='완벽!'?'best':'';e.style.opacity=1;techT=1.3;if(!foe)STAT[name]=(STAT[name]||0)+1;}
function shoot(p,tx,tz,pace,o){o=o||{};var b=ball,x0=b.pos.x,y0=Math.max(0.35,b.pos.y),z0=b.pos.z,d=Math.hypot(tx-x0,tz-z0),T=Math.max(o.minT||0.62,d/pace),k=0,vy;b.pos.y=y0;
do{vy=(BR-y0+0.5*G*T*T)/T;var tn=T*Math.abs(z0)/Math.max(0.01,Math.abs(z0-tz)),yn=y0+vy*tn-0.5*G*tn*tn;if(o.noclear||yn>NH+(o.clear||0.3))break;T+=0.06;}while(k++<40);
b.vel.set((tx-x0)/T,vy,(tz-z0)/T);b.last=p.team;b.b=0;b.live=true;b.held=null;b.soft=!!o.soft;b.serve=!!o.serve;p.sw=0.25;rallyN++;if(rallyN>maxRally)maxRally=rallyN;sfx(o.hard?'hit':'throw');
markR.position.set(tx,0.012,tz);markR.material.opacity=0.9;PL.forEach(function(q){if(q.team!==p.team){q.vol=Math.random()<0.5;q.react=0.28+Math.random()*0.22;}});hud();}
function doServe(g){if(state!=='serve')return;var tx=-serveSide*(SW*0.5),tz=-(SL-1.6),pace,er,name,o={serve:true};
if(g>1.0){name='서브';pace=20;tz=-(SL+1.2+Math.random()*1.5);er=0.6;}else if(g>=0.85){name='강한 서브';pace=20.5;er=0.75;o.hard=true;o.clear=0.14;}else if(g>=0.45){name='서브';pace=15.5;er=0.45;}else{name='약한 서브';pace=11.5;er=0.3;}
tx+=(Math.random()*2-1)*er;tz+=(Math.random()*2-1)*er;ball.pos.set(human.o.pos.x+0.3,2.15,human.o.pos.z-0.3);rallyN=0;shoot(human,tx,tz,pace,o);state='rally';$('note').style.display='none';$('gauge').style.display='none';tech(name,g>1.0?'너무 셌어요':'');hud();}
function predict(){var x=ball.pos.x,y=ball.pos.y,z=ball.pos.z,vx=ball.vel.x,vy=ball.vel.y,vz=ball.vel.z,h=0.02,n=0,bn=ball.b,after=0,rb=ball.soft?0.45:0.7,rh=ball.soft?0.5:0.74;
while(n++<500){vy-=G*h;x+=vx*h;y+=vy*h;z+=vz*h;if(y<BR){y=BR;vy=-vy*rb;vx*=rh;vz*=rh;bn++;if(bn>=2)break;}if(bn>=1){after+=h;if(after>(ball.b>=1?0.16:(ball.soft?0.2:0.34)))break;}}
return [x,y,z];}
function canHit(p){var b=ball;if(!b.live||state!=='rally'||b.last===p.team)return 0;if((b.pos.z>0?0:1)!==p.team)return 0;if(b.serve&&b.b===0)return 0;var d=Math.hypot(b.pos.x-p.o.pos.x,b.pos.z-p.o.pos.z);return d<p.reach&&b.pos.y<2.6?d+0.001:0;}
function botAim(p){var sg=p.team?1:-1,tx=(Math.random()*2-1)*(CW-1.3),tz=sg*(3.4+Math.random()*(CD-5.2)),r=Math.random(),f=0.12,foe=!!p.team;var ops=PL.filter(function(q){return q.team!==p.team;});
if(Math.random()<0.55){var mx=(ops[0].o.pos.x+ops[1].o.pos.x)/2;tx=(mx>0?-1:1)*(1.6+Math.random()*(CW-2.8));}
var nearNet=ops.filter(function(q){return Math.abs(q.o.pos.z)<4.6;}).length,deep=ops.filter(function(q){return Math.abs(q.o.pos.z)>7.2;}).length,r2=Math.random();
if(ball.pos.y>1.75&&Math.abs(p.o.pos.z)<7){tech('스매시','',foe);shoot(p,tx,sg*(5+Math.random()*4),19,{clear:0.12,hard:true});return;}
if(nearNet>0&&r2<0.3){tech('로브','',foe);shoot(p,tx,sg*(CD-1.4-Math.random()*1.6+(r<f?2.6:0)),8.5,{minT:1.9});return;}
if(deep===2&&r2<0.2){tech('드롭','',foe);if(r<f){shoot(p,tx,sg*1.6,9,{noclear:true});ball.vel.y*=0.6;return;}shoot(p,tx*0.7,sg*(1.5+Math.random()*1.2),7.5,{soft:true,clear:0.2});return;}
tech(ball.b===0?'발리':'드라이브','',foe);
if(r<f*0.5)tz=sg*(CD+0.9+Math.random()*1.6);else if(r<f){shoot(p,tx,tz,15,{noclear:true});ball.vel.y*=0.72;return;}
shoot(p,tx,tz,13.6);}
function humanHit(d){var kx=jx,kz=jz;if(keysDown.ArrowLeft||keysDown.a)kx=-1;if(keysDown.ArrowRight||keysDown.d)kx=1;if(keysDown.ArrowUp||keysDown.w)kz=-1;if(keysDown.ArrowDown||keysDown.s)kz=1;
var ex=(PL[2].o.pos.x+PL[3].o.pos.x)/2,tx=Math.abs(kx)>0.3?kx*(CW-1.1):(ex>0?-1:1)*2.6,grade=d<0.8?'완벽!':d<1.25?'좋아요':'아슬아슬',er=d<0.8?0.15:d<1.25?0.5:1.35,pm=d<0.8?1.08:d<1.25?1:0.85,tz,b=ball;
if(swType==='lob'){tz=-(CD-1.5);tx*=0.8;tech('로브',grade);shoot(human,tx+(Math.random()*2-1)*er,tz+(Math.random()*2-1)*er*1.2,8.5,{minT:1.9});}
else if(swType==='drop'){tz=-(1.7+Math.random()*0.8);tech('드롭',grade);shoot(human,tx*0.75+(Math.random()*2-1)*er*0.7,tz+(Math.random()*2-1)*er*0.6,7.5,{soft:true,clear:d<1.25?0.2:0.05});}
else if(b.pos.y>1.7){tz=kz>0.3?-(SL-0.5):-(CD-3.4);tech('스매시',grade);shoot(human,tx+(Math.random()*2-1)*er,tz+(Math.random()*2-1)*er,21*pm,{clear:0.12,hard:true});}
else{var pw=swPow,nm=b.b===0?'발리':pw>0.6?'강타':'드라이브';tz=kz<-0.3?-(CD-1.3):kz>0.3?-(SL-1.2):-(CD-3.2);er+=pw*0.85;tech(nm,grade);
shoot(human,tx+(Math.random()*2-1)*er,tz+(Math.random()*2-1)*er*1.25,(13.5+pw*6.5)*pm,{clear:pw>0.6?0.13:0.3,hard:pw>0.6});}}
function serveFault(){if(faults===0){faults=1;state='wait';stT=1.3;ball.live=false;banner('폴트!',1000);sfx('ouch');markR.material.opacity=0;setTimeout(function(){if(state==='wait'){toServe();}},1300);}else{faults=0;point(1,'더블 폴트');}}
function point(w,why){if(state!=='rally')return;state='point';stT=2.0;pts[w]++;faults=0;markR.material.opacity=0;if(w===0&&rallyN===1&&ball.serve)why='에이스!';banner(why,1300);sfx(w===0?'catch':'ouch');
if(pts[w]>=4&&pts[w]-pts[1-w]>=2){over=true;hud();setTimeout(function(){endGame(w===0);},1300);}else{hud();setTimeout(function(){if(!over)toast(w===0?'우리 팀 득점!':'상대 팀 득점');},1350);}}
function endGame(win){if(phase!=='play')return;phase='end';$('pad').style.display='none';joyOff();$('joy').style.display='none';$('note').style.display='none';$('gauge').style.display='none';
var st=Object.keys(STAT).map(function(k){return k+' '+STAT[k]+'번';}).join(' · ')||'없음';
if(win){sfx('win');confetti(90);banner('게임!',2000);setTimeout(function(){showCard('win','테니스 승리!','한 게임을 먼저 따냈습니다.\n가장 길었던 랠리 '+maxRally+'번\n우리 팀이 쓴 기술: '+st+'\n\n방 문이 열렸습니다. 실제 게임에서는 이제 방 안으로 들어가 방탈출을 시작합니다.',[['다시 하기',function(){location.reload();}],['확인',null,1]],pts[1]===0?3:pts[1]<=2?2:1);},2100);}
else{sfx('lose');banner('패배…',2000);setTimeout(function(){showCard('info','아쉽게 졌습니다','상대가 한 게임을 먼저 따냈습니다.\n우리 팀이 쓴 기술: '+st+'\n\n문은 아직 잠겨 있습니다. 다시 도전해 보세요.',[['다시 도전',function(){location.reload();},1]]);},2100);}}
$('snd').onclick=function(){muted=!muted;$('snd').textContent=muted?'소리 끔':'소리 켬';sfx('click');};
$('go').onclick=function(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}
if(joined.length<2){sfx('click');toast('복식은 혼자서 시작할 수 없어요. 모둠 친구를 기다려 주세요');return;}
sfx('join');$('title').style.display='none';setup();phase='ready';$('top').style.display='flex';hud();banner('준비…',900);setTimeout(function(){banner('시작!',900);phase='play';$('pad').style.display='flex';$('joy').style.display='block';resetPoint();},1000);};
function press(type){if(phase!=='play')return;if(type==='drive'){if(state==='serve'){charging=true;gaugeT=0;return;}if(state==='rally'){charging=true;chargeT=0;}return;}
if(state!=='rally'||swingCD>0)return;swType=type;swPow=0;swingT=0.28;swingCD=0.42;human.sw=0.25;}
function release(){if(!charging)return;charging=false;if(phase!=='play')return;if(state==='serve'){doServe(gaugeT);return;}if(state!=='rally'||swingCD>0)return;swType='drive';swPow=Math.min(1,chargeT/0.7);swingT=0.28;swingCD=0.42;human.sw=0.25;}
function dash(){if(phase!=='play'||state==='serve'||dashT>0)return;if(stam<25){toast('체력이 부족해요');return;}stam-=25;dashT=0.38;sfx('pick');}
function hold(id,dn,up){var e=$(id);e.addEventListener('pointerdown',function(ev){ev.preventDefault();try{e.setPointerCapture(ev.pointerId);}catch(x){}dn();});if(up){e.addEventListener('pointerup',up);e.addEventListener('pointercancel',up);}}
hold('thr',function(){press('drive');},release);hold('lob',function(){press('lob');});hold('drp',function(){press('drop');});hold('dsh',dash);
$('rot').onclick=function(){ROT=!ROT;document.body.className=ROT?'rot':'';fit();sfx('click');toast(ROT?'화면을 돌렸어요. 폰을 옆으로 잡으세요':'원래 방향으로 돌아왔어요');};
var joy=null,jx=0,jz=0,keysDown={};
function joyOff(){joy=null;jx=0;jz=0;$('knob').style.transform='translate(0px,0px)';}
var JE=$('joy');
function joyMove(e){var r=JE.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),l=Math.sqrt(dx*dx+dy*dy),mx=Math.min(l,44);if(ROT){var tq=dx;dx=dy;dy=-tq;}if(l>8){jx=dx/l;jz=dy/l;}else{jx=0;jz=0;}$('knob').style.transform='translate('+(l?dx/l*mx:0)+'px,'+(l?dy/l*mx:0)+'px)';}
JE.addEventListener('pointerdown',function(e){if(phase!=='play'||cardOpen)return;e.preventDefault();joy={id:e.pointerId};try{JE.setPointerCapture(e.pointerId);}catch(er){}joyMove(e);});
JE.addEventListener('pointermove',function(e){if(joy&&e.pointerId===joy.id)joyMove(e);});
function jend(e){if(joy&&e.pointerId===joy.id)joyOff();}
JE.addEventListener('pointerup',jend);JE.addEventListener('pointercancel',jend);JE.addEventListener('lostpointercapture',jend);
window.addEventListener('keydown',function(e){keysDown[e.key]=1;if(e.repeat)return;var k=e.key.toLowerCase();if(e.key===' '||e.code==='Space'||k==='v'||k==='ㅍ'){e.preventDefault();press('drive');}else if(k==='z'||k==='ㅋ')press('lob');else if(k==='x'||k==='ㅌ')press('drop');else if(k==='c'||k==='ㅊ'||e.key==='Shift')dash();});window.addEventListener('keyup',function(e){keysDown[e.key]=0;var k=e.key.toLowerCase();if(e.key===' '||e.code==='Space'||k==='v'||k==='ㅍ')release();});
function clampP(p){var sg=p.team?-1:1;[p.o.pos,p.o.target].forEach(function(v){v.x=Math.max(-CW-2.6,Math.min(CW+2.6,v.x));var a=Math.max(0.7,Math.min(CD+3.6,v.z*sg));v.z=a*sg;});}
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

var cp=new THREE.Vector3(0,9,22),cl=new THREE.Vector3(0,0.8,-3),t=0,last=performance.now();
function chase(p,pr){var sg=p.team?-1:1;p.o.target.set(pr[0]+(p.team?-0.25:0.25),0,pr[2]+sg*0.45);}
function sim(dt){var b=ball;if(swingT>0)swingT-=dt;if(swingCD>0)swingCD-=dt;if(dashT>0)dashT-=dt;stam=Math.min(100,stam+9*dt);$('stf').style.width=Math.round(stam)+'%';
if(techT>0){techT-=dt;if(techT<=0)$('tech').style.opacity=0;}
if(charging){if(state==='serve'){gaugeT=Math.min(1.15,gaugeT+dt/1.15);$('gf').style.width=Math.min(100,gaugeT/1.15*100)+'%';}else{chargeT+=dt;$('gauge').style.display='block';$('gl').textContent=chargeT>0.42?'강타!':'힘 모으는 중';$('gf').style.width=Math.min(100,chargeT/0.7*87)+'%';}}else if(state!=='serve'&&$('gauge').style.display!=='none')$('gauge').style.display='none';
if(state==='serve'){b.pos.set(human.o.pos.x+0.34,1.25+Math.abs(Math.sin(t*4))*0.5,human.o.pos.z-0.25);if(AUTO){stT+=dt;if(stT>0.9)doServe(0.5+Math.random()*0.45);}}
else if(state==='wait'){b.vel.y-=G*dt;b.pos.x+=b.vel.x*dt;b.pos.y=Math.max(BR,b.pos.y+b.vel.y*dt);b.pos.z+=b.vel.z*dt;b.vel.x*=0.97;b.vel.z*=0.97;}
else{var pz=b.pos.z;b.vel.y-=G*dt;b.pos.x+=b.vel.x*dt;b.pos.y+=b.vel.y*dt;b.pos.z+=b.vel.z*dt;
if(pz*b.pos.z<=0&&pz!==b.pos.z&&b.pos.y<NH+BR&&Math.abs(b.pos.x)<CW+0.9){b.pos.z=pz>0?0.16:-0.16;b.vel.z*=-0.12;b.vel.x*=0.3;if(state==='rally'){if(b.serve&&b.b===0)serveFault();else point(1-b.last,'네트에 걸렸습니다');}}
if(b.pos.y<BR){b.pos.y=BR;if(state==='rally'&&b.live){var side=b.pos.z>0?0:1,inb=Math.abs(b.pos.x)<=CW+0.12&&Math.abs(b.pos.z)<=CD+0.12;
if(b.b===0){if(b.serve){var okb=side===1&&b.pos.z>=-SL-0.14&&b.pos.x*(-serveSide)>=-0.14&&Math.abs(b.pos.x)<=SW+0.14;if(!okb)serveFault();else{b.b=1;sfx('pick');markR.material.opacity=0;}}
else if(side===b.last)point(1-b.last,'네트를 넘기지 못했습니다');else if(!inb)point(1-b.last,'아웃!');else{b.b=1;sfx('pick');markR.material.opacity=0;}}else point(b.last,'공이 두 번 튀었습니다');}
b.vel.y=-b.vel.y*(b.soft?0.45:0.7);if(Math.abs(b.vel.y)<0.8)b.vel.y=0;var rh=b.soft?0.5:0.74;b.vel.x*=rh;b.vel.z*=rh;}
if(Math.abs(b.pos.z)>CD+5.2){b.pos.z=(CD+5.2)*(b.pos.z>0?1:-1);b.vel.z*=-0.3;}if(Math.abs(b.pos.x)>CW+4.4){b.pos.x=(CW+4.4)*(b.pos.x>0?1:-1);b.vel.x*=-0.3;}}
var pr=null,rt=-1;if(state==='rally'&&b.live){rt=1-b.last;pr=predict();}
var ch=null;if(pr){var c=PL.filter(function(p){return p.team===rt;}),d0=Math.hypot(c[0].o.pos.x-pr[0],c[0].o.pos.z-pr[2]),d1=Math.hypot(c[1].o.pos.x-pr[0],c[1].o.pos.z-pr[2]);
if(rt===1)ch=d0<=d1?c[0]:c[1];else if(AUTO)ch=d0<=d1?c[0]:c[1];else if(d1<d0+0.6||d0>4.5)ch=c[1];}
PL.forEach(function(p){var o=p.o,sp=p.spd;if(p.cd>0)p.cd-=dt;if(p.react>0)p.react-=dt;
if(p.human&&!AUTO){if(state==='serve'){o.target.copy(o.pos);}else{var dx=jx,dz=jz;if(keysDown.ArrowLeft||keysDown.a)dx=-1;if(keysDown.ArrowRight||keysDown.d)dx=1;if(keysDown.ArrowUp||keysDown.w)dz=-1;if(keysDown.ArrowDown||keysDown.s)dz=1;var l=Math.sqrt(dx*dx+dz*dz);
if(l>0.01)o.target.set(o.pos.x+dx/l*1.2,0,o.pos.z+dz/l*1.2);else o.target.copy(o.pos);sp=dashT>0?13.5:6.6;}}
else if(state==='serve'){o.target.set(p.home[0],0,p.home[1]);}
else{if(ch===p){if(p.react<=0)chase(p,pr);}else if(state==='rally'){var hz=Math.abs(p.home[1])>CD*0.7?(p.team?-1:1)*(CD-0.8):p.home[1];o.target.set(p.home[0],0,hz);}else o.target.copy(o.pos);
var d=canHit(p);if(d&&p.cd<=0&&(b.b===1||(p.vol&&b.pos.y>0.55&&b.pos.y<2.0&&Math.abs(o.pos.z)<6.5))){p.cd=0.5;botAim(p);}}
clampP(p);step(o,dt,t,sp);clampP(p);o.model.rotation.y=p.team?0:Math.PI;
if(p.sw>0){p.sw-=dt;p.rk.rotation.x=-1.5+(1-Math.max(0,p.sw)/0.25)*2.3;}else p.rk.rotation.x+=(-0.3-p.rk.rotation.x)*Math.min(1,dt*10);});
if(!AUTO&&swingT>0){var hd=canHit(human);if(hd){swingT=0;humanHit(hd);}}
if(state==='point'){stT-=dt;if(stT<=0&&!over)resetPoint();}
b.m.position.copy(b.pos);b.sh.position.set(b.pos.x,0.01,b.pos.z);var ss=Math.max(0.5,1.3-b.pos.y*0.18);b.sh.scale.set(ss,ss,ss);
if(markR.material.opacity>0){var ms=1+Math.sin(t*10)*0.12;markR.scale.set(ms,ms,ms);}
$('thr').style.opacity=state==='serve'||swingCD<=0?1:0.5;$('thr').textContent=state==='serve'?'서브':'드라이브';$('dsh').style.opacity=stam>=25?1:0.45;}
function loop(now){var dt=Math.min(0.05,(now-last)/1000);last=now;t+=dt;
if(toastT>0){toastT-=dt;if(toastT<=0)$('toast').style.opacity=0;}
if(phase==='lobby'){lobbyT+=dt;FRIENDS.forEach(function(q){if(!q[3]&&lobbyT>q[2]){q[3]=true;joined.push([q[0],q[1],true]);party();sfx('join');toast(q[0]+'가 들어왔어요');}});if(AUTO&&joined.length>=2&&lobbyT>3.2)$('go').onclick();}
if(phase==='play')sim(dt);
else if(phase==='ready'||phase==='end'){PL.forEach(function(p){p.o.target.copy(p.o.pos);step(p.o,dt,t,0);p.o.model.rotation.y=p.team?0:Math.PI;if(phase==='end'&&(pts[0]>pts[1])===(p.team===0))p.o.g.position.y=Math.abs(Math.sin(t*6+p.o.ph))*0.5;});
ball.m.position.copy(ball.pos);}
var tall=VW()<VH(),hx=human?human.o.pos.x*0.3:Math.sin(t*0.2)*3;
if(tall){cp.set(hx,21,27);cl.set(hx,0,1.5);}else{cp.set(hx,7.4,19.6);cl.set(hx*0.6,0.3,0.6);}
cam.position.lerp(cp,Math.min(1,dt*4));cam.lookAt(cl);
renderer.render(scene,cam);requestAnimationFrame(loop);}
cam.position.copy(cp);requestAnimationFrame(loop);
}
var booted=false;function go(){if(booted)return;booted=true;document.body.style.visibility='visible';boot();}
try{var txt=document.documentElement.textContent;Promise.all([document.fonts.load('400 40px Jua',txt),document.fonts.load('400 16px Jua','0123456789 ×·:/!?…')]).then(go,go);}catch(e){go();}
setTimeout(go,7000);
