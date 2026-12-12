
function boot(){
var wrap=document.getElementById('c');
var renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));renderer.shadowMap.enabled=false;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
wrap.appendChild(renderer.domElement);
var scene=new THREE.Scene();scene.background=new THREE.Color('#2a2340');
var cam=new THREE.PerspectiveCamera(50,1,0.1,160);
function fit(){var w=window.innerWidth,h=window.innerHeight;renderer.setSize(w,h);cam.aspect=w/h;cam.fov=w<h?68:50;cam.updateProjectionMatrix();}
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
function wallT(rx){return ctex(512,512,function(g,w,h){g.fillStyle='#e7def0';g.fillRect(0,0,w,h);speck(g,w,h*0.62,500,'rgba(120,100,160,.10)');
g.fillStyle='#55477f';g.fillRect(0,h*0.64,w,h*0.36);for(var x=0;x<w;x+=64){g.fillStyle='rgba(0,0,0,.20)';g.fillRect(x,h*0.66,3,h*0.34);g.fillStyle='rgba(255,255,255,.10)';g.fillRect(x+3,h*0.66,2,h*0.34);}
g.fillStyle='#e0b040';g.fillRect(0,h*0.615,w,h*0.035);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,h*0.65,w,3);},[rx,1]);}
var winT=ctex(512,320,function(g,w,h){var gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#7463b8');gr.addColorStop(0.5,'#f39a6c');gr.addColorStop(1,'#ffd98f');g.fillStyle=gr;g.fillRect(0,0,w,h);
g.fillStyle='#fff3c4';g.beginPath();g.arc(350,210,44,0,7);g.fill();g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.ellipse(140,90,90,18,0,0,7);g.fill();g.beginPath();g.ellipse(400,60,70,14,0,0,7);g.fill();
g.fillStyle='#4a3d74';g.fillRect(0,250,w,70);g.fillRect(40,200,90,60);g.fillRect(170,222,120,40);g.fillRect(420,190,70,70);g.fillStyle='#ffe9a8';for(var i=0;i<5;i++)g.fillRect(52+i*16,212,8,10);
g.strokeStyle='#fbf3e2';g.lineWidth=26;g.strokeRect(0,0,w,h);g.lineWidth=12;g.beginPath();g.moveTo(w/2,0);g.lineTo(w/2,h);g.moveTo(0,h/2);g.lineTo(w,h/2);g.stroke();});

