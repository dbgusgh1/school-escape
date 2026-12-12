src=open('build.py',encoding='utf-8').read()
def rep(a,b,n=1):
    global src
    assert src.count(a)==n,(src.count(a),a[:70])
    src=src.replace(a,b)
# --- map scale, walls, ceiling
rep("var CS=5,cells={},clist=[];","var CS=8,HC=CS/2,WH=3.2,cells={},clist=[];")
rep("b*CS-2.5+o","b*CS-HC+o");rep("b*CS+2.5-o","b*CS+HC-o");rep("a*CS+2.5-o","a*CS+HC-o");rep("a*CS-2.5+o","a*CS-HC+o")
rep("new THREE.PlaneGeometry(140,110)","new THREE.PlaneGeometry(260,210)")
rep("g.strokeRect(129,129,126,126);},[2,2]);","g.strokeRect(129,129,126,126);},[3,3]);")
rep("var fm=TXM(corrT),wm=TXM(wallT(1.3)),fg=box(CS,0.3,CS),wgx=box(CS+0.3,2.4,0.3),wgz=box(0.3,2.4,CS+0.3),",
    "var cg=new THREE.PlaneGeometry(CS,CS),cmat=new THREE.MeshLambertMaterial({color:'#efe9f5'}),lg=new THREE.PlaneGeometry(1.2,3.4),lmat=new THREE.MeshBasicMaterial({color:'#fff6d8'});\nvar fm=TXM(corrT),wm=TXM(wallT(2)),fg=box(CS,0.3,CS),wgx=box(CS+0.3,WH,0.3),wgz=box(0.3,WH,CS+0.3),")
rep("m.position.set(c[0]*CS,-0.15,c[1]*CS);m.receiveShadow=true;room.add(m);",
    "m.position.set(c[0]*CS,-0.15,c[1]*CS);m.receiveShadow=true;room.add(m);\nvar cm=new THREE.Mesh(cg,cmat);cm.rotation.x=Math.PI/2;cm.position.set(c[0]*CS,WH,c[1]*CS);room.add(cm);var lm=new THREE.Mesh(lg,lmat);lm.rotation.x=Math.PI/2;lm.rotation.z=(c[1]===-6||c[1]===6||(c[1]===0&&c[0]>0))?Math.PI/2:0;lm.position.set(c[0]*CS,WH-0.02,c[1]*CS);room.add(lm);")
rep("w.position.set(p.x,1.2,p.z);","w.position.set(p.x,WH/2,p.z);")
rep("cp2.position.set(p.x,2.48,p.z);","cp2.position.set(p.x,WH-0.08,p.z);")
rep("wallPic(4.2,1.9,lockT,w[0],w[1],w[2],1.0);else if(hsh===4||hsh===7)wallPic(2.6,1.5,winT,w[0],w[1],w[2],1.45,true);","wallPic(5.6,2.0,lockT,w[0],w[1],w[2],1.02);else if(hsh===4||hsh===7)wallPic(3.2,1.8,winT,w[0],w[1],w[2],1.75,true);")
rep("new THREE.PlaneGeometry(3.4,3.4),numMat","new THREE.PlaneGeometry(5,5),numMat")
rep("sc.left=-24;sc.right=24;sc.top=24;sc.bottom=-24;sc.near=1;sc.far=70","sc.left=-30;sc.right=30;sc.top=30;sc.bottom=-30;sc.near=1;sc.far=80")
# --- game
rep("var player=makeChar('b',10,-30,0,0),buddy=makeChar('b',8.6,-30,3,10);","var player=makeChar('b',16,-48,0,0),buddy=makeChar('b',14,-48,3,10),yaw=Math.PI/2,NEED=3;")
rep("for(var zi=0;zi<8;zi++)","for(var zi=0;zi<6;zi++)")
rep("(dist[ck(c[0],c[1])]||0)>=7","(dist[ck(c[0],c[1])]||0)>=4")
rep("버튼을 빠르게 눌러서 운동 60회를 채우면 나갈 수 있습니다.'","버튼을 눌러서 운동 '+NEED+'회를 채우면 나갈 수 있습니다.'")
rep("$('jn').textContent='0 / 60';","$('jn').textContent='0 / '+NEED;")
rep("Math.min(100,reps/60*100)","Math.min(100,reps/NEED*100)")
rep("$('jn').textContent=reps+' / 60';","$('jn').textContent=reps+' / '+NEED;")
rep("if(reps>=60){","if(reps>=NEED){")
rep('<div id="jn">0 / 60</div>','<div id="jn">0 / 3</div>')
rep("· 화면을 누른 채 끌면 그 방향으로 걷습니다. (키보드는 방향키)","· 내 눈으로 보는 화면입니다. 화면을 누른 채 위로 끌면 앞으로 걷고, 좌우로 끌면 몸을 돌립니다. (키보드는 방향키)\\n· 좀비는 뒤에서도 옵니다. 오른쪽 위 지도의 빨간 점과 화면 가장자리의 붉은 빛을 보세요.")
rep("$('note').textContent='화면을 누른 채 끌어서 움직이세요';","$('note').textContent='위로 끌면 앞으로, 좌우로 끌면 방향을 돕니다';window.FP=true;fit();")
rep("g.fillStyle='#fff';g.beginPath();g.arc(ox+player.pos.x/CS*s,oz+player.pos.z/CS*s,5,0,7);g.fill();g.strokeStyle='#2f2745';g.lineWidth=3;g.stroke();}",
    "zombies.forEach(function(z){if(z.pos.distanceTo(player.pos)<CS*4){g.fillStyle='#e03a2e';g.beginPath();g.arc(ox+z.pos.x/CS*s,oz+z.pos.z/CS*s,4.5,0,7);g.fill();}});\nvar px=ox+player.pos.x/CS*s,pz=oz+player.pos.z/CS*s;g.strokeStyle='#ffffff';g.lineWidth=4;g.beginPath();g.moveTo(px,pz);g.lineTo(px+Math.sin(yaw)*16,pz+Math.cos(yaw)*16);g.stroke();\ng.fillStyle='#fff';g.beginPath();g.arc(px,pz,5.5,0,7);g.fill();g.strokeStyle='#2f2745';g.lineWidth=3;g.stroke();}")
