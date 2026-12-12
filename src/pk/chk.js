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
}
var booted=false;function showErr(m){var d=document.getElementById('errbox');if(!d){d=document.createElement('div');d.id='errbox';d.style.cssText='position:fixed;left:8px;right:8px;bottom:8px;z-index:99;background:#fff;border:3px solid #c0392b;border-radius:12px;padding:8px 12px;font-size:14px;color:#c0392b';document.body.appendChild(d);}d.textContent=m;document.body.style.visibility='visible';}
window.addEventListener('error',function(e){showErr('문제가 생겼습니다: '+(e.message||'알 수 없는 오류')+' (줄 '+(e.lineno||'?')+') — 이 문구를 그대로 알려 주세요.');});
function go(){if(booted)return;if(typeof THREE==='undefined'){if(!go.tried){go.tried=1;var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js';s.onload=go;s.onerror=function(){showErr('3D 부품을 불러오지 못했습니다. 인터넷 연결을 확인하고 새로 고침해 주세요.');};document.head.appendChild(s);}return;}booted=true;document.body.style.visibility='visible';boot();}
try{var txt0=document.documentElement.textContent;Promise.all([document.fonts.load('400 40px Jua',txt0),document.fonts.load('400 16px Jua','0123456789 ×·:/!?…●○✕↶↷→')]).then(go,go);}catch(e){go();}
setTimeout(go,7000);
