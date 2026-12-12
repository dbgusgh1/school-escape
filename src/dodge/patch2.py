s=open('build.py',encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
def cut(a,b,new):
    global s
    i=s.index(a);j=s.index(b,i);s=s[:i]+new+s[j:]
cut("var CW=8.6,CD=14.6;","tbox(room,44,8,0.6",r'''var CW=5.6,CD=11,OW=8.8,OD=14.4;
var out=new THREE.Mesh(new THREE.PlaneGeometry(80,80),new THREE.MeshLambertMaterial({color:'#4f8f88'}));out.rotation.x=-Math.PI/2;out.position.y=-0.02;room.add(out);
var court=new THREE.Mesh(new THREE.PlaneGeometry(OW*2,OD*2),TXM(woodT));court.rotation.x=-Math.PI/2;room.add(court);
function tint(w,d,x,z,c,o){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,0.004,z);room.add(m);}
[[-1,'#ef6a5e','#4c8fe6'],[1,'#4c8fe6','#ef6a5e']].forEach(function(q){var sg=q[0];tint(CW*2,CD,0,sg*CD/2,q[1],0.2);tint(OW*2,OD-CD,0,sg*(CD+OD)/2,q[2],0.16);tint(OW-CW,CD,-(CW+OW)/2,sg*CD/2,q[2],0.16);tint(OW-CW,CD,(CW+OW)/2,sg*CD/2,q[2],0.16);});
function line(w,d,x,z){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({color:'#ffffff'}));m.rotation.x=-Math.PI/2;m.position.set(x,0.008,z);room.add(m);}
line(CW*2+0.2,0.2,0,-CD);line(CW*2+0.2,0.2,0,CD);line(0.2,CD*2,-CW,0);line(0.2,CD*2,CW,0);line(OW*2,0.26,0,0);
line(OW*2+0.12,0.12,0,-OD);line(OW*2+0.12,0.12,0,OD);line(0.12,OD*2,-OW,0);line(0.12,OD*2,OW,0);
function flabel(text,x,z,col){var m=new THREE.Mesh(new THREE.PlaneGeometry(4.2,1.05),new THREE.MeshBasicMaterial({map:ctex(512,128,function(g,w,h){g.clearRect(0,0,w,h);g.fillStyle=col;g.font='84px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText(text,w/2,70);}),transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,0.01,z);room.add(m);}
flabel('우리 내야',0,CD-1.2,'rgba(30,70,150,.7)');flabel('상대 내야',0,-CD+1.2,'rgba(150,40,30,.7)');flabel('우리 외야',0,-(CD+OD)/2,'rgba(30,70,150,.75)');flabel('상대 외야',0,(CD+OD)/2,'rgba(150,40,30,.75)');
''')
rep("add(room,box(30,0.7,1.2),k%2?'#6c5a9a':'#55477f',0,0.35+k*0.7,-17-k*1.2)","add(room,box(30,0.7,1.2),k%2?'#6c5a9a':'#55477f',0,0.35+k*0.7,-17.6-k*1.2)")
rep("cx,1.15+rw*0.7,-17-rw*1.2,0.34","cx,1.15+rw*0.7,-17.6-rw*1.2,0.34");rep("cx,1.72+rw*0.7,-17-rw*1.2,0.3","cx,1.72+rw*0.7,-17.6-rw*1.2,0.3")
rep("ball:null,wt:Math.random()*2,holdT:0,seek:null,dg:{},dz:0,dT:0,full:full,name:''};","ball:null,wt:Math.random()*2,holdT:0,seek:null,dg:{},out:false,transit:false,full:full,name:''};")
cut("function setup(){","function alive(t)",r'''function outSpot(team){var sg=team?1:-1,r=Math.random();if(r<0.5)return [(Math.random()*2-1)*(OW-0.8),sg*(CD+1+Math.random()*(OD-CD-1.6))];return [(r<0.75?-1:1)*(CW+0.9+Math.random()*(OW-CW-1.5)),sg*(1.5+Math.random()*(CD-2))];}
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
''')
rep("function alive(t){return PL.filter(function(p){return p.alive&&p.team===t;});}","function alive(t){return PL.filter(function(p){return p.team===t&&!p.out;});}\nfunction zone(x,z){var half=z>0?0:1,inf=Math.abs(x)<CW&&Math.abs(z)<CD;return inf?{team:half,out:false}:{team:1-half,out:true};}")
rep("$('hh').textContent=human.alive?'목숨 '+hearts:'아웃';","$('hh').textContent=human.out?'나: 외야':'나: 내야';")
rep('<span id="hh">목숨 3</span>','<span id="hh">나: 내야</span>')
rep("b.holder=null;p.ball=null;b.pos.set(sx,1.15,sz+(p.team?0.5:-0.5));","b.holder=null;p.ball=null;b.pos.set(sx+dx/d*0.55,1.15,sz+dz/d*0.55);")
cut("function outP(p){","function endGame(",r'''function outP(p){if(p.ball){p.ball.holder=null;p.ball.live=false;p.ball.vel.set(0,2,0);p.ball=null;}p.out=true;p.transit=true;var sp=outSpot(p.team);p.o.target.set(sp[0],0,sp[1]);p.seek=null;sfx('out');
if(p.human){toast('아웃! 상대 코트 바깥(외야)으로 가서 계속 공격하세요');}else if(p.name)toast(p.name+' 아웃! 외야로 갑니다');hud();}
function hitP(p,b){if(p.human&&catchT>0&&!p.ball){b.live=false;b.holder=p;p.ball=b;sfx('catch');toast('잡았다!');catchT=0;return;}
if(!p.human&&!p.ball&&Math.random()<0.07){b.live=false;b.holder=p;p.ball=b;p.holdT=0.8+Math.random();sfx('catch');return;}
sfx(p.human?'ouch':'hit');b.live=false;b.vel.set(-b.vel.x*0.3,3,-b.vel.z*0.3);outP(p);}
''')
rep("endGame(false,'우리 팀이 모두 아웃됐습니다.')","endGame(false,'우리 팀 내야가 모두 아웃됐습니다.')")
rep("'\\n우리 팀 '+a+'명 · 상대 팀 '+e+'명 남음\\n\\n방 문이 열렸습니다.","'\\n우리 내야 '+a+'명 · 상대 내야 '+e+'명 남음\\n\\n방 문이 열렸습니다.")
rep("'\\n우리 팀 '+a+'명 · 상대 팀 '+e+'명 남음\\n\\n문은 아직","'\\n우리 내야 '+a+'명 · 상대 내야 '+e+'명 남음\\n\\n문은 아직")
rep("a>=7?3:a>=4?2:1","a>=6?3:a>=3?2:1")
rep("throwTo(human,tx,Math.min(-0.5,tz),17);}","throwTo(human,tx,Math.min(-0.5,tz),16);}")
rep("if(phase!=='play'||!human.alive||!human.ball)return;","if(phase!=='play'||!human.ball)return;")
cut("function clampP(p){","'''\nLOOP=",r'''function clampP(p){var o=p.o,sg=p.team?-1:1;if(p.transit)return;
[o.pos,o.target].forEach(function(v){if(!p.out){v.x=Math.max(-CW+0.5,Math.min(CW-0.5,v.x));var a=Math.max(0.8,Math.min(CD-0.5,v.z*sg));v.z=a*sg;}
else{var es=-sg;v.x=Math.max(-OW+0.5,Math.min(OW-0.5,v.x));var q=Math.max(0.9,Math.min(OD-0.5,v.z*es));
if(Math.abs(v.x)<CW+0.7&&q<CD+0.7){var dxo=CW+0.7-Math.abs(v.x),dzo=CD+0.7-q;if(dxo<dzo)v.x=(v.x>=0?1:-1)*(CW+0.7);else q=CD+0.7;}v.z=q*es;}});}
''')
cut("BALLS.forEach(function(b){if(b.holder||b.live)return;var side=b.pos.z>0?0:1,best=null,bd=99;","var danger=0;","BALLS.forEach(function(b){if(b.holder||b.live)return;var zn=zone(b.pos.x,b.pos.z),best=null,bd=99;PL.forEach(function(p){if(p.team!==zn.team||p.out!==zn.out||p.transit||p.human||p.ball||p.seek)return;var d=Math.hypot(p.o.pos.x-b.pos.x,p.o.pos.z-b.pos.z);if(d<bd){bd=d;best=p;}});if(best){best.seek=b;b.want=best;}});\n")
cut("PL.forEach(function(p){var o=p.o;if(!p.alive){","var sp=3.3;","PL.forEach(function(p){var o=p.o;if(p.transit){step(o,dt,t,7);if(Math.abs(o.pos.x-o.target.x)+Math.abs(o.pos.z-o.target.z)<0.3)p.transit=false;return;}\n")
rep("sp=6.4;o.g.visible=invT<=0||Math.floor(t*12)%2===0;}","sp=6.4;}")
rep("else if(p.ball){","else{if(p.ball){") if False else None
rep("if(p.ball){p.holdT-=dt;o.target.set(o.pos.x+Math.sin(t*1.3+o.ph)*0.5,0,p.team?-2.6:2.6);sp=2.6;if(p.holdT<=0)aiThrow(p);}","if(p.ball){p.holdT-=dt;if(!p.out)o.target.set(o.pos.x+Math.sin(t*1.3+o.ph)*0.5,0,p.team?-2.6:2.6);sp=2.6;if(p.holdT<=0)aiThrow(p);}")
rep("else{p.wt-=dt;if(p.wt<=0){p.wt=1.2+Math.random()*2.2;o.target.set((Math.random()*2-1)*(CW-1),0,(p.team?-1:1)*(1.6+Math.random()*(CD-2.6)));}}","else{p.wt-=dt;if(p.wt<=0){p.wt=1.2+Math.random()*2.2;if(p.out){var os=outSpot(p.team);o.target.set(os[0],0,os[1]);}else o.target.set((Math.random()*2-1)*(CW-1),0,(p.team?-1:1)*(1.6+Math.random()*(CD-2.6)));}}")
rep("BALLS.forEach(function(b){if(!b.live||b.team===p.team)return;var rx=o.pos.x-b.pos.x","if(!p.out)BALLS.forEach(function(b){if(!b.live||b.team===p.team)return;var rx=o.pos.x-b.pos.x")
rep("clampP(p);step(o,dt,t,sp);clampP(p);o.model.rotation.y=p.team?0:Math.PI;p.seek=null;});","clampP(p);step(o,dt,t,sp);clampP(p);o.model.rotation.y=p.out?Math.atan2(-o.pos.x,(p.team?CD/2:-CD/2)-o.pos.z):(p.team?0:Math.PI);p.seek=null;});")
rep("if(b.holder){var h=b.holder;if(!h.alive){b.holder=null;}else{b.pos.set(h.o.pos.x+(h.team?-0.36:0.36),1.0,h.o.pos.z+(h.team?0.25:-0.25));b.vel.set(0,0,0);}}","if(b.holder){var h=b.holder;b.pos.set(h.o.pos.x+0.36,1.0,h.o.pos.z);b.vel.set(0,0,0);}")
rep("if(Math.abs(b.pos.x)>CW+2.5){b.pos.x=(CW+2.5)*(b.pos.x>0?1:-1);b.vel.x*=-0.5;b.live=false;}","if(Math.abs(b.pos.x)>OW+0.6){b.pos.x=(OW+0.6)*(b.pos.x>0?1:-1);b.vel.x*=-0.5;b.live=false;}")
rep("if(Math.abs(b.pos.z)>CD+2){b.pos.z=(CD+2)*(b.pos.z>0?1:-1);b.vel.z*=-0.5;b.live=false;}","if(Math.abs(b.pos.z)>OD+0.6){b.pos.z=(OD+0.6)*(b.pos.z>0?1:-1);b.vel.z*=-0.5;b.live=false;}")
rep("if(Math.abs(b.pos.x)>CW-0.7)b.vel.x-=(b.pos.x>0?1:-1)*6*dt;if(Math.abs(b.pos.z)>CD-0.8)b.vel.z-=(b.pos.z>0?1:-1)*6*dt;","if(Math.abs(b.pos.x)>OW-0.6)b.vel.x-=(b.pos.x>0?1:-1)*6*dt;if(Math.abs(b.pos.z)>OD-0.6)b.vel.z-=(b.pos.z>0?1:-1)*6*dt;")
rep("PL.forEach(function(p){if(b.holder||!p.alive||p.ball)return;if((b.pos.z>0?0:1)!==p.team)return;if(Math.hypot(","var zn=zone(b.pos.x,b.pos.z);PL.forEach(function(p){if(b.holder||p.transit||p.ball)return;if(zn.team!==p.team||zn.out!==p.out)return;if(Math.hypot(")
rep("PL.forEach(function(p){if(!b.live||!p.alive||p.team===b.team)return;if(Math.hypot(","PL.forEach(function(p){if(!b.live||p.out||p.team===b.team)return;if(Math.hypot(")
rep("if(b.live&&b.team===1&&human.alive){","if(b.live&&b.team===1&&!human.out){")
rep("PL.forEach(function(p){p.dg[b.id]=undefined;});","")
rep("b.live=true;b.team=p.team;b.idle=0;sfx('throw');p.o.amp=1;}","b.live=true;b.team=p.team;b.idle=0;PL.forEach(function(q){q.dg[b.id]=undefined;});sfx('throw');p.o.amp=1;}")
rep("PL.forEach(function(p){if(p.alive){p.o.target.copy(p.o.pos);step(p.o,dt,t,0);p.o.model.rotation.y=p.team?0:Math.PI;if(phase==='end'&&((alive(1).length===0)===(p.team===0)||alive(0).length>alive(1).length===(p.team===0)))p.o.g.position.y=Math.abs(Math.sin(t*6+p.o.ph))*0.5;}});","PL.forEach(function(p){p.o.target.copy(p.o.pos);step(p.o,dt,t,0);if(!p.out)p.o.model.rotation.y=p.team?0:Math.PI;if(phase==='end'&&(alive(0).length>alive(1).length)===(p.team===0))p.o.g.position.y=Math.abs(Math.sin(t*6+p.o.ph))*0.5;});")
rep("상대 팀을 맞혀 아웃시킨다.","상대 팀을 맞혀 아웃시킨다. 아웃된 선수는 상대 코트 바깥 외야로 가서 계속 공격한다.")
open('build.py','w',encoding='utf-8').write(s)
