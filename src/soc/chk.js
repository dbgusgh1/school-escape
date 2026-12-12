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

scene.background=new THREE.Color('#9fd6f2');scene.fog=new THREE.Fog('#9fd6f2',60,150);
var room=new THREE.Group();scene.add(room);var L=32,W=19,GW=4.2,GHT=2.6,BR=0.24,G=18;
function flat(w,d,x,z,c,y){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshLambertMaterial({color:c}));m.rotation.x=-Math.PI/2;m.position.set(x,y||0,z);room.add(m);return m;}
var gt=ctex(64,256,function(g,w,h){for(var i=0;i<4;i++){g.fillStyle=i%2?'#58b368':'#4aa35b';g.fillRect(0,i*64,w,64);}speck(g,w,h,260,'rgba(255,255,255,.08)');speck(g,w,h,200,'rgba(0,60,20,.12)');},[1,5]);
var gr=new THREE.Mesh(new THREE.PlaneGeometry(W*2+10,L*2+12),new THREE.MeshLambertMaterial({map:gt}));gr.rotation.x=-Math.PI/2;room.add(gr);
flat(240,240,0,0,'#c9685a',-0.04);
function line(w,d,x,z){flat(w,d,x,z,'#ffffff',0.012);}
line(W*2,0.16,0,L);line(W*2,0.16,0,-L);line(0.16,L*2,W,0);line(0.16,L*2,-W,0);line(W*2,0.16,0,0);
var cc=new THREE.Mesh(new THREE.RingGeometry(5.4,5.56,48),new THREE.MeshLambertMaterial({color:'#ffffff'}));cc.rotation.x=-Math.PI/2;cc.position.y=0.012;room.add(cc);
[-1,1].forEach(function(s){line(22,0.16,0,s*(L-9));line(0.16,9,-11,s*(L-4.5));line(0.16,9,11,s*(L-4.5));line(11,0.16,0,s*(L-3.5));line(0.16,3.5,-5.5,s*(L-1.75));line(0.16,3.5,5.5,s*(L-1.75));
var sp=new THREE.Mesh(new THREE.CircleGeometry(0.2,16),new THREE.MeshLambertMaterial({color:'#ffffff'}));sp.rotation.x=-Math.PI/2;sp.position.set(0,0.013,s*(L-7));room.add(sp);});
function netT(rx,ry){return ctex(128,128,function(g,w,h){g.clearRect(0,0,w,h);g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=5;g.strokeRect(0,0,w,h);},[rx,ry]);}
function netP(w,h,rx,ry){return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:netT(rx,ry),transparent:true,side:THREE.DoubleSide,depthWrite:false,opacity:0.8}));}
[-1,1].forEach(function(s){var z=s*L;[-1,1].forEach(function(q){add(room,cyl(0.1,GHT),'#ffffff',q*GW,GHT/2,z);add(room,cyl(0.05,GHT),'#ffffff',q*GW,GHT/2,z+s*1.7);var n=netP(1.7,GHT,6,8);n.position.set(q*GW,GHT/2,z+s*0.85);n.rotation.y=Math.PI/2;room.add(n);});
var b=add(room,cyl(0.1,GW*2+0.2),'#ffffff',0,GHT,z);b.rotation.z=Math.PI/2;var nb=netP(GW*2,GHT,26,8);nb.position.set(0,GHT/2,z+s*1.7);room.add(nb);var nt=netP(GW*2,1.7,26,6);nt.rotation.x=Math.PI/2;nt.position.set(0,GHT,z+s*0.85);room.add(nt);});
/* 울타리 */
var FC=['#3d6ad6','#f2b632','#d0453a','#4cb87a'];
for(var i=0;i<16;i++){var zz=-L+2+i*4;[-1,1].forEach(function(s){add(room,box(0.3,0.9,3.9),FC[(i+(s>0?1:0))%4],s*(W+0.7),0.45,zz);});}
for(var k=0;k<4;k++){[-1,1].forEach(function(s){[-1,1].forEach(function(q){if(k<4)add(room,box(3.6,0.9,0.3),FC[(k+(s>0?2:0))%4],q*(GW+2.1+k*3.72),0.45,s*(L+0.7));});});}
/* 학교와 나무 */
var bt=ctex(512,256,function(g,w,h){g.fillStyle='#f4e3c4';g.fillRect(0,0,w,h);g.fillStyle='#c9685a';g.fillRect(0,0,w,22);for(var r=0;r<3;r++)for(var c=0;c<10;c++){g.fillStyle=(r*7+c*3)%5===0?'#ffe08a':'#8fb6d6';rr(g,14+c*50,44+r*68,36,44,5);g.fill();g.strokeStyle='#2f2745';g.lineWidth=3;g.stroke();}});
tbox(room,70,14,7,bt,0,7,-L-26);
for(var a=0;a<22;a++){var tx=(a%2?-1:1)*(W+7+((a*7)%5)*1.6),tz=-L-8+a*3.6;add(room,cyl(0.4,2.2),'#7a4a2b',tx,1.1,tz);var cn=new THREE.Mesh(new THREE.ConeGeometry(2.4,5,10),M(a%3?'#3f9a6c':'#4cb87a'));cn.position.set(tx,4.6,tz);room.add(cn);}
[[-18,30],[10,34],[26,22],[-30,40]].forEach(function(q){var c=add(room,S,'#ffffff',q[0],26,-L-60+q[1],7,2.2,3);c.material=new THREE.MeshBasicMaterial({color:'#ffffff',fog:false});});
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

