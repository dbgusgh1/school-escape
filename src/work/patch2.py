import re
p='/home/claude/game/index.html'
h=open(p,encoding='utf-8').read()
def rep(a,b):
    global h
    assert h.count(a)==1,a[:40]
    h=h.replace(a,b)
rep('<span style="width:10px"></span><button id="m0">그림 캐릭터</button><button id="m1" class="on">3D 캐릭터</button>','')
i=h.index('<div class="bar bot">');j=h.index('</div>',i)+6
h=h[:i]+'''<div class="bar bot" style="flex-direction:column;align-items:center;gap:6px">
<span class="note">시안 · 바닥을 누르면 내 캐릭터가 그쪽으로 뛰어갑니다</span>
<div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center"><button id="k0" class="on">토끼</button><button id="k1">고양이</button><button id="k2">곰</button><button id="k3">여우</button><button id="k4">병아리</button></div>
<div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center"><button id="h0" class="on">보라 망토</button><button id="h1">파랑 망토</button><button id="h2">초록 망토</button><button id="h3">빨강 망토</button></div>
</div>'''+h[j:]
rep('종이 인형 같은 그림 캐릭터와 코드로 빚은 3D 캐릭터를 버튼으로 바꿔 비교한다.','토끼, 고양이, 곰, 여우, 병아리 다섯 캐릭터와 망토 색을 골라 본다.')
i=h.index('function bunny(color){');j=h.index('var use3d=true;')
h=h[:i]+r'''var earGeo=new THREE.ConeGeometry(0.16,0.3,18),beakGeo=new THREE.ConeGeometry(0.07,0.12,14);
var FUR=['#fbf1e4','#f8cf9a','#cfa074','#f4a259','#ffe37d'],KCOL=['p','b','g','r'];
function bunny(color,kind){var g=new THREE.Group(),hc=HOOD[color],f=FUR[kind],s,e,eyes=[],ears=[];
tadd(g,S,f,0,0.36,0,0.28,0.3,0.26);
tadd(g,S,kind===4?'#f59a3c':f,-0.14,0.07,0.08,0.12,0.07,0.16);tadd(g,S,kind===4?'#f59a3c':f,0.14,0.07,0.08,0.12,0.07,0.16);
if(kind===0)tadd(g,S,f,0,0.24,-0.5,0.12,0.12,0.12);
if(kind===1){e=tadd(g,S,f,0.1,0.42,-0.54,0.06,0.26,0.06);e.rotation.x=-0.5;e.rotation.z=-0.3;}
if(kind===2)tadd(g,S,f,0,0.22,-0.48,0.09,0.09,0.09);
if(kind===3){e=tadd(g,S,f,0,0.36,-0.6,0.14,0.26,0.14);e.rotation.x=-0.8;e=tadd(g,S,'#fff6ea',0,0.5,-0.74,0.09,0.11,0.09);e.rotation.x=-0.8;}
if(kind===4){e=tadd(g,S,f,0,0.26,-0.5,0.06,0.12,0.05);e.rotation.x=-0.9;}
tadd(g,capeGeo,hc,0,0.42,0,0.85,0.85,0.85,false,true);tadd(g,trimGeo,GOLD,0,0.165,0,0.85,0.85,0.85,true,true);
if(kind===4){e=tadd(g,S,f,-0.3,0.4,0.12,0.06,0.13,0.1);e.rotation.z=-0.5;e=tadd(g,S,f,0.3,0.4,0.12,0.06,0.13,0.1);e.rotation.z=0.5;}
else{tadd(g,S,f,-0.26,0.42,0.19,0.085,0.1,0.085);tadd(g,S,f,0.26,0.42,0.19,0.085,0.1,0.085);}
tadd(g,S,GOLD,0,0.63,0.24,0.075,0.085,0.05);tadd(g,S,INK,0,0.64,0.285,0.024,0.03,0.015,true);
e=tadd(g,ubox,'#8a5733',-0.3,0.3,0.22,0.22,0.19,0.12);e.rotation.y=-0.4;e=tadd(g,ubox,GOLD,-0.325,0.3,0.28,0.08,0.08,0.02,true);e.rotation.y=-0.4;
var hd=new THREE.Group();g.add(hd);g.userData.head=hd;
tadd(hd,S,f,0,1.0,0,0.5,0.46,0.46);
var hg=new THREE.Group();hg.position.set(0,1.0,-0.02);hg.rotation.x=-1.05;hg.scale.set(0.585,0.585,0.585);
tadd(hg,capGeo,hc,0,0,0,1,1,1,false,true);e=tadd(hg,ringGeo,GOLD,0,Math.cos(CAPA),0,1,1,1,true);e.rotation.x=Math.PI/2;hd.add(hg);
for(s=-1;s<=1;s+=2){
if(kind===0){e=tadd(hd,S,f,s*0.64,0.84,0.04,0.11,0.3,0.09);e.rotation.z=s*0.4;ears.push([e,s*0.4]);e=tadd(hd,S,'#f6b8b0',s*0.65,0.82,0.11,0.055,0.2,0.03,true);e.rotation.z=s*0.4;ears.push([e,s*0.4]);}
if(kind===1){e=tadd(hd,earGeo,f,s*0.3,1.6,0.0,1,0.9,0.7);e.rotation.z=-s*0.35;ears.push([e,-s*0.35]);e=tadd(hd,earGeo,'#f6b8b0',s*0.3,1.58,0.06,0.55,0.55,0.4,true);e.rotation.z=-s*0.35;ears.push([e,-s*0.35]);}
if(kind===2){e=tadd(hd,S,f,s*0.4,1.5,0.02,0.15,0.15,0.1);ears.push([e,0]);tadd(hd,S,'#f1d2b0',s*0.4,1.5,0.09,0.08,0.08,0.04,true);}
if(kind===3){e=tadd(hd,earGeo,f,s*0.32,1.66,0.0,1.05,1.3,0.7);e.rotation.z=-s*0.3;ears.push([e,-s*0.3]);e=tadd(hd,earGeo,'#fff6ea',s*0.32,1.62,0.07,0.55,0.8,0.4,true);e.rotation.z=-s*0.3;ears.push([e,-s*0.3]);}
eyes.push(tadd(hd,S,INK,s*0.19,0.94,0.41,0.095,0.115,0.04,true));eyes.push(tadd(hd,S,kind===4?'#7a4a2b':'#f0a020',s*0.19,0.925,0.435,0.066,0.08,0.025,true));
eyes.push(tadd(hd,S,'#ffffff',s*0.19-0.03,0.985,0.455,0.03,0.03,0.012,true));eyes.push(tadd(hd,S,'#ffffff',s*0.19+0.03,0.9,0.458,0.014,0.014,0.008,true));
tadd(hd,S,'#f8a9a2',s*0.32,0.83,0.33,0.075,0.05,0.03,true);}
if(kind===4){e=tadd(hd,beakGeo,'#f59a3c',0,0.86,0.47);e.rotation.x=Math.PI/2;e=tadd(hd,S,f,0,1.33,0.44,0.05,0.1,0.04);e.rotation.x=0.5;ears.push([e,0]);}
else{if(kind>=2)tadd(hd,S,kind===3?'#fff6ea':'#f1d2b0',0,0.85,0.42,0.13,0.09,0.06,true);
tadd(hd,S,kind<2?'#f08a8a':INK,0,0.885,kind>=2?0.475:0.452,0.03,0.022,0.018,true);
tadd(hd,S,INK,-0.028,0.835,kind>=2?0.47:0.442,0.022,0.014,0.012,true);tadd(hd,S,INK,0.028,0.835,kind>=2?0.47:0.442,0.022,0.014,0.012,true);}
e=tadd(hd,S,GOLD,0,1.5,0.29,0.1,0.11,0.04);e.rotation.x=-1.0;e=tadd(hd,S,INK,0,1.515,0.325,0.032,0.038,0.02,true);e.rotation.x=-1.0;
tadd(hd,keyGeo,GOLD,0.47,1.34,0.22,1,1,1,true);tadd(hd,ubox,GOLD,0.47,1.2,0.22,0.035,0.16,0.035,true);tadd(hd,ubox,GOLD,0.5,1.14,0.22,0.06,0.03,0.035,true);
eyes.forEach(function(m){m.userData.sy=m.scale.y;});g.userData.eyes=eyes;g.userData.ears=ears;g.userData.bl=Math.random()*4;
return g;}
'''+h[j:]
rep("function makeChar(color,x,z){var o={color:color,","function makeChar(color,x,z,kind){var o={color:color,kind:kind,")
rep("o.model=bunny(color);o.g.add(o.model);","o.model=bunny(color,kind);o.g.add(o.model);")
rep("var player=makeChar('p',0,3);","var player=makeChar('p',0,3,0);")
i=h.index("var npcs=[");j=h.index("var all=")
h=h[:i]+"var npcs=[makeChar('b',-3,1.5,1),makeChar('g',3,2,2),makeChar('r',5,0.5,3),makeChar('b',-5.5,-0.5,4),makeChar('g',-1.5,4,0),makeChar('r',1.8,-4.2,1),makeChar('p',6,3.5,3)];\n"+h[j:]
i=h.index("['front','q','side','back'].forEach");j=h.index("var mode=0;")
h=h[:i]+'''function setOn(pre,n,k){for(var x=0;x<n;x++)document.getElementById(pre+x).className=x===k?'on':'';}
function remake(){player.g.remove(player.model);player.model=bunny(player.color,player.kind);player.g.add(player.model);}
[0,1,2,3,4].forEach(function(k){document.getElementById('k'+k).onclick=function(){player.kind=k;setOn('k',5,k);remake();};});
[0,1,2,3].forEach(function(k){document.getElementById('h'+k).onclick=function(){player.color=KCOL[k];setOn('h',4,k);remake();};});
'''+h[j:]
i=h.index("[0,1].forEach(function(i){document.getElementById('m'+i)");j=h.index("var ray=new THREE.Raycaster()")
h=h[:i]+h[j:]
i=h.index("function step(o,dt,t,speed){");j=h.index("var cp=new THREE.Vector3(0,10,11)")
h=h[:i]+'''function step(o,dt,t,speed){var dx=o.target.x-o.pos.x,dz=o.target.z-o.pos.z,d=Math.sqrt(dx*dx+dz*dz),walking=d>0.08;
if(walking){var st=Math.min(d,speed*dt);o.pos.x+=dx/d*st;o.pos.z+=dz/d*st;o.face+=norm(Math.atan2(dx,dz)-o.face)*Math.min(1,dt*8);}
var hop=walking?Math.abs(Math.sin(t*9+o.ph)):0,idle=walking?0:Math.sin(t*2.4+o.ph)*0.025;
o.g.position.set(o.pos.x,0,o.pos.z);o.m.visible=false;
var md=o.model,u=md.userData,w3=1+hop*0.05-idle;
md.rotation.y=o.face;md.position.y=hop*0.36;md.scale.set(w3,1-hop*0.06+(walking?0.06:0)+idle,w3);
u.head.rotation.z=walking?Math.sin(t*9+o.ph)*0.06:Math.sin(t*1.3+o.ph)*0.07;
u.bl-=dt;var bk=u.bl<0.12?0.12:1;if(u.bl<0)u.bl=2+Math.random()*3;
u.eyes.forEach(function(m){m.scale.y=m.userData.sy*bk;});
var wg=Math.sin(t*(walking?18:3)+o.ph)*(walking?0.16:0.05);u.ears.forEach(function(a){a[0].rotation.z=a[1]+wg*(a[1]<0?-1:1);});
var ss=1-hop*0.3;o.sh.scale.set(ss,ss,ss);return walking;}
'''+h[j:]
open(p,'w',encoding='utf-8').write(h)
open('chk.js','w',encoding='utf-8').write(re.findall(r'<script>(.*?)</script>',h,re.S)[0])
