b2=open('build2.py',encoding='utf-8').read()
ns={}
exec(b2[:b2.rindex('exec(src)')],ns)
src=ns['src']
def rep(a,b,n=1):
    global src
    assert src.count(a)==n,(src.count(a),a[:80])
    src=src.replace(a,b)
i=src.index("var CS=8,HC=CS/2,WH=3.2,cells={},clist=[];");j=src.index("\n'''\nGAME=MK+r'''")
NEWMAP=r'''var CS=8,HC=CS/2,WH=3.2,floorN=4,FL={},G=null;
function ck(a,b){return a+','+b;}
var LAY={4:function(s){var i;for(i=-8;i<=8;i++){s(i,-6);s(i,6);}for(i=-6;i<=6;i++)s(0,i);for(i=0;i<=5;i++)s(i,0);for(i=0;i<=6;i++)s(-4,i);},
3:function(s){var i;for(i=-8;i<=8;i++){s(i,-6);s(i,0);s(i,6);}for(i=-6;i<=6;i++){s(-8,i);s(8,i);}},
2:function(s){var i;for(i=-8;i<=8;i++){s(i,-6);s(i,0);s(i,6);}for(i=-6;i<=6;i++)s(0,i);},
1:function(s){var i;for(i=-8;i<=8;i++){s(i,-6);s(i,0);s(i,6);}for(i=-6;i<=6;i++){s(-8,i);s(0,i);s(8,i);}}};
function isC(a,b){return FL[floorN].cells[ck(a,b)]===1;}
function CL(){return FL[floorN].clist;}
function cellOf(v){return Math.round(v/CS);}
function walk(x,z){var m=0.8;return isC(cellOf(x-m),cellOf(z-m))&&isC(cellOf(x+m),cellOf(z-m))&&isC(cellOf(x-m),cellOf(z+m))&&isC(cellOf(x+m),cellOf(z+m));}
var room=new THREE.Group();scene.add(room);
var ground=new THREE.Mesh(new THREE.PlaneGeometry(260,210),new THREE.MeshLambertMaterial({color:'#221c36'}));ground.rotation.x=-Math.PI/2;ground.position.y=-0.32;room.add(ground);
var cg=new THREE.PlaneGeometry(CS,CS),cmat=new THREE.MeshLambertMaterial({color:'#efe9f5'}),lg=new THREE.PlaneGeometry(1.2,3.4),lmat=new THREE.MeshBasicMaterial({color:'#fff6d8'});
var fm=TXM(corrT),wm=TXM(wallT(2)),fg=box(CS,0.3,CS),wgx=box(CS+0.3,WH,0.3),wgz=box(0.3,WH,CS+0.3),capx=box(CS+0.5,0.16,0.5),capz=box(0.5,0.16,CS+0.5),capm=M('#e0b040');
var DIR={N:[0,-1],S:[0,1],E:[1,0],W:[-1,0]};
function wpos(a,b,d,off){var o=off===undefined?0.17:off;if(d==='N')return {x:a*CS,z:b*CS-HC+o,ry:0};if(d==='S')return {x:a*CS,z:b*CS+HC-o,ry:Math.PI};if(d==='E')return {x:a*CS+HC-o,z:b*CS,ry:-Math.PI/2};return {x:a*CS-HC+o,z:b*CS,ry:Math.PI/2};}
function signT(text,col,fg2){return ctex(384,112,function(g,w,h){g.fillStyle=col;rr(g,5,5,w-10,h-10,22);g.fill();g.strokeStyle='#2f2745';g.lineWidth=9;g.stroke();g.fillStyle=fg2||'#2f2745';g.font=(text.length>5?'46px ':'58px ')+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText(text,w/2,60);});}
function wallPic(w,h,t,a,b,d,y,lit){var p=wpos(a,b,d);return pic(G,w,h,t,p.x,y,p.z,p.ry,lit);}
function front(a,b,d,dist){var p=wpos(a,b,d,0),v=DIR[d];return [p.x-v[0]*dist,p.z-v[1]*dist];}
function takeWall(f,a,b,d){FL[f].free=FL[f].free.filter(function(w){return !(w[0]===a&&w[1]===b&&w[2]===d);});}
function wgroup(f,a,b,d){var g=new THREE.Group(),p=wpos(a,b,d);g.position.set(p.x,0,p.z);g.rotation.y=p.ry;FL[f].g.add(g);return g;}
var numM={};[4,3,2,1].forEach(function(f){numM[f]=new THREE.MeshBasicMaterial({map:ctex(256,256,function(g,w,h){g.clearRect(0,0,w,h);g.fillStyle='rgba(47,39,69,.55)';g.font='200px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText(f+'F',w/2,h/2+10);}),transparent:true,depthWrite:false});});
function buildFloor(f){var F={cells:{},clist:[],g:new THREE.Group(),free:[]};FL[f]=F;LAY[f](function(a,b){if(!F.cells[ck(a,b)]){F.cells[ck(a,b)]=1;F.clist.push([a,b]);}});room.add(F.g);F.g.visible=false;
F.clist.forEach(function(c,ci){var m=new THREE.Mesh(fg,fm);m.position.set(c[0]*CS,-0.15,c[1]*CS);m.receiveShadow=true;F.g.add(m);
var cm=new THREE.Mesh(cg,cmat);cm.rotation.x=Math.PI/2;cm.position.set(c[0]*CS,WH,c[1]*CS);F.g.add(cm);
var lm=new THREE.Mesh(lg,lmat);lm.rotation.x=Math.PI/2;lm.rotation.z=(F.cells[ck(c[0]+1,c[1])]||F.cells[ck(c[0]-1,c[1])])?Math.PI/2:0;lm.position.set(c[0]*CS,WH-0.02,c[1]*CS);F.g.add(lm);
if(ci%5===2){var nm=new THREE.Mesh(new THREE.PlaneGeometry(5,5),numM[f]);nm.rotation.x=-Math.PI/2;nm.position.set(c[0]*CS,0.012,c[1]*CS);F.g.add(nm);}
['N','S','E','W'].forEach(function(d){var v=DIR[d];if(F.cells[ck(c[0]+v[0],c[1]+v[1])])return;var p=wpos(c[0],c[1],d,0),ns=d==='N'||d==='S';
var w=new THREE.Mesh(ns?wgx:wgz,wm);w.position.set(p.x,WH/2,p.z);w.castShadow=true;w.receiveShadow=true;F.g.add(w);
var cp2=new THREE.Mesh(ns?capx:capz,capm);cp2.position.set(p.x,WH-0.08,p.z);F.g.add(cp2);F.free.push([c[0],c[1],d]);});});}
[4,3,2,1].forEach(buildFloor);
var doorMat=TXM(doorT),FEAT=[];
function mkDoor(f,a,b,d,name,col){takeWall(f,a,b,d);var g=wgroup(f,a,b,d);
var dm=new THREE.Mesh(new THREE.PlaneGeometry(1.8,2.25),doorMat);dm.position.set(0,1.13,0.01);g.add(dm);
add(g,box(2.1,0.16,0.14),'#e0b040',0,2.32,0.05);add(g,box(0.14,2.3,0.14),'#e0b040',-0.98,1.15,0.05);add(g,box(0.14,2.3,0.14),'#e0b040',0.98,1.15,0.05);
var sg=new THREE.Mesh(new THREE.PlaneGeometry(1.9,0.55),new THREE.MeshBasicMaterial({map:signT(name,col||'#fbf3e2')}));sg.position.set(0,2.72,0.06);g.add(sg);
return {g:g,sign:sg,at:front(a,b,d,1.5),name:name,floor:f};}
var ROOMS={4:[['과학실',2,-6,'N'],['음악실',-5,-6,'N'],['도서관',4,0,'N']],3:[['교실',-6,6,'S'],['교무실',5,-6,'N']],2:[['급식실',-3,-6,'S'],['보건실',3,6,'N'],['강당',-6,0,'N']],1:[['체육관',-6,-6,'N'],['운동장',6,6,'S']]};
[4,3,2,1].forEach(function(f){ROOMS[f].forEach(function(r){var d=mkDoor(f,r[1],r[2],r[3],r[0]);d.type='room';d.done=false;FEAT.push(d);});});
var gate=mkDoor(1,0,6,'S','교문','#f2b632');gate.type='gate';FEAT.push(gate);
[4,3,2,1].forEach(function(f){var j=mkDoor(f,-3,6,'S','체력 단련실','#ef6a5e');j.type='jail';FEAT.push(j);
takeWall(f,0,-6,'N');var g=wgroup(f,0,-6,'N');
add(g,box(1.0,2.2,0.08),'#c5c9d4',-0.52,1.1,0.03);add(g,box(1.0,2.2,0.08),'#b3b8c6',0.52,1.1,0.03);add(g,box(2.4,0.2,0.16),'#6f7488',0,2.32,0.05);add(g,box(0.16,2.3,0.16),'#6f7488',-1.12,1.15,0.05);add(g,box(0.16,2.3,0.16),'#6f7488',1.12,1.15,0.05);add(g,box(0.2,0.3,0.06),'#f2b632',1.45,1.2,0.04);
var sg=new THREE.Mesh(new THREE.PlaneGeometry(2.2,0.55),new THREE.MeshBasicMaterial({map:signT('엘리베이터','#4c8fe6','#fff')}));sg.position.set(0,2.75,0.06);g.add(sg);
FEAT.push({g:g,at:front(0,-6,'N',1.5),type:'elev',floor:f,name:'엘리베이터'});});
function mkStair(f,a,b,d,top){takeWall(f,a,b,d);var g=wgroup(f,a,b,d);
for(var i=0;i<5;i++)add(g,box(3.2,0.22,0.5),i%2?'#8d93a8':'#9ea4b6',0,0.11+i*0.2,(4-i)*0.5);
add(g,box(0.14,1.1,2.6),'#6f4526',-1.7,0.75,1.3);add(g,box(0.14,1.1,2.6),'#6f4526',1.7,0.75,1.3);
var sg=new THREE.Mesh(new THREE.PlaneGeometry(1.6,0.55),new THREE.MeshBasicMaterial({map:signT('계단','#4cb87a','#fff')}));sg.position.set(0,2.72,0.06);g.add(sg);
FEAT.push({g:g,at:front(a,b,d,3.3),type:'stair',top:top,floor:f,name:'계단'});}
mkStair(4,-8,-6,'W',4);mkStair(3,-8,-6,'W',4);mkStair(3,8,6,'E',3);mkStair(2,8,6,'E',3);mkStair(2,8,-6,'E',2);mkStair(1,8,-6,'E',2);
function fig(g,x,y,s,col){g.strokeStyle=col;g.fillStyle=col;g.lineWidth=14*s;g.lineCap='round';g.lineJoin='round';g.beginPath();g.arc(x,y-70*s,22*s,0,7);g.fill();
g.beginPath();g.moveTo(x,y-44*s);g.lineTo(x-6*s,y+20*s);g.lineTo(x-40*s,y+70*s);g.moveTo(x-6*s,y+20*s);g.lineTo(x+34*s,y+62*s);g.moveTo(x-2*s,y-24*s);g.lineTo(x+44*s,y-40*s);g.moveTo(x-2*s,y-24*s);g.lineTo(x-44*s,y-4*s);g.stroke();}
function sportT(title,col,draw){return ctex(384,512,function(g,w,h){g.fillStyle=col;g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.16)';g.beginPath();g.arc(w/2,270,150,0,7);g.fill();draw(g,w,h);
g.fillStyle='#fbf3e2';g.fillRect(0,h-104,w,104);g.fillStyle='#2f2745';g.font='60px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText(title,w/2,h-50);g.strokeStyle='#2f2745';g.lineWidth=12;g.strokeRect(0,0,w,h);});}
function ball(g,x,y,r,c1,c2,kind){g.fillStyle=c1;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle=c2;g.lineWidth=r*0.12;g.stroke();g.beginPath();
if(kind===0){for(var i=0;i<5;i++){var a=i*1.2566-1.57;g.moveTo(x+Math.cos(a)*r*0.38,y+Math.sin(a)*r*0.38);g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);}g.stroke();g.fillStyle=c2;g.beginPath();for(i=0;i<5;i++){a=i*1.2566-1.57;g.lineTo(x+Math.cos(a)*r*0.38,y+Math.sin(a)*r*0.38);}g.fill();}
else if(kind===1){g.moveTo(x-r,y);g.lineTo(x+r,y);g.moveTo(x,y-r);g.lineTo(x,y+r);g.stroke();g.beginPath();g.arc(x-r*1.1,y,r*0.9,-0.9,0.9);g.stroke();g.beginPath();g.arc(x+r*1.1,y,r*0.9,2.24,4.04);g.stroke();}
else{g.arc(x-r*0.9,y-r*0.2,r*1.1,-0.5,1.1);g.stroke();g.beginPath();g.arc(x+r*0.9,y+r*0.2,r*1.1,2.6,4.2);g.stroke();}}
var SP=[sportT('축구','#4cb87a',function(g,w){fig(g,150,250,1.5,'#fff');ball(g,270,340,44,'#fff','#2f2745',0);}),
sportT('농구','#f08a3c',function(g,w){fig(g,150,270,1.5,'#fff');ball(g,262,150,46,'#f6a04c','#2f2745',1);}),
sportT('배구','#4c8fe6',function(g,w){fig(g,150,280,1.5,'#fff');ball(g,262,140,46,'#fff','#f2b632',2);}),
sportT('테니스','#8f74dc',function(g,w){fig(g,140,270,1.5,'#fff');ball(g,290,150,30,'#d7ee5a','#fff',2);g.strokeStyle='#fff';g.lineWidth=12;g.beginPath();g.ellipse(232,210,34,46,0.6,0,7);g.stroke();}),
sportT('탁구','#ef6a5e',function(g,w){g.fillStyle='#2f2745';g.beginPath();g.arc(170,230,90,0,7);g.fill();g.fillStyle='#c0392b';g.beginPath();g.arc(170,230,78,0,7);g.fill();g.fillStyle='#c99a62';g.save();g.translate(228,300);g.rotate(0.78);g.fillRect(0,-18,100,36);g.restore();g.fillStyle='#fff';g.beginPath();g.arc(300,150,24,0,7);g.fill();}),
sportT('양궁','#3f9a6c',function(g,w){['#fff','#2f2745','#4c8fe6','#ef6a5e','#f2b632'].forEach(function(c,i){g.fillStyle=c;g.beginPath();g.arc(w/2,240,140-i*27,0,7);g.fill();});g.strokeStyle='#2f2745';g.lineWidth=10;g.beginPath();g.moveTo(w/2+6,236);g.lineTo(w/2+120,150);g.stroke();}),
sportT('달리기','#f2b632',function(g,w){fig(g,170,250,1.9,'#fff');g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=10;[200,240,280].forEach(function(y){g.beginPath();g.moveTo(30,y);g.lineTo(80,y);g.stroke();});}),
sportT('금메달','#55477f',function(g,w){g.fillStyle='#ef6a5e';g.beginPath();g.moveTo(130,40);g.lineTo(190,40);g.lineTo(210,200);g.lineTo(170,220);g.fill();g.fillStyle='#4c8fe6';g.beginPath();g.moveTo(254,40);g.lineTo(194,40);g.lineTo(174,200);g.lineTo(214,220);g.fill();g.fillStyle='#f2b632';g.beginPath();g.arc(w/2,290,88,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=10;g.stroke();g.fillStyle='#fff';g.font='96px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText('1',w/2,296);})];
function sloT(text,col){return ctex(768,160,function(g,w,h){g.fillStyle=col;rr(g,6,6,w-12,h-12,30);g.fill();g.strokeStyle='#2f2745';g.lineWidth=10;g.stroke();g.fillStyle='#fff';g.font='78px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText(text,w/2,86);});}
var SL=[sloT('준비 운동은 필수!','#ef6a5e'),sloT('하루 60분 움직이자','#4cb87a'),sloT('페어플레이 정신','#4c8fe6'),sloT('물을 자주 마셔요','#8f74dc'),sloT('오늘도 한 걸음 더','#f08a3c')];
var boardN=ctex(512,384,function(g,w,h){g.fillStyle='#a8703f';g.fillRect(0,0,w,h);g.fillStyle='#3f7a5c';g.fillRect(16,16,w-32,h-32);[['#fbf3e2',40,40,150,110,'체육대회'],['#ffe37d',210,60,130,100,'줄넘기'],['#f6b8b0',360,36,120,120,'급식'],['#bfe3f5',60,190,170,130,'스포츠클럽'],['#fbf3e2',270,200,190,120,'방과 후 금지']].forEach(function(q){g.fillStyle=q[0];g.fillRect(q[1],q[2],q[3],q[4]);g.fillStyle='#ef6a5e';g.beginPath();g.arc(q[1]+q[3]/2,q[2]+8,7,0,7);g.fill();g.fillStyle='#2f2745';g.font='26px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText(q[5],q[1]+q[3]/2,q[2]+q[4]/2+6);});});
var coneG=new THREE.ConeGeometry(0.24,0.56,14),glassM=new THREE.MeshLambertMaterial({color:'#bfe3f5',transparent:true,opacity:0.4});
var PROPS=[function(g){add(g,box(2.4,1.0,0.6),'#7a4a2b',0,0.5,0.42);var gl=new THREE.Mesh(box(2.4,1.0,0.6),glassM);gl.position.set(0,1.5,0.42);g.add(gl);add(g,box(2.5,0.1,0.7),'#7a4a2b',0,2.04,0.42);
[-0.7,0,0.7].forEach(function(x,i){add(g,cyl(0.1,0.1),'#7a4a2b',x,1.06,0.42);add(g,cyl(0.05,0.22),'#f2b632',x,1.2,0.42);add(g,S,'#f2b632',x,1.44+i%2*0.05,0.42,0.17,0.2,0.17);});},
function(g){add(g,box(2.6,0.12,0.6),'#c99a62',0,0.52,0.5);add(g,box(0.12,0.5,0.5),'#6f4526',-1.1,0.25,0.5);add(g,box(0.12,0.5,0.5),'#6f4526',1.1,0.25,0.5);add(g,S,'#4c8fe6',0.7,0.72,0.5,0.22,0.14,0.16);},
function(g){add(g,cyl(0.4,0.55),'#c9764a',0,0.28,0.62);add(g,S,'#4cb87a',0,1.05,0.62,0.52,0.6,0.52);add(g,S,'#3f9a6c',0.28,1.45,0.7,0.3,0.34,0.3);add(g,S,'#5fc78a',-0.24,1.5,0.56,0.28,0.3,0.28);},
function(g){[-0.7,0,0.7].forEach(function(x){add(g,coneG,'#f08a3c',x,0.3,0.7);add(g,cyl(0.17,0.08),'#ffffff',x,0.26,0.7);add(g,box(0.5,0.04,0.5),'#f08a3c',x,0.02,0.7);});},
function(g){add(g,box(1.5,0.08,0.8),'#8d93a8',0,0.3,0.6);[[-0.7,-0.35],[0.7,-0.35],[-0.7,0.35],[0.7,0.35]].forEach(function(q){add(g,cyl(0.03,0.9),'#8d93a8',q[0],0.55,0.6+q[1]);});add(g,box(1.5,0.05,0.8),'#8d93a8',0,1.0,0.6);
[['#ffffff',-0.4,0.55],['#f08a3c',0.1,0.57],['#f2b632',0.5,0.53],['#4c8fe6',-0.1,0.85],['#ef6a5e',0.35,0.86]].forEach(function(q){add(g,S,q[0],q[1],q[2],0.6+(q[1]*0.2),0.22,0.22,0.22);});},
function(g){add(g,box(0.8,1.25,0.6),'#f3eee6',0,0.63,0.45);add(g,box(0.6,0.3,0.05),'#4c8fe6',0,0.9,0.77);add(g,cyl(0.26,0.5),'#7fd0ff',0,1.5,0.45);add(g,S,'#ef6a5e',-0.15,0.62,0.77,0.05,0.05,0.03);add(g,S,'#4c8fe6',0.15,0.62,0.77,0.05,0.05,0.03);}];
[4,3,2,1].forEach(function(f){G=FL[f].g;FL[f].free.forEach(function(w,i){var k=(i+f)%6,n=Math.floor(i/6)+f;
if(k===0||k===4)wallPic(1.9,2.5,SP[(n+k)%SP.length],w[0],w[1],w[2],1.55);
else if(k===1){if(n%2)wallPic(5.6,2.0,lockT,w[0],w[1],w[2],1.02);else wallPic(3.0,2.2,boardN,w[0],w[1],w[2],1.6);}
else if(k===2)PROPS[n%PROPS.length](wgroup(f,w[0],w[1],w[2]));
else if(k===3)wallPic(3.2,1.8,winT,w[0],w[1],w[2],1.75,true);
else wallPic(5.2,1.08,SL[n%SL.length],w[0],w[1],w[2],2.0);});});
FL[4].g.visible=true;'''
src=src[:i]+NEWMAP+src[j:]
rep("assert 'dl.target' in PRE","assert 'dl.target' in PRE\nPRE=PRE.replace(\"scene.add(new THREE.HemisphereLight('#fff1e0','#6f6494',0.78));\",\"var hemi=new THREE.HemisphereLight('#fff1e0','#6f6494',0.78);scene.add(hemi);\")\nassert 'var hemi' in PRE")
# --- GAME patches
rep("near=null,dist={},pcell='',trail=[],beatT=0;","near=null,dist={},pcell='',trail=[],beatT=0,speedT=0,freezeT=0,rushT=0,darkT=0,evT=45,whistles=0,ITEMS=[];")
rep("function stairOn(s){return s.top===floorN||s.top-1===floorN;}","function stairOn(s){return true;}")
rep("var far=clist.filter(","var far=CL().filter(")
rep("floorN=f;numMat.map=numM[4-f];numMat.needsUpdate=true;\nFEAT.forEach(function(x){if(x.type==='room'||x.type==='gate')x.g.visible=x.floor===f;if(x.type==='stair')x.tape.visible=!stairOn(x);});",
    "floorN=f;[4,3,2,1].forEach(function(k){FL[k].g.visible=k===f;});FEAT.forEach(function(x){if(x.type==='friend')x.o.g.visible=x.floor===f&&!x.used;});pcell='';")