var ROT=false;function VW(){return ROT?window.innerHeight:window.innerWidth;}function VH(){return ROT?window.innerWidth:window.innerHeight;}
var HASH=String(location.hash||''),AUTO=HASH.indexOf('auto')>=0,lobbyT=0,joined=[['나',0]],FRIENDS=[['여우',3,0.9],['고양이',1,1.6],['곰',2,2.3],['병아리',4,3.0],['토순이',0,3.7]];
function party(){var e=$('party');e.textContent='';joined.forEach(function(q){var d=document.createElement('div'),s=document.createElement('span');d.appendChild(document.createTextNode(q[0]));s.textContent='준비 완료';d.appendChild(s);e.appendChild(d);});
var w=FRIENDS.filter(function(q){return !q[3];}).length;if(w){var d=document.createElement('div'),s=document.createElement('span');d.className='wait';d.appendChild(document.createTextNode('친구 '+w+'명'));s.textContent='오는 중…';d.appendChild(s);e.appendChild(d);}
$('go').textContent=joined.length>=2?'시작하기 ('+joined.length+'명 · 빈자리는 컴퓨터)':'친구를 기다리는 중…';}
party();
function tech(txt,cls){var e=$('tech');e.textContent=txt;e.className=cls||'';e.style.opacity=1;techT=1.3;}var techT=0;
function sg(v){return v<0?-1:1;}function g1(){return (Math.random()+Math.random()+Math.random()-1.5)*2;}
var HOME=[[0,L-1.3],[-7,17],[7,17],[0,5],[-8,-7],[8,-7]],P=[],me=null,owner=null,passTo=null,lastKick=null,lastTeam=0,score=[0,0],clock=150,golden=false,frz=0,state='idle',shake=0,cheer=0,callT=0,charging=false,chT=0,tgt=null,tgtT=0;
var NAMES=['토순이','곰','고양이','나','여우','병아리'],KIND=[0,2,1,0,3,4],RK=[1,4,2,3,0,2];
function mk(team,role){var s=team?-1:1,h=HOME[role],o=makeChar(team?'r':'b',h[0]*s,h[1]*s,team?RK[role]:KIND[role],8);o.sh.visible=true;o.face=team?0:Math.PI;o.model.rotation.y=o.face;
if(!team)tag(o,NAMES[role],role===3?'#f2b632':'#4c6fd0');var dk=new THREE.Mesh(new THREE.RingGeometry(0.46,0.7,24),new THREE.MeshBasicMaterial({color:team?'#ff3b2e':'#2f7bff',transparent:true,opacity:0.85,side:THREE.DoubleSide}));dk.rotation.x=-Math.PI/2;dk.position.y=0.05;o.g.add(dk);var p={o:o,team:team,role:role,gk:role===0,hx:h[0]*s,hz:h[1]*s,cd:0,stun:0,tack:0,noTake:0,dash:0,dcd:0,sp:0,hold:0,rk:9,think:Math.random()};P.push(p);return p;}
for(var r0=0;r0<6;r0++)mk(0,r0);for(var r1=0;r1<6;r1++)mk(1,r1);me=P[3];
var ballT=ctex(128,64,function(g,w,h){g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#2f2745';[[16,16],[48,40],[80,14],[112,42],[32,56],[96,60],[64,6]].forEach(function(q){g.beginPath();g.arc(q[0],q[1],9,0,7);g.fill();});});
var ball=new THREE.Mesh(new THREE.SphereGeometry(BR,18,12),new THREE.MeshLambertMaterial({map:ballT}));scene.add(ball);var bp=ball.position,bv=new THREE.Vector3();bp.set(0,BR,0);
var bsh=new THREE.Mesh(new THREE.CircleGeometry(0.28,16),new THREE.MeshBasicMaterial({color:'#000',transparent:true,opacity:0.28}));bsh.rotation.x=-Math.PI/2;scene.add(bsh);
function ring(c,r){var m=new THREE.Mesh(new THREE.RingGeometry(r,r+0.12,28),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:0.9,side:THREE.DoubleSide}));m.rotation.x=-Math.PI/2;m.position.y=0.04;scene.add(m);return m;}
var myRing=ring('#ffd34d',0.78),tgRing=ring('#6fd3ff',0.52),bRing=ring('#ffffff',0.36);tgRing.visible=false;
function hud(){$('hu').textContent='우리 '+score[0];$('he').textContent=score[1]+' 상대';var s=Math.max(0,Math.ceil(clock));$('hh').textContent=golden?'골든골':Math.floor(s/60)+':'+(s%60<10?'0':'')+s%60;}
function labels(){var has=owner===me;$('thr').textContent=has?'슛':'태클';$('drp').textContent=has?'패스':'패스 줘!';$('lob').textContent='띄우기';$('dsh').textContent='대시';}
function lane(ax,az,bx,bz,team){var m=99;P.forEach(function(q){if(q.team===team||q.stun>0)return;var dx=bx-ax,dz=bz-az,l=dx*dx+dz*dz,k=l?((q.o.pos.x-ax)*dx+(q.o.pos.z-az)*dz)/l:0;k=Math.max(0.08,Math.min(1,k));var d=Math.hypot(q.o.pos.x-ax-dx*k,q.o.pos.z-az-dz*k);if(d<m)m=d;});return m;}
function nearOpp(p){var m=99,b=null;P.forEach(function(q){if(q.team===p.team||q.gk)return;var d=Math.hypot(q.o.pos.x-p.o.pos.x,q.o.pos.z-p.o.pos.z);if(d<m){m=d;b=q;}});return [m,b];}
function pickPass(p,dx,dz,minDot){var best=null,bs=-99,s=p.team?-1:1;P.forEach(function(q){if(q===p||q.team!==p.team||q.stun>0)return;var vx=q.o.pos.x-p.o.pos.x,vz=q.o.pos.z-p.o.pos.z,d=Math.hypot(vx,vz);if(d<3||d>34)return;var dot=(vx*dx+vz*dz)/d;if(dot<minDot)return;
var ln=lane(p.o.pos.x,p.o.pos.z,q.o.pos.x,q.o.pos.z,p.team),sc=dot*8+Math.min(ln,5)*1.6-Math.abs(d-12)*0.12+(-vz*s)*0.12-(q.gk?7:0);if(sc>bs){bs=sc;best=q;q.ln=ln;}});return best;}
function kick(p,vx,vy,vz,to){owner=null;p.noTake=0.45;p.cd=0.5;bp.y=BR+0.02;bv.set(vx,vy,vz);passTo=to||null;lastKick=p;lastTeam=p.team;p.o.amp=1;if(p===me){charging=false;$('gauge').style.display='none';labels();}}
function doPass(p,q,lob){var tt=0.5,dx0=q.o.target.x-q.o.pos.x,dz0=q.o.target.z-q.o.pos.z,l0=Math.hypot(dx0,dz0)||1,ld=Math.min(l0,q.sp*tt*0.7),ax=q.o.pos.x+dx0/l0*ld,az=q.o.pos.z+dz0/l0*ld,dx=ax-bp.x,dz=az-bp.z,d=Math.hypot(dx,dz)||1;
if(lob){var tf=0.85+d*0.035;kick(p,dx/tf,G*tf/2,dz/tf,q);}else{var sp=Math.min(22,10+d*0.6);kick(p,dx/d*sp,0,dz/d*sp,q);}sfx('throw');}
function doShoot(p,pow,aimx,noise){var s=p.team?-1:1,gz=-s*L,dx=aimx-bp.x,dz=gz-bp.z,d=Math.hypot(dx,dz),a=Math.atan2(dx,dz)+g1()*noise,sp=18+pow*11;kick(p,Math.sin(a)*sp,(1.2+pow*4.2)*Math.min(1,d/15),Math.cos(a)*sp,null);sfx('hit');shake=0.2+pow*0.25;}
function keeperOf(team){return P[team*6];}
function take(p){owner=p;passTo=null;bv.set(0,0,0);p.cd=Math.max(p.cd,0.3);p.hold=0;lastTeam=p.team;if(p===me||lastKick===me)labels();if(p===me)sfx('pick');}
/* ---------- 컴퓨터 판단 ---------- */
function clampT(v,p){v.x=Math.max(-W+0.6,Math.min(W-0.6,v.x));v.z=Math.max(-L+0.6,Math.min(L-0.6,v.z));}
function gkAI(p,dt){var s=p.team?-1:1,lz=s*(L-1.3),o=p.o;p.sp=5.6;
if(owner===p){p.hold+=dt;o.target.set(o.pos.x,0,lz);if(p.hold>0.9){var q=pickPass(p,0,-s,0.1);if(q)doPass(p,q,q.ln<2.2||Math.hypot(q.o.pos.x-o.pos.x,q.o.pos.z-o.pos.z)>15);else{kick(p,g1()*4,8,-s*17,null);sfx('throw');}}return;}
if(!owner&&bv.z*s>4){var tt=(lz-bp.z)/bv.z;if(tt>0&&tt<1.3){var px=bp.x+bv.x*tt;if(Math.abs(px)<GW+1.3){o.target.set(Math.max(-GW,Math.min(GW,px)),0,lz);p.sp=p.team?7.8:8.8;return;}}}
var gd=Math.hypot(bp.x,bp.z-s*L);if(!owner&&gd<8&&bv.length()<9){o.target.set(bp.x,0,bp.z);p.sp=6.5;return;}
o.target.set(Math.max(-GW*0.85,Math.min(GW*0.85,bp.x*0.45)),0,lz);}
function startTackle(p){p.tack=0.3;p.rolled=false;p.cd=1.25;}
function ai(p,dt){var s=p.team?-1:1,o=p.o,gz=-s*L,px=o.pos.x,pz=o.pos.z;p.sp=p.team?5.6:5.8;
if(p.gk){gkAI(p,dt);return;}
if(owner===p){p.sp=5.2;var gd=Math.hypot(px,pz-gz),no=nearOpp(p),nd=no[0];
if(gd<17&&Math.abs(px)<12&&p.cd<=0&&(gd<9||Math.random()<dt*1.5)){var k=keeperOf(1-p.team);doShoot(p,0.45+Math.random()*0.45,(k.o.pos.x>0?-1:1)*GW*0.7,p.team?0.115:0.085);return;}
if(p.team===0&&p!==me&&callT>0&&!AUTO&&p.cd<=0&&lane(px,pz,me.o.pos.x,me.o.pos.z,0)>1.1){callT=0;doPass(p,me,false);return;}
if(p.cd<=0&&(nd<2.8||Math.random()<dt*0.35)){var q=pickPass(p,0,-s,nd<2.8?-0.2:0.45);if(q&&(q.ln>1.6||nd<1.8)){doPass(p,q,q.ln<1.6);return;}}
var tx=px*0.55-px,tz=gz-pz,l=Math.hypot(tx,tz)||1;tx/=l;tz/=l;if(nd<4.2&&no[1]){var ax=px-no[1].o.pos.x,az=pz-no[1].o.pos.z,al=Math.hypot(ax,az)||1;tx+=ax/al*0.9;tz+=az/al*0.4;}
o.target.set(px+tx*2,0,pz+tz*2);clampT(o.target);return;}
if(passTo===p&&!owner){o.target.set(bp.x+bv.x*0.25,0,bp.z+bv.z*0.25);p.sp+=0.6;clampT(o.target);return;}
var mine=owner?owner.team===p.team:(passTo?passTo.team===p.team:lastTeam===p.team);
if(!owner&&p.rk===0&&!(passTo&&passTo.team===p.team)){o.target.set(bp.x+bv.x*0.3,0,bp.z+bv.z*0.3);clampT(o.target);return;}
if(mine){if(p.role>=4){o.target.set(p.hx*0.85+Math.sin(t*0.5+p.role*2)*2.5,0,s>0?Math.max(-L+5,Math.min(bp.z-9,p.hz)):Math.min(L-5,Math.max(bp.z+9,p.hz)));}
else o.target.set(p.hx*0.9+bp.x*0.2,0,p.hz+bp.z*0.5-s*4);clampT(o.target);return;}
if(p.rk===0){var gx=0-bp.x,gzz=s*L-bp.z,gl=Math.hypot(gx,gzz)||1;o.target.set(bp.x+gx/gl*0.35,0,bp.z+gzz/gl*0.35);p.sp+=0.3;
if(owner&&!owner.gk&&p.cd<=0&&Math.hypot(px-bp.x,pz-bp.z)<1.5)startTackle(p);return;}
if(p.rk===1){o.target.set(bp.x+(0-bp.x)*0.32,0,bp.z+(s*L-bp.z)*0.32);clampT(o.target);return;}
o.target.set(p.hx*0.9+bp.x*0.25,0,p.hz+bp.z*0.5+s*2);clampT(o.target);}
/* ---------- 내 조작 ---------- */
var joy=null,jx=0,jz=0,keysDown={};
function joyOff(){joy=null;jx=0;jz=0;$('knob').style.transform='translate(0px,0px)';}
var JE=$('joy');
function joyMove(e){var r=JE.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),l=Math.sqrt(dx*dx+dy*dy),mx=Math.min(l,44);if(ROT){var tq=dx;dx=dy;dy=-tq;}if(l>8){jx=dx/l;jz=dy/l;}else{jx=0;jz=0;}$('knob').style.transform='translate('+(l?dx/l*mx:0)+'px,'+(l?dy/l*mx:0)+'px)';}
JE.addEventListener('pointerdown',function(e){if(phase!=='play'||cardOpen)return;e.preventDefault();joy={id:e.pointerId};try{JE.setPointerCapture(e.pointerId);}catch(er){}joyMove(e);});
JE.addEventListener('pointermove',function(e){if(joy&&e.pointerId===joy.id)joyMove(e);});
function jend(e){if(joy&&e.pointerId===joy.id)joyOff();}JE.addEventListener('pointerup',jend);JE.addEventListener('pointercancel',jend);JE.addEventListener('lostpointercapture',jend);
function inDir(){var x=jx,z=jz;if(!joy){x=(keysDown.ArrowRight||keysDown.d?1:0)-(keysDown.ArrowLeft||keysDown.a?1:0);z=(keysDown.ArrowDown||keysDown.s?1:0)-(keysDown.ArrowUp||keysDown.w?1:0);var l=Math.hypot(x,z);if(l){x/=l;z/=l;}}return [x,z];}
function faceDir(){var d=inDir();if(d[0]||d[1])return d;return [Math.sin(me.o.face),Math.cos(me.o.face)];}
function press(k){if(phase!=='play'||state!=='play'||me.stun>0)return;
if(k==='shoot'){if(owner===me){charging=true;chT=0;$('gauge').style.display='block';}else if(me.cd<=0){startTackle(me);sfx('throw');}}
else if(k==='pass'||k==='lob'){if(owner===me){var d=faceDir(),q=pickPass(me,d[0],d[1],0.3)||pickPass(me,d[0],d[1],-0.3);if(q)doPass(me,q,k==='lob');else{kick(me,d[0]*14,k==='lob'?6:0,d[1]*14,null);sfx('throw');}}else{callT=1.3;tech('패스!','best');sfx('pick');}}
else if(k==='dash'){if(me.dcd<=0){me.dash=0.45;me.dcd=2.2;sfx('throw');}}}
function release(){if(!charging)return;charging=false;$('gauge').style.display='none';if(owner!==me)return;var d=inDir(),k=keeperOf(1),pow=Math.min(1,chT/0.8),ax=Math.abs(d[0])>0.35?sg(d[0])*GW*0.72:(k.o.pos.x>0?-1:1)*GW*0.7;doShoot(me,pow,ax,0.045+pow*0.035);}
[['thr','shoot'],['drp','pass'],['lob','lob'],['dsh','dash']].forEach(function(q){var b=$(q[0]);b.addEventListener('pointerdown',function(e){e.preventDefault();press(q[1]);});if(q[1]==='shoot'){b.addEventListener('pointerup',release);b.addEventListener('pointercancel',release);b.addEventListener('pointerleave',release);}});
window.addEventListener('keydown',function(e){keysDown[e.key]=1;if(e.repeat)return;var k=e.key.toLowerCase();if(e.key===' '||k==='v'||k==='ㅍ'){e.preventDefault();press('shoot');}else if(k==='x'||k==='ㅌ')press('pass');else if(k==='z'||k==='ㅋ')press('lob');else if(k==='c'||k==='ㅊ'||e.key==='Shift')press('dash');});
window.addEventListener('keyup',function(e){keysDown[e.key]=0;var k=e.key.toLowerCase();if(e.key===' '||k==='v'||k==='ㅍ')release();});
/* ---------- 경기 흐름 ---------- */
function kickoff(team){P.forEach(function(p){p.o.pos.set(p.hx,0,p.hz);if(p.role>=4)p.o.pos.z=p.team?-3:3;if(p.role===3)p.o.pos.set(p.team===team?0:0,0,p.team===team?(p.team?-0.7:0.7):(p.team?-6:6));p.o.target.copy(p.o.pos);p.o.face=p.team?0:Math.PI;p.stun=p.tack=p.noTake=p.dash=0;p.cd=p.team===team?0.6:2.6;});
bp.set(0,BR,0);bv.set(0,0,0);passTo=null;take(P[team*6+3]);charging=false;$('gauge').style.display='none';state='ready';frz=1.1;labels();}
function goal(team){score[team]++;hud();state='goal';frz=2.8;owner=null;shake=0.6;if(team===0){banner('골!!',1800);sfx('win');confetti(90);cheer=2.6;}else{banner('실점…',1600);sfx('ouch');}
tech(lastKick&&lastKick.team===team&&team===0?NAMES[lastKick.role]+'의 골!':team?'상대 팀의 골':'골!',team?'foe':'best');scorer=team;}
var scorer=0;
function finish(){phase='end';$('pad').style.display='none';joyOff();$('joy').style.display='none';$('mm').style.display='none';var w=score[0]>score[1];
if(w){sfx('win');confetti(140);cheer=5;banner('승리!',2200);setTimeout(function(){showCard('win','축구 승리!',score[0]+' : '+score[1]+' 로 이겼습니다.\n방 문이 열렸습니다!',[['다시 하기',function(){location.reload();}],['확인',null,1]],score[0]-score[1]>=2?3:golden?1:2);},2300);}
else{sfx('lose');banner('패배…',2000);setTimeout(function(){showCard('lock','축구 패배',score[0]+' : '+score[1]+' 로 졌습니다.\n다시 도전해서 이기면 방 문이 열립니다.',[['다시 도전',function(){location.reload();},1]]);},2200);}}
$('snd').onclick=function(){muted=!muted;$('snd').textContent=muted?'소리 끔':'소리 켬';sfx('click');};
$('rot').onclick=function(){ROT=!ROT;document.body.className=ROT?'rot':'';fit();sfx('click');};
$('go').onclick=function(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}
if(joined.length<2){sfx('click');toast('친구가 한 명 이상 와야 시작할 수 있어요');return;}
sfx('join');$('title').style.display='none';$('top').style.display='flex';hud();phase='ready';
showCard('info','6 대 6 축구','위쪽 골대로 공격합니다. 노란 고리가 나, 하늘색 고리가 패스 받을 친구입니다.\n\n· 공이 있을 때: 패스(X) · 띄우기(Z) · 슛(V, 길게 누르면 더 세게)\n· 공이 없을 때: 태클(V) · "패스 줘!"(X)\n· 대시(C)는 잠깐 빨라집니다. 막대가 차면 다시 쓸 수 있습니다.\n· 울타리가 있어서 공이 밖으로 나가지 않습니다.\n· 2분 30초 동안 더 많이 넣으면 승리, 비기면 골든골!',[['킥오프!',function(){phase='play';$('pad').style.display='flex';$('joy').style.display='block';$('mm').style.display='block';banner('킥오프!',1000);kickoff(0);},1]]);};
window.__dbg=function(){return state+'|'+score.join(':')+'|'+Math.round(clock)+'|'+phase+'|'+window.__st.join(',');};window.__st=[0,0,0,0,0,0];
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

