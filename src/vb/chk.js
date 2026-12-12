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

scene.background=new THREE.Color('#e9dcc4');
var room=new THREE.Group();scene.add(room);var L=8,W=4.5,NH=1.95,BR=0.23,G=15;
function flat(w,d,x,z,c,y){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshLambertMaterial({color:c}));m.rotation.x=-Math.PI/2;m.position.set(x,y||0,z);m.receiveShadow=true;room.add(m);return m;}
var wd=ctex(256,256,function(g,w,h){g.fillStyle='#d9a868';g.fillRect(0,0,w,h);for(var i=0;i<8;i++){g.fillStyle=i%2?'rgba(120,70,20,.10)':'rgba(255,255,255,.07)';g.fillRect(i*32,0,32,h);g.fillStyle='rgba(90,50,10,.25)';g.fillRect(i*32,0,2,h);g.fillRect(i*32,(i*53)%h,32,2);}},[8,10]);
var fl=new THREE.Mesh(new THREE.PlaneGeometry(34,40),new THREE.MeshLambertMaterial({map:wd}));fl.rotation.x=-Math.PI/2;fl.position.y=-0.01;room.add(fl);
flat(W*2+6,L*2+6,0,0,'#3f8f7b',0.002);flat(W*2,L*2,0,0,'#ee9d54',0.004);
function line(w,d,x,z){flat(w,d,x,z,'#ffffff',0.008);}
line(W*2+0.12,0.12,0,L);line(W*2+0.12,0.12,0,-L);line(0.12,L*2,W,0);line(0.12,L*2,-W,0);line(W*2,0.12,0,0);line(W*2,0.08,0,2.7);line(W*2,0.08,0,-2.7);
[-1,1].forEach(function(s){add(room,cyl(0.09,NH+0.35),'#3d6ad6',s*(W+0.55),(NH+0.35)/2,0);add(room,cyl(0.03,0.9),'#e2574c',s*W,NH+0.3,0);});
var nt=ctex(64,64,function(g,w,h){g.clearRect(0,0,w,h);g.strokeStyle='rgba(40,40,60,.9)';g.lineWidth=4;g.strokeRect(0,0,w,h);},[40,5]);
var net=new THREE.Mesh(new THREE.PlaneGeometry(W*2+1.1,1.0),new THREE.MeshBasicMaterial({map:nt,transparent:true,side:THREE.DoubleSide,depthWrite:false}));net.position.set(0,NH-0.5,0);room.add(net);
add(room,box(W*2+1.1,0.09,0.05),'#ffffff',0,NH,0);add(room,box(W*2+1.1,0.05,0.05),'#ffffff',0,NH-1.0,0);
/* 벽 */
var wt=ctex(512,256,function(g,w,h){g.fillStyle='#f4e7cc';g.fillRect(0,0,w,h);g.fillStyle='#b6d8ee';for(var i=0;i<5;i++){rr(g,26+i*98,24,70,84,8);g.fill();}g.fillStyle='#8a5733';g.fillRect(0,150,w,106);g.fillStyle='rgba(0,0,0,.12)';for(var k=0;k<16;k++)g.fillRect(k*32,150,3,106);});
pic(room,34,13,wt,0,6.5,-20);var w1=pic(room,40,13,wt,-17,6.5,0,Math.PI/2);var w2=pic(room,40,13,wt,17,6.5,0,-Math.PI/2);
pic(room,9,1.6,ctex(720,128,function(g,w,h){g.fillStyle='#2f2745';rr(g,4,4,w-8,h-8,24);g.fill();g.fillStyle='#f2c14e';g.font='78px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText('세 번 안에 넘겨라!',w/2,68);}),0,9.4,-19.9);
[-1,1].forEach(function(s){for(var r=0;r<3;r++)add(room,box(2.2,0.5,26),r%2?'#3d6ad6':'#5a86e0',s*(10.5+r*2.1),0.25+r*0.5,-1);});
/* 심판대 */
add(room,box(1.1,1.5,1.1),'#8a5733',-(W+1.6),0.75,0);add(room,box(1.3,0.12,1.3),'#c98f52',-(W+1.6),1.55,0);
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
var HASH=String(location.hash||''),AUTO=HASH.indexOf('auto')>=0,lobbyT=0,joined=[['나',0]],FRIENDS=[['여우',3,1.0],['고양이',1,1.8],['곰',2,2.6],['병아리',4,3.4]];
function party(){var e=$('party');e.textContent='';joined.forEach(function(q){var d=document.createElement('div'),s=document.createElement('span');d.appendChild(document.createTextNode(q[0]));s.textContent='준비 완료';d.appendChild(s);e.appendChild(d);});
var w=FRIENDS.filter(function(q){return !q[3];}).length;if(w){var d=document.createElement('div'),s=document.createElement('span');d.className='wait';d.appendChild(document.createTextNode('친구 '+w+'명'));s.textContent='오는 중…';d.appendChild(s);e.appendChild(d);}
$('go').textContent=joined.length>=2?'시작하기 ('+joined.length+'명 · 빈자리는 컴퓨터)':'친구를 기다리는 중…';}
party();
function tech(txt,cls){var e=$('tech');e.textContent=txt;e.className=cls||'';e.style.opacity=1;techT=1.3;}var techT=0;
function sg(v){return v<0?-1:1;}function g1(){return (Math.random()+Math.random()+Math.random()-1.5)*2;}
var ref=humanT();ref.position.set(-(W+1.6),1.61,0);ref.rotation.y=Math.PI/2;ref.scale.set(0.9,0.9,0.9);scene.add(ref);
var SLOT=[[-2.9,1.7],[0,1.5],[2.9,1.7],[2.3,5.6],[-2.3,5.6]],SN=['앞 왼쪽 · 공격','앞 가운데 · 세터','앞 오른쪽 · 공격','뒤 오른쪽 · 서브','뒤 왼쪽 · 수비'],NAMES=['나','여우','고양이','곰','병아리'],KIND=[0,3,1,2,4];
var P=[],me=null,score=[0,0],serving=0,state='idle',stT=0,touches=0,tSide=0,lastP=null,lastTeam=0,plan=null,setTarget=null,live=false,bkind='',blk=null,shake=0,cheer=0,charging=false,gp=0,gdir=1,rally=0,stat={sp:0,bl:0,rc:0};
function mk(team,slot,i){var s=team?-1:1,o=makeChar(team?'r':'b',SLOT[slot][0]*s,SLOT[slot][1]*s,team?(i+2)%5:KIND[i],8);o.sh.visible=true;o.face=team?0:Math.PI;o.model.rotation.y=o.face;if(!team){tag(o,NAMES[i],i===0?'#f2b632':'#4c6fd0');o.g.children.forEach(function(c){if(c.isSprite){c.position.y=1.5;c.scale.set(0.95,0.3,1);}});}
var p={o:o,team:team,slot:slot,jump:0,jy:0,cd:0,dash:0,dcd:0,sp:0,jumped:false,spiked:false};P.push(p);return p;}
[4,1,0,2,3].forEach(function(sl,i){mk(0,sl,i);});for(var q1=0;q1<5;q1++)mk(1,q1,q1);me=P[0];if(HASH.indexOf('srv')>=0){P[4].slot=4;me.slot=3;}
var ballT=ctex(128,64,function(g,w,h){g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#f2b632';g.fillRect(0,0,w,20);g.fillStyle='#3d6ad6';g.fillRect(0,44,w,20);});
var ball=new THREE.Mesh(new THREE.SphereGeometry(BR,18,12),new THREE.MeshLambertMaterial({map:ballT}));scene.add(ball);var bp=ball.position,bv=new THREE.Vector3();
var bsh=new THREE.Mesh(new THREE.CircleGeometry(0.26,16),new THREE.MeshBasicMaterial({color:'#000',transparent:true,opacity:0.3}));bsh.rotation.x=-Math.PI/2;scene.add(bsh);
function ring(c,r){var m=new THREE.Mesh(new THREE.RingGeometry(r,r+0.12,28),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:0.95,side:THREE.DoubleSide,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=0.03;scene.add(m);return m;}
var myRing=ring('#ffd34d',0.5),landR=ring('#ffffff',0.45);landR.visible=false;
function hud(){$('hu').textContent='우리 '+score[0];$('he').textContent=score[1]+' 상대';$('hh').textContent='터치 '+(tSide===0?touches:0)+'/3';$('hp').textContent=SN[me.slot];}
function labels(){$('thr').textContent=state==='serve'&&srv()===me?'서브':'점프';$('drp').textContent='받기';$('dsh').textContent='대시';$('lob').style.display='none';}
function srv(){for(var i=0;i<10;i++)if(P[i].team===serving&&P[i].slot===3)return P[i];}
function home(p){var s=p.team?-1:1;return [SLOT[p.slot][0]*s,SLOT[p.slot][1]*s];}
function pred(h){var d=bv.y*bv.y+2*G*(bp.y-h);if(d<0)return null;var t=(bv.y+Math.sqrt(d))/G;if(t<0)return null;return {x:bp.x+bv.x*t,z:bp.z+bv.z*t,t:t};}
function hitTo(p,tx,tz,hT,T,kind){bv.set((tx-bp.x)/T,(hT-bp.y+0.5*G*T*T)/T,(tz-bp.z)/T);if(p.team!==tSide){tSide=p.team;touches=0;}touches++;lastP=p;lastTeam=p.team;bkind=kind;blk=null;p.o.amp=1;p.cd=0.35;hud();planFor();}
function planFor(){plan=null;var a=pred(0.8);if(!a)return;var team=a.z>0?0:1,nt=(team===tSide?touches:0)+1,s=team?-1:1;
if(bkind==='set'&&setTarget&&setTarget.team===team){var b=pred(2.55);if(b){plan={team:team,ch:setTarget,x:b.x,z:b.z,t:b.t,h:2.55,atk:true};return;}}
var out=Math.abs(a.x)>W+0.5||Math.abs(a.z)>L+0.5,best=null,bd=99;P.forEach(function(p){if(p.team!==team||p===lastP)return;var d=Math.hypot(p.o.pos.x-a.x,p.o.pos.z-a.z);if(nt===2&&p.slot===1&&d<4.2)d-=3;if(d<bd){bd=d;best=p;}});
plan={team:team,ch:out&&(best!==me||AUTO)?null:best,x:a.x,z:a.z,t:a.t,h:0.8,atk:false,out:out};}
function spike(p,ax,depth,q,ai){var s=p.team?-1:1,T=0.56-0.12*q,tx=ax,tz=-s*depth;if(ai){var r=Math.random();if(r<0.1)tx=sg(ax||1)*(W+0.5+Math.random());}
for(var i=0;i<12;i++){var vz=(tz-bp.z)/T,tc=(0-bp.z)/vz,yc=bp.y+((0.25-bp.y+0.5*G*T*T)/T)*tc-0.5*G*tc*tc;if(yc>NH+0.22||(ai&&i===0&&Math.random()<0.06))break;T+=0.05;}
hitTo(p,tx,tz,0.25,T,'spike');bq=q;sfx('hit');shake=0.35+q*0.3;var vz2=bv.z,tc2=(0-bp.z)/vz2;blk={t:tc2,x:bp.x+bv.x*tc2,team:1-p.team};
var bb=null,bd=1.6;P.forEach(function(o){if(o.team===p.team||o.slot>2||(o===me&&!AUTO))return;var d=Math.abs(o.o.pos.x-blk.x);if(d<bd&&Math.abs(o.o.pos.z)<1.8){bd=d;bb=o;}});if(bb&&bb.jump<=0)bb.jump=0.55;}
var bq=0;
function aiHit(ch){var s=ch.team?-1:1,n=(ch.team===tSide?touches:0)+1;
if(plan.atk){spike(ch,(Math.random()<0.5?-1:1)*(1+Math.random()*2.6),3.2+Math.random()*3.8,0.5+Math.random()*0.4,true);return;}
if(bkind==='spike'){var pr=(ch.team?0.48:0.6)-(bq>0.85?0.14:0);if(Math.random()>pr){plan=null;ch.o.amp=1;ch.cd=0.6;if(ch.team===0)tech('리시브 실패…','foe');else tech('상대가 못 받았다!','best');return;}}
if(n===1){hitTo(ch,0.3*s+g1()*0.5,1.3*s+g1()*0.45,1.0,1.25,'pass');sfx('pick');}
else if(n===2){var c=P.filter(function(p){return p.team===ch.team&&p!==ch&&(p.slot===0||p.slot===2||(p.slot===1&&ch.slot!==1));}),a=c[Math.floor(Math.random()*c.length)];if(ch.team===0&&!AUTO&&c.indexOf(me)>=0&&Math.random()<0.7)a=me;
if(!a){hitTo(ch,g1()*2,-s*(3+Math.random()*3),0.3,1.35,'over');return;}setTarget=a;hitTo(ch,Math.max(-3.4,Math.min(3.4,a.o.pos.x*0.5+SLOT[a.slot][0]*s*0.45))+g1()*0.2,0.95*s,2.55,1.15,'set');sfx('pick');if(a===me)tech('나에게 토스! 점프해서 스파이크','best');}
else{hitTo(ch,g1()*2.2,-s*(3+Math.random()*3.2),0.3,1.35,'over');sfx('pick');}}
/* ---------- 내 조작 ---------- */
var joy=null,jx=0,jz=0,keysDown={};
function joyOff(){joy=null;jx=0;jz=0;$('knob').style.transform='translate(0px,0px)';}
var JE=$('joy');
function joyMove(e){var r=JE.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),l=Math.sqrt(dx*dx+dy*dy),mx=Math.min(l,44);if(ROT){var tq=dx;dx=dy;dy=-tq;}if(l>8){jx=dx/l;jz=dy/l;}else{jx=0;jz=0;}$('knob').style.transform='translate('+(l?dx/l*mx:0)+'px,'+(l?dy/l*mx:0)+'px)';}
JE.addEventListener('pointerdown',function(e){if(phase!=='play'||cardOpen)return;e.preventDefault();joy={id:e.pointerId};try{JE.setPointerCapture(e.pointerId);}catch(er){}joyMove(e);});
JE.addEventListener('pointermove',function(e){if(joy&&e.pointerId===joy.id)joyMove(e);});
function jend(e){if(joy&&e.pointerId===joy.id)joyOff();}JE.addEventListener('pointerup',jend);JE.addEventListener('pointercancel',jend);JE.addEventListener('lostpointercapture',jend);
function inDir(){var x=jx,z=jz;if(!joy){x=(keysDown.ArrowRight||keysDown.d?1:0)-(keysDown.ArrowLeft||keysDown.a?1:0);z=(keysDown.ArrowDown||keysDown.s?1:0)-(keysDown.ArrowUp||keysDown.w?1:0);var l=Math.hypot(x,z);if(l){x/=l;z/=l;}}return [x,z];}
function myBump(){if(!live||me.cd>0||lastP===me||bp.z<-0.2||bp.y>2.2)return;var d=Math.hypot(me.o.pos.x-bp.x,me.o.pos.z-bp.z);if(d>1.4){me.cd=0.3;me.o.amp=1;return;}
var n=(tSide===0?touches:0)+1,pf=Math.abs(bp.y-1.0)<0.55&&d<1.0,er=pf?0.18:0.65;if(bkind==='spike')stat.rc++;
if(n===1){hitTo(me,0.3+g1()*er,1.3+g1()*er,1.0,1.25,'pass');tech(pf?'완벽한 리시브!':'리시브',pf?'best':'');}
else if(n===2){var c=P.filter(function(p){return p.team===0&&p!==me&&(p.slot===0||p.slot===2||p.slot===1);}),a=null,bd=99;c.forEach(function(p){var dd=Math.abs(p.o.pos.x-me.o.pos.x);if(dd<bd&&dd>0.6){bd=dd;a=p;}});a=a||c[0];
if(a){setTarget=a;hitTo(me,Math.max(-3.4,Math.min(3.4,a.o.pos.x))+g1()*er*0.6,0.95,2.55,1.15,'set');tech(pf?'완벽한 토스!':'토스',pf?'best':'');}else hitTo(me,g1()*2,-(3+Math.random()*3),0.3,1.35,'over');}
else{hitTo(me,g1()*2,-(3.5+Math.random()*3),0.3,1.3,'over');tech('넘기기','');}sfx('pick');}
function press(k){if(phase!=='play'||cardOpen)return;if(k==='jump'){if(state==='serve'&&srv()===me){if(!charging){charging=true;gp=0;gdir=1;$('gauge').style.display='block';}}else if(state==='rally'&&me.jump<=0){me.jump=0.55;me.spiked=false;tone(420,0,0.06,'sine',0.05);}}
else if(k==='bump'){if(state==='rally')myBump();}else if(k==='dash'){if(me.dcd<=0){me.dash=0.4;me.dcd=1.8;sfx('throw');}}}
function release(){if(!charging)return;charging=false;$('gauge').style.display='none';if(state!=='serve'||srv()!==me)return;var d=inDir();doServe(me,gp,Math.abs(d[0])>0.3?sg(d[0])*2.8:g1()*1.6);}
function doServe(p,pw,ax){var s=p.team?-1:1;bp.set(p.o.pos.x,1.9,p.o.pos.z-s*0.3);live=true;state='rally';stT=0;tSide=p.team;touches=0;var z=-(1.6+pw*5.6),T=1.3-0.3*pw;if(pw>0.92)z=-(L+0.8+Math.random());hitTo(p,ax*s,z*s,0.3,T,'serve');touches=0;hud();sfx('throw');labels();note('');rally=0;}
[['thr','jump'],['drp','bump'],['dsh','dash']].forEach(function(q){var b=$(q[0]);b.addEventListener('pointerdown',function(e){e.preventDefault();press(q[1]);});if(q[1]==='jump'){b.addEventListener('pointerup',release);b.addEventListener('pointercancel',release);b.addEventListener('pointerleave',release);}});
window.addEventListener('keydown',function(e){keysDown[e.key]=1;if(e.repeat)return;var k=e.key.toLowerCase();if(e.key===' '||k==='v'||k==='ㅍ'){e.preventDefault();press('jump');}else if(k==='x'||k==='ㅌ'||k==='z'||k==='ㅋ')press('bump');else if(k==='c'||k==='ㅊ'||e.key==='Shift')press('dash');});
window.addEventListener('keyup',function(e){keysDown[e.key]=0;var k=e.key.toLowerCase();if(e.key===' '||k==='v'||k==='ㅍ')release();});
function note(s){var e=$('note');e.textContent=s;e.style.display=s?'block':'none';}
/* ---------- 경기 흐름 ---------- */
function setServe(){state='serve';stT=0;live=false;plan=null;setTarget=null;blk=null;touches=0;tSide=serving;lastP=null;P.forEach(function(p){var h=home(p);p.o.pos.set(h[0],0,h[1]);p.jump=0;p.cd=0;});var sv=srv(),s=sv.team?-1:1;sv.o.pos.set(2.3*s,0,(L+0.9)*s);P.forEach(function(p){p.o.target.copy(p.o.pos);p.o.face=p.team?0:Math.PI;});
hud();labels();if(sv===me&&!AUTO){note('서브 차례! 큰 버튼(V)을 누르고 있다가 초록에서 떼세요');}else note('');tech(serving===0?(sv===me?'내 서브':NAMES[P.indexOf(sv)]+'의 서브'):'상대 서브','');}
function point(team,msg){if(state!=='rally')return;state='point';stT=0;live=false;plan=null;score[team]++;tone(1900,0,0.25,'square',0.05);if(team===0){cheer=1.4;sfx('catch');banner('득점!',1100);}else{sfx('ouch');banner('실점…',1100);}tech(msg,team?'foe':'best');
if(serving!==team){serving=team;P.forEach(function(p){if(p.team===team)p.slot=(p.slot+1)%5;});}hud();}
function finish(){phase='end';$('pad').style.display='none';joyOff();$('joy').style.display='none';note('');var w=score[0]>score[1],body=score[0]+' : '+score[1]+'\n스파이크 득점 '+stat.sp+' · 블로킹 '+stat.bl+' · 스파이크 리시브 '+stat.rc;
if(w){sfx('win');confetti(140);cheer=5;banner('승리!',2200);setTimeout(function(){showCard('win','배구 승리!',body+'\n방 문이 열렸습니다!',[['다시 하기',function(){location.reload();}],['확인',null,1]],score[1]<=3?3:score[1]<=5?2:1);},2300);}
else{sfx('lose');banner('패배…',2000);setTimeout(function(){showCard('lock','배구 패배',body+'\n다시 도전해서 이기면 방 문이 열립니다.',[['다시 도전',function(){location.reload();},1]]);},2200);}}
$('snd').onclick=function(){muted=!muted;$('snd').textContent=muted?'소리 끔':'소리 켬';sfx('click');};
$('rot').onclick=function(){ROT=!ROT;document.body.className=ROT?'rot':'';fit();sfx('click');};
$('go').onclick=function(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}
if(joined.length<2){sfx('click');toast('친구가 한 명 이상 와야 시작할 수 있어요');return;}
sfx('join');$('title').style.display='none';$('top').style.display='flex';phase='ready';
showCard('info','5인 배구','세 번 안에 상대 코트로 넘깁니다. 보통 받기 → 토스 → 스파이크!\n\n· 받기(X): 공이 가까이 내려올 때 누릅니다. 첫 번째면 리시브, 두 번째면 토스가 됩니다.\n· 점프(V): 토스된 공이 내려올 때 점프하면 스파이크. 조이스틱으로 좌우·깊이를 정합니다.\n· 상대가 때릴 때 네트 앞에서 점프하면 블로킹.\n· 노란 고리가 뜨면 내 공입니다. 고리 자리로 가세요.\n· 서브권을 가져오면 자리를 한 칸씩 돕니다.\n· 7점을 먼저 따면 승리!',[['경기 시작',function(){phase='play';$('pad').style.display='flex';$('joy').style.display='block';setServe();},1]]);};
window.__dbg=function(){return [bp.x,bp.y,bp.z,bv.x,bv.y,bv.z].map(function(v){return v.toFixed(1);}).join(' ')+' # '+state+'|'+score.join(':')+'|'+phase+'|'+stat.sp+','+stat.bl+'|'+window.__st.join(',');};window.__st=[0,0,0,0];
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

var cp=new THREE.Vector3(0,6.4,13.4),cl=new THREE.Vector3(0,1.6,-1.5),tcp=new THREE.Vector3(),tcl=new THREE.Vector3(),t=0,last=performance.now();
function sim(dt){stT+=dt;if(techT>0){techT-=dt;if(techT<=0)$('tech').style.opacity=0;}
P.forEach(function(p){if(p.cd>0)p.cd-=dt;if(p.dcd>0)p.dcd-=dt;if(p.dash>0)p.dash-=dt;if(p.jump>0){p.jump-=dt;p.jy=1.15*Math.sin(Math.PI*Math.max(0,1-p.jump/0.55));if(p.jump<=0){p.jy=0;p.jumped=false;}}});
if(state==='serve'){var sv=srv();bp.set(sv.o.pos.x-0.3*(sv.team?-1:1),1.1+Math.abs(Math.sin(t*4))*0.4,sv.o.pos.z);if(sv===me&&!AUTO){if(charging){gp+=gdir*dt*1.2;if(gp>=1){gp=1;gdir=-1;}if(gp<=0){gp=0;gdir=1;}$('gf').style.width=gp*100+'%';$('gl').textContent=gp>0.92?'너무 세다!':gp>0.62?'지금!':'힘';}}
else if(stT>1.3){var r=Math.random();doServe(sv,r<0.06?0.97:0.45+Math.random()*0.42,g1()*2);}}
else if(state==='point'){ballFree(dt);if(stT>1.7){if(score[0]>=7||score[1]>=7){finish();return;}setServe();}}
else if(state==='rally'){rally+=dt;var pz=bp.z;ballFree(dt);
if(pz*bp.z<=0&&pz!==bp.z){if(bp.y<NH+BR*0.4&&Math.abs(bp.x)<W+0.6){bp.z=pz>0?0.2:-0.2;bv.z*=-0.12;bv.x*=0.3;bv.y=Math.min(bv.y,0);plan=null;blk=null;sfx('hit');tech('네트에 걸렸다','');}else{touches=0;hud();}}
if(blk){blk.t-=dt;if(blk.t<=0){var bx=blk.x,tm=blk.team,hit=null;P.forEach(function(p){if(p.team!==tm||p.slot>2&&p!==me)return;if(p.jy>0.35&&Math.abs(p.o.pos.x-bx)<0.95&&Math.abs(p.o.pos.z)<1.7){if(p===me&&!AUTO)hit=p;else if(!hit&&Math.random()<(tm?0.24:0.28))hit=p;}});blk=null;
if(hit){var s=hit.team?-1:1;bp.z=-s*0.3;bv.set(g1()*2,1.5,-s*(3.5+Math.random()*2));tSide=1-hit.team;touches=0;lastP=hit;lastTeam=hit.team;bkind='block';sfx('hit');shake=0.5;tech(hit.team===0?(hit===me?'내 블로킹!':'우리 블로킹!'):'상대 블로킹!',hit.team?'foe':'best');if(hit===me)stat.bl++;planFor();if(plan&&Math.random()<0.55)plan.ch=null;}}}
if(plan){plan.t-=dt;var ch=plan.ch;if(ch&&(ch!==me||AUTO)){if(plan.atk&&plan.t<0.27&&ch.jump<=0&&!ch.jumped){ch.jump=0.55;ch.jumped=true;}
if(plan.t<=0.02){var d=Math.hypot(ch.o.pos.x-bp.x,ch.o.pos.z-bp.z);if(d<1.1&&(!plan.atk||ch.jy>0.3))aiHit(ch);else if(plan.atk){bkind='pass';planFor();}else plan=null;}}
else if(ch===me&&plan.t<-0.5)plan=null;}
/* 내 스파이크 */
if(!AUTO&&me.jump>0&&!me.spiked&&me.jy>0.45&&live&&lastP!==me&&bp.z>-0.3&&bp.y>1.5&&bp.y<3.5&&Math.hypot(me.o.pos.x-bp.x,me.o.pos.z-bp.z)<1.4){me.spiked=true;var dd=inDir(),ax=dd[0]<-0.3?-(W-0.9):dd[0]>0.3?(W-0.9):(Math.random()<0.5?-1:1)*1.4,dp=dd[1]<-0.3?6.7:dd[1]>0.3?2.6:5,q=Math.min(1,me.jy/1.1);spike(me,ax,dp,q,false);mySp=true;tech(q>0.85?'강스파이크!':'스파이크!','best');}
if(bp.y<=BR+0.001&&state==='rally'){var inb=Math.abs(bp.x)<=W+BR&&Math.abs(bp.z)<=L+BR,side=bp.z>0?0:1,win=inb?1-side:1-lastTeam;if(win===0&&inb&&bkind==='spike'&&lastP===me)stat.sp++;window.__st[win]++;if(bkind==='spike')window.__st[2+win]++;
point(win,inb?(win===0?'상대 코트에 떨어졌다!':'우리 코트에 떨어졌다'):(win===0?'상대의 공이 나갔다!':'공이 밖으로 나갔다'));}}
/* 움직임 */
P.forEach(function(p){var s=p.team?-1:1,o=p.o,h=home(p);p.sp=4.9;
if(p===me&&!AUTO){var d=inDir();p.sp=p.dash>0?8.6:5.4;if(charging||state==='serve'&&srv()===me)p.sp=0;if(d[0]||d[1]){o.target.set(o.pos.x+d[0]*2,0,o.pos.z+d[1]*2);}else o.target.copy(o.pos);o.target.x=Math.max(-W-2.5,Math.min(W+2.5,o.target.x));o.target.z=Math.max(0.45,Math.min(L+2.5,o.target.z));return;}
if(state==='serve'||state==='point'){if(state==='point')o.target.set(h[0],0,h[1]);else o.target.copy(o.pos);return;}
if(plan&&plan.ch===p){o.target.set(plan.x,0,plan.z+(plan.atk?s*0.25:0));p.sp=5.6;}
else if(tSide===p.team&&touches>=1&&bp.z*s>0){if(p.slot===1&&lastP!==p)o.target.set(0.3*s,0,1.2*s);else if(p.slot===0||p.slot===2)o.target.set(h[0],0,2.3*s);else o.target.set(h[0],0,h[1]);}
else if(tSide!==p.team&&touches>=1&&p.slot<=2){var bx=Math.max(-3.6,Math.min(3.6,bp.x)),near=true;P.forEach(function(q){if(q.team===p.team&&q.slot<=2&&q!==p&&Math.abs(q.o.pos.x-bx)<Math.abs(o.pos.x-bx))near=false;});o.target.set(near?bx:h[0],0,0.85*s);}
else o.target.set(h[0],0,h[1]);
if(s>0)o.target.z=Math.max(0.5,o.target.z);else o.target.z=Math.min(-0.5,o.target.z);});
hudT-=dt;if(hudT<=0){hudT=0.2;labels();}}
var hudT=0,mySp=false;
function ballFree(dt){bv.y-=G*dt;bp.addScaledVector(bv,dt);if(bp.y<BR){bp.y=BR;if(state==='rally')return;bv.y=Math.abs(bv.y)*0.5;bv.x*=0.8;bv.z*=0.8;}ball.rotation.x-=bv.z*dt*2;ball.rotation.z+=bv.x*dt*2;}
function loop(now){var dt=Math.min(0.05,(now-last)/1000);last=now;t+=dt;
if(toastT>0){toastT-=dt;if(toastT<=0)$('toast').style.opacity=0;}
if(phase==='lobby'){lobbyT+=dt;FRIENDS.forEach(function(q){if(!q[3]&&lobbyT>q[2]){q[3]=true;joined.push([q[0],q[1]]);party();sfx('join');}});if(AUTO&&joined.length>=5&&lobbyT>3.8){$('go').onclick();$('btns').children[0].onclick();}}
if(phase==='play')sim(dt);else if(phase==='end')ballFree(dt);
if(cheer>0)cheer-=dt;
P.forEach(function(p,i){step(p.o,dt,t,phase==='play'?p.sp:0);if(state!=='serve'&&phase==='play'&&!step.w){}var fz=p.team?0:Math.PI;if(Math.abs(p.o.target.x-p.o.pos.x)+Math.abs(p.o.target.z-p.o.pos.z)<0.1){p.o.face+=norm(fz-p.o.face)*Math.min(1,dt*8);p.o.model.rotation.y=p.o.face;}
p.o.g.position.y=p.jy+(cheer>0&&p.team===0?Math.abs(Math.sin(t*9+i))*0.3:0);});
ball.position.copy(bp);bsh.position.set(bp.x,0.02,bp.z);var sc2=1/(1+bp.y*0.25);bsh.scale.set(sc2,sc2,sc2);
myRing.position.set(me.o.pos.x,0.03,me.o.pos.z);
if(plan&&state==='rally'&&plan.team===0){landR.visible=true;landR.position.set(plan.x,0.035,plan.z);var mine=plan.ch===me;landR.material.color.set(mine?'#ffd34d':'#ffffff');var rs=(mine?1.25:0.9)+Math.max(0,plan.t)*0.9;landR.scale.set(rs,rs,rs);}else landR.visible=false;
var tall=VW()<VH();if(tall){tcp.set(bp.x*0.2,state==='serve'&&serving===0?13:11.5,state==='serve'&&serving===0?24:20);tcl.set(bp.x*0.25,1.4,-2);}else if(state==='serve'&&serving===0){tcp.set(1,7.4,17.6);tcl.set(0.6,1.4,0);}else{tcp.set(bp.x*0.22,6.6,14.2);tcl.set(bp.x*0.3,1.5,-1.2);}
cp.lerp(tcp,Math.min(1,dt*3));cl.lerp(tcl,Math.min(1,dt*3));shake=Math.max(0,shake-dt*1.8);cam.position.set(cp.x+(Math.random()-0.5)*shake*0.4,cp.y+(Math.random()-0.5)*shake*0.4,cp.z);cam.lookAt(cl);
if(!window.__nr)renderer.render(scene,cam);requestAnimationFrame(loop);}
cam.position.copy(cp);requestAnimationFrame(loop);
}
var booted=false;function showErr(m){var d=document.getElementById('errbox');if(!d){d=document.createElement('div');d.id='errbox';d.style.cssText='position:fixed;left:8px;right:8px;bottom:8px;z-index:99;background:#fff;border:3px solid #c0392b;border-radius:12px;padding:8px 12px;font-size:14px;color:#c0392b';document.body.appendChild(d);}d.textContent=m;document.body.style.visibility='visible';}
window.addEventListener('error',function(e){showErr('문제가 생겼습니다: '+(e.message||'알 수 없는 오류')+' (줄 '+(e.lineno||'?')+') — 이 문구를 그대로 알려 주세요.');});
function go(){if(booted)return;if(typeof THREE==='undefined'){if(!go.tried){go.tried=1;var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js';s.onload=go;s.onerror=function(){showErr('3D 부품을 불러오지 못했습니다. 인터넷 연결을 확인하고 새로 고침해 주세요.');};document.head.appendChild(s);}return;}booted=true;document.body.style.visibility='visible';boot();}
try{var txt0=document.documentElement.textContent;Promise.all([document.fonts.load('400 40px Jua',txt0),document.fonts.load('400 16px Jua','0123456789 ×·:/!?…●○♥✕①②')]).then(go,go);}catch(e){go();}
setTimeout(go,7000);
