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

scene.background=new THREE.Color('#f6b58c');
var room=new THREE.Group();scene.add(room);
function flat(w,d,x,z,c,y){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshLambertMaterial({color:c}));m.rotation.x=-Math.PI/2;m.position.set(x,y||0,z);m.receiveShadow=true;room.add(m);return m;}
flat(140,140,0,0,'#d9b98a',-0.02);flat(8,40,0,-32,'#8d93a8',-0.01);
[-1,1].forEach(function(s){add(room,box(30,3.2,0.8),'#b98a6a',s*19.5,1.6,-11);add(room,box(30.2,0.3,1.0),'#8a5733',s*19.5,3.3,-11);add(room,box(1.4,5,1.4),'#8a5733',s*4.4,2.5,-11);add(room,box(1.8,0.4,1.8),'#e0b040',s*4.4,5.1,-11);add(room,S,'#ffe08a',s*4.4,5.7,-11,0.45,0.45,0.45);});
var gateL=new THREE.Group(),gateR=new THREE.Group();gateL.position.set(-3.7,0,-11);gateR.position.set(3.7,0,-11);room.add(gateL);room.add(gateR);
[[gateL,1],[gateR,-1]].forEach(function(q){for(var k=0;k<8;k++)add(q[0],box(0.12,3.6,0.12),'#2f2745',q[1]*(0.25+k*0.46),1.8,0);add(q[0],box(3.7,0.16,0.16),'#2f2745',q[1]*1.85,3.5,0);add(q[0],box(3.7,0.16,0.16),'#2f2745',q[1]*1.85,0.5,0);});
pic(room,6,1.3,ctex(720,160,function(g,w,h){g.fillStyle='#2f2745';rr(g,4,4,w-8,h-8,24);g.fill();g.fillStyle='#f2c14e';g.font='96px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText('교   문',w/2,88);}),0,6.2,-11);add(room,box(9.6,0.3,0.5),'#8a5733',0,5.4,-11);
[[-14,-16],[-9,-20],[10,-18],[16,-15],[-22,-14],[23,-19]].forEach(function(q,i){add(room,cyl(0.4,2.2),'#7a4a2b',q[0],1.1,q[1]);var c=new THREE.Mesh(new THREE.ConeGeometry(2.4,5,10),M(i%2?'#3f9a6c':'#4cb87a'));c.position.set(q[0],4.6,q[1]);room.add(c);});
var sun=new THREE.Mesh(new THREE.CircleGeometry(7,40),new THREE.MeshBasicMaterial({color:'#ffe08a'}));sun.position.set(0,5,-70);room.add(sun);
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
var NAMES=['토끼','고양이','곰','여우','병아리'],lobbyT=0,joined=[['나',0,true]],FRIENDS=[['여우',3,1.8],['고양이',1,3.4],['곰',2,5]];
var HASH=String(location.hash||''),AUTO=HASH.indexOf('auto')>=0;
var BS=4.2,boss=humanT(),bg=new THREE.Group();bg.add(boss);bg.scale.set(BS,BS,BS);bg.position.set(0,0,-6);scene.add(bg);var BU=boss.userData;
var team=[];function mkT(kind,x,z,name){var o=makeChar('b',x,z,kind,8);o.sh.visible=true;o.face=Math.PI;o.model.rotation.y=Math.PI;if(name)tag(o,name,name==='나'?'#f2b632':'#4c6fd0');team.push(o);return o;}
mkT(0,0,2.6,'나');
function party(){var e=$('party');e.textContent='';joined.forEach(function(q){var d=document.createElement('div'),s=document.createElement('span');d.appendChild(document.createTextNode(q[0]));s.textContent='교문 앞 도착';d.appendChild(s);e.appendChild(d);});
FRIENDS.forEach(function(q){if(q[3])return;var d=document.createElement('div'),s=document.createElement('span');d.className='wait';d.appendChild(document.createTextNode(q[0]));s.textContent='오는 중…';d.appendChild(s);e.appendChild(d);});
$('go').textContent=joined.length>=4?'도전하기 (모둠 4명 모두 도착)':'모둠원을 기다리는 중… ('+joined.length+'/4)';}
party();
function tech(txt,cls){var e=$('tech');e.textContent=txt;e.className=cls||'';e.style.opacity=1;techT=1.6;}
var techT=0,PARTS=[{k:'lh',name:'왼손',game:'핑퐁',p:[0.46,0.95,0.2],off:[80,0]},{k:'rh',name:'오른손',game:'피구',p:[-0.46,0.95,0.2],off:[-80,0]},{k:'bd',name:'배',game:'승부차기',p:[0,1.45,0.22],off:[0,0]},{k:'ll',name:'왼다리',game:'퀴즈',p:[0.16,0.5,0.14],off:[86,10]},{k:'rl',name:'오른다리',game:'줄넘기',p:[-0.16,0.5,0.14],off:[-86,10]}];
var GUARD=10,hp=100,clock=0,stunT=0,whT=9,whS=0,fails=0,taps=0,over=false,fT=1.2,balls=[],shake=0,mgOn=false,winT=0;
PARTS.forEach(function(P,i){P.g=GUARD;P.dead=false;var b=document.createElement('button');b.className='chip';b.style.display='none';$('chips').appendChild(b);P.el=b;b.addEventListener('pointerdown',function(e){e.preventDefault();hit(P,true);});});
function chipText(P){P.el.textContent='';P.el.appendChild(document.createTextNode(P.dead?P.name+' 격파':P.g<=0?P.game+' 도전!':P.name));if(!P.dead&&P.g>0){var i=document.createElement('i');i.textContent='●●●●●●●●●●'.slice(0,P.g)+'○○○○○○○○○○'.slice(0,GUARD-P.g);P.el.appendChild(i);}else if(!P.dead){var i2=document.createElement('i');i2.textContent='방어막이 깨졌다! 눌러서 도전';P.el.appendChild(i2);}
P.el.className='chip'+(P.dead?' dead':P.g<=0?' open':'')+(stunT>0?' stun':'');}
function wpos(P){return new THREE.Vector3(bg.position.x+P.p[0]*BS,P.p[1]*BS,bg.position.z+P.p[2]*BS);}
function hud(){$('hpf').style.width=hp+'%';$('ht').textContent=hp;var s=Math.floor(clock);$('hh').textContent=Math.floor(s/60)+':'+(s%60<10?'0':'')+s%60;}
function hit(P,mine){if(phase!=='play'||over||mgOn||P.dead)return;if(mine){if(stunT>0){sfx('click');return;}if(whS===2){stunT=2.5;sfx('ouch');tech('호루라기 소리에 얼어붙었다! 잠깐 멈춤','foe');shake=0.4;PARTS.forEach(chipText);return;}
if(P.g<=0){openMG(P);return;}taps++;}
if(P.g<=0)return;P.g--;tone(mine?520+P.g*30:380,0,0.06,'square',0.05);P.flash=0.18;if(mine)team[0].amp=1;if(P.g<=0){sfx('catch');tech(P.name+' 방어막이 깨졌다! '+P.game+'(으)로 끝내자','best');shake=0.25;}chipText(P);}
function breakPart(P){P.dead=true;hp=Math.max(0,hp-20);chipText(P);hud();sfx('win');shake=0.6;banner(P.name+' 격파!',1300);tech(['으윽, 내 손목이!','이럴 수가… 제법이군!','크헉! 방심했다!','다, 다리에 힘이…','아직 안 끝났다!'][Math.floor(Math.random()*5)],'foe');
var grp=P.k==='lh'?BU.armsP[1]:P.k==='rh'?BU.armsP[0]:P.k==='ll'?BU.legs[1]:P.k==='rl'?BU.legs[0]:null;if(grp){grp.traverse(function(m){if(m.material&&m.material.color&&m.material.gradientMap)m.material=TM('#9aa1ad');});}else{var bd=add(boss,box(0.34,0.08,0.02),'#fbf3e2',0,1.45,0.2);bd.rotation.z=0.7;var bd2=add(boss,box(0.34,0.08,0.02),'#fbf3e2',0,1.45,0.2);bd2.rotation.z=-0.7;}
if(hp<=0)setTimeout(victory,1400);}
function victory(){over=true;winT=0.001;PARTS.forEach(function(P){P.el.style.display='none';});sfx('win');confetti(120);banner('수행평가 통과!',2600);tech('"…좋다. 너희는 통과다. 조심해서 집에 가라."','best');
setTimeout(function(){var s=Math.floor(clock),st=fails===0?3:fails<=2?2:1;showCard('win','학교 탈출 성공!','체육 선생님의 마지막 수행평가를 통과했습니다.\n걸린 시간 '+Math.floor(s/60)+'분 '+(s%60)+'초 · 미니게임 실패 '+fails+'번 · 터치 '+taps+'번\n\n교문이 열렸습니다. 모둠 모두 집에 갈 수 있습니다!',[['다시 하기',function(){location.reload();}],['확인',null,1]],st);},7000);}
$('snd').onclick=function(){muted=!muted;$('snd').textContent=muted?'소리 끔':'소리 켬';sfx('click');};
$('rot').onclick=function(){ROT=!ROT;document.body.className=ROT?'rot':'';fit();sfx('click');};
$('go').onclick=function(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}
if(joined.length<4){sfx('click');toast('모둠원이 모두 교문 앞에 모여야 도전할 수 있어요 ('+joined.length+'/4)');return;}
sfx('join');$('title').style.display='none';$('top').style.display='flex';hud();phase='ready';
showCard('info','체육 선생님','"여기까지 온 걸 칭찬해 주마. 하지만 교문은 못 지나간다!"\n\n· 선생님 몸의 다섯 부위를 눌러 방어막(●)을 깨세요. 친구들도 함께 공격합니다.\n· 방어막이 깨진 부위를 누르면 미니게임이 열립니다. 이기면 그 부위를 격파합니다.\n· 호루라기를 부는 동안 누르면 잠깐 얼어붙습니다. 빨간 경고가 뜨면 손을 떼세요.\n· 다섯 부위를 모두 격파하면 탈출!',[['도전!',function(){phase='play';banner('최종 수행평가 시작!',1400);PARTS.forEach(function(P){P.el.style.display='block';chipText(P);});var m=HASH.match(/mg(\d)/);if(m){var P=PARTS[+m[1]-1];P.g=0;chipText(P);openMG(P);}},1]]);};
/* ---------- 미니게임 ---------- */
var mgc=$('mgc'),G2=mgc.getContext('2d'),MG=null,MW=360,MH=520,mgKeys={},mgPX=MW/2;
function mgXY(e){return [e.offsetX*MW/mgc.clientWidth,e.offsetY*MH/mgc.clientHeight];}
mgc.addEventListener('pointerdown',function(e){e.preventDefault();var q=mgXY(e);mgPX=q[0];if(MG&&!MG.end&&MG.tap)MG.tap(q[0],q[1]);try{mgc.setPointerCapture(e.pointerId);}catch(x){}});
mgc.addEventListener('pointermove',function(e){var q=mgXY(e);mgPX=q[0];});
window.addEventListener('keydown',function(e){mgKeys[e.key]=1;if(!mgOn||!MG||MG.end||e.repeat)return;var k=e.key.toLowerCase();if(e.key===' '||k==='v'||k==='ㅍ'){e.preventDefault();if(MG.tap)MG.tap(mgPX,MH-60,true);}if(MG.key)MG.key(k);});window.addEventListener('keyup',function(e){mgKeys[e.key]=0;});
function kx(dt,sp){if(mgKeys.ArrowLeft||mgKeys.a)mgPX=Math.max(20,mgPX-sp*dt);if(mgKeys.ArrowRight||mgKeys.d)mgPX=Math.min(MW-20,mgPX+sp*dt);}
function txt(s,x,y,size,col,al){G2.fillStyle=col||'#2f2745';G2.font=(size||18)+'px '+FONT;G2.textAlign=al||'center';G2.textBaseline='middle';G2.fillText(s,x,y);}
function circ(x,y,r,c,st){G2.fillStyle=c;G2.beginPath();G2.arc(x,y,r,0,7);G2.fill();if(st!==false){G2.strokeStyle='#2f2745';G2.lineWidth=3;G2.stroke();}}
function rrect(x,y,w,h,r,c){G2.fillStyle=c;G2.beginPath();G2.moveTo(x+r,y);G2.arcTo(x+w,y,x+w,y+h,r);G2.arcTo(x+w,y+h,x,y+h,r);G2.arcTo(x,y+h,x,y,r);G2.arcTo(x,y,x+w,y,r);G2.closePath();G2.fill();G2.strokeStyle='#2f2745';G2.lineWidth=3;G2.stroke();}
function mgEnd(win,msg){if(MG.end)return;MG.end=true;MG.win=win;MG.msg=msg||(win?'성공!':'실패…');MG.et=1.5;sfx(win?'catch':'ouch');}
function openMG(P){mgOn=true;$('mg').style.display='flex';$('mgt').textContent=P.name+' 공략 · '+P.game;mgPX=MW/2;MG=MAKE[P.k]();MG.P=P;$('mgh').textContent=MG.help;sfx('join');if(AUTO)setTimeout(function(){if(MG&&!MG.end)mgEnd(true);},1200);}
function closeMG(){var P=MG.P,w=MG.win;MG=null;mgOn=false;$('mg').style.display='none';if(w)breakPart(P);else{fails++;P.g=5;chipText(P);tech('"하하하! 그 정도로는 안 된다!" 방어막이 절반 돌아왔다','foe');}}
var QZ=[['오래달리기로 기르는 체력 요소는?','심폐지구력','순발력','유연성'],['농구에서 공을 들고 세 걸음 넘게 걷는 반칙은?','트래블링','오프사이드','핸드볼'],['배구에서 한 팀이 공을 넘기기 전까지 칠 수 있는 횟수는?','3번','2번','5번'],['근대 올림픽 제1회 대회가 열린 도시는?','아테네','파리','서울'],['지방 1g이 내는 에너지는?','9kcal','4kcal','1kcal'],['뼈와 이를 튼튼하게 하는 영양소는?','칼슘','비타민 C','지방'],['운동 전에 준비 운동을 하는 가장 큰 이유는?','다치지 않으려고','땀을 빼려고','시간을 채우려고'],['스쿼트에서 가장 많이 쓰는 근육은?','넙다리네갈래근','위팔두갈래근','배곧은근'],['1988년 하계 올림픽이 열린 도시는?','서울','도쿄','베이징'],['컬링에서 얼음을 닦으면 스톤은?','더 멀리 간다','바로 멈춘다','뒤로 간다']];
var MAKE={
lh:function(){var m={help:'손가락(또는 방향키)으로 아래 라켓을 움직이세요. 먼저 3점!',bx:180,by:260,vx:120,vy:200,px:180,fx:180,me:0,foe:0,sv:1,
upd:function(dt){kx(dt,330);m.px+=(Math.max(38,Math.min(MW-38,mgPX))-m.px)*Math.min(1,dt*18);if(m.sv>0){m.sv-=dt;return;}m.bx+=m.vx*dt;m.by+=m.vy*dt;if(m.bx<10){m.bx=10;m.vx=Math.abs(m.vx);}if(m.bx>MW-10){m.bx=MW-10;m.vx=-Math.abs(m.vx);}
var fs=118+m.me*16;m.fx+=Math.max(-fs*dt,Math.min(fs*dt,m.bx-m.fx));m.fx=Math.max(44,Math.min(MW-44,m.fx));
if(m.vy>0&&m.by>452&&m.by<472&&Math.abs(m.bx-m.px)<46){m.vy=-Math.abs(m.vy)*1.05;m.vx=(m.bx-m.px)*6.5;tone(700,0,0.05,'square',0.05);}
if(m.vy<0&&m.by<68&&m.by>48&&Math.abs(m.bx-m.fx)<44){m.vy=Math.abs(m.vy)*1.04;m.vx+=(m.bx-m.fx)*3;tone(500,0,0.05,'square',0.05);}
if(m.by>MH+10){m.foe++;m.reset(-1);}if(m.by<-10){m.me++;m.reset(1);}if(m.me>=3)mgEnd(true,'핑퐁 승리!');else if(m.foe>=3)mgEnd(false,'선생님 손이 더 빨랐다…');},
reset:function(d){m.bx=180;m.by=260;m.vx=(Math.random()*2-1)*110;m.vy=d>0?-200:200;m.sv=0.7;},
draw:function(){G2.fillStyle='#3f9a78';G2.fillRect(0,0,MW,MH);G2.strokeStyle='#fff';G2.lineWidth=3;G2.strokeRect(8,8,MW-16,MH-16);G2.beginPath();G2.moveTo(8,MH/2);G2.lineTo(MW-8,MH/2);G2.stroke();
rrect(m.fx-42,44,84,16,8,'#dba577');txt('선생님 손',m.fx,30,13,'#fff');rrect(m.px-44,460,88,16,8,'#f2b632');circ(m.bx,m.by,9,'#fff');txt(m.foe+'',MW/2,MH/2-34,40,'rgba(255,255,255,.75)');txt(m.me+'',MW/2,MH/2+36,40,'rgba(255,255,255,.75)');}};return m;},
rh:function(){var m={help:'좌우로 움직여 공을 피하세요. 공이 가까이 올 때 화면을 누르면(V) 잡아서 되던집니다. 3번 맞히면 승리!',px:180,hx:180,hd:1,bs:[],tt:1,life:3,hits:0,inv:0,my:null,
upd:function(dt){kx(dt,300);m.px+=(Math.max(24,Math.min(MW-24,mgPX))-m.px)*Math.min(1,dt*14);m.hx+=m.hd*(110+m.hits*30)*dt;if(m.hx<50){m.hx=50;m.hd=1;}if(m.hx>MW-50){m.hx=MW-50;m.hd=-1;}if(m.inv>0)m.inv-=dt;
m.tt-=dt;if(m.tt<=0){m.tt=Math.max(0.55,1.05-m.hits*0.12);var dx=m.px-m.hx+(Math.random()*2-1)*50,dy=380,l=Math.hypot(dx,dy),sp=230+m.hits*25;m.bs.push({x:m.hx,y:80,vx:dx/l*sp,vy:dy/l*sp});tone(340,0,0.06,'sine',0.05);}
m.bs.forEach(function(b){b.x+=b.vx*dt;b.y+=b.vy*dt;if(!b.dead&&m.inv<=0&&Math.hypot(b.x-m.px,b.y-450)<26){b.dead=true;m.life--;m.inv=1;sfx('ouch');if(m.life<=0)mgEnd(false,'공에 세 번 맞았다…');}});m.bs=m.bs.filter(function(b){return !b.dead&&b.y<MH+20;});
if(m.my){m.my.y-=420*dt;if(m.my.y<86){if(Math.abs(m.my.x-m.hx)<46){m.hits++;sfx('hit');if(m.hits>=3)mgEnd(true,'선생님 손 명중 3번!');}m.my=null;}}},
tap:function(){if(m.my)return;var best=null,bd=74;m.bs.forEach(function(b){var d=Math.hypot(b.x-m.px,b.y-450);if(d<bd){bd=d;best=b;}});if(best){best.dead=true;m.my={x:m.px,y:430};sfx('catch');}},
draw:function(){G2.fillStyle='#cfa166';G2.fillRect(0,0,MW,MH);G2.strokeStyle='#fff';G2.lineWidth=3;G2.beginPath();G2.moveTo(0,250);G2.lineTo(MW,250);G2.stroke();rrect(m.hx-40,50,80,34,14,'#dba577');txt('선생님 손',m.hx,36,13);
m.bs.forEach(function(b){circ(b.x,b.y,12,'#ff9fb2');});if(m.my)circ(m.my.x,m.my.y,12,'#ffd34d');G2.globalAlpha=m.inv>0&&Math.floor(m.inv*10)%2?0.4:1;circ(m.px,450,20,'#fbf3e2');circ(m.px-7,446,2.5,'#2f2745',false);circ(m.px+7,446,2.5,'#2f2745',false);G2.globalAlpha=1;
G2.strokeStyle='rgba(47,39,69,.25)';G2.lineWidth=2;G2.beginPath();G2.arc(m.px,450,74,0,7);G2.stroke();txt('목숨 '+'♥♥♥'.slice(0,m.life),70,500,18,'#c0392b');txt('명중 '+m.hits+'/3',MW-70,500,18);}};return m;},
bd:function(){var m={help:'① 화살표가 움직일 때 누르면 방향이 정해집니다. ② 힘 막대가 움직일 때 한 번 더 누르면 찹니다. 5번 중 3골!',st:0,ax:0,ad:1,pw:0,pd:1,n:0,goals:0,an:0,bx:180,by:430,tx:0,ty:0,kz:2,sv:false,res:'',
upd:function(dt){if(m.st===0){m.ax+=m.ad*1.9*dt;if(m.ax>1){m.ax=1;m.ad=-1;}if(m.ax<-1){m.ax=-1;m.ad=1;}}else if(m.st===1){m.pw+=m.pd*1.7*dt;if(m.pw>1){m.pw=1;m.pd=-1;}if(m.pw<0){m.pw=0;m.pd=1;}}
else if(m.st===2){m.an+=dt/0.55;var k=Math.min(1,m.an);m.bx=180+(m.tx-180)*k;m.by=430+(m.ty-430)*k;if(m.an>=1.6){m.n++;if(m.goals>=3)mgEnd(true,'승부차기 '+m.goals+'골!');else if(m.n-m.goals>=3)mgEnd(false,'선생님이 다 막아냈다…');else{m.st=0;m.an=0;m.bx=180;m.by=430;m.res='';m.pw=0;}}}},
tap:function(){if(m.st===0){m.st=1;sfx('click');}else if(m.st===1){m.st=2;m.an=0;var zone=Math.max(0,Math.min(4,Math.round((m.ax+1)*2)));m.kz=Math.floor(Math.random()*5);var over=m.pw>0.9,weak=m.pw<0.25;m.sv=!over&&(m.kz===zone||(Math.abs(m.kz-zone)===1&&m.pw<0.5)||weak);m.tx=180+m.ax*120;m.ty=over?60:150-m.pw*40;
if(over)m.res='공이 떴다!';else if(m.sv)m.res='막혔다!';else{m.res='골!';m.goals++;}sfx('throw');setTimeout(function(){if(m.res==='골!')sfx('catch');else sfx('ouch');},520);}},
draw:function(){G2.fillStyle='#4f9a5c';G2.fillRect(0,0,MW,MH);G2.fillStyle='#fff';G2.fillRect(40,90,280,8);G2.fillRect(40,90,8,110);G2.fillRect(312,90,8,110);G2.strokeStyle='rgba(255,255,255,.5)';G2.lineWidth=1;for(var i=0;i<12;i++){G2.beginPath();G2.moveTo(48+i*24,98);G2.lineTo(48+i*24,200);G2.stroke();}
var kxp=180+(m.st===2?(m.kz-2)*60*Math.min(1,m.an*1.4):0);rrect(kxp-26,120,52,74,14,'#c0392b');circ(kxp,112,17,'#dba577');txt('선생님',kxp,216,13,'#fff');
if(m.st<2){G2.strokeStyle='#ffd34d';G2.lineWidth=5;G2.beginPath();G2.moveTo(180,420);G2.lineTo(180+m.ax*120,170);G2.stroke();circ(180+m.ax*120,170,9,'#ffd34d');}
circ(m.bx,m.by,13,'#fff');rrect(60,470,240,20,10,'#fbf3e2');G2.fillStyle='#8be0a8';G2.fillRect(60+240*0.5,472,240*0.4,16);G2.fillStyle='#f3a39b';G2.fillRect(60+240*0.9,472,240*0.1-2,16);G2.fillStyle='#4c8fe6';G2.fillRect(60+240*m.pw-3,466,6,28);
txt(m.st===0?'방향을 정하세요':m.st===1?'힘을 정하세요 (초록 칸)':m.res,180,300,24,'#fff');txt((m.n+1)+'번째 슛 · '+m.goals+'골',180,40,20,'#fff');}};return m;},
ll:function(){var qs=QZ.slice().sort(function(){return Math.random()-0.5;}).slice(0,5),m={help:'체육 퀴즈 5문제 중 4문제를 맞히세요. 문제마다 8초!',i:0,ok:0,t:8,fb:0,cur:null,pick:-1,
set:function(){var q=qs[m.i];m.cur={q:q[0],os:[[q[1],1],[q[2],0],[q[3],0]].sort(function(){return Math.random()-0.5;})};m.t=8;m.pick=-1;},
upd:function(dt){if(!m.cur)m.set();if(m.fb>0){m.fb-=dt;if(m.fb<=0){m.i++;if(m.ok>=4)mgEnd(true,'퀴즈 통과! '+m.ok+'문제 정답');else if(m.i-m.ok>=2)mgEnd(false,'두 문제를 틀렸다…');else m.set();}return;}m.t-=dt;if(m.t<=0){m.pick=9;m.fb=1.1;sfx('ouch');}},
tap:function(x,y,key){if(m.fb>0||key)return;for(var k=0;k<3;k++)if(y>250+k*84&&y<250+k*84+68&&x>30&&x<MW-30){m.pick=k;m.fb=1.1;if(m.cur.os[k][1]){m.ok++;sfx('catch');}else sfx('ouch');}},
key:function(k){if(m.fb>0)return;var n='123'.indexOf(k);if(n>=0)m.tap(100,260+n*84);},
draw:function(){G2.fillStyle='#fbf3e2';G2.fillRect(0,0,MW,MH);txt((m.i+1)+' / 5 · 정답 '+m.ok,180,34,18);rrect(30,60,300,12,6,'#e6dfd0');G2.fillStyle=m.t<3?'#e2574c':'#4c8fe6';G2.fillRect(32,62,296*Math.max(0,m.t/8),8);
if(!m.cur)return;var words=m.cur.q.split(' '),line='',yy=120;G2.font='22px '+FONT;words.forEach(function(w){if(G2.measureText(line+w).width>290){txt(line,180,yy,22);yy+=32;line='';}line+=w+' ';});txt(line,180,yy,22);
m.cur.os.forEach(function(o,k){var c='#fff';if(m.fb>0){if(o[1])c='#8be0a8';else if(m.pick===k)c='#f3a39b';}rrect(30,250+k*84,300,68,16,c);txt((k+1)+'. '+o[0],180,284+k*84,20);});}};return m;},
rl:function(){var m={help:'줄이 발밑에 올 때 화면을 누르세요(V). 12번 넘으면 승리, 3번 걸리면 실패!',ph:-0.6,per:1.25,n:0,miss:0,jy:0,jv:0,done:false,
upd:function(dt){var p0=m.ph;m.ph+=dt/m.per;if(m.jy>0||m.jv>0){m.jy+=m.jv*dt;m.jv-=900*dt;if(m.jy<=0){m.jy=0;m.jv=0;}}
if(p0<1&&m.ph>=1){m.ph-=1;if(m.jy>16){m.n++;tone(880,0,0.06,'triangle',0.06);m.per=Math.max(0.72,m.per-0.045);if(m.n>=12)mgEnd(true,'줄넘기 12번 성공!');}else{m.miss++;sfx('ouch');m.per=Math.min(1.25,m.per+0.12);if(m.miss>=3)mgEnd(false,'줄에 세 번 걸렸다…');}}},
tap:function(){if(m.jy<=0){m.jv=330;m.jy=0.1;tone(520,0,0.05,'sine',0.05);}},
draw:function(){G2.fillStyle='#bfe3f5';G2.fillRect(0,0,MW,MH);G2.fillStyle='#d9b98a';G2.fillRect(0,400,MW,120);var a=m.ph*Math.PI*2,ry=Math.cos(a)*150,back=Math.sin(a)<0;
function rope(){G2.strokeStyle='#e2574c';G2.lineWidth=5;G2.beginPath();G2.moveTo(50,250);G2.quadraticCurveTo(180,250+ry*1.9,310,250);G2.stroke();}
if(back)rope();rrect(30,200,26,200,10,'#27335e');rrect(304,200,26,200,10,'#27335e');txt('선생님 다리',180,150,14);circ(180,360-m.jy,26,'#fbf3e2');circ(171,354-m.jy,3,'#2f2745',false);circ(189,354-m.jy,3,'#2f2745',false);G2.fillStyle='rgba(0,0,0,.18)';G2.beginPath();G2.ellipse(180,396,24-m.jy*0.08,6,0,0,7);G2.fill();if(!back)rope();
txt(m.n+' / 12',180,60,34);txt('걸림 '+'✕✕✕'.slice(0,m.miss),180,96,18,'#c0392b');var near=m.ph>0.8;txt(near?'지금!':'',180,460,30,'#c0392b');}};return m;}};
function mgTick(dt){if(!MG)return;if(MG.end){MG.et-=dt;MG.draw();G2.fillStyle='rgba(29,24,48,.6)';G2.fillRect(0,MH/2-50,MW,100);txt(MG.msg,MW/2,MH/2,30,MG.win?'#ffe08a':'#ffb3a8');if(MG.et<=0)closeMG();return;}MG.upd(dt);if(MG)MG.draw();}
G2.setTransform(2,0,0,2,0,0);
window.__dbg=function(){return hp+'|'+over+'|'+Math.floor(clock)+'|'+fails+'|'+PARTS.map(function(P){return P.dead?'X':P.g;}).join(',');};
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

var cp=new THREE.Vector3(0,6.2,13),cl=new THREE.Vector3(0,4.3,-6),tcp=new THREE.Vector3(),tcl=new THREE.Vector3(),t=0,last=performance.now(),pv=new THREE.Vector3();
var ballG=new THREE.SphereGeometry(0.16,10,8);
function sim(dt){clock+=dt;if(techT>0){techT-=dt;if(techT<=0)$('tech').style.opacity=0;}if(stunT>0){stunT-=dt;if(stunT<=0)PARTS.forEach(chipText);}
whT-=dt;if(whS===0&&whT<=0){whS=1;whT=1.1;tech('선생님이 호루라기를 입에 문다… 손을 떼!','foe');tone(1200,0,0.1,'sine',0.05);}else if(whS===1&&whT<=0){whS=2;whT=1.5;tone(2100,0,1.3,'square',0.05);tone(2300,0.05,1.2,'square',0.03);banner('삐이이익!',1200);}else if(whS===2&&whT<=0){whS=0;whT=8+Math.random()*5;}
$('warn').style.boxShadow='inset 0 0 90px 30px rgba(239,106,94,'+(whS===2?0.55:whS===1?0.22:0)+')';
fT-=dt;if(fT<=0){fT=0.55+Math.random()*0.5;var al=PARTS.filter(function(P){return !P.dead&&P.g>0;});if(al.length&&whS!==2){var P=al[Math.floor(Math.random()*al.length)],f=team[1+Math.floor(Math.random()*(team.length-1))];if(f){var bm=new THREE.Mesh(ballG,M(['#ffd34d','#ff9fb2','#ffffff'][Math.floor(Math.random()*3)]));scene.add(bm);balls.push({m:bm,a:f.pos.clone().setY(1),b:wpos(P),k:0,P:P});f.amp=1;}}}
for(var i=balls.length-1;i>=0;i--){var b=balls[i];b.k+=dt/0.45;b.m.position.lerpVectors(b.a,b.b,Math.min(1,b.k));b.m.position.y+=Math.sin(Math.min(1,b.k)*Math.PI)*1.6;if(b.k>=1){scene.remove(b.m);balls.splice(i,1);hit(b.P,false);}}
if(AUTO&&!mgOn){var al2=PARTS.filter(function(P){return !P.dead;});if(al2.length&&whS===0&&Math.random()<0.5)hit(al2[0],true);}
if(Math.floor(clock)!==Math.floor(clock-dt))hud();}
function loop(now){var dt=Math.min(0.05,(now-last)/1000);last=now;t+=dt;
if(toastT>0){toastT-=dt;if(toastT<=0)$('toast').style.opacity=0;}
if(phase==='lobby'){lobbyT+=dt;FRIENDS.forEach(function(q,i){if(!q[3]&&lobbyT>q[2]){q[3]=true;joined.push([q[0],q[1],true]);mkT(q[1],[-2.6,2.6,-5][i],[3,3,3.6][i],q[0]);party();sfx('join');toast(q[0]+'가 교문 앞에 도착했어요');}});if(AUTO&&joined.length>=4&&lobbyT>5.6){$('go').onclick();$('btns').children[0].onclick();}}
if(mgOn)mgTick(dt);else if(phase==='play'&&!over)sim(dt);
var br=Math.sin(t*1.6)*0.012;boss.scale.set(1,1+br,1);boss.rotation.z=Math.sin(t*0.8)*0.02;
if(!over){BU.armsP[0].rotation.x=PARTS[1].dead?0.5:(whS>0?-2.3:Math.sin(t*1.3)*0.12);BU.armsP[0].rotation.z=whS>0&&!PARTS[1].dead?0.5:-0.1;BU.armsP[1].rotation.x=PARTS[0].dead?0.5:Math.sin(t*1.3+2)*0.12;BU.head.rotation.x=whS===2?-0.15:0.12;}
else{winT+=dt;var k=Math.min(1,winT/1.4);bg.position.y=-k*0.42*BS;BU.head.rotation.x=0.12+k*0.5;BU.armsP[0].rotation.x=BU.armsP[1].rotation.x=k*0.35;bg.position.x=Math.max(0,Math.min(1,(winT-1.6)/1.6))*9;bg.rotation.y=-Math.max(0,Math.min(1,(winT-1.6)/1.6))*0.9;var g2=Math.max(0,Math.min(1,(winT-2)/1.6));gateL.rotation.y=g2*1.5;gateR.rotation.y=-g2*1.5;if(winT>3)team.forEach(function(o,i){o.target.set((i-1.5)*1.1,0,-16-i*0.6);});}
PARTS.forEach(function(P){if(P.flash>0)P.flash-=dt;});
team.forEach(function(o,i){step(o,dt,t,winT>3?5:0);if(!(winT>3))o.model.rotation.y=Math.PI;});
var tall=VW()<VH();if(winT>3){tcp.set(0,4,12);tcl.set(0,2,-12);}else if(tall){tcp.set(0,7,13);tcl.set(0,4.4,-6);}else{tcp.set(0,6.2,13);tcl.set(0,4.3,-6);}
cp.lerp(tcp,Math.min(1,dt*2));cl.lerp(tcl,Math.min(1,dt*2));shake=Math.max(0,shake-dt*1.5);cam.position.set(cp.x+(Math.random()-0.5)*shake,cp.y+(Math.random()-0.5)*shake,cp.z);cam.lookAt(cl);
if(phase==='play'&&!over&&!mgOn){PARTS.forEach(function(P){pv.copy(wpos(P)).project(cam);var x=(pv.x+1)/2*VW()+P.off[0],y=(1-pv.y)/2*VH()+P.off[1];P.el.style.left=x+'px';P.el.style.top=y+'px';P.el.style.display='block';if(P.flash>0)P.el.style.filter='brightness(1.25)';else P.el.style.filter='';});}
else if(mgOn)PARTS.forEach(function(P){P.el.style.display='none';});
if(!window.__nr)renderer.render(scene,cam);requestAnimationFrame(loop);}
cam.position.copy(cp);requestAnimationFrame(loop);
}
var booted=false;function showErr(m){var d=document.getElementById('errbox');if(!d){d=document.createElement('div');d.id='errbox';d.style.cssText='position:fixed;left:8px;right:8px;bottom:8px;z-index:99;background:#fff;border:3px solid #c0392b;border-radius:12px;padding:8px 12px;font-size:14px;color:#c0392b';document.body.appendChild(d);}d.textContent=m;document.body.style.visibility='visible';}
window.addEventListener('error',function(e){showErr('문제가 생겼습니다: '+(e.message||'알 수 없는 오류')+' (줄 '+(e.lineno||'?')+') — 이 문구를 그대로 알려 주세요.');});
function go(){if(booted)return;if(typeof THREE==='undefined'){if(!go.tried){go.tried=1;var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js';s.onload=go;s.onerror=function(){showErr('3D 부품을 불러오지 못했습니다. 인터넷 연결을 확인하고 새로 고침해 주세요.');};document.head.appendChild(s);}return;}booted=true;document.body.style.visibility='visible';boot();}
try{var txt0=document.documentElement.textContent;Promise.all([document.fonts.load('400 40px Jua',txt0),document.fonts.load('400 16px Jua','0123456789 ×·:/!?…●○♥✕①②')]).then(go,go);}catch(e){go();}
setTimeout(go,7000);
