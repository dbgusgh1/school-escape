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

scene.background=new THREE.Color('#bfe2f7');scene.fog=new THREE.Fog('#d6ecfa',70,330);cam.far=700;cam.updateProjectionMatrix();
var room=new THREE.Group();scene.add(room);
var DS=1.5,RR=3.2,PM=1.15,PE=1.42,C1=0.0935,C2=2.2,C3=2.6,TOL=0.18;
var SEG=[[90,0],[14,.04],[10,0],[26,-.04],[8,0],[26,.04],[12,0],[30,-.036],[10,0],[32,.034],[20,0],[36,-.03],[12,0],[38,.028],[30,0],[44,-.025],[14,0],[48,.023],[16,0],[52,-.021],[40,0],[56,.02],[18,0],[58,-.019],[20,0],[60,.018],[24,0],[62,-.0175],[20,0],[30,.0175],[170,0]];
var TL=0;SEG.forEach(function(q){TL+=q[0];});var FIN=TL-110,N=Math.floor(TL/DS)+1,cx=[],cy=[],cz=[],th=[],kk=[],ust=[],vr=[],kraw=[];
(function(){var i,j,s,a=0,x=0,y=0,z=0;for(i=0;i<N;i++){s=i*DS;var acc=0,k=0;for(j=0;j<SEG.length;j++){if(s<acc+SEG[j][0]){k=SEG[j][1];break;}acc+=SEG[j][0];}kraw.push(k);}
for(i=0;i<N;i++){var m=0,c=0;for(j=-4;j<=4;j++){if(kraw[i+j]!==undefined){m+=kraw[i+j];c++;}}kk.push(m/c);}
for(i=0;i<N;i++){s=i*DS;cx.push(x);cy.push(y);cz.push(z);th.push(a);a+=kk[i]*DS;x+=Math.sin(a)*DS;z-=Math.cos(a)*DS;y-=slopeAt(s)*DS;}
var v=13;for(i=0;i<N;i++){s=i*DS;if(s>58&&s<FIN)v+=(18*slopeAt(s)+0.5-0.0007*v*v)/v*DS;vr.push(v);var q=0.55*C1/C2*kk[i]*v*v;ust.push(-Math.max(-0.8,Math.min(0.8,q)));}})();
function slopeAt(s){return s<70?0.085:s>FIN+15?-0.012:0.055;}
var _v=new THREE.Vector3();
function PT(s,u,out,lift){var f=Math.max(0,Math.min(N-1.001,s/DS)),i=Math.floor(f),t=f-i,a=th[i]+(th[i+1]-th[i])*t,ph=u*PM,r=RR-(lift||0),sx=Math.sin(ph)*r,sy=RR-Math.cos(ph)*r;
out.set(cx[i]+(cx[i+1]-cx[i])*t+Math.cos(a)*sx,cy[i]+(cy[i+1]-cy[i])*t+sy,cz[i]+(cz[i+1]-cz[i])*t+Math.sin(a)*sx);return a;}
function lerpA(arr,s){var f=Math.max(0,Math.min(N-1.001,s/DS)),i=Math.floor(f);return arr[i]+(arr[i+1]-arr[i])*(f-i);}
/* 트랙 */
(function(){var M2=15,pos=[],uv=[],idx=[],i,j;for(i=0;i<N;i++){for(j=0;j<M2;j++){var ph=-PE+2*PE*j/(M2-1);pos.push(cx[i]+Math.cos(th[i])*Math.sin(ph)*RR,cy[i]+RR-Math.cos(ph)*RR,cz[i]+Math.sin(th[i])*Math.sin(ph)*RR);uv.push(j/(M2-1),i*DS/6);}}
for(i=0;i<N-1;i++)for(j=0;j<M2-1;j++){var a=i*M2+j,b=a+M2;idx.push(a,b,a+1,a+1,b,b+1);}
var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
var tx=ctex(128,128,function(c,w,h){c.fillStyle='#cfe8f8';c.fillRect(0,0,w,h);c.fillStyle='#b4d9f2';c.fillRect(0,0,w,12);c.fillStyle='#e6f5ff';c.fillRect(0,64,w,6);speck(c,w,h,160,'rgba(255,255,255,.9)');speck(c,w,h,90,'rgba(120,170,210,.25)');},[1,1]);tx.wrapS=tx.wrapT=THREE.RepeatWrapping;
room.add(new THREE.Mesh(g,new THREE.MeshLambertMaterial({map:tx,side:THREE.DoubleSide})));
/* 가장자리 띠, 파란 길, 눈밭 */
function strip(fa,fb,colf,mat){var p=[],cl=[],ix=[],o1=new THREE.Vector3(),o2=new THREE.Vector3(),c=new THREE.Color();for(var i=0;i<N;i++){fa(i,o1);fb(i,o2);p.push(o1.x,o1.y,o1.z,o2.x,o2.y,o2.z);c.set(colf(i));cl.push(c.r,c.g,c.b,c.r,c.g,c.b);if(i<N-1){var a=i*2;ix.push(a,a+2,a+1,a+1,a+2,a+3);}}
var g2=new THREE.BufferGeometry();g2.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g2.setAttribute('color',new THREE.Float32BufferAttribute(cl,3));g2.setIndex(ix);g2.computeVertexNormals();var m=new THREE.Mesh(g2,mat);room.add(m);return m;}
[-1,1].forEach(function(sd){strip(function(i,o){PT(i*DS,sd*PE/PM,o,0.02);},function(i,o){PT(i*DS,sd*(PE-0.16)/PM,o,0.03);},function(i){return Math.floor(i/5)%2?'#e2574c':'#ffffff';},new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide}));});
strip(function(i,o){PT(i*DS,ust[i]-TOL,o,0.04);},function(i,o){PT(i*DS,ust[i]+TOL,o,0.04);},function(i){return i*DS>FIN?'#ffffff':'#3aa8ff';},new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,transparent:true,opacity:0.42,depthWrite:false}));
strip(function(i,o){o.set(cx[i]-Math.cos(th[i])*46,cy[i]-0.25,cz[i]-Math.sin(th[i])*46);},function(i,o){o.set(cx[i]+Math.cos(th[i])*46,cy[i]-0.25,cz[i]+Math.sin(th[i])*46);},function(i){return '#f7fbff';},new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}));})();
/* 나무 */
(function(){var n=Math.floor(TL/5),tg=new THREE.CylinderGeometry(0.3,0.38,1.6,7),cg=new THREE.ConeGeometry(1.7,4.4,8),sg2=new THREE.ConeGeometry(1.2,2.2,8),a=new THREE.InstancedMesh(tg,M('#7a4a2b'),n),b=new THREE.InstancedMesh(cg,M('#2f8a5f'),n),c=new THREE.InstancedMesh(sg2,M('#ffffff'),n),d=new THREE.Object3D();
for(var i=0;i<n;i++){var s=i*5+Math.random()*4,k=Math.min(N-1,Math.floor(s/DS)),sd=i%2?1:-1,lat=sd*(7.5+Math.random()*Math.random()*34),sc=0.8+Math.random()*0.9,x=cx[k]+Math.cos(th[k])*lat,z=cz[k]+Math.sin(th[k])*lat,y=cy[k]-0.25;
d.scale.set(sc,sc,sc);d.position.set(x,y+0.8*sc,z);d.updateMatrix();a.setMatrixAt(i,d.matrix);d.position.y=y+3.6*sc;d.updateMatrix();b.setMatrixAt(i,d.matrix);d.position.y=y+5.0*sc;d.updateMatrix();c.setMatrixAt(i,d.matrix);}
room.add(a);room.add(b);room.add(c);})();
/* 산과 문 */
[[-260,40,-200,90],[240,30,-420,120],[-300,10,-700,140],[280,-20,-900,110],[0,-40,-1250,170],[-180,60,60,80],[200,70,120,100]].forEach(function(q){var m=new THREE.Mesh(new THREE.ConeGeometry(q[3],q[3]*1.1,7),new THREE.MeshLambertMaterial({color:'#dfeefa',fog:false}));m.position.set(q[0],q[1]-30,q[2]);room.add(m);var c=new THREE.Mesh(new THREE.ConeGeometry(q[3]*0.42,q[3]*0.47,7),new THREE.MeshLambertMaterial({color:'#ffffff',fog:false}));c.position.set(q[0],q[1]-30+q[3]*0.32,q[2]);room.add(c);});
function arch(s,txt,col){var k=Math.floor(s/DS),g=new THREE.Group();g.position.set(cx[k],cy[k],cz[k]);g.rotation.y=-th[k];add(g,box(0.5,6.4,0.5),col,-4.6,3.2,0);add(g,box(0.5,6.4,0.5),col,4.6,3.2,0);add(g,box(9.8,1.5,0.5),col,0,6.2,0);
if(txt){var p=pic(g,9,1.3,ctex(576,84,function(c,w,h){c.fillStyle=col;c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='64px '+FONT;c.textAlign='center';c.textBaseline='middle';c.fillText(txt,w/2,46);}),0,6.2,0.27,0,true);}room.add(g);return g;}
arch(4,'출 발','#3d6ad6');arch(FIN,'도 착','#d0453a');[250,450,650,850].forEach(function(s){arch(s,'','#f2b632');});
(function(){var k=Math.floor(FIN/DS),p=[],c=[],ix=[];for(var j=0;j<10;j++){var o=new THREE.Vector3(),o2=new THREE.Vector3(),o3=new THREE.Vector3(),o4=new THREE.Vector3(),u0=(-1+j*0.2),u1=u0+0.2;PT(FIN,u0,o,0.05);PT(FIN,u1,o2,0.05);PT(FIN+1.6,u0,o3,0.05);PT(FIN+1.6,u1,o4,0.05);var b=p.length/3;p.push(o.x,o.y,o.z,o2.x,o2.y,o2.z,o3.x,o3.y,o3.z,o4.x,o4.y,o4.z);var cl=j%2?0.1:1;for(var q=0;q<4;q++)c.push(cl,cl,cl);ix.push(b,b+2,b+1,b+1,b+2,b+3);}
var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));g.setIndex(ix);room.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide})));})();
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
var HASH=String(location.hash||''),AUTO=HASH.indexOf('auto')>=0,lobbyT=0,joined=[['나',0]],FRIENDS=[['여우',3,1.2],['고양이',1,2.2],['곰',2,3.2]];
function party(){var e=$('party');e.textContent='';joined.forEach(function(q){var d=document.createElement('div'),s=document.createElement('span');d.appendChild(document.createTextNode(q[0]));s.textContent='준비 완료';d.appendChild(s);e.appendChild(d);});
FRIENDS.forEach(function(q){if(q[3])return;var d=document.createElement('div'),s=document.createElement('span');d.className='wait';d.appendChild(document.createTextNode(q[0]));s.textContent='오는 중…';d.appendChild(s);e.appendChild(d);});
$('go').textContent=joined.length>=2?'시작하기 ('+joined.length+'명)':'친구를 기다리는 중…';}
party();
function tech(txt,cls){var e=$('tech');e.textContent=txt;e.className=cls||'';e.style.opacity=1;techT=1.3;}var techT=0;
function sg(v){return v<0?-1:1;}
function mkSled(col,ghost){var g=new THREE.Group();add(g,S,col,0,0.42,0,0.62,0.4,1.95);add(g,S,col,0,0.36,-1.5,0.5,0.3,0.7);add(g,box(0.9,0.3,2.4),'#2f2745',0,0.66,0.25);add(g,box(1.0,0.12,2.6),'#ffd34d',0,0.5,0.2);
[-1,1].forEach(function(s){add(g,box(0.08,0.1,3.4),'#c9d2de',s*0.48,0.05,0);add(g,box(0.06,0.2,0.06),'#c9d2de',s*0.48,0.16,-1);add(g,box(0.06,0.2,0.06),'#c9d2de',s*0.48,0.16,1);});
if(ghost){for(var i=0;i<4;i++){add(g,S,'#ef6a5e',0,0.92,-0.55+i*0.52,0.24,0.24,0.24);}g.traverse(function(m){if(m.material){m.material=m.material.clone();m.material.transparent=true;m.material.opacity=0.55;m.castShadow=false;}});}
scene.add(g);return g;}
var sled=mkSled('#3d7df0'),gsled=mkSled('#d0453a',true),crew=[];
[[0,'나'],[3,''],[1,''],[2,'']].forEach(function(q,i){var o=makeChar('b',0,0,q[0],8);scene.remove(o.g);sled.add(o.g);o.sh.visible=false;o.model.rotation.y=Math.PI;o.g.position.set((i%2?0.95:-0.95),0,1.2+Math.floor(i/2)*1.1);o.bx=o.g.position.x;o.bz=o.g.position.z;crew.push(o);});
var spark=[];for(var si=0;si<14;si++){var sm=new THREE.Mesh(new THREE.SphereGeometry(0.09,6,5),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true}));sm.visible=false;scene.add(sm);spark.push({m:sm,v:new THREE.Vector3(),t:0});}
function burst(p,col,n){for(var i=0,c=0;i<spark.length&&c<n;i++){var q=spark[i];if(q.t>0)continue;q.t=0.5;q.m.visible=true;q.m.position.copy(p);q.m.material.color.set(col);q.v.set((Math.random()-0.5)*5,2+Math.random()*3,(Math.random()-0.5)*5);c++;}}
var me={s:6,u:0,v:0,hitT:0,on:false},gh={s:6,u:0,v:0,hitT:0,on:false,v0:10.6+Math.random()*1.2,ph:Math.random()*6,done:0},state='idle',stT=0,clock=0,myT=0,ghT=0,lastFoot=0,boarded=false,boardK=0,steerIn=0,steer=0,keys={},holdL=false,holdR=false,tiltOn=false,tiltV=0,shake=0,stat={hits:0,on:0,tot:0,vmax:0},autoTap=0,autoB=45+Math.random()*4,autoPh=Math.random()*6;
function stepSled(o,dt,st){var k=lerpA(kk,o.s),us=lerpA(ust,o.s);o.u+=(-C1*k*o.v*o.v-C2*o.u+st*C3)*dt;o.hit=false;if(o.hitT>0)o.hitT-=dt;
if(Math.abs(o.u)>1){o.u=sg(o.u)*0.9;if(o.hitT<=0){o.v*=0.84;o.hitT=0.6;o.hit=true;}}
var dev=Math.abs(o.u-us);o.on=dev<TOL;var acc=18*slopeAt(o.s)+(o.on?0.5:-Math.min(1.5,3*(dev-TOL)))-0.0007*o.v*o.v;if(o.s>FIN)acc=-11;o.v=Math.max(o.s>FIN?0:4,o.v+acc*dt);o.s=Math.min(TL-4,o.s+o.v*dt);}
function aiSteer(o,amp,ph){var k=lerpA(kk,o.s),us=lerpA(ust,o.s),tg=us+amp*(Math.sin(clock*0.9+ph)+0.6*Math.sin(clock*2.3+ph*2)),ff=(C1*k*o.v*o.v+C2*tg)/C3;return Math.max(-1,Math.min(1,ff+5*(tg-o.u)));}
function foot(side){if(state!=='push'||boarded)return;if(side!==lastFoot){lastFoot=side;me.v=Math.min(13.5,me.v+0.62);tone(side>0?330:262,0,0.05,'triangle',0.06);crew.forEach(function(o,i){o.hop=1;});}$('bl').className='btn sbtn'+(side<0?' on':'');$('br').className='btn sbtn'+(side>0?' on':'');}
function board(auto){if(state!=='push'||boarded||me.s<38)return;boarded=true;$('bb').style.display='none';var d=Math.abs(me.s-47);
if(auto){me.v*=0.85;tech('탑승이 늦었다! 속도가 줄었습니다','foe');sfx('ouch');}else if(d<4.5){me.v+=0.8;tech('완벽한 탑승!','best');sfx('catch');}else{tech('탑승!','');sfx('join');}
state='ride';$('bl').textContent='◀';$('br').textContent='▶';$('bl').className=$('br').className='btn sbtn';note('파란 길을 따라가면 빨라집니다. 커브에서는 바깥으로 밀리니 안쪽으로!');setTimeout(function(){note('');},4500);}
function note(s){var e=$('note');e.textContent=s;e.style.display=s?'block':'none';}
function hold(side,on){if(side<0)holdL=on;else holdR=on;if(on&&state==='push')foot(side);if(state==='ride'){$('bl').className='btn sbtn'+(holdL?' on':'');$('br').className='btn sbtn'+(holdR?' on':'');}}
[['bl',-1],['br',1]].forEach(function(q){var b=$(q[0]);b.addEventListener('pointerdown',function(e){e.preventDefault();try{b.setPointerCapture(e.pointerId);}catch(x){}hold(q[1],true);});['pointerup','pointercancel','lostpointercapture'].forEach(function(n){b.addEventListener(n,function(){hold(q[1],false);});});});
$('bb').addEventListener('pointerdown',function(e){e.preventDefault();board(false);});
window.addEventListener('keydown',function(e){if(e.repeat)return;var k=e.key.toLowerCase();if(e.key==='ArrowLeft'||k==='a'||k==='ㅁ')hold(-1,true);if(e.key==='ArrowRight'||k==='d'||k==='ㅇ')hold(1,true);if(e.key===' '||e.key==='ArrowUp'||k==='w'){e.preventDefault();board(false);}});
window.addEventListener('keyup',function(e){var k=e.key.toLowerCase();if(e.key==='ArrowLeft'||k==='a'||k==='ㅁ')hold(-1,false);if(e.key==='ArrowRight'||k==='d'||k==='ㅇ')hold(1,false);});
function onTilt(e){var a=(screen.orientation&&typeof screen.orientation.angle==='number')?screen.orientation.angle:(window.orientation||0),v;if(ROT)v=e.beta;else if(a===90)v=e.beta;else if(a===270||a===-90)v=-e.beta;else v=e.gamma;if(v===null||v===undefined)return;tiltV=Math.max(-1,Math.min(1,v/22));}
$('tilt').onclick=function(){sfx('click');if(tiltOn){tiltOn=false;window.removeEventListener('deviceorientation',onTilt);$('tilt').textContent='기울여 조종';return;}
function on(){tiltOn=true;tiltV=0;window.addEventListener('deviceorientation',onTilt);$('tilt').textContent='기울이기 켬';toast('휴대폰을 좌우로 기울여 조종합니다');}
try{if(window.DeviceOrientationEvent&&typeof DeviceOrientationEvent.requestPermission==='function'){DeviceOrientationEvent.requestPermission().then(function(r){if(r==='granted')on();else toast('기울기 사용이 허용되지 않았어요');}).catch(function(){toast('이 기기에서는 기울이기를 쓸 수 없어요');});}else if(window.DeviceOrientationEvent)on();else toast('이 기기에서는 기울이기를 쓸 수 없어요');}catch(x){toast('이 기기에서는 기울이기를 쓸 수 없어요');}};
$('snd').onclick=function(){muted=!muted;$('snd').textContent=muted?'소리 끔':'소리 켬';sfx('click');};
$('rot').onclick=function(){ROT=!ROT;document.body.className=ROT?'rot':'';fit();cam.far=700;cam.updateProjectionMatrix();sfx('click');};
function big(s){var e=$('big');e.textContent=s;e.style.display=s?'block':'none';}
function fmt(v){return v.toFixed(2)+'초';}
function finish(){state='end';phase='end';$('bl').style.display=$('br').style.display='none';var w=myT<ghT,d=Math.abs(myT-ghT),pct=Math.round(100*stat.on/Math.max(1,stat.tot));
var body='내 기록 '+fmt(myT)+' · 컴퓨터 '+fmt(ghT)+'\n'+(w?d.toFixed(2)+'초 빨랐습니다!':d.toFixed(2)+'초 늦었습니다.')+'\n\n최고 속도 '+Math.round(stat.vmax*3)+' km/h · 파란 길 유지 '+pct+'% · 벽에 부딪힘 '+stat.hits+'번';
if(w){sfx('win');confetti(140);banner('승리!',2000);setTimeout(function(){showCard('win','봅슬레이 승리!',body+'\n방 문이 열렸습니다!',[['다시 하기',function(){location.reload();}],['확인',null,1]],stat.hits===0&&pct>=70?3:stat.hits<=2?2:1);},2000);}
else{sfx('lose');banner('패배…',1800);setTimeout(function(){showCard('lock','봅슬레이 패배',body+'\n다시 도전해서 이기면 방 문이 열립니다.',[['다시 도전',function(){location.reload();},1]]);},1900);}}
$('go').onclick=function(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}
if(joined.length<2){sfx('click');toast('친구가 한 명 이상 와야 시작할 수 있어요');return;}
sfx('join');$('title').style.display='none';$('top').style.display='flex';phase='ready';
showCard('info','봅슬레이','컴퓨터(빨간 썰매)와 같은 트랙에서 동시에 출발합니다.\n\n① 밀기: 왼발·오른발 버튼(← →)을 번갈아 빠르게 눌러 썰매를 밉니다.\n② 탑승: "탑승!" 버튼(스페이스)이 뜨면 눌러 올라탑니다. 때를 잘 맞추면 더 빨라집니다.\n③ 조종: ◀ ▶ 를 눌러 얼음 위 파란 길을 따라갑니다. 길 위에 있으면 빨라지고, 벗어나면 느려지고, 벽에 부딪히면 크게 느려집니다.\n\n먼저 도착하면 승리!',[['출발선으로',function(){phase='play';state='count';stT=0;$('pg').style.display='block';$('bl').style.display=$('br').style.display='block';},1]]);};
window.__dbg=function(){return state+'|'+myT.toFixed(2)+'|'+ghT.toFixed(2)+'|'+Math.round(me.s)+'|'+Math.round(me.v)+'|'+stat.hits+'|'+Math.round(100*stat.on/Math.max(1,stat.tot))+'|'+gh.done;};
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