rep("var a=jailD.at;","var a=FEAT.filter(function(x){return x.type==='jail'&&x.floor===floorN;})[0].at;")
rep("else if(x.type==='jail'){toast(","""else if(x.type==='quiz'){var q=QZ[Math.floor(Math.random()*QZ.length)],os=[[q[1],1],[q[2],0],[q[3],0]].sort(function(){return Math.random()-0.5;});
showCard('lock','물음표 상자',q[0],os.map(function(o){return [o[0],function(){x.used=true;x.g.visible=false;if(o[1]){sfx('key');FEAT.forEach(function(y){if(y.floor===floorN)y.seen=true;});toast('정답! 이 층의 방과 계단이 지도에 모두 표시됩니다');}else{sfx('caught');rushT=8;toast('틀렸어요! 소리를 들은 좀비들이 8초 동안 몰려옵니다');}}];}));}
else if(x.type==='friend'){var rs=FEAT.filter(function(y){return y.floor===floorN&&y.type==='room'&&!y.done;}),r0=rs[0];if(r0)r0.seen=true;x.used=true;whistles++;$('wb').textContent='호루라기 '+whistles;sfx('key');
showCard('info','길 잃은 친구','"구해 줘서 고마워! 좀비를 피해 숨어 있었어."\\n\\n친구가 호루라기 하나를 주고'+(r0?', '+r0.name+'의 위치를 지도에 표시해 줬습니다.':' 먼저 계단으로 내려갔습니다.')+'\\n호루라기를 불면 좀비들이 6초 동안 멈춥니다.',[['고마워!',function(){x.o.g.visible=false;},1]]);}
else if(x.type==='jail'){toast(""")
rep("g.fillStyle='#6c5a9a';clist.forEach(","g.fillStyle='#6c5a9a';CL().forEach(")
rep("if((x.type==='room'||x.type==='gate')&&x.floor!==floorN)return;if(x.type==='stair'&&!stairOn(x))return;var px=ox+x.at[0]/CS*s","if(x.floor!==floorN||!x.seen||x.type==='quiz'||x.type==='friend')return;var px=ox+x.at[0]/CS*s")
rep("setFloor(4,true);FEAT[0].done=true;","setFloor(4,true);FEAT[0].seen=true;FEAT[0].done=true;$('wb').style.display='block';")
rep("· 좀비에게 잡히면 체력 단련실로 끌려갑니다.","· 좀비에게 잡히면 체력 단련실로 끌려갑니다.\\n· 층마다 복도 모양이 다릅니다. 방과 계단은 가까이 가야 지도에 나타납니다.\\n· 복도에서 운동화, 호루라기, 물음표 상자, 길 잃은 친구를 만날 수 있습니다.")
rep("var joy=null,jx=0,jz=0,keysDown={};","""var QZ=[['준비 운동을 하는 가장 큰 이유는 무엇일까요?','다치지 않으려고','살을 빼려고','시간을 채우려고'],['심폐지구력을 기르는 운동은 무엇일까요?','오래달리기','팔씨름','제자리멀리뛰기'],['운동하다 발목을 삐었을 때 가장 먼저 할 일은?','운동을 멈추고 쉰다','참고 계속 뛴다','뜨거운 물에 담근다'],['농구에서 공을 들고 세 걸음 넘게 걷는 반칙은?','트래블링','오프사이드','핸들링'],['배구에서 한 팀이 공을 넘기기 전까지 칠 수 있는 횟수는?','3번','2번','5번'],['올림픽은 몇 년마다 열릴까요?','4년','2년','5년'],['유연성을 기르는 데 좋은 운동은?','스트레칭','역도','단거리 달리기'],['운동할 때 물은 어떻게 마시는 게 좋을까요?','조금씩 자주','끝나고 한꺼번에','마시지 않는다']];
var qT=ctex(128,128,function(g,w,h){g.fillStyle='#f2b632';g.fillRect(0,0,w,h);g.strokeStyle='#2f2745';g.lineWidth=12;g.strokeRect(0,0,w,h);g.fillStyle='#fff';g.font='100px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText('?',w/2,h/2+6);}),qM=new THREE.MeshLambertMaterial({map:qT});
var haloT=ctex(64,64,function(g){var gr=g.createRadialGradient(32,32,2,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(0.4,'rgba(255,230,150,.5)');gr.addColorStop(1,'rgba(255,230,150,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);});
function freeCells(f,n){var cs=FL[f].clist.filter(function(c){var x=c[0]*CS,z=c[1]*CS;if(f===4&&Math.hypot(x-16,z+48)<20)return false;return !FEAT.some(function(y){return y.floor===f&&Math.hypot(y.at[0]-x,y.at[1]-z)<7;});}),out=[];
for(var k=0;k<n&&cs.length;k++)out.push(cs.splice(Math.floor(Math.random()*cs.length),1)[0]);return out;}
[4,3,2,1].forEach(function(f){var cs=freeCells(f,8);
cs.slice(0,2).forEach(function(c){var m=new THREE.Mesh(box(1,1,1),qM);m.position.set(c[0]*CS+1.5,1.25,c[1]*CS-1.2);m.castShadow=true;FL[f].g.add(m);FEAT.push({type:'quiz',floor:f,at:[c[0]*CS+1.5,c[1]*CS-1.2],g:m,name:'물음표 상자'});});
if(cs[2]){var fr=makeChar('r',cs[2][0]*CS-2,cs[2][1]*CS+2,(f+1)%5,[1,8,9,2][f-1]);fr.sh.visible=false;fr.g.visible=false;tag(fr,'길 잃은 친구','#ef6a5e');FEAT.push({type:'friend',floor:f,at:[fr.pos.x,fr.pos.z],o:fr,name:'길 잃은 친구'});}
cs.slice(3).forEach(function(c,k){var shoe=k%2===0,g=new THREE.Group();
if(shoe){add(g,box(0.34,0.2,0.8),'#4c8fe6',0,0.14,0);add(g,box(0.36,0.08,0.84),'#ffffff',0,0,0);add(g,S,'#4c8fe6',0,0.3,-0.2,0.17,0.2,0.2);}else{add(g,S,'#c5c9d4',0,0.1,0,0.3,0.26,0.2);add(g,box(0.2,0.16,0.4),'#ef6a5e',0,0.14,0.4);add(g,cyl(0.03,0.2),'#f2b632',0,0.42,0);}
var hl=new THREE.Sprite(new THREE.SpriteMaterial({map:haloT,color:shoe?'#9ad0ff':'#ffe08a',transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));hl.scale.set(2.2,2.2,1);g.add(hl);
g.position.set(c[0]*CS+(k%3-1)*1.8,1.1,c[1]*CS+(k%2?1.4:-1.4));FL[f].g.add(g);ITEMS.push({floor:f,g:g,shoe:shoe});});});
$('wb').onclick=function(){if(whistles<=0||phase!=='play'){toast('호루라기가 없어요');return;}whistles--;$('wb').textContent='호루라기 '+whistles;freezeT=6;tone(1800,0,0.5,'square',0.08);tone(2100,0.05,0.5,'square',0.06);toast('삐익! 좀비들이 6초 동안 멈춥니다');};
function dark(on){hemi.intensity=on?0.16:0.78;dl.intensity=on?0.08:0.72;lmat.color.set(on?'#4a4560':'#fff6d8');}
var joy=null,jx=0,jz=0,keysDown={};""")
rep('<button class="btn gold" id="act"></button>','<button class="btn gold" id="act"></button><button class="btn" id="wb" style="position:absolute;right:10px;bottom:14px;display:none">호루라기 0</button>')
# --- LOOP patches
rep("if(run){clock+=dt;if(elevCD>0)elevCD-=dt;if(safeT>0)safeT-=dt;","""if(run){clock+=dt;if(elevCD>0)elevCD-=dt;if(safeT>0)safeT-=dt;if(speedT>0)speedT-=dt;if(freezeT>0)freezeT-=dt;if(rushT>0)rushT-=dt;
if(darkT>0){darkT-=dt;if(darkT<=0){dark(false);toast('불이 다시 들어왔어요');}}
evT-=dt;if(evT<=0){evT=55+Math.random()*35;if(Math.random()<0.5){rushT=10;banner('종이 울렸다!',1600);tone(880,0,0.5,'sine',0.12);tone(660,0.5,0.7,'sine',0.12);toast('종소리를 들은 좀비들이 10초 동안 몰려옵니다');}else{darkT=10;dark(true);banner('정전!',1600);sfx('caught');toast('10초 동안 불이 꺼집니다. 지도를 보세요');}}
ITEMS.forEach(function(it){if(it.floor!==floorN||it.taken)return;it.g.rotation.y=t*2;it.g.position.y=1.1+Math.sin(t*3+it.g.position.x)*0.12;
if(Math.hypot(it.g.position.x-p.x,it.g.position.z-p.z)<1.5){it.taken=true;it.g.visible=false;sfx('key');if(it.shoe){speedT=10;toast('운동화를 신었어요! 10초 동안 빨라집니다');}else{whistles++;$('wb').textContent='호루라기 '+whistles;toast('호루라기를 주웠어요. 오른쪽 아래 버튼으로 불 수 있습니다');}}});
FEAT.forEach(function(x){if(x.type==='quiz'&&x.floor===floorN&&!x.used){x.g.rotation.y=t;x.g.position.y=1.25+Math.sin(t*2)*0.1;}if(x.type==='friend'&&x.floor===floorN&&!x.used)step(x.o,dt,t,0);});""")
rep("step(player,dt,t,fw>0?7.6:4.6);","step(player,dt,t,(fw>0?7.6:4.6)*(speedT>0?1.45:1));")
rep("chase=dz0!==undefined&&dz0<=5&&safeT<=0;","chase=dz0!==undefined&&(dz0<=5||rushT>0)&&safeT<=0;")
rep("step(z,dt,t,chase?4.1:2.0);","step(z,dt,t,freezeT>0?0:chase?(rushT>0?5.4:4.1):2.0);")
rep("FEAT.forEach(function(x){if((x.type==='room'||x.type==='gate')&&x.floor!==floorN)return;var d=Math.hypot(x.at[0]-p.x,x.at[1]-p.z);if(d<nd){nd=d;near=x;}});","FEAT.forEach(function(x){if(x.floor!==floorN||x.used)return;var d=Math.hypot(x.at[0]-p.x,x.at[1]-p.z);if(d<17)x.seen=true;if(d<nd){nd=d;near=x;}});")
rep("ab.textContent=near.type==='room'?","ab.textContent=near.type==='quiz'?'물음표 상자 열기':near.type==='friend'?'친구에게 말 걸기':near.type==='room'?")
rep("복도를 1인칭 시점으로 걸어 다니며 좀비를 피하고","층마다 구조가 다른 복도를 1인칭 시점으로 걸어 다니며 좀비를 피하고, 운동화와 호루라기를 줍고 물음표 상자 퀴즈를 풀며")
exec(src)
