p='/home/claude/game/index.html'
h=open(p,encoding='utf-8').read()
def rep(a,b):
    global h
    assert h.count(a)==1,a[:40]
    h=h.replace(a,b)
rep('<button id="v2">눈으로 보기</button>','<button id="v2">눈으로 보기</button><span style="width:10px"></span><button id="m0">그림 캐릭터</button><button id="m1" class="on">3D 캐릭터</button>')
rep('3D 과학실 안에서 망토 쓴 토끼 마스코트 그림이 종이 인형처럼 돌아다니는 게임 캐릭터 시안.','3D 과학실 안에서 망토 쓴 토끼 마스코트가 돌아다니는 게임 캐릭터 시안. 종이 인형 같은 그림 캐릭터와 코드로 빚은 3D 캐릭터를 버튼으로 바꿔 비교한다.')
rep("var VIEWS=","""var gd=new Uint8Array([170,170,170,225,225,225,255,255,255]);var gm=new THREE.DataTexture(gd,3,1,THREE.RGBFormat);gm.minFilter=gm.magFilter=THREE.NearestFilter;gm.needsUpdate=true;
function TM(c,ds){return new THREE.MeshToonMaterial({color:c,gradientMap:gm,side:ds?THREE.DoubleSide:THREE.FrontSide});}
var OM=new THREE.MeshBasicMaterial({color:'#4a3327',side:THREE.BackSide}),OT=0.022;
function tadd(g,geo,c,x,y,z,sx,sy,sz,no,ds){var m=new THREE.Mesh(geo,TM(c,ds));m.position.set(x,y,z);sx=sx||1;sy=sy||1;sz=sz||1;m.scale.set(sx,sy,sz);
if(!no){if(!geo.boundingBox)geo.computeBoundingBox();var b=geo.boundingBox,o=new THREE.Mesh(geo,OM);o.scale.set(1+2*OT/((b.max.x-b.min.x)*sx),1+2*OT/((b.max.y-b.min.y)*sy),1+2*OT/((b.max.z-b.min.z)*sz));m.add(o);}
g.add(m);return m;}
var CAPA=Math.PI*0.6,capGeo=new THREE.SphereGeometry(1,32,20,0,Math.PI*2,0,CAPA),ringGeo=new THREE.TorusGeometry(Math.sin(CAPA),0.055,8,36),
capeGeo=new THREE.CylinderGeometry(0.3,0.56,0.6,28,1,true,Math.PI*0.22,Math.PI*1.56),trimGeo=new THREE.CylinderGeometry(0.565,0.585,0.07,28,1,true,Math.PI*0.22,Math.PI*1.56),
tipGeo=new THREE.ConeGeometry(0.11,0.26,16),keyGeo=new THREE.TorusGeometry(0.07,0.024,8,16),ubox=new THREE.BoxGeometry(1,1,1);
var HOOD={p:'#4b3f72',b:'#3f6fb5',g:'#3f9a6c',r:'#c0504a'},GOLD='#e0b040',CREAM='#fbf1e4',INK='#4a2c1a';
function bunny(color){var g=new THREE.Group(),hc=HOOD[color],s,e;
tadd(g,S,CREAM,0,0.42,0,0.34,0.36,0.3);
tadd(g,S,CREAM,-0.16,0.08,0.08,0.13,0.08,0.18);tadd(g,S,CREAM,0.16,0.08,0.08,0.13,0.08,0.18);
tadd(g,S,CREAM,0,0.27,-0.56,0.12,0.12,0.12);
tadd(g,capeGeo,hc,0,0.5,0,1,1,1,false,true);tadd(g,trimGeo,GOLD,0,0.2,0,1,1,1,true,true);
tadd(g,S,CREAM,-0.3,0.5,0.2,0.09,0.11,0.09);tadd(g,S,CREAM,0.3,0.5,0.2,0.09,0.11,0.09);
tadd(g,S,GOLD,0,0.74,0.27,0.08,0.09,0.05);tadd(g,S,INK,0,0.75,0.315,0.025,0.03,0.015,true);
e=tadd(g,ubox,'#7a4a2b',-0.34,0.36,0.24,0.26,0.22,0.13);e.rotation.y=-0.4;e=tadd(g,ubox,GOLD,-0.37,0.36,0.305,0.09,0.09,0.02,true);e.rotation.y=-0.4;
tadd(g,S,CREAM,0,1.0,0,0.4,0.37,0.37);
var hg=new THREE.Group();hg.position.set(0,1.02,-0.02);hg.rotation.x=-1.05;hg.scale.set(0.47,0.47,0.47);
tadd(hg,capGeo,hc,0,0,0,1,1,1,false,true);e=tadd(hg,ringGeo,GOLD,0,Math.cos(CAPA),0,1,1,1,true);e.rotation.x=Math.PI/2;g.add(hg);
for(s=-1;s<=1;s+=2){
e=tadd(g,S,CREAM,s*0.52,0.88,0.04,0.1,0.26,0.08);e.rotation.z=s*0.45;
e=tadd(g,S,'#f3b9b0',s*0.53,0.87,0.1,0.05,0.18,0.03,true);e.rotation.z=s*0.45;
e=tadd(g,tipGeo,hc,s*0.24,1.45,-0.1);e.rotation.z=-s*0.4;
tadd(g,S,INK,s*0.15,1.0,0.33,0.075,0.09,0.04,true);tadd(g,S,'#f0a020',s*0.15,0.985,0.355,0.05,0.06,0.025,true);
tadd(g,S,'#ffffff',s*0.15-0.025,1.035,0.375,0.022,0.022,0.012,true);
tadd(g,S,'#f6a9a0',s*0.27,0.9,0.26,0.06,0.04,0.03,true);}
e=tadd(g,S,GOLD,0,1.37,0.24,0.09,0.1,0.04);e.rotation.x=-0.75;e=tadd(g,S,INK,0,1.385,0.275,0.03,0.035,0.02,true);e.rotation.x=-0.75;
tadd(g,keyGeo,GOLD,0.37,1.3,0.2,1,1,1,true);tadd(g,ubox,GOLD,0.37,1.16,0.2,0.035,0.16,0.035,true);tadd(g,ubox,GOLD,0.4,1.1,0.2,0.06,0.03,0.035,true);
tadd(g,S,INK,0,0.9,0.36,0.03,0.022,0.015,true);
return g;}
var use3d=true;
var VIEWS=""")
rep("scene.add(o.g);return o;}","o.model=bunny(color);o.g.add(o.model);scene.add(o.g);return o;}")
rep("var ss=1-hop*0.3;","o.m.visible=!use3d;o.model.visible=use3d;if(use3d){var q=1.12,w3=q*(1+hop*0.04-idle);o.model.rotation.y=o.face;o.model.position.y=hop*0.38;o.model.scale.set(w3,q*(1-hop*0.05+(walking?0.05:0)+idle),w3);}\nvar ss=1-hop*0.3;")
rep("var ray=new THREE.Raycaster()","[0,1].forEach(function(i){document.getElementById('m'+i).onclick=function(){use3d=i===1;document.getElementById('m0').className=i===0?'on':'';document.getElementById('m1').className=i===1?'on':'';};});\nvar ray=new THREE.Raycaster()")
rep("바닥을 누르면 보라색 망토 캐릭터가 그쪽으로 뛰어갑니다","바닥을 누르면 보라색 망토 캐릭터가 그쪽으로 뛰어갑니다 · 위 버튼으로 그림과 3D를 바꿔 보세요")
open(p,'w',encoding='utf-8').write(h)
import re
open('chk.js','w',encoding='utf-8').write(re.findall(r'<script>(.*?)</script>',h,re.S)[0])