var cp=new THREE.Vector3(0,16,L+6),cl=new THREE.Vector3(0,0,L-12),tcp=new THREE.Vector3(),tcl=new THREE.Vector3(),t=0,last=performance.now(),mmN=0,MM=$('mm').getContext('2d');
function sim(dt){if(techT>0){techT-=dt;if(techT<=0)$('tech').style.opacity=0;}if(callT>0)callT-=dt;
if(state==='ready'||state==='goal'){frz-=dt;P.forEach(function(p){p.sp=0;p.o.target.copy(p.o.pos);});if(owner)bp.set(owner.o.pos.x,BR,owner.o.pos.z+(owner.team?0.6:-0.6));else ballFree(dt,true);
if(frz<=0){if(state==='goal'){if(golden||clock<=0){finish();return;}kickoff(1-scorer);}else state='play';}return;}
clock-=dt;if(clock<=0&&!golden){if(score[0]!==score[1]){hud();finish();return;}golden=true;banner('골든골!',1500);tech('먼저 넣는 팀이 이깁니다','best');}
if(Math.floor(clock)!==Math.floor(clock+dt))hud();
/* 순위 */
[0,1].forEach(function(tm){var a=P.filter(function(p){return p.team===tm&&!p.gk&&p.stun<=0&&(AUTO||p!==me);});a.forEach(function(p){p.d=Math.hypot(p.o.pos.x-bp.x-bv.x*0.2,p.o.pos.z-bp.z-bv.z*0.2);p.rk=9;});a.sort(function(x,y){return x.d-y.d;});a.forEach(function(p,i){p.rk=i;});});
P.forEach(function(p){if(p.cd>0)p.cd-=dt;if(p.noTake>0)p.noTake-=dt;if(p.dcd>0)p.dcd-=dt;if(p.dash>0)p.dash-=dt;
if(p.stun>0){p.stun-=dt;p.sp=0;p.o.target.copy(p.o.pos);return;}
if(p===me&&!AUTO){var d=inDir();p.sp=p.dash>0?9.6:owner===me?5.7:6.3;if(charging){chT+=dt;p.sp*=0.6;$('gf').style.width=Math.min(100,chT/0.8*100)+'%';$('gl').textContent=chT>0.55?'강슛!':'힘 모으는 중';if(owner!==me){charging=false;$('gauge').style.display='none';}}
if(d[0]||d[1]){p.o.target.set(p.o.pos.x+d[0]*2,0,p.o.pos.z+d[1]*2);clampT(p.o.target);}else p.o.target.copy(p.o.pos);}
else ai(p,dt);
if(p.tack>0){p.tack-=dt;p.sp=10.5;p.o.target.set(p.o.pos.x+Math.sin(p.o.face)*2,0,p.o.pos.z+Math.cos(p.o.face)*2);clampT(p.o.target);
if(!p.rolled&&owner&&owner.team!==p.team&&!owner.gk&&Math.hypot(p.o.pos.x-bp.x,p.o.pos.z-bp.z)<1.05){p.rolled=true;var pr=p===me&&!AUTO?0.85:(owner===me&&!AUTO?0.42:0.5);if(Math.random()<pr){owner.stun=0.55;owner.noTake=0.7;if(owner===me){charging=false;$('gauge').style.display='none';}take(p);sfx('hit');window.__st[2+p.team]++;}else{p.stun=0.5;p.tack=0;}}}});
$('stf').style.width=Math.round(100*(1-Math.max(0,me.dcd)/2.2))+'%';
/* 서로 겹치지 않게 */
for(var i=0;i<12;i++)for(var j=i+1;j<12;j++){var a=P[i].o.pos,b=P[j].o.pos,dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz);if(d<0.62&&d>0.001){var k=(0.62-d)/2/d;a.x-=dx*k;a.z-=dz*k;b.x+=dx*k;b.z+=dz*k;}}
/* 공 */
if(owner){var o=owner.o;bp.set(o.pos.x+Math.sin(o.face)*0.62,BR,o.pos.z+Math.cos(o.face)*0.62);bp.x=Math.max(-W+BR,Math.min(W-BR,bp.x));bp.z=Math.max(-L+BR,Math.min(L-BR,bp.z));ball.rotation.x-=dt*owner.sp*1.5;}
else{ballFree(dt);if(state!=='play')return;var best=null,bd=9;P.forEach(function(p){if(p.stun>0||p.noTake>0)return;var d=Math.hypot(p.o.pos.x-bp.x,p.o.pos.z-bp.z),rad=p.gk?1.3:(p===passTo?1.25:0.9),hh=p.gk?2.5:1.25;if(d<rad&&bp.y<hh&&d<bd){bd=d;best=p;}});
if(best){var sp=bv.length();if(best.gk){var s=best.team?-1:1;if(bv.z*s>6){window.__st[4+best.team]++;}if(sp>20&&Math.random()<0.3){bv.set(bv.x*0.3+g1()*3,3.5,-bv.z*0.35);best.noTake=0.4;sfx('hit');}else{take(best);if(sp>12){sfx('catch');if(best.team===1)tech('골키퍼에게 막혔다!','foe');else tech('우리 골키퍼 선방!','best');}}}
else if(sp>17&&best!==passTo&&lastKick&&lastKick.team!==best.team){bv.set(bv.x*-0.25+g1()*2,2.5,bv.z*-0.25+g1()*2);best.noTake=0.35;sfx('hit');}else take(best);}}}
function ballFree(dt,noGoal){if(bp.y>BR+0.01||bv.y>0)bv.y-=G*dt;bp.addScaledVector(bv,dt);if(bp.y<BR){bp.y=BR;if(bv.y<-2.5){bv.y*=-0.5;}else bv.y=0;}
var f=Math.exp(-(bp.y<=BR+0.02?0.75:0.12)*dt);bv.x*=f;bv.z*=f;
if(Math.abs(bp.x)>W-BR){bp.x=sg(bp.x)*(W-BR);bv.x*=-0.6;}
if(Math.abs(bp.z)>L){if(Math.abs(bp.x)<GW-0.1&&bp.y<GHT-0.1){if(noGoal){if(Math.abs(bp.z)>L+1.4){bp.z=sg(bp.z)*(L+1.4);bv.set(0,bv.y,0);}}else{var tm=bp.z<0?0:1;window.__st[tm]++;goal(tm);}}else if(!noGoal||Math.abs(bp.x)>=GW){bp.z=sg(bp.z)*L;bv.z*=-0.6;}}
ball.rotation.x-=bv.z*dt*2;ball.rotation.z+=bv.x*dt*2;}
function drawMM(){var g=MM,w=168,h=264;g.clearRect(0,0,w,h);g.strokeStyle='rgba(255,255,255,.8)';g.lineWidth=3;g.strokeRect(6,6,w-12,h-12);g.beginPath();g.moveTo(6,h/2);g.lineTo(w-6,h/2);g.stroke();g.fillStyle='#fff';g.fillRect(w/2-18,0,36,6);g.fillRect(w/2-18,h-6,36,6);
function X(x){return w/2+x/W*(w/2-8);}function Z(z){return h/2+z/L*(h/2-8);}
P.forEach(function(p){g.fillStyle=p===me?'#ffd34d':p.team?'#ef6a5e':'#4c8fe6';g.beginPath();g.arc(X(p.o.pos.x),Z(p.o.pos.z),p===me?8:6,0,7);g.fill();if(p===me){g.strokeStyle='#2f2745';g.lineWidth=2;g.stroke();}});
g.fillStyle='#fff';g.strokeStyle='#2f2745';g.lineWidth=2;g.beginPath();g.arc(X(bp.x),Z(bp.z),5,0,7);g.fill();g.stroke();}
function loop(now){var dt=Math.min(0.05,(now-last)/1000);last=now;t+=dt;
if(toastT>0){toastT-=dt;if(toastT<=0)$('toast').style.opacity=0;}
if(phase==='lobby'){lobbyT+=dt;FRIENDS.forEach(function(q){if(!q[3]&&lobbyT>q[2]){q[3]=true;joined.push([q[0],q[1]]);party();sfx('join');}});if(AUTO&&joined.length>=6&&lobbyT>4.2){$('go').onclick();$('btns').children[0].onclick();}}
if(phase==='play')sim(dt);else if(phase==='end')ballFree(dt,true);
if(cheer>0)cheer-=dt;
P.forEach(function(p,i){step(p.o,dt,t,phase==='play'?p.sp:0);p.o.pos.x=Math.max(-W+0.4,Math.min(W-0.4,p.o.pos.x));p.o.pos.z=Math.max(-L+0.3,Math.min(L-0.3,p.o.pos.z));
p.o.model.rotation.x=p.tack>0?0.5:p.stun>0?-0.35:0;if(p.stun>0)p.o.model.rotation.z=Math.sin(t*22)*0.18;if(cheer>0&&p.team===0)p.o.model.position.y=Math.abs(Math.sin(t*9+i))*0.3;});
ball.position.copy(bp);bsh.position.set(bp.x,0.03,bp.z);var sc2=1/(1+bp.y*0.35);bsh.scale.set(sc2,sc2,sc2);
myRing.position.set(me.o.pos.x,0.04,me.o.pos.z);var rs=1+Math.sin(t*6)*0.06;myRing.scale.set(rs,rs,rs);bRing.position.set(bp.x,0.035,bp.z);bRing.visible=!owner&&bp.y>1;
if(owner===me&&phase==='play'){tgtT-=dt;if(tgtT<=0){tgtT=0.12;var fd=faceDir();tgt=pickPass(me,fd[0],fd[1],0.3)||pickPass(me,fd[0],fd[1],-0.3);}if(tgt){tgRing.visible=true;tgRing.position.set(tgt.o.pos.x,0.04,tgt.o.pos.z);}else tgRing.visible=false;}else tgRing.visible=false;
var tall=VW()<VH(),fx=me.o.pos.x*0.6+bp.x*0.4,fz=me.o.pos.z*0.7+bp.z*0.3;fz=Math.max(me.o.pos.z-6,Math.min(me.o.pos.z+5,fz));fx=Math.max(-W+4,Math.min(W-4,fx));
if(tall){tcp.set(fx*0.8,19,fz+17);tcl.set(fx*0.8,0,fz-5);}else{tcp.set(fx*0.75,12,fz+12.5);tcl.set(fx*0.75,0,fz-3.5);}
cp.lerp(tcp,Math.min(1,dt*3));cl.lerp(tcl,Math.min(1,dt*3.5));shake=Math.max(0,shake-dt*1.6);cam.position.set(cp.x+(Math.random()-0.5)*shake*0.5,cp.y+(Math.random()-0.5)*shake*0.5,cp.z);cam.lookAt(cl);
if(phase==='play'&&(mmN++%3===0))drawMM();
if(!window.__nr)renderer.render(scene,cam);requestAnimationFrame(loop);}
cam.position.copy(cp);requestAnimationFrame(loop);
}
var booted=false;function showErr(m){var d=document.getElementById('errbox');if(!d){d=document.createElement('div');d.id='errbox';d.style.cssText='position:fixed;left:8px;right:8px;bottom:8px;z-index:99;background:#fff;border:3px solid #c0392b;border-radius:12px;padding:8px 12px;font-size:14px;color:#c0392b';document.body.appendChild(d);}d.textContent=m;document.body.style.visibility='visible';}
window.addEventListener('error',function(e){showErr('문제가 생겼습니다: '+(e.message||'알 수 없는 오류')+' (줄 '+(e.lineno||'?')+') — 이 문구를 그대로 알려 주세요.');});
function go(){if(booted)return;if(typeof THREE==='undefined'){if(!go.tried){go.tried=1;var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js';s.onload=go;s.onerror=function(){showErr('3D 부품을 불러오지 못했습니다. 인터넷 연결을 확인하고 새로 고침해 주세요.');};document.head.appendChild(s);}return;}booted=true;document.body.style.visibility='visible';boot();}
try{var txt0=document.documentElement.textContent;Promise.all([document.fonts.load('400 40px Jua',txt0),document.fonts.load('400 16px Jua','0123456789 ×·:/!?…●○♥✕①②')]).then(go,go);}catch(e){go();}
setTimeout(go,7000);