var t=0,last=performance.now(),cpos=new THREE.Vector3(),clook=new THREE.Vector3(),p1=new THREE.Vector3(),p2=new THREE.Vector3(),mtx=new THREE.Matrix4(),vx=new THREE.Vector3(),vy=new THREE.Vector3(),vz=new THREE.Vector3(),camInit=false,baseFov=50,lastC=-1,gst={on:0,tot:0};
function place(g,o){var a=PT(o.s,o.u,p1,0.02),ph=o.u*PM;vx.set(Math.cos(a)*Math.cos(ph),Math.sin(ph),Math.sin(a)*Math.cos(ph));vy.set(-Math.cos(a)*Math.sin(ph),Math.cos(ph),-Math.sin(a)*Math.sin(ph));vz.set(-Math.sin(a),0,Math.cos(a));mtx.makeBasis(vx,vy,vz);g.quaternion.setFromRotationMatrix(mtx);g.position.copy(p1);}
function sim(dt){stT+=dt;if(techT>0){techT-=dt;if(techT<=0)$('tech').style.opacity=0;}
if(state==='count'){var c=3-Math.floor(stT);if(c!==lastC){lastC=c;if(c>0){big(String(c));tone(440,0,0.12,'square',0.06);}else{big('출발!');tone(880,0,0.3,'square',0.07);state='push';stT=0;setTimeout(function(){big('');},700);note('왼발·오른발을 번갈아 빠르게!');}}return;}
clock+=dt;
/* 컴퓨터 */
if(!gh.done){if(gh.s<47){gh.v=Math.min(gh.v0,gh.v+3.1*dt);gh.s+=gh.v*dt;}else{stepSled(gh,dt,aiSteer(gh,0.255,gh.ph));gst.tot++;if(gh.on)gst.on++;}if(gh.s>=FIN){gh.done=1;ghT=clock-(gh.s-FIN)/Math.max(1,gh.v);}}else stepSled(gh,dt,aiSteer(gh,0,0));
/* 나 */
if(state==='push'){me.v=Math.max(0,me.v-1.2*dt);me.s+=me.v*dt;if(AUTO){autoTap-=dt;if(autoTap<=0){autoTap=0.14;foot(lastFoot>0?-1:1);}if(me.s>autoB)board(false);}
if(me.s>=38&&!boarded){$('bb').style.display='block';note('지금 탑승!');}if(me.s>60)board(true);}
else if(state==='ride'||state==='brake'){var inp=(holdR?1:0)-(holdL?1:0);if(tiltOn&&!inp)inp=tiltV;if(AUTO)inp=aiSteer(me,0.22,autoPh);steer+=(inp-steer)*Math.min(1,dt*7);stepSled(me,dt,steer);
if(state==='ride'){stat.tot++;if(me.on)stat.on++;if(me.v>stat.vmax)stat.vmax=me.v;if(me.hit){stat.hits++;shake=0.7;sfx('hit');tech('벽에 쾅! 속도가 줄었습니다','foe');PT(me.s,me.u,p2,0.3);burst(p2,'#ffd34d',8);}
if(me.s>=FIN){state='brake';myT=clock-(me.s-FIN)/Math.max(1,me.v);banner('도착!',1200);sfx('catch');note('');}}}
if(state==='brake'&&gh.done&&me.v<1&&stT>1){finish();return;}
if(state==='brake'&&!gh.done&&clock-myT>12){gh.done=1;ghT=clock;}
/* 화면 표시 */
$('hu').textContent=fmt(myT||clock);$('ht').textContent=Math.round(me.v*3)+' km/h';var gap=(me.s-gh.s)/Math.max(8,me.v),he=$('he');if(state==='ride'){he.textContent=(gap>=0?'앞섬 ':'뒤짐 ')+Math.abs(gap).toFixed(1)+'초';he.className=gap>=0?'a':'b';}
$('pgm').style.left=Math.min(100,me.s/FIN*100)+'%';$('pgc').style.left=Math.min(100,gh.s/FIN*100)+'%';
$('warn').style.boxShadow='inset 0 0 90px 30px rgba(58,168,255,'+(state==='ride'&&me.on?0.28:0)+')';}
function loop(now){var dt=Math.min(0.05,(now-last)/1000);last=now;t+=dt;
if(toastT>0){toastT-=dt;if(toastT<=0)$('toast').style.opacity=0;}
if(phase==='lobby'){lobbyT+=dt;FRIENDS.forEach(function(q){if(!q[3]&&lobbyT>q[2]){q[3]=true;joined.push([q[0],q[1]]);party();sfx('join');}});if(AUTO&&joined.length>=4&&lobbyT>3.6){$('go').onclick();$('btns').children[0].onclick();}}
if(phase==='play')sim(dt);
place(sled,me);place(gsled,gh);gsled.visible=Math.abs(gh.s-me.s)>3||Math.abs(gh.u-me.u)>0.4;
boardK+=((boarded?1:0)-boardK)*Math.min(1,dt*6);crew.forEach(function(o,i){if(o.hop>0)o.hop-=dt*5;var run=boarded?0:Math.abs(Math.sin(t*(4+me.v)+i*1.6))*0.18*Math.min(1,me.v/3);
o.g.position.set(o.bx*(1-boardK),run+boardK*0.34+Math.sin(boardK*Math.PI)*0.9,o.bz*(1-boardK)+(-0.5+i*0.5)*boardK);var sc=1-boardK*0.42;o.g.scale.set(sc,sc,sc);o.model.rotation.x=boarded?0:0.25;});
spark.forEach(function(q){if(q.t>0){q.t-=dt;q.v.y-=9*dt;q.m.position.addScaledVector(q.v,dt);q.m.material.opacity=Math.max(0,q.t*2);if(q.t<=0)q.m.visible=false;}});
if(state==='ride'&&me.on&&Math.random()<dt*14){PT(me.s-1.6,me.u,p2,0.1);burst(p2,'#bfe6ff',1);}
/* 카메라 */
var tall=VW()<VH(),back=state==='count'||state==='idle'?13:state==='push'?10.5:7,hi=(tall?3.6:2.7)+(boarded?0:1.6);var a=PT(me.s-back,me.u*0.55,p2,0);p2.y+=hi+RR*0.0;PT(me.s+12,me.u*0.35,p1,0);p1.y+=0.9;
if(!camInit){cpos.copy(p2);clook.copy(p1);camInit=true;}cpos.lerp(p2,Math.min(1,dt*7));clook.lerp(p1,Math.min(1,dt*8));shake=Math.max(0,shake-dt*2);var sh=shake+(state==='ride'?Math.max(0,me.v-26)*0.004:0);
cam.position.set(cpos.x+(Math.random()-0.5)*sh,cpos.y+(Math.random()-0.5)*sh,cpos.z+(Math.random()-0.5)*sh);cam.up.set(-Math.cos(a)*Math.sin(me.u*PM)*0.35,1,-Math.sin(a)*Math.sin(me.u*PM)*0.35).normalize();cam.lookAt(clook);
var bf=(tall?68:50)+Math.min(16,Math.max(0,me.v-12)*0.5);if(Math.abs(cam.fov-bf)>0.05){cam.fov+=(bf-cam.fov)*Math.min(1,dt*4);cam.updateProjectionMatrix();}
if(!window.__nr)renderer.render(scene,cam);requestAnimationFrame(loop);}
requestAnimationFrame(loop);
}
var booted=false;function showErr(m){var d=document.getElementById('errbox');if(!d){d=document.createElement('div');d.id='errbox';d.style.cssText='position:fixed;left:8px;right:8px;bottom:8px;z-index:99;background:#fff;border:3px solid #c0392b;border-radius:12px;padding:8px 12px;font-size:14px;color:#c0392b';document.body.appendChild(d);}d.textContent=m;document.body.style.visibility='visible';}
window.addEventListener('error',function(e){showErr('문제가 생겼습니다: '+(e.message||'알 수 없는 오류')+' (줄 '+(e.lineno||'?')+') — 이 문구를 그대로 알려 주세요.');});
function go(){if(booted)return;if(typeof THREE==='undefined'){if(!go.tried){go.tried=1;var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js';s.onload=go;s.onerror=function(){showErr('3D 부품을 불러오지 못했습니다. 인터넷 연결을 확인하고 새로 고침해 주세요.');};document.head.appendChild(s);}return;}booted=true;document.body.style.visibility='visible';boot();}
try{var txt0=document.documentElement.textContent;Promise.all([document.fonts.load('400 40px Jua',txt0),document.fonts.load('400 16px Jua','0123456789 ×·:/!?…◀▶①②③')]).then(go,go);}catch(e){go();}
setTimeout(go,7000);