var woodT=ctex(256,256,function(g,w,h){var cs=['#d9a866','#d2a05c','#deb072','#cc9a56'];for(var r=0;r<8;r++)for(var k=-1;k<3;k++){g.fillStyle=cs[(r*3+k+7)%4];g.fillRect(k*128+r*37%128,r*32,128,32);}
g.strokeStyle='rgba(90,55,20,.14)';for(var i=0;i<60;i++){var y=Math.random()*h,x=Math.random()*w;g.beginPath();g.moveTo(x,y);g.lineTo(x+30+Math.random()*50,y);g.stroke();}
g.strokeStyle='rgba(80,45,15,.4)';g.lineWidth=1.5;for(r=0;r<8;r++){g.beginPath();g.moveTo(0,r*32);g.lineTo(w,r*32);g.stroke();}},[5,8]);
var room=new THREE.Group();scene.add(room);
var CW=5.6,CD=11,OW=8.8,OD=14.4;
var out=new THREE.Mesh(new THREE.PlaneGeometry(80,80),new THREE.MeshLambertMaterial({color:'#4f8f88'}));out.rotation.x=-Math.PI/2;out.position.y=-0.02;room.add(out);
var court=new THREE.Mesh(new THREE.PlaneGeometry(OW*2,OD*2),TXM(woodT));court.rotation.x=-Math.PI/2;room.add(court);
function tint(w,d,x,z,c,o){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,0.004,z);room.add(m);}
[[-1,'#ef6a5e','#4c8fe6'],[1,'#4c8fe6','#ef6a5e']].forEach(function(q){var sg=q[0];tint(CW*2,CD,0,sg*CD/2,q[1],0.2);tint(OW*2,OD-CD,0,sg*(CD+OD)/2,q[2],0.16);tint(OW-CW,CD,-(CW+OW)/2,sg*CD/2,q[2],0.16);tint(OW-CW,CD,(CW+OW)/2,sg*CD/2,q[2],0.16);});
function line(w,d,x,z){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({color:'#ffffff'}));m.rotation.x=-Math.PI/2;m.position.set(x,0.008,z);room.add(m);}
line(CW*2+0.2,0.2,0,-CD);line(CW*2+0.2,0.2,0,CD);line(0.2,CD*2,-CW,0);line(0.2,CD*2,CW,0);line(OW*2,0.26,0,0);
line(OW*2+0.12,0.12,0,-OD);line(OW*2+0.12,0.12,0,OD);line(0.12,OD*2,-OW,0);line(0.12,OD*2,OW,0);
function flabel(text,x,z,col){var m=new THREE.Mesh(new THREE.PlaneGeometry(4.2,1.05),new THREE.MeshBasicMaterial({map:ctex(512,128,function(g,w,h){g.clearRect(0,0,w,h);g.fillStyle=col;g.font='84px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText(text,w/2,70);}),transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,0.01,z);room.add(m);}
flabel('우리 내야',0,CD-1.2,'rgba(30,70,150,.7)');flabel('상대 내야',0,-CD+1.2,'rgba(150,40,30,.7)');flabel('우리 외야',0,-(CD+OD)/2,'rgba(30,70,150,.75)');flabel('상대 외야',0,(CD+OD)/2,'rgba(150,40,30,.75)');
tbox(room,44,8,0.6,wallT(8),0,4,-22);tbox(room,0.6,8,48,wallT(8),-22,4,0);tbox(room,0.6,8,48,wallT(8),22,4,0);
[-12,-4,4,12].forEach(function(x){pic(room,4.2,2.6,winT,x,5.6,-21.66,0,true);});
pic(room,9,2,ctex(900,200,function(g,w,h){g.fillStyle='#f2b632';rr(g,6,6,w-12,h-12,36);g.fill();g.strokeStyle='#2f2745';g.lineWidth=12;g.stroke();g.fillStyle='#2f2745';g.font='120px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText('마지막 수행평가 피구',w/2,108);}),0,2.2,-21.66);
[0,1,2].forEach(function(k){add(room,box(30,0.7,1.2),k%2?'#6c5a9a':'#55477f',0,0.35+k*0.7,-17.6-k*1.2);});
var crowdC=['#ef6a5e','#f2b632','#4cb87a','#4c8fe6','#8f74dc','#fbf1e4','#f4a259','#cfa074'];
for(var ci=0;ci<42;ci++){var rw=ci%3,cx=-13.5+Math.floor(ci/3)*2.07+(rw%2)*0.6;add(room,S,crowdC[ci%8],cx,1.15+rw*0.7,-17.6-rw*1.2,0.34,0.36,0.32);add(room,S,crowdC[(ci+3)%8],cx,1.72+rw*0.7,-17.6-rw*1.2,0.3,0.28,0.28);}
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
var NAMES=['토끼','고양이','곰','여우','병아리'],PL=[],BALLS=[],human=null,hearts=3,invT=0,catchT=0,catchCD=0,timeLeft=180,lobbyT=0,joined=[['나',0,true]],FRIENDS=[['여우',3,2.5],['고양이',1,6.5]];
function mkP(team,x,z,kind,full,outfit){LITE=!full;var o=makeChar(team?'r':'b',x,z,kind,outfit||8);LITE=false;o.face=team?0:Math.PI;o.model.rotation.y=o.face;
var p={o:o,team:team,alive:true,human:false,ball:null,wt:Math.random()*2,holdT:0,seek:null,dg:{},out:false,transit:false,full:full,name:''};PL.push(p);return p;}
function party(){var e=$('party');e.textContent='';joined.forEach(function(q){var d=document.createElement('div'),s=document.createElement('span');d.appendChild(document.createTextNode(q[0]));s.textContent='준비 완료';d.appendChild(s);e.appendChild(d);});
FRIENDS.forEach(function(q){if(q[3])return;var d=document.createElement('div'),s=document.createElement('span');d.className='wait';d.appendChild(document.createTextNode(q[0]));s.textContent='오는 중…';d.appendChild(s);e.appendChild(d);});
$('go').textContent=joined.length>=2?'시작하기 ('+joined.length+'명 + 컴퓨터 '+(10-joined.length)+'명)':'친구를 기다리는 중… (1명)';}
party();
function outSpot(team){var sg=team?1:-1,r=Math.random();if(r<0.5)return [(Math.random()*2-1)*(OW-0.8),sg*(CD+1+Math.random()*(OD-CD-1.6))];return [(r<0.75?-1:1)*(CW+0.9+Math.random()*(OW-CW-1.5)),sg*(1.5+Math.random()*(CD-2))];}
function setup(){var i,x,z;
human=mkP(0,0,8.5,0,true,8);human.human=true;human.name='나';tag(human.o,'나','#f2b632');
joined.slice(1).forEach(function(q,n){var p=mkP(0,n?2.6:-2.6,8.5,q[1],true,8);p.name=q[0];tag(p.o,q[0],'#4c6fd0');});
for(i=PL.length;i<9;i++){x=-4+(i%3)*4;z=2.2+Math.floor(i/3)*2.4;mkP(0,x,z,i%5,false);}
var o0=mkP(0,0,-CD-1.8,2,false);o0.out=true;
for(i=0;i<9;i++){x=-4+(i%3)*4;z=-2.4-Math.floor(i/3)*3;mkP(1,x,z,(i+2)%5,false);}
var o1=mkP(1,0,CD+1.8,4,false);o1.out=true;
[['#ffd34d',-3,2],['#ffffff',0,3.4],['#ff9fb2',3,2],['#ffd34d',-3,-2],['#ffffff',0,-3.4],['#ff9fb2',3,-2]].forEach(function(q,n){var m=new THREE.Mesh(S,new THREE.MeshLambertMaterial({color:q[0]}));m.scale.set(0.3,0.3,0.3);scene.add(m);
var st=new THREE.Mesh(new THREE.TorusGeometry(0.3,0.035,6,20),new THREE.MeshBasicMaterial({color:'#2f2745'}));scene.add(st);
var sh=new THREE.Mesh(new THREE.CircleGeometry(0.3,16),new THREE.MeshBasicMaterial({color:'#000000',transparent:true,opacity:0.28,depthWrite:false}));sh.rotation.x=-Math.PI/2;scene.add(sh);
BALLS.push({id:n,m:m,st:st,sh:sh,pos:new THREE.Vector3(q[1],0.3,q[2]),vel:new THREE.Vector3(0,0,0),live:false,team:-1,holder:null,idle:0});});}
function alive(t){return PL.filter(function(p){return p.team===t&&!p.out;});}
function zone(x,z){var half=z>0?0:1,inf=Math.abs(x)<CW&&Math.abs(z)<CD;return inf?{team:half,out:false}:{team:1-half,out:true};}
function hud(){$('hu').textContent='우리 '+alive(0).length;$('he').textContent='상대 '+alive(1).length;var s=Math.max(0,Math.ceil(timeLeft));$('ht').textContent=Math.floor(s/60)+':'+(s%60<10?'0':'')+s%60;$('hh').textContent=human.out?'나: 외야':'나: 내야';}
function throwTo(p,tx,tz,speed){var b=p.ball;if(!b)return;var sx=p.o.pos.x,sz=p.o.pos.z,dx=tx-sx,dz=tz-sz,d=Math.max(0.5,Math.sqrt(dx*dx+dz*dz)),T=d/speed;
b.holder=null;p.ball=null;b.pos.set(sx+dx/d*0.55,1.15,sz+dz/d*0.55);b.vel.set(dx/d*speed,(0.85-1.15)/T+4.5*T,dz/d*speed);b.live=true;b.team=p.team;b.idle=0;PL.forEach(function(q){q.dg[b.id]=undefined;});sfx('throw');p.o.amp=1;}
function aiThrow(p){var es=alive(1-p.team);if(!es.length)return;var tg=es[Math.floor(Math.random()*es.length)];if(Math.random()<0.5){var bd=99;es.forEach(function(e){var d=Math.abs(e.o.pos.x-p.o.pos.x)+Math.abs(e.o.pos.z-p.o.pos.z)*0.3;if(d<bd){bd=d;tg=e;}});}
var err=p.team?2.8:3.1;throwTo(p,tg.o.pos.x+(Math.random()*2-1)*err,tg.o.pos.z+(Math.random()*2-1)*err,p.team?11.5:13.5);}
function outP(p){if(p.ball){p.ball.holder=null;p.ball.live=false;p.ball.vel.set(0,2,0);p.ball=null;}p.out=true;p.transit=true;var sp=outSpot(p.team);p.o.target.set(sp[0],0,sp[1]);p.seek=null;sfx('out');
if(p.human){toast('아웃! 상대 코트 바깥(외야)으로 가서 계속 공격하세요');}else if(p.name)toast(p.name+' 아웃! 외야로 갑니다');hud();}
function hitP(p,b){if(p.human&&catchT>0&&!p.ball){b.live=false;b.holder=p;p.ball=b;sfx('catch');toast('잡았다!');catchT=0;return;}
if(!p.human&&!p.ball&&Math.random()<0.07){b.live=false;b.holder=p;p.ball=b;p.holdT=0.8+Math.random();sfx('catch');return;}
sfx(p.human?'ouch':'hit');b.live=false;b.vel.set(-b.vel.x*0.3,3,-b.vel.z*0.3);outP(p);}
function endGame(win,why){if(phase!=='play')return;phase='end';$('pad').style.display='none';joyOff();$('joy').style.display='none';var a=alive(0).length,e=alive(1).length;
if(win){sfx('win');confetti(90);banner('승리!',2200);setTimeout(function(){showCard('win','피구 승리!',why+'\n우리 내야 '+a+'명 · 상대 내야 '+e+'명 남음\n\n체육관 문이 열렸습니다. 이제 안으로 들어가 방탈출을 시작합니다.',[['체육관으로 들어가기',function(){parent.postMessage('next','*');},1]],a>=6?3:a>=3?2:1);},2300);}
else{sfx('lose');banner('패배…',2000);setTimeout(function(){showCard('info','아쉽게 졌습니다',why+'\n우리 내야 '+a+'명 · 상대 내야 '+e+'명 남음\n\n문은 아직 잠겨 있습니다. 다시 도전해 보세요.',[['다시 도전',function(){parent.postMessage('retry','*');},1]]);},2100);}}
$('snd').onclick=function(){muted=!muted;$('snd').textContent=muted?'소리 끔':'소리 켬';sfx('click');};
$('go').onclick=function(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}
if(joined.length<2){sfx('click');toast('혼자서는 시작할 수 없어요. 모둠원이 2명 이상 모여야 합니다');return;}
sfx('join');$('title').style.display='none';setup();phase='ready';$('top').style.display='flex';hud();banner('준비…',900);setTimeout(function(){banner('시작!',900);phase='play';$('pad').style.display='flex';$('joy').style.display='block';$('note').style.display='block';$('note').textContent='왼쪽 조이스틱(키보드는 방향키)으로 움직이고, 던지기·잡기는 오른쪽 버튼이나 스페이스';},1000);};
function humanThrow(tx,tz){if(phase!=='play'||!human.ball)return;if(tx===undefined){var es=alive(1),bd=99,tg=null;es.forEach(function(e){var d=Math.abs(e.o.pos.x-human.o.pos.x)*1.5+Math.abs(e.o.pos.z-human.o.pos.z)*0.4;if(d<bd){bd=d;tg=e;}});if(!tg)return;tx=tg.o.pos.x;tz=tg.o.pos.z;}
throwTo(human,tx,Math.min(-0.5,tz),16);}
$('thr').onclick=function(){if(!human||!human.ball){toast('공이 없어요. 굴러다니는 공 위로 가면 줍습니다');return;}humanThrow();};
$('cat').onclick=function(){if(catchCD>0)return;catchT=0.5;catchCD=1.4;sfx('click');};
var joy=null,jx=0,jz=0,keysDown={},ray=new THREE.Raycaster(),mp=new THREE.Vector2();
function joyOff(){joy=null;jx=0;jz=0;$('knob').style.transform='translate(0px,0px)';}
var JE=$('joy');
function joyMove(e){var r=JE.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),l=Math.sqrt(dx*dx+dy*dy),mx=Math.min(l,44);if(l>8){jx=dx/l;jz=dy/l;}else{jx=0;jz=0;}$('knob').style.transform='translate('+(l?dx/l*mx:0)+'px,'+(l?dy/l*mx:0)+'px)';}
JE.addEventListener('pointerdown',function(e){if(phase!=='play'||cardOpen)return;e.preventDefault();joy={id:e.pointerId};try{JE.setPointerCapture(e.pointerId);}catch(er){}$('note').style.display='none';joyMove(e);});
JE.addEventListener('pointermove',function(e){if(joy&&e.pointerId===joy.id)joyMove(e);});
function jend(e){if(joy&&e.pointerId===joy.id)joyOff();}
JE.addEventListener('pointerup',jend);JE.addEventListener('pointercancel',jend);JE.addEventListener('lostpointercapture',jend);
var tapS=null;
renderer.domElement.addEventListener('pointerdown',function(e){if(phase!=='play'||cardOpen)return;tapS={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now()};});
function pup(e){if(!tapS||e.pointerId!==tapS.id)return;var tap=Math.abs(e.clientX-tapS.x)+Math.abs(e.clientY-tapS.y)<24&&performance.now()-tapS.t<400;tapS=null;
if(tap&&human&&human.ball){mp.x=(e.clientX/window.innerWidth)*2-1;mp.y=-(e.clientY/window.innerHeight)*2+1;ray.setFromCamera(mp,cam);var h=ray.intersectObject(court);if(h.length&&h[0].point.z<0)humanThrow(h[0].point.x,h[0].point.z);}}
renderer.domElement.addEventListener('pointerup',pup);
window.addEventListener('keydown',function(e){keysDown[e.key]=1;if(e.key===' '||e.code==='Space'){e.preventDefault();if(e.repeat||phase!=='play'||!human)return;if(human.ball)humanThrow();else $('cat').onclick();}if(e.key==='Shift'||e.key==='c')$('cat').onclick();});window.addEventListener('keyup',function(e){keysDown[e.key]=0;});
function clampP(p){var o=p.o,sg=p.team?-1:1;if(p.transit)return;
[o.pos,o.target].forEach(function(v){if(!p.out){v.x=Math.max(-CW+0.5,Math.min(CW-0.5,v.x));var a=Math.max(0.8,Math.min(CD-0.5,v.z*sg));v.z=a*sg;}
else{var es=-sg;v.x=Math.max(-OW+0.5,Math.min(OW-0.5,v.x));var q=Math.max(0.9,Math.min(OD-0.5,v.z*es));
if(Math.abs(v.x)<CW+0.7&&q<CD+0.7){var dxo=CW+0.7-Math.abs(v.x),dzo=CD+0.7-q;if(dxo<dzo)v.x=(v.x>=0?1:-1)*(CW+0.7);else q=CD+0.7;}v.z=q*es;}});}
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

var cp=new THREE.Vector3(0,12,25),cl=new THREE.Vector3(0,0.5,-2.5),t=0,last=performance.now(),G=9;
function sim(dt){timeLeft-=dt;if(invT>0)invT-=dt;if(catchT>0)catchT-=dt;if(catchCD>0)catchCD-=dt;
BALLS.forEach(function(b){b.want=null;});
BALLS.forEach(function(b){if(b.holder||b.live)return;var zn=zone(b.pos.x,b.pos.z),best=null,bd=99;PL.forEach(function(p){if(p.team!==zn.team||p.out!==zn.out||p.transit||p.human||p.ball||p.seek)return;var d=Math.hypot(p.o.pos.x-b.pos.x,p.o.pos.z-b.pos.z);if(d<bd){bd=d;best=p;}});if(best){best.seek=b;b.want=best;}});
var danger=0;
PL.forEach(function(p){var o=p.o;if(p.transit){step(o,dt,t,7);if(Math.abs(o.pos.x-o.target.x)+Math.abs(o.pos.z-o.target.z)<0.3)p.transit=false;return;}
var sp=3.3;
if(p.human){var dx=jx,dz=jz;if(keysDown.ArrowLeft||keysDown.a)dx=-1;if(keysDown.ArrowRight||keysDown.d)dx=1;if(keysDown.ArrowUp||keysDown.w)dz=-1;if(keysDown.ArrowDown||keysDown.s)dz=1;var l=Math.sqrt(dx*dx+dz*dz);
if(l>0.01)o.target.set(o.pos.x+dx/l*1.2,0,o.pos.z+dz/l*1.2);else o.target.copy(o.pos);sp=6.4;}
else{if(p.ball){p.holdT-=dt;if(!p.out)o.target.set(o.pos.x+Math.sin(t*1.3+o.ph)*0.5,0,p.team?-2.6:2.6);sp=2.6;if(p.holdT<=0)aiThrow(p);}
else if(p.seek){o.target.set(p.seek.pos.x,0,p.seek.pos.z);sp=5.2;}
else{p.wt-=dt;if(p.wt<=0){p.wt=1.2+Math.random()*2.2;if(p.out){var os=outSpot(p.team);o.target.set(os[0],0,os[1]);}else o.target.set((Math.random()*2-1)*(CW-1),0,(p.team?-1:1)*(1.6+Math.random()*(CD-2.6)));}}
if(!p.out)BALLS.forEach(function(b){if(!b.live||b.team===p.team)return;var rx=o.pos.x-b.pos.x,rz=o.pos.z-b.pos.z,vl=Math.hypot(b.vel.x,b.vel.z)||1,al=(rx*b.vel.x+rz*b.vel.z)/vl;if(al<0||al>8)return;var lat=(rx*b.vel.z-rz*b.vel.x)/vl;if(Math.abs(lat)>1.1)return;
if(p.dg[b.id]===undefined)p.dg[b.id]=Math.random()<(p.team?0.6:0.5);if(p.dg[b.id]){var sgn=lat>=0?1:-1;o.target.set(o.pos.x+sgn*b.vel.z/vl*2.4,0,o.pos.z-sgn*b.vel.x/vl*2.4);sp=6;p.wt=0.5;}});}
clampP(p);step(o,dt,t,sp);clampP(p);o.model.rotation.y=p.out?Math.atan2(-o.pos.x,(p.team?CD/2:-CD/2)-o.pos.z):(p.team?0:Math.PI);p.seek=null;});
BALLS.forEach(function(b){
if(b.holder){var h=b.holder;b.pos.set(h.o.pos.x+0.36,1.0,h.o.pos.z);b.vel.set(0,0,0);}
else{b.vel.y-=G*dt;b.pos.x+=b.vel.x*dt;b.pos.y+=b.vel.y*dt;b.pos.z+=b.vel.z*dt;
if(b.pos.y<0.3){b.pos.y=0.3;if(Math.abs(b.vel.y)>1.2){b.vel.y=-b.vel.y*0.45;}else b.vel.y=0;b.live=false;var fr=Math.max(0,1-3.2*dt);b.vel.x*=fr;b.vel.z*=fr;}
if(Math.abs(b.pos.x)>OW+0.6){b.pos.x=(OW+0.6)*(b.pos.x>0?1:-1);b.vel.x*=-0.5;b.live=false;}
if(Math.abs(b.pos.z)>OD+0.6){b.pos.z=(OD+0.6)*(b.pos.z>0?1:-1);b.vel.z*=-0.5;b.live=false;}
if(!b.live){b.team=-1;
if(Math.abs(b.pos.x)>OW-0.6)b.vel.x-=(b.pos.x>0?1:-1)*6*dt;if(Math.abs(b.pos.z)>OD-0.6)b.vel.z-=(b.pos.z>0?1:-1)*6*dt;
b.idle+=dt;if(b.idle>5&&Math.abs(b.pos.z)<1.0){b.vel.z+=(alive(0).length>=alive(1).length?-1:1)*4*dt;}
var zn=zone(b.pos.x,b.pos.z);PL.forEach(function(p){if(b.holder||p.transit||p.ball)return;if(zn.team!==p.team||zn.out!==p.out)return;if(Math.hypot(p.o.pos.x-b.pos.x,p.o.pos.z-b.pos.z)<0.95&&b.pos.y<0.9){b.holder=p;p.ball=b;b.idle=0;p.holdT=p.team?2.2+Math.random()*3:3+Math.random()*3.8;if(p.human){sfx('pick');}}});}
else{PL.forEach(function(p){if(!b.live||p.out||p.team===b.team)return;if(Math.hypot(p.o.pos.x-b.pos.x,p.o.pos.z-b.pos.z)<0.6&&b.pos.y<1.8)hitP(p,b);});
if(b.live&&b.team===1&&!human.out){var rx=human.o.pos.x-b.pos.x,rz=human.o.pos.z-b.pos.z,vl=Math.hypot(b.vel.x,b.vel.z)||1,al=(rx*b.vel.x+rz*b.vel.z)/vl,lat=Math.abs(rx*b.vel.z-rz*b.vel.x)/vl;if(al>0&&al<9&&lat<1.2)danger=1;}}}
b.m.position.copy(b.pos);b.st.position.copy(b.pos);b.st.rotation.x+=dt*6;b.sh.position.set(b.pos.x,0.012,b.pos.z);var ss=Math.max(0.4,1.2-b.pos.y*0.25);b.sh.scale.set(ss,ss,ss);});
$('warn').style.boxShadow='inset 0 0 80px 26px rgba(239,106,94,'+(danger?0.5:0)+')';
$('thr').style.opacity=human.ball?1:0.45;$('cat').style.opacity=catchCD>0?0.45:1;$('cat').textContent=catchT>0?'잡는 중!':'잡기';
var a0=alive(0).length,a1=alive(1).length;if(a1===0)endGame(true,'상대 팀을 모두 아웃시켰습니다!');else if(a0===0)endGame(false,'우리 팀 내야가 모두 아웃됐습니다.');else if(timeLeft<=0&&a0===a1){timeLeft=30;toast('동점! 30초 연장합니다');}else if(timeLeft<=0)endGame(a0>a1,a0>a1?'시간이 끝났을 때 우리 팀이 더 많이 남았습니다!':'시간이 끝났을 때 상대 팀이 더 많이 남았습니다.');}
function loop(now){var dt=Math.min(0.05,(now-last)/1000);last=now;t+=dt;
if(toastT>0){toastT-=dt;if(toastT<=0)$('toast').style.opacity=0;}
if(phase==='lobby'){lobbyT+=dt;FRIENDS.forEach(function(q){if(!q[3]&&lobbyT>q[2]){q[3]=true;joined.push([q[0],q[1],true]);party();sfx('join');toast(q[0]+'가 들어왔어요');}});}
if(phase==='play'){sim(dt);if(Math.floor(timeLeft)!==Math.floor(timeLeft+dt))hud();}
else if(phase==='ready'||phase==='end'){PL.forEach(function(p){p.o.target.copy(p.o.pos);step(p.o,dt,t,0);if(!p.out)p.o.model.rotation.y=p.team?0:Math.PI;if(phase==='end'&&(alive(0).length>alive(1).length)===(p.team===0))p.o.g.position.y=Math.abs(Math.sin(t*6+p.o.ph))*0.5;});}
var tall=window.innerWidth<window.innerHeight,hx=human?human.o.pos.x*0.25:Math.sin(t*0.2)*3;
var hz=human&&human.out?Math.max(-8,human.o.pos.z*0.55):0;if(tall){cp.set(hx,24,31+hz);cl.set(hx,0,-1+hz);}else{cp.set(hx,12.5,25.5+hz);cl.set(hx,0.5,-2.5+hz);}
cam.position.lerp(cp,Math.min(1,dt*4));cam.lookAt(cl);
renderer.render(scene,cam);requestAnimationFrame(loop);}
cam.position.copy(cp);requestAnimationFrame(loop);
setTimeout(function(){
var DT=0;function at(ms,f){DT+=ms;setTimeout(function(){try{f();}catch(e){console.log('demo',e);}},DT);}
function cap(s){parent.postMessage('cap:'+s,'*');}
function btn(i){var b=$('btns').children[i||0];if(b)b.onclick();}

at(400,function(){lobbyT=10;cap('③ 피구 · 방에 들어가려면 모둠이 함께 스포츠 게임을 이겨야 합니다');});
at(1600,function(){$('go').onclick();});
at(1300,function(){var n=0;setInterval(function(){if(phase!=='play')return;n++;var h=human,p=h.o.pos,tb=null,bd=99;
BALLS.forEach(function(b){if(b.holder||b.live)return;var zn=zone(b.pos.x,b.pos.z);if(zn.team!==0||zn.out!==h.out)return;var d=Math.hypot(b.pos.x-p.x,b.pos.z-p.z);if(d<bd){bd=d;tb=b;}});
keysDown.ArrowLeft=keysDown.ArrowRight=keysDown.ArrowUp=keysDown.ArrowDown=0;
if(h.ball){if(n%14===0)humanThrow();else if(n%20<10)keysDown.ArrowLeft=1;else keysDown.ArrowRight=1;}
else if(tb){if(tb.pos.x<p.x-0.3)keysDown.ArrowLeft=1;if(tb.pos.x>p.x+0.3)keysDown.ArrowRight=1;if(tb.pos.z<p.z-0.3)keysDown.ArrowUp=1;if(tb.pos.z>p.z+0.3)keysDown.ArrowDown=1;}
else{if(Math.floor(n/18)%2)keysDown.ArrowLeft=1;else keysDown.ArrowRight=1;}
if(n%9===0&&!h.ball)$('cat').onclick();},50);});
at(1800,function(){cap('10 대 10 경기 · 아웃되면 외야에서 계속 공격합니다');});
at(4800,function(){parent.postMessage('end','*');});
},500);
}
var booted=false;function go(){if(booted)return;booted=true;document.body.style.visibility='visible';boot();}
try{var txt=document.documentElement.textContent;Promise.all([document.fonts.load('400 40px Jua',txt),document.fonts.load('400 16px Jua','0123456789 ×·:/!?…')]).then(go,go);}catch(e){go();}
setTimeout(go,7000);