# --- loop
i=src.index("var dx=jx,dz=jz;");j=src.index("if(!trail.length")
src=src[:i]+"""var tr=jx,fw=-jz;if(keysDown.ArrowLeft||keysDown.a)tr=-1;if(keysDown.ArrowRight||keysDown.d)tr=1;if(keysDown.ArrowUp||keysDown.w)fw=1;if(keysDown.ArrowDown||keysDown.s)fw=-1;
if(Math.abs(tr)>0.22)yaw-=tr*2.3*dt;
var fxv=Math.sin(yaw),fzv=Math.cos(yaw);
if(Math.abs(fw)>0.2){var sp=fw>0?1.1:-0.8,nx=p.x+fxv*sp,nz=p.z+fzv*sp;if(walk(nx,nz))player.target.set(nx,0,nz);else if(walk(nx,p.z))player.target.set(nx,0,p.z);else if(walk(p.x,nz))player.target.set(p.x,0,nz);else player.target.copy(p);}else player.target.copy(p);
step(player,dt,t,fw>0?7.6:4.6);
"""+src[j:]
rep("step(buddy,dt,t,6.4);","step(buddy,dt,t,7.8);")
rep("chase=dz0!==undefined&&dz0<=8&&safeT<=0;","chase=dz0!==undefined&&dz0<=5&&safeT<=0;")
rep("z.target.set(best[0]*CS+Math.sin(i*2.3)*1.1,0,best[1]*CS+Math.cos(i*1.7)*1.1);","z.target.set(best[0]*CS+Math.sin(i*2.3)*2.4,0,best[1]*CS+Math.cos(i*1.7)*2.4);")
rep("z.target.set(c2[0]*CS+Math.sin(i*2.3)*1.1,0,c2[1]*CS+Math.cos(i*1.7)*1.1);","z.target.set(c2[0]*CS+Math.sin(i*2.3)*2.4,0,c2[1]*CS+Math.cos(i*1.7)*2.4);")
rep("step(z,dt,t,chase?4.4:2.2);","step(z,dt,t,chase?4.1:2.0);")
rep("if(dd<1.15&&safeT<=0&&!jailed)goJail();","if(dd<1.0&&safeT<=0&&!jailed)goJail();")
rep("if(nearest<14&&beatT<=0){sfx('beat');beatT=nearest<7?0.38:0.7;}","if(nearest<24&&beatT<=0){sfx('beat');beatT=nearest<11?0.38:0.7;}")
rep("(nearest<12?Math.min(0.55,(12-nearest)/12*0.6).toFixed(2):0)","(nearest<20?Math.min(0.55,(20-nearest)/20*0.6).toFixed(2):0)")
rep("player.g.visible=safeT<=0||Math.floor(t*10)%2===0;","player.g.visible=false;")
rep("near=null;var nd=3.2;","near=null;var nd=4.4;")
rep("else{tp.set(p.x,tall?24:19,p.z+(tall?13:11.5));tl.set(p.x,0.6,p.z-0.8);}\nvar k=Math.min(1,dt*(phase==='title'?2:6));cp.lerp(tp,k);cl.lerp(tl,k);",
    "else{tp.set(p.x,1.55+Math.abs(Math.sin(player.wp||0))*0.05*(player.amp||0),p.z);tl.set(p.x+Math.sin(yaw)*10,1.3,p.z+Math.cos(yaw)*10);}\nif(phase==='title'){var k=Math.min(1,dt*2);cp.lerp(tp,k);cl.lerp(tl,k);}else{cp.copy(tp);cl.copy(tl);}")
rep("tp.set(Math.sin(t*0.12)*30,tall?62:44,(tall?62:48)+Math.cos(t*0.12)*6);","tp.set(Math.sin(t*0.12)*45,tall?100:72,(tall?100:78)+Math.cos(t*0.12)*8);")
rep('''A2=A.replace('(function(){','function boot(){',1)''','''A2=A.replace('(function(){','function boot(){',1).replace("cam.fov=w<h?68:50","cam.fov=window.FP?(w<h?86:72):(w<h?68:50)")''')
rep("복도에서 동물 캐릭터를 조이스틱으로 움직여 좀비를 피해 다니며","복도를 1인칭 시점으로 걸어 다니며 좀비를 피하고")
src=src.replace("assert '0.1,220' in A2","assert '0.1,220' in A2 and 'window.FP' in A2").replace("0.1,220)\")","0.1,320)\")").replace("'0.1,220' in A2","'0.1,320' in A2")
exec(src)
