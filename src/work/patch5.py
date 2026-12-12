import re
p='/home/claude/game/index.html'
h=open(p,encoding='utf-8').read()
def rep(a,b):
    global h
    assert h.count(a)==1,a[:50]
    h=h.replace(a,b)
rep("tadd(g,S,shoe,-0.14,0.07,0.08,0.12,0.07,0.16);tadd(g,S,shoe,0.14,0.07,0.08,0.12,0.07,0.16);",
    "var feet=[tadd(g,S,shoe,-0.14,0.07,0.08,0.12,0.07,0.16),tadd(g,S,shoe,0.14,0.07,0.08,0.12,0.07,0.16)],arms=[[],[]];")
rep("e=tadd(g,S,f,-0.3,0.4,0.12,0.06,0.13,0.1);e.rotation.z=-0.5;e=tadd(g,S,f,0.3,0.4,0.12,0.06,0.13,0.1);e.rotation.z=0.5;}",
    "e=tadd(g,S,f,-0.3,0.4,0.12,0.06,0.13,0.1);e.rotation.z=-0.5;arms[0].push(e);e=tadd(g,S,f,0.3,0.4,0.12,0.06,0.13,0.1);e.rotation.z=0.5;arms[1].push(e);}")
rep("else{tadd(g,S,slc,-0.27,0.44,0.17,0.09,0.105,0.09);tadd(g,S,slc,0.27,0.44,0.17,0.09,0.105,0.09);",
    "else{arms[0].push(tadd(g,S,slc,-0.27,0.44,0.17,0.09,0.105,0.09));arms[1].push(tadd(g,S,slc,0.27,0.44,0.17,0.09,0.105,0.09));")
rep("if(SLV[outfit]){tadd(g,S,f,-0.29,0.38,0.23,0.055,0.055,0.055);tadd(g,S,f,0.29,0.38,0.23,0.055,0.055,0.055);}}",
    "if(SLV[outfit]){arms[0].push(tadd(g,S,f,-0.29,0.38,0.23,0.055,0.055,0.055));arms[1].push(tadd(g,S,f,0.29,0.38,0.23,0.055,0.055,0.055));}}")
rep("g.userData.eyes=eyes;g.userData.ears=ears;",
    "feet.forEach(function(m){m.userData.b=m.position.clone();});arms.forEach(function(a){a.forEach(function(m){m.userData.b=m.position.clone();});});g.userData.feet=feet;g.userData.arms=arms;g.userData.eyes=eyes;g.userData.ears=ears;")
i=h.index("function step(o,dt,t,speed){");j=h.index("var cp=new THREE.Vector3(0,10,11)")
h=h[:i]+'''function step(o,dt,t,speed){var dx=o.target.x-o.pos.x,dz=o.target.z-o.pos.z,d=Math.sqrt(dx*dx+dz*dz),walking=d>0.08;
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
'''+h[j:]
rep("step(o,dt,t,2.2)","step(o,dt,t,1.5)");rep("step(player,dt,t,3.6)","step(player,dt,t,2.4)")
rep("그쪽으로 뛰어갑니다","그쪽으로 걸어갑니다")
open(p,'w',encoding='utf-8').write(h)
open('chk.js','w',encoding='utf-8').write(re.findall(r'<script>(.*?)</script>',h,re.S)[0])
