
(function(){
var wrap=document.getElementById('c');
var renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
wrap.appendChild(renderer.domElement);
var scene=new THREE.Scene();scene.background=new THREE.Color('#cfc3e6');
var cam=new THREE.PerspectiveCamera(50,1,0.1,100);
function fit(){var w=window.innerWidth,h=window.innerHeight;renderer.setSize(w,h);cam.aspect=w/h;cam.fov=w<h?68:50;cam.updateProjectionMatrix();}
fit();window.addEventListener('resize',fit);
scene.add(new THREE.HemisphereLight('#ffffff','#e8d6b8',1.0));
var dl=new THREE.DirectionalLight('#fff3d6',0.45);dl.position.set(5,10,6);scene.add(dl);
function M(c){return new THREE.MeshLambertMaterial({color:c});}
function add(g,geo,c,x,y,z,sx,sy,sz){var m=new THREE.Mesh(geo,M(c));m.position.set(x,y,z);if(sx)m.scale.set(sx,sy,sz);g.add(m);return m;}
var S=new THREE.SphereGeometry(1,24,18);
function box(w,h,d){return new THREE.BoxGeometry(w,h,d);}
function cyl(r,h){return new THREE.CylinderGeometry(r,r,h,24);}
var room=new THREE.Group();scene.add(room);
var floor=add(room,box(16,0.4,12),'#7f838d',0,-0.2,0);
for(var i=-4;i<4;i++)for(var j=-3;j<3;j++){if((i+j)%2===0)add(room,box(1.96,0.02,1.96),'#727680',i*2+1,0.01,j*2+1);}
add(room,box(16,2.8,0.5),'#4a3f6b',0,1.4,-6.2);
add(room,box(0.5,2.8,12),'#574b7c',-8.2,1.4,0);
add(room,box(0.5,2.8,12),'#574b7c',8.2,1.4,0);
add(room,box(16.9,0.3,0.7),'#d9a93a',0,2.95,-6.2);
add(room,box(0.7,0.3,12),'#d9a93a',-8.2,2.95,0);
add(room,box(0.7,0.3,12),'#d9a93a',8.2,2.95,0);
add(room,box(16,0.25,0.6),'#d9a93a',0,0.12,-6.15);
add(room,box(5,1.5,0.15),'#2f5f55',0,1.6,-5.9);
add(room,box(5.3,0.15,0.3),'#d9a93a',0,0.8,-5.85);
add(room,box(5.3,0.12,0.2),'#d9a93a',0,2.4,-5.88);
var doorM=add(room,box(1.6,2.3,0.2),'#7a4a2b',-6,1.15,-5.9);
add(room,box(1.8,0.14,0.26),'#d9a93a',-6,2.35,-5.88);
add(room,S,'#d9a93a',-6,1.25,-5.74,0.26,0.3,0.08);
add(room,S,'#2f2745',-6,1.3,-5.68,0.08,0.08,0.04);
add(room,box(0.07,0.18,0.05),'#2f2745',-6,1.17,-5.68);
function table(x,z){var g=new THREE.Group();
add(g,cyl(1.3,0.22),'#fbf5ea',0,0.95,0);add(g,cyl(1.34,0.08),'#d9a93a',0,0.84,0);
add(g,cyl(0.24,0.85),'#6c5a9a',0,0.42,0);add(g,cyl(0.6,0.1),'#6c5a9a',0,0.05,0);
var cs=['#a48be0','#5fc7a6','#f2b84b'];
for(var i=0;i<3;i++){add(g,cyl(0.14,0.4),cs[i],Math.cos(i*2.1)*0.6,1.26,Math.sin(i*2.1)*0.6);}
g.position.set(x,0,z);room.add(g);}
table(-4,-2);table(0,-2);table(4,-2);
var body=new THREE.Group();
add(body,cyl(0.75,0.2),'#d9a93a',0,0.1,0);add(body,cyl(0.06,2.4),'#8d84a6',0,1.3,-0.3);
add(body,S,'#f4c9b0',0,2.55,0,0.3,0.33,0.3);
add(body,S,'#e0736a',0,1.95,0.02,0.42,0.3,0.26);add(body,S,'#f08a80',0,1.5,0.02,0.34,0.27,0.22);
add(body,S,'#e0736a',-0.56,1.85,0,0.13,0.3,0.13);add(body,S,'#e0736a',0.56,1.85,0,0.13,0.3,0.13);
add(body,S,'#f4c9b0',-0.6,1.4,0,0.1,0.26,0.1);add(body,S,'#f4c9b0',0.6,1.4,0,0.1,0.26,0.1);
add(body,S,'#c9584f',-0.2,0.98,0.02,0.17,0.34,0.17);add(body,S,'#c9584f',0.2,0.98,0.02,0.17,0.34,0.17);
add(body,S,'#e0736a',-0.2,0.45,-0.02,0.12,0.27,0.13);add(body,S,'#e0736a',0.2,0.45,-0.02,0.12,0.27,0.13);
body.position.set(6.3,0,-4.6);room.add(body);
var chest=new THREE.Group();
add(chest,box(1.5,0.8,1),'#7a4a2b',0,0.4,0);add(chest,cyl(0.5,1.5),'#8a5733',0,0.8,0).rotation.z=Math.PI/2;
add(chest,box(1.56,0.12,1.06),'#d9a93a',0,0.8,0);add(chest,S,'#d9a93a',0,0.75,0.52,0.16,0.2,0.06);
chest.position.set(-6.3,0,3.8);chest.rotation.y=0.5;room.add(chest);
var gd=new Uint8Array([170,170,170,225,225,225,255,255,255]);var gm=new THREE.DataTexture(gd,3,1,THREE.RGBFormat);gm.minFilter=gm.magFilter=THREE.NearestFilter;gm.needsUpdate=true;
function TM(c,ds){return new THREE.MeshToonMaterial({color:c,gradientMap:gm,side:ds?THREE.DoubleSide:THREE.FrontSide});}
var OM=new THREE.MeshBasicMaterial({color:'#4a3327',side:THREE.BackSide}),OT=0.022;
function tadd(g,geo,c,x,y,z,sx,sy,sz,no,ds){var m=new THREE.Mesh(geo,TM(c,ds));m.position.set(x,y,z);sx=sx||1;sy=sy||1;sz=sz||1;m.scale.set(sx,sy,sz);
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
var VIEWS={front:[246,261],q:[237,264],side:[213,264],back:[246,273]};
var loader=new THREE.TextureLoader(),texCache={};
function tex(v,c){var k=v+'_'+c;if(!texCache[k]){var t=loader.load('img/'+k+'.png');t.minFilter=THREE.LinearFilter;texCache[k]=t;}return texCache[k];}
var shadowGeo=new THREE.CircleGeometry(0.55,24),shadowMat=new THREE.MeshBasicMaterial({color:'#5d616b'});
function makeChar(color,x,z,kind,outfit){var o={color:color,kind:kind,outfit:outfit,pos:new THREE.Vector3(x,0,z),target:new THREE.Vector3(x,0,z),face:Math.random()*6,view:'',wait:Math.random()*2,ph:Math.random()*6,g:new THREE.Group()};
var sh=new THREE.Mesh(shadowGeo,shadowMat);sh.rotation.x=-Math.PI/2;sh.position.y=0.03;o.g.add(sh);o.sh=sh;
var geo=new THREE.PlaneGeometry(1,1);geo.translate(0,0.5,0);
o.m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({transparent:false,alphaTest:0.45,side:THREE.DoubleSide}));o.g.add(o.m);
o.model=critter(color,kind,outfit);o.g.add(o.model);scene.add(o.g);return o;}
var player=makeChar('b',0,3,0,0);player.face=Math.PI;
var npcs=[makeChar('b',-3,2,3,10),makeChar('b',3,2.5,1,7),makeChar('b',1.5,4.3,2,8)];
var teacher=makeChar('r',0,-4.4,2,0);teacher.face=0;teacher.g.scale.set(1.45,1.45,1.45);
var all=[player].concat(npcs);
var NAMES=['토끼','고양이','곰','여우','병아리'];
function $(id){return document.getElementById(id);}
var ov=$('ov'),cardOpen=false,toastT=0;
function showCard(title,text,btns){$('ct').textContent=title;$('cb').textContent=text;var b=$('btns');b.textContent='';
btns.forEach(function(q){var e=document.createElement('button');e.textContent=q[0];e.onclick=function(){hideCard();if(q[1])q[1]();};b.appendChild(e);});
ov.style.display='flex';cardOpen=true;}
function hideCard(){ov.style.display='none';cardOpen=false;}
function toast(s){var e=$('toast');e.textContent=s;e.style.opacity=1;toastT=2.6;}
var gemG=new THREE.OctahedronGeometry(0.22),ITEMS=[
{id:'board',name:'칠판',at:[0,3.25,-5.6],stand:[0,-3.2],title:'칠판에 적힌 글',text:'건강 체력의 요소\n· 심폐지구력: 오래달리기, 왕복오래달리기\n· 근력·근지구력: 팔굽혀펴기, 윗몸말아올리기\n· 유연성: 앉아윗몸앞으로굽히기\n· 순발력: 제자리멀리뛰기'},
{id:'body',name:'인체 모형',at:[6.3,3.25,-4.6],stand:[5.2,-3.3],title:'인체 모형의 이름표',text:'넙다리네갈래근\n허벅지 앞쪽에 있는 큰 근육입니다. 무릎을 펼 때 힘을 냅니다. 스쿼트를 하거나 점프할 때 가장 많이 쓰입니다.'},
{id:'chest',name:'낡은 상자',at:[-6.3,1.9,3.8],stand:[-5.2,3],title:'상자 속 건강 수첩',text:'청소년은 하루에 60분 이상, 숨이 조금 찰 정도의 신체 활동을 하는 것이 좋습니다. 한 번에 다 하지 않고 나눠서 해도 됩니다.'},
{id:'table',name:'실험대',at:[0,2.05,-2],stand:[0,-0.4],title:'실험대 위의 쪽지',text:'준비 운동을 하면 체온과 심박수가 천천히 올라가서 다칠 위험이 줄어듭니다. 운동이 끝난 뒤에는 정리 운동으로 몸을 천천히 식힙니다.'}],
DOOR={id:'door',name:'문',at:[-6,3.2,-5.6],stand:[-6,-4.4]};
ITEMS.concat([DOOR]).forEach(function(it){it.gem=new THREE.Mesh(gemG,new THREE.MeshLambertMaterial({color:it.id==='door'?'#ef6a5e':'#f2c14e',emissive:it.id==='door'?'#7a2018':'#8a6a10'}));it.gem.position.set(it.at[0],it.at[1],it.at[2]);scene.add(it.gem);it.v=new THREE.Vector3(it.at[0],it.at[1]-0.5,it.at[2]);});
var PARTS=[['가슴 근육(큰가슴근)',0,1.95,0.25],['배 근육(배곧은근)',0,1.5,0.22],['위팔 근육',-0.56,1.85,0.1],['위팔 근육',0.56,1.85,0.1],['넙다리네갈래근',-0.2,0.98,0.17],['넙다리네갈래근',0.2,0.98,0.17],['종아리 근육(장딴지근)',-0.2,0.45,0.1],['종아리 근육(장딴지근)',0.2,0.45,0.1]].map(function(q){return {name:q[0],v:new THREE.Vector3(6.3+q[1],q[2],-4.6+q[3])};});
var found=0,mine=0,locks=0,wrong=0,started=false,done=false,clock=0,pend=null,focus=false,helping=false;
function hud(){$('hc').textContent=found;$('hl').textContent=locks;var s=Math.floor(clock);$('ht').textContent=Math.floor(s/60)+':'+(s%60<10?'0':'')+s%60;}
function mark(it,who){it.found=true;found++;it.gem.material.color.set('#4cb87a');it.gem.material.emissive.set('#1f5a3a');it.gem.scale.set(0.6,0.6,0.6);hud();
if(who)toast(who+'가 '+it.name+'에서 단서를 찾았어요');
if(found===4){DOOR.gem.material.color.set('#f2c14e');DOOR.gem.material.emissive.set('#8a6a10');setTimeout(function(){toast('단서를 모두 모았어요. 문으로 가세요');},2800);}}
function sendHelpers(){if(helping)return;helping=true;var rest=ITEMS.filter(function(it){return !it.found;});
rest.forEach(function(it,i){var n=npcs[i%npcs.length];n.job=it;n.target.set(it.stand[0]+(i?0.6:-0.6),0,it.stand[1]+0.5);});}
function notebook(){var s=ITEMS.filter(function(it){return it.found;}).map(function(it){return '['+it.name+']\n'+it.text;}).join('\n\n');
showCard('모둠 수첩',s||'아직 찾은 단서가 없습니다.',[['닫기']]);}
$('nb').onclick=notebook;
function trigger(it){if(done)return;
if(it.id==='door'){if(found<4){showCard('잠긴 문','자물쇠가 세 개 달려 있습니다. 단서 네 개를 모두 모아야 문제를 읽을 수 있습니다. (지금 '+found+'/4)',[['알겠어요']]);return;}askLock();return;}
if(it.found){showCard(it.title,it.text,[['닫기']]);return;}
if(mine>=2){showCard('단서는 한 사람이 2개까지','나는 이미 단서 2개를 열었습니다. 나머지는 모둠 친구가 열어야 합니다.',[['친구에게 부탁하기',sendHelpers]]);return;}
mine++;mark(it);showCard(it.title,it.text,[['수첩에 적기',function(){if(mine>=2&&found<4){toast('친구들이 나머지 단서를 찾으러 갑니다');sendHelpers();}}]]);}
function miss(){wrong++;showCard('땡!','자물쇠가 덜컹거리기만 합니다. 모둠 수첩을 다시 읽어 보세요.',[['수첩 보기',notebook],['다시 풀기',askLock]]);}
function askLock(){if(locks===0)showCard('첫째 자물쇠 · 내 차례','오래달리기를 꾸준히 하면 길러지는 체력 요소는 무엇일까요?',[['유연성',miss],['심폐지구력',function(){locks=1;hud();toast('첫째 자물쇠가 열렸어요');setTimeout(askLock,900);}],['순발력',miss]]);
else if(locks===1){var n=npcs[0];showCard('둘째 자물쇠 · '+NAMES[n.kind]+' 차례','청소년에게 권하는 하루 신체 활동 시간은 얼마일까요?\n\n이 문제는 '+NAMES[n.kind]+'만 답할 수 있습니다. 실제 게임에서는 친구에게 수첩 내용을 말로 알려 줘야 합니다.',[['"60분 이상이야!" 하고 알려 주기',function(){toast(NAMES[n.kind]+'가 60분을 골랐어요. 정답!');locks=2;hud();setTimeout(askLock,1400);}]]);}
else if(locks===2)showCard('셋째 자물쇠 · 모둠 전체','스쿼트를 할 때 가장 많이 쓰는 근육을 인체 모형에서 직접 눌러 보세요.',[['인체 모형으로 가기',function(){focus=true;player.target.set(4.6,0,-2.6);npcs.forEach(function(n,i){n.job=null;n.hold=true;n.target.set(3.6+i*0.9,0,-1.6);});$('note').textContent='인체 모형에서 알맞은 근육을 누르세요';}]]);}
function pickPart(pt){if(pt.name==='넙다리네갈래근'){focus=false;locks=3;done=true;hud();doorM.position.x-=1.7;scene.remove(DOOR.gem);
all.forEach(function(o,i){o.hold=true;o.target.set(-6+((i%2)?0.5:-0.5),0,-3.6+i*0.5);});
setTimeout(function(){var s=Math.floor(clock);showCard('과학실 탈출!','걸린 시간 '+Math.floor(s/60)+'분 '+(s%60)+'초 · 틀린 횟수 '+wrong+'번\n\n열쇠 조각 하나를 얻었습니다. 실제 게임에서는 여기서 모둠 3D 게임(복도 달리기)이 시작됩니다.',[['확인']]);},1600);}
else{wrong++;toast('거기는 '+pt.name+'이에요. 다시 찾아보세요');}}
function scr(v){var q=v.clone().project(cam);return [(q.x+1)/2*window.innerWidth,(1-q.y)/2*window.innerHeight,q.z];}
function nearest(list,e,r){var best=null,bd=r;list.forEach(function(it){var s=scr(it.v);if(s[2]>1)return;var d=Math.hypot(s[0]-e.clientX,s[1]-e.clientY);if(d<bd){bd=d;best=it;}});return best;}
showCard('체육 선생님','"너희는 과학실에 갇혔다! 지금부터 마지막 수행평가를 시작한다. 통과해야 집에 갈 수 있다."\n\n단서 4개를 찾고 자물쇠 3개를 풀어 과학실을 탈출하세요.',[['시작',function(){started=true;teacher.target.set(7,0,4.6);}]]);
var mode=0;
[0,1,2].forEach(function(i){document.getElementById('v'+i).onclick=function(){mode=i;for(var k=0;k<3;k++)document.getElementById('v'+k).className=k===i?'on':'';};});
var ray=new THREE.Raycaster(),mp=new THREE.Vector2();
renderer.domElement.addEventListener('pointerdown',function(e){if(cardOpen||!started)return;
if(focus){var pt=nearest(PARTS,e,46);if(pt){pickPart(pt);return;}}
if(!done){var it=nearest(ITEMS.concat([DOOR]),e,70);if(it&&!focus){pend=it;player.target.set(it.stand[0],0,it.stand[1]);return;}}
mp.x=(e.clientX/window.innerWidth)*2-1;mp.y=-(e.clientY/window.innerHeight)*2+1;
ray.setFromCamera(mp,cam);var hh=ray.intersectObject(floor);
if(hh.length){pend=null;player.target.set(Math.max(-7.3,Math.min(7.3,hh[0].point.x)),0,Math.max(-5,Math.min(5.3,hh[0].point.z)));}});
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
var cp=new THREE.Vector3(0,10,11),cl=new THREE.Vector3(),tp=new THREE.Vector3(),tl=new THREE.Vector3(),t=0,last=performance.now();
cam.position.copy(cp);
function loop(now){var dt=Math.min(0.05,(now-last)/1000);last=now;t+=dt;
if(started&&!done){clock+=dt;hud();}
if(toastT>0){toastT-=dt;if(toastT<=0)$('toast').style.opacity=0;}
ITEMS.concat([DOOR]).forEach(function(it,i){it.gem.rotation.y=t*1.5+i;it.gem.position.y=it.at[1]+(it.found?0:Math.sin(t*2.5+i)*0.12);});
npcs.forEach(function(o){var moving=step(o,dt,t,1.7);if(!moving){if(o.job){if(!o.job.found)mark(o.job,NAMES[o.kind]);o.job=null;o.wait=1.5;}
else if(!o.hold){o.wait-=dt;if(o.wait<0){o.wait=1.5+Math.random()*3;o.target.set((Math.random()*2-1)*6.5,0,(Math.random()*2-1)*4.2);}}}});
step(teacher,dt,t,1.6);
if(!step(player,dt,t,2.6)&&pend){var q=pend;pend=null;trigger(q);}

var p=player.pos,fx=Math.sin(player.face),fz=Math.cos(player.face),tall=window.innerWidth<window.innerHeight;
if(mode===0){tp.set(p.x*0.6,tall?12:9.5,p.z*0.6+(tall?11:9.5));tl.set(p.x*0.6,0.5,p.z*0.6);}
else if(mode===1){tp.set(p.x-fx*4,2.7,p.z-fz*4);tl.set(p.x+fx*2,1.0,p.z+fz*2);}
else{tp.set(p.x+fx*0.3,1.15,p.z+fz*0.3);tl.set(p.x+fx*5,1.0,p.z+fz*5);}
if(focus){tp.set(4.7,2.2,-0.4);tl.set(6.3,1.35,-4.6);}
player.g.visible=mode!==2||focus;
var k=Math.min(1,dt*(mode===2?10:5));cp.lerp(tp,k);cl.lerp(tl,k);cam.position.copy(cp);cam.lookAt(cl);
renderer.render(scene,cam);requestAnimationFrame(loop);}
requestAnimationFrame(loop);
})();
