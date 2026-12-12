import os,re
os.chdir('/home/claude/gym');ns={};exec(open('build.py',encoding='utf-8').read(),ns);os.chdir('/home/claude/lib')
PRE2,BOARD,POST,WIN,DOORT,CHEST,A2,HELP,TOON,STEP=[ns[k] for k in ['PRE2','BOARD','POST','WIN','DOORT','CHEST','A2','HELP','TOON','STEP']]
g,L,CHARS,H=ns['g'],ns['L'],ns['CHARS'],ns['H']
def rep(s,a,b,n=1):
    assert s.count(a)==n,(s.count(a),a[:70]); return s.replace(a,b)
def cut(s,a,b,new):
    i=s.index(a);j=s.index(b,i);return s[:i]+new+s[j:]
PATHJS=r'''
var OB=[[-18,13.1,-6.3,-5.7],[16.9,18,-6.3,-5.7],[12.75,13.1,-6,-1],[16.9,17.25,-6,-1],[-14.5,-13.5,-4.5,3.5],[-10.5,-9.5,-4.5,3.5],[-6.5,-5.5,-4.5,3.5],[-2.5,-1.5,-4.5,3.5],[5,9,-3.3,-1.7],[5,9,1.7,3.3],[-14.5,-9.5,7.8,9.2]];
function blocked(x,z){if(!(x>=-17.4&&x<=17.4&&z>=-11.5&&z<=11.6))return true;for(var i=0;i<OB.length;i++){var o=OB[i];if(x>o[0]-0.32&&x<o[1]+0.32&&z>o[2]-0.32&&z<o[3]+0.32)return true;}return false;}
function los(x0,z0,x1,z1){var d=Math.hypot(x1-x0,z1-z0),n=Math.ceil(d/0.25);for(var i=1;i<=n;i++){var k=i/n;if(blocked(x0+(x1-x0)*k,z0+(z1-z0)*k))return false;}return true;}
var GS=0.5,GXN=71,GZN=48,FREE=[];
function gx(i){return -17.5+i*GS;}function gz(j){return -11.75+j*GS;}
(function(){for(var j=0;j<GZN;j++)for(var i=0;i<GXN;i++)FREE.push(!blocked(gx(i),gz(j)));})();
function nearCell(x,z){var bi=-1,bd=1e9;if(!(x===x&&z===z))return 35+24*GXN;var ci=Math.round((x+17.5)/GS),cj=Math.round((z+11.75)/GS);
for(var r=0;r<12&&bi<0;r++)for(var j=cj-r;j<=cj+r;j++)for(var i=ci-r;i<=ci+r;i++){if(i<0||j<0||i>=GXN||j>=GZN||!FREE[i+j*GXN])continue;var d=(gx(i)-x)*(gx(i)-x)+(gz(j)-z)*(gz(j)-z);if(d<bd){bd=d;bi=i+j*GXN;}}
return bi<0?35+24*GXN:bi;}
function route(x0,z0,x1,z1){if(blocked(x1,z1)){var c=nearCell(x1,z1);x1=gx(c%GXN);z1=gz(Math.floor(c/GXN));}
if(!blocked(x0,z0)&&los(x0,z0,x1,z1))return [[x1,z1]];
var s=nearCell(x0,z0),e=nearCell(x1,z1),nx=new Int32Array(GXN*GZN).fill(-2),q=[e],h=0;nx[e]=-1;
while(h<q.length&&nx[s]===-2){var c=q[h++],ci=c%GXN,cj=Math.floor(c/GXN);for(var dj=-1;dj<=1;dj++)for(var di=-1;di<=1;di++){if(!di&&!dj)continue;var i=ci+di,j=cj+dj;if(i<0||j<0||i>=GXN||j>=GZN)continue;var n=i+j*GXN;if(!FREE[n]||nx[n]!==-2)continue;if(di&&dj&&(!FREE[ci+di+cj*GXN]||!FREE[ci+(cj+dj)*GXN]))continue;nx[n]=c;q.push(n);}}
if(nx[s]===-2)return [[x1,z1]];var pts=[],c2=s,guard=0;while(c2!==-1&&guard++<4000){pts.push([gx(c2%GXN),gz(Math.floor(c2/GXN))]);c2=nx[c2];}pts.push([x1,z1]);
var out=[],cur=[x0,z0],k=0;if(blocked(x0,z0)){out.push(pts[0]);cur=pts[0];k=1;}
while(k<pts.length){var m=pts.length-1;while(m>k&&!los(cur[0],cur[1],pts[m][0],pts[m][1]))m--;out.push(pts[m]);cur=pts[m];k=m+1;}return out;}
function floorY(x,z){if(z<-6)return 1.5;if(x>13.1&&x<16.9&&z<-1)return 1.5*(-1-z)/5;return 0;}
'''
ROOM=PRE2+r'''
var room=new THREE.Group();scene.add(room);
var carT=ctex(128,128,function(g,w,h){g.fillStyle='#4f8a80';g.fillRect(0,0,w,h);g.fillStyle='#5b9a8f';for(var i=0;i<2;i++)for(var j=0;j<2;j++){g.save();g.translate(32+i*64,32+j*64);g.rotate(Math.PI/4);g.fillRect(-15,-15,30,30);g.restore();}g.fillStyle='rgba(255,255,255,.06)';for(i=0;i<200;i++)g.fillRect(Math.random()*w,Math.random()*h,2,2);},[18,12]);
var woodT=ctex(256,256,function(g,w,h){var cs=['#b98a55','#b2834e','#c0935f','#ab7c48'];for(var r=0;r<8;r++)for(var k=-1;k<3;k++){g.fillStyle=cs[(r*3+k+7)%4];g.fillRect(k*128+r*37%128,r*32,128,32);}g.strokeStyle='rgba(60,35,10,.3)';g.lineWidth=2;for(r=0;r<=8;r++){g.beginPath();g.moveTo(0,r*32);g.lineTo(w,r*32);g.stroke();}},[12,2]);
function bookT(rows,rp){return ctex(512,256,function(g,w,h){g.fillStyle='#5b371c';g.fillRect(0,0,w,h);var cs=['#ef6a5e','#f2b632','#4cb87a','#4c8fe6','#8f74dc','#fbf3e2','#f08a3c','#c0392b','#2c6b58'],rh=h/rows;for(var r=0;r<rows;r++){var x=6;g.fillStyle='#3d2412';g.fillRect(0,(r+1)*rh-7,w,7);while(x<w-12){var bw=10+Math.random()*16,bh=rh*0.55+Math.random()*rh*0.3;g.fillStyle=cs[Math.floor(Math.random()*cs.length)];g.fillRect(x,(r+1)*rh-7-bh,bw,bh);g.fillStyle='rgba(0,0,0,.22)';g.fillRect(x+bw-3,(r+1)*rh-7-bh,3,bh);x+=bw+1.5;}}},rp);}
function slab(w,d,x,z,t,y){var m=new THREE.Mesh(box(w,0.4,d),TXM(t));m.position.set(x,(y||0)-0.2,z);m.receiveShadow=true;room.add(m);return m;}
slab(36.5,24.5,0,0,carT);
var floor=new THREE.Mesh(new THREE.PlaneGeometry(90,60),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));floor.rotation.x=-Math.PI/2;floor.position.y=0.001;room.add(floor);
var floor2=new THREE.Mesh(new THREE.PlaneGeometry(36,6),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));floor2.rotation.x=-Math.PI/2;floor2.position.set(0,1.5,-9);room.add(floor2);
function wall(w,h,d,x,z,rp){tbox(room,w,h,d,wallT(rp||Math.max(1,(w+d)/3.2)),x,h/2,z);add(room,box(w+0.14,0.24,d+0.14),'#e0b040',x,h+0.12,z);}
wall(36.5,5.4,0.5,0,-12.25);wall(0.5,5.4,6.4,-18.25,-9.05);wall(0.5,5.4,6.4,18.25,-9.05);wall(0.5,2.8,18.2,-18.25,3.15);wall(0.5,2.8,18.2,18.25,3.15);
var plat=new THREE.Mesh(box(36,1.5,6),M('#7a4a2b'));plat.position.set(0,0.75,-9);plat.receiveShadow=true;room.add(plat);
var ptop=new THREE.Mesh(new THREE.PlaneGeometry(36,6),TXM(woodT));ptop.rotation.x=-Math.PI/2;ptop.position.set(0,1.505,-9);ptop.receiveShadow=true;room.add(ptop);
pic(room,31,1.5,bookT(1,[5,1]),-2.5,0.75,-5.99);add(room,box(36,0.12,0.3),'#e0b040',0,1.5,-5.95);
for(var rx=-17.5;rx<=13;rx+=2.18)add(room,cyl(0.05,0.9),'#6f4526',rx,1.95,-6.05);add(room,box(31.2,0.09,0.12),'#a8703f',-2.4,2.42,-6.05);add(room,box(1.1,0.09,0.12),'#a8703f',17.5,2.42,-6.05);add(room,cyl(0.05,0.9),'#6f4526',17.1,1.95,-6.05);
for(var sk=0;sk<6;sk++){var st=add(room,box(3.8,(sk+1)*0.25,0.84),sk%2?'#a8703f':'#b98850',15,(sk+1)*0.125,-1.42-sk*0.833);st.castShadow=true;st.receiveShadow=true;}
add(room,box(0.14,0.9,5.2),'#6f4526',13,0.95,-3.5).rotation.x=-0.29;add(room,box(0.14,0.9,5.2),'#6f4526',17,0.95,-3.5).rotation.x=-0.29;
var OBJ=[];function obj(id,name,x,y,z,sx,sz,msg){OBJ.push({id:id,name:name,v:new THREE.Vector3(x,y,z),stand:[sx,sz],msg:msg,zone:z<-6?1:(x<1&&z<4.5)?2:0});}
function at(x,z,ry,y){var g=new THREE.Group();g.position.set(x,y||0,z);g.rotation.y=ry||0;room.add(g);return g;}
function sh(m){m.castShadow=true;return m;}
function sign(text,x,y,z,w,col){pic(room,w||1.3,0.4,ctex(360,110,function(g,W,Hh){g.fillStyle=col||'#fbf3e2';rr(g,4,4,W-8,Hh-8,18);g.fill();g.strokeStyle='#2f2745';g.lineWidth=8;g.stroke();g.fillStyle='#2f2745';g.font='52px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText(text,W/2,60);}),x,y,z);}
var G0,bkA=bookT(3,[2,1]),bkB=bookT(3,[2,1]);
[['체육사',-14,'옛날 체육 교과서가 꽂혀 있어요. 표지가 다 바랬어요.'],['올림픽',-10,'올림픽 화보집을 넘겨 봤어요. 사진만 가득해요.'],['구기 종목',-6,'축구, 농구, 배구 책이 뒤섞여 있어요.'],['육상',-2,'달리기 책 사이에 만화책이 숨어 있어요. 단서는 아니에요…']].forEach(function(q,i){var x=q[1];sh(add(room,box(1.0,2.3,8),'#7a4a2b',x,1.15,-0.5));pic(room,8,2.2,i%2?bkA:bkB,x-0.51,1.15,-0.5,-Math.PI/2);pic(room,8,2.2,i%2?bkB:bkA,x+0.51,1.15,-0.5,Math.PI/2);add(room,box(1.1,0.1,8.1),'#5b371c',x,2.33,-0.5);
sign(q[0],x,1.75,3.52,0.96,'#f2c14e');obj('sh'+i,q[0]+' 서가',x,1.3,3.6,x,4.5,q[2].replace(' 단서는 아니에요…',''));});
G0=at(-12.55,-2);[-0.28,0.28].forEach(function(z){var l=add(G0,box(0.07,2.5,0.07),'#c99a62',0.2,1.2,z);l.rotation.z=0.2;});[0.45,0.95,1.45,1.95].forEach(function(y){add(G0,box(0.06,0.06,0.6),'#c99a62',0.42-y*0.2,y,0);});
obj('ladder','사다리',-12.4,1.3,-2,-12,-0.6,'맨 위 칸까지 올라가 봤어요. 먼지만 한가득이에요.');
G0=at(-8,-3.2);sh(add(G0,box(0.8,0.08,1.2),'#8d93a8',0,0.35,0));add(G0,box(0.8,0.08,1.2),'#8d93a8',0,0.85,0);[[-0.36,-0.56],[0.36,-0.56],[-0.36,0.56],[0.36,0.56]].forEach(function(q){add(G0,box(0.05,1.0,0.05),'#6f7488',q[0],0.5,q[1]);});['#ef6a5e','#4c8fe6','#f2b632','#4cb87a'].forEach(function(c,i){add(G0,box(0.5,0.34,0.14),c,0,1.06,-0.4+i*0.26);});
obj('cart','책 수레',-8,0.9,-3.2,-8,-1.9,'반납된 책들이에요. 한 권씩 털어 봤지만 책갈피뿐이에요.');
G0=at(-4,0.4);[['#4c8fe6',0,0.1],['#ef6a5e',0.05,0.3],['#f2b632',-0.04,0.5],['#4cb87a',0.03,0.7],['#8f74dc',0.3,0.1],['#fbf3e2',0.32,0.28]].forEach(function(q,i){var b=add(G0,box(0.5,0.18,0.36),q[0],i<4?q[1]:0.55,q[2],i<4?0:0.3);b.rotation.y=i*0.4;b.castShadow=true;});
obj('pile','쌓인 책 더미',-4,0.5,0.5,-4,1.8,'맨 밑의 책까지 꺼내 봤어요. 다시 쌓느라 힘들었어요.');
G0=at(-16,-3.6);sh(add(G0,box(0.9,0.5,0.9),'#c0392b',0,0.45,0));add(G0,box(0.9,0.9,0.2),'#c0392b',0,0.9,-0.4);add(G0,box(0.6,0.02,0.6),'#fbf3e2',0.9,0.01,0.3);add(G0,cyl(0.05,1.2),'#2f2745',0.95,0.6,-0.3);add(G0,S,'#ffe08a',0.95,1.3,-0.3,0.22,0.16,0.22);
obj('nook','구석 의자',-16,0.8,-3.6,-16,-2.2,'방석 밑까지 들춰 봤어요. 과자 부스러기가 나왔어요.');
[-2.5,2.5].forEach(function(z,i){G0=at(7,z);sh(add(G0,box(4,0.12,1.6),'#c99a62',0,0.86,0));[[-1.8,-0.6],[1.8,-0.6],[-1.8,0.6],[1.8,0.6]].forEach(function(q){add(G0,box(0.1,0.82,0.1),'#8a5733',q[0],0.41,q[1]);});
add(G0,cyl(0.04,0.5),'#2f2745',0,1.17,0);add(G0,S,i?'#4cb87a':'#f2b632',0,1.48,0,0.26,0.14,0.26);add(G0,box(0.5,0.04,0.36),'#fbf3e2',-1.1,0.94,0.2);add(G0,box(0.46,0.06,0.34),'#4c8fe6',1.2,0.95,-0.2);
[-1.2,0,1.2].forEach(function(x){add(G0,S,'#ef6a5e',x,0.42,1.25,0.26,0.1,0.26);add(G0,S,'#ef6a5e',x,0.42,-1.25,0.26,0.1,0.26);});
obj('rt'+i,i?'창가 쪽 열람석':'안쪽 열람석',7,1.1,z,7,z+1.55,i?'누가 펼쳐 놓은 공책이 있어요. 낙서뿐이에요.':'책상 밑에 껌이 붙어 있어요. 못 본 걸로 해요.');});
G0=at(11.2,-4.9);add(G0,box(1.6,1.5,0.4),'#8a5733',0,0.75,0);[0.5,0.9,1.3].forEach(function(y,i){add(G0,box(1.4,0.02,0.34),'#fbf3e2',0,y,0.06).rotation.x=0.5;add(G0,cyl(0.02,1.5),'#6f4526',0,y+0.12,0.2).rotation.z=Math.PI/2;});
obj('news','신문 걸이',11.2,1.0,-4.8,11.2,-3.5,'오늘 자 신문이에요. 스포츠면만 누가 오려 갔어요.');
pic(room,2.6,1.5,ctex(416,240,function(g,w,h){g.fillStyle='#b98850';g.fillRect(0,0,w,h);g.strokeStyle='#6f4526';g.lineWidth=14;g.strokeRect(0,0,w,h);[['#fbf3e2',30,30,110,80],['#ffe37d',160,26,100,70],['#bfe6f2',280,34,104,84],['#ffd0c8',40,130,130,80],['#fbf3e2',200,120,90,90],['#d3f3e4',306,136,80,70]].forEach(function(q){g.fillStyle=q[0];g.fillRect(q[1],q[2],q[3],q[4]);g.fillStyle='rgba(0,0,0,.3)';for(var k=0;k<3;k++)g.fillRect(q[1]+10,q[2]+16+k*16,q[3]-20,4);g.fillStyle='#ef6a5e';g.beginPath();g.arc(q[1]+q[3]/2,q[2]+6,5,0,7);g.fill();});}),17.96,1.6,6,-Math.PI/2);
obj('board','게시판',17.9,1.6,6,16.5,6,'"이달의 다독왕"과 "도서관에서는 조용히" 안내문이에요.');
add(room,cyl(0.36,0.5),'#c9764a',16.9,0.25,2.2);add(room,S,'#4cb87a',16.9,0.95,2.2,0.45,0.5,0.45);add(room,S,'#3f9a6c',16.65,1.25,2.3,0.28,0.3,0.28);add(room,S,'#5fc78a',17.05,1.3,2.0,0.26,0.28,0.26);
obj('plant','화분',16.9,1.0,2.2,15.7,2.6,'잎사귀 사이를 뒤져 봤지만 흙뿐이에요.');
G0=at(-12,8.5);sh(add(G0,box(5,1.0,1.4),'#8a5733',0,0.5,0));add(G0,box(5.1,0.1,1.5),'#a8703f',0,1.05,0);add(G0,box(0.7,0.5,0.06),'#2f2745',-1.4,1.4,0);add(G0,box(0.2,0.2,0.2),'#2f2745',-1.4,1.15,0);add(G0,box(0.5,0.3,0.36),'#4c8fe6',0.4,1.25,0);add(G0,box(0.5,0.2,0.36),'#ef6a5e',0.42,1.5,0.02);add(G0,cyl(0.1,0.24),'#f2b632',1.6,1.22,0.2);sign('대출 · 반납',-12,0.55,9.22,2.2);
obj('desk','대출 반납대',-12,1.2,8.6,-12,10.3,'도장과 대출 카드가 있어요. 사서 선생님은 퇴근하셨나 봐요.');
G0=at(-5,9.6);add(G0,box(0.9,0.9,0.7),'#6f7488',0,0.45,0);add(G0,box(0.9,0.62,0.08),'#2f2745',0,1.3,-0.1);var scrM=add(G0,box(0.78,0.5,0.02),'#7fd0ff',0,1.3,-0.05);scrM.material=new THREE.MeshBasicMaterial({color:'#9fe0ff'});add(G0,box(0.7,0.05,0.3),'#2f2745',0,0.93,0.15);sign('도서 검색',-5,2.0,9.55,1.2,'#bfe6f2');
obj('pc','도서 검색대',-5,1.3,9.6,-5,8.2,'');
G0=at(-17.2,10.4);sh(add(G0,box(0.9,1.1,0.9),'#4c8fe6',0,0.55,0));add(G0,box(0.6,0.08,0.1),'#2f2745',0.46,0.85,0);
obj('drop','도서 반납함',-17.2,0.9,10.4,-15.9,10.2,'손을 넣어 봤어요. 텅 비어 있어요.');
G0=at(16.8,9.5);sh(add(G0,box(1.0,1.0,1.2),'#e6e2d8',0,0.5,0));add(G0,box(1.0,0.14,1.2),'#8d93a8',0,1.07,0);add(G0,box(0.3,0.03,0.5),'#fbf3e2',-0.56,0.6,0);
obj('copy','복사기',16.8,1.0,9.5,15.4,9.5,'복사 버튼을 눌러 봤어요. "용지 없음"이래요.');
G0=at(8,10.9);sh(add(G0,box(2.4,1.3,0.5),'#8a5733',0,0.65,0));[0.45,0.85].forEach(function(y){['#ef6a5e','#4c8fe6','#f2b632','#4cb87a','#8f74dc'].forEach(function(c,i){var mz=add(G0,box(0.38,0.34,0.03),c,-0.92+i*0.46,y+0.1,-0.27);mz.rotation.x=0.25;});});
obj('mag','잡지 진열대',8,1.0,10.8,8,9.5,'스포츠 잡지를 한 권씩 넘겨 봤어요. 광고만 많아요.');
sh(add(room,S,'#f08a3c',12.6,0.42,7,0.8,0.45,0.8));add(room,S,'#f4a259',12.6,0.75,6.7,0.55,0.4,0.4);
obj('bean','빈백 소파',12.6,0.7,7,11.3,7.7,'앉아 봤더니 너무 편해요. 겨우 일어났어요.');
'''+WIN+r'''
pic(room,2.7,1.7,winT,-17.96,1.72,7,Math.PI/2,true);add(room,box(0.16,0.1,2.9),'#fbf3e2',-17.92,0.83,7);
obj('win0','창문',-17.9,1.7,7,-16.6,7,'창문은 잠겨 있어요. 운동장에 가로등이 켜졌어요.');
sh(add(room,box(0.9,0.6,0.7),'#c99a62',3,0.3,10.9));add(room,box(0.5,0.08,0.3),'#ef6a5e',2.9,0.64,10.9);add(room,S,'#4c8fe6',3.2,0.7,10.85,0.12,0.12,0.12);sign('분실물',3,0.32,11.26,0.8);
obj('lost','분실물 상자',3,0.6,10.9,3,9.7,'실내화 한 짝, 줄넘기, 이름 없는 필통이 있어요.');
/* 2층 */
var UP=1.5,BM={},BX=4,BZ=-11.9;
var mapT=ctex(1024,512,function(g,w,h){g.fillStyle='#8fc9e8';g.fillRect(0,0,w,h);g.fillStyle='#8ccf8a';g.strokeStyle='#3f8a5a';g.lineWidth=4;
function blob(p){g.beginPath();g.moveTo(p[0],p[1]);for(var i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fill();g.stroke();}
blob([70,110,150,70,270,80,300,140,250,200,230,250,190,270,150,220,100,190]);blob([250,290,320,280,370,330,350,420,310,470,280,400,260,340]);
blob([470,110,520,90,560,100,580,140,540,170,490,160]);blob([470,200,560,190,610,250,590,350,550,410,510,360,480,280]);
blob([590,90,700,60,860,70,930,110,900,170,880,150,870,210,820,240,760,230,720,270,660,210,610,170]);blob([850,330,930,320,960,370,920,400,860,390]);
g.fillStyle='#fbf3e2';g.fillRect(0,0,w,44);g.fillStyle='#2f2745';g.font='32px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText('세계 지도 · 올림픽이 열린 도시',w/2,24);
g.font='26px '+FONT;g.textAlign='left';[['아테네',0.566,0.289,8,26],['파리',0.506,0.228,-66,-14],['로스앤젤레스',0.172,0.311,-60,34],['서울',0.853,0.292,14,-12],['시드니',0.92,0.689,-92,8],['리우데자네이루',0.38,0.628,14,8]].forEach(function(q){g.fillStyle='#2f2745';g.fillText(q[0],q[1]*w+q[3],q[2]*h+q[4]);});});
add(room,box(7.3,3.8,0.12),'#6f4526',BX,3.2+0,BZ-0.3+0.02).position.set(BX,3.25,-11.97);pic(room,7,3.5,mapT,BX,3.25,-11.9,0,true);
var PINS=[['아테네','athens',0.566,0.289],['파리','paris',0.506,0.228],['로스앤젤레스','la',0.172,0.311],['서울','seoul',0.853,0.292],['시드니','sydney',0.92,0.689],['리우데자네이루','rio',0.38,0.628]].map(function(q){var px=BX+(q[2]-0.5)*7,py=3.25+1.75-q[3]*3.5,m=add(room,S,'#ef6a5e',px,py,-11.84,0.1,0.1,0.1);BM[q[1]]=[m];return [q[0],q[1],px-BX,py];});
obj('body','세계 지도',BX,3.2,-11.85,BX,-10.1,'도시마다 빨간 핀이 꽂혀 있어요.');
G0=at(-5,-11.4,0,UP);sh(add(G0,box(2.6,2.2,0.7),'#5b371c',0,1.1,0));pic(G0,2.4,2.0,bookT(3,[1,1]),0,1.1,0.36);add(G0,box(2.7,0.1,0.8),'#3d2412',0,2.25,0);
obj('old','고서 선반',-5,2.8,-11.3,-5,-9.9,'아주 오래된 책이에요. 넘기다가 찢어질 뻔했어요.');
[[10.4,3.2],[11.6,3.5],[12.8,3.1]].forEach(function(q,i){add(room,box(0.9,0.74,0.06),'#6f4526',q[0],q[1],-11.96);pic(room,0.76,0.6,ctex(128,100,function(g,w,h){g.fillStyle=['#d9cfb8','#c9d6c0','#d6c6b6'][i];g.fillRect(0,0,w,h);g.fillStyle='#8a7a66';g.fillRect(0,64,w,36);for(var k=0;k<5;k++){g.fillStyle='#5a4a3a';g.beginPath();g.arc(18+k*23,52,7,0,7);g.fill();g.fillRect(12+k*23,58,12,22);}}),q[0],q[1],-11.92);});
obj('photo','옛날 체육대회 사진',11.6,3.3,-11.9,11.6,-10.2,'흑백 사진 속 학생들이 줄다리기를 하고 있어요.');
G0=at(15.4,-9.6,-0.6,UP);sh(add(G0,box(1.1,0.5,1.0),'#8f74dc',0,0.45,0));add(G0,box(1.1,1.0,0.24),'#8f74dc',0,0.95,-0.42);add(G0,box(0.2,0.3,1.0),'#7a62c4',-0.55,0.8,0);add(G0,box(0.2,0.3,1.0),'#7a62c4',0.55,0.8,0);
obj('arm','안락의자',15.4,2.3,-9.6,14.2,-8.6,'쿠션 틈에 손을 넣어 봤어요. 동전 하나가 나왔어요.');
'''+CHEST+r'''chest.position.set(-16.4,UP,-9.6);chest.rotation.y=0.5;room.add(chest);obj('chest','낡은 상자',-16.4,2.4,-9.6,-15.2,-8.7,'뚜껑을 열어 보니 오래된 호루라기만 있어요.');
G0=at(-9.4,-11.5,0,UP);sh(add(G0,box(0.8,2.6,0.6),'#6f4526',0,1.3,0));var cf=add(G0,cyl(0.3,0.06),'#fbf3e2',0,2.1,0.31);cf.rotation.x=Math.PI/2;add(G0,box(0.03,0.2,0.02),'#2f2745',0,2.16,0.35);add(G0,cyl(0.1,0.03),'#f2c14e',0,1.0,0.32).rotation.x=Math.PI/2;add(G0,box(0.03,0.7,0.02),'#f2c14e',0,1.35,0.32);
obj('gclock','괘종시계',-9.4,3.2,-11.4,-9.4,-10.1,'똑딱, 똑딱. 추만 흔들리고 있어요.');
add(room,box(3.2,0.03,2.2),'#c0392b',4,1.52,-9.2);add(room,box(2.8,0.035,1.8),'#f2c14e',4,1.52,-9.2);
var dg=at(0,0,0,UP);
'''+DOORT+r'''
pic(dg,1.5,2.2,null,-13,1.15,-11.985).material=new THREE.MeshBasicMaterial({color:'#fff0b8'});
var doorP=new THREE.Group();doorP.position.set(-13.8,0,-11.93);dg.add(doorP);
var doorM=new THREE.Mesh(box(1.6,2.3,0.12),TXM(doorT));doorM.position.set(0.8,1.15,0);doorM.castShadow=true;doorP.add(doorM);
add(doorP,S,'#e0b040',1.42,1.1,0.1,0.07,0.07,0.07);
add(dg,box(1.9,0.16,0.2),'#e0b040',-13,2.38,-11.91);add(dg,box(0.14,2.4,0.2),'#e0b040',-13.88,1.2,-11.91);add(dg,box(0.14,2.4,0.2),'#e0b040',-12.12,1.2,-11.91);
sign('나가는 문',-13,UP+2.66,-11.96,1.2);
'''+PATHJS+r'''
function goTo(o,x,z){var r=route(o.pos.x,o.pos.z,x,z),q=r.shift();o.path=r;o.target.set(q[0],0,q[1]);}
function walk(o,dt,t,sp){var m=step(o,dt,t,sp);if(!m&&o.path&&o.path.length){var q=o.path.shift();o.target.set(q[0],0,q[1]);return true;}return m;}
function clampPt(x,z){x=Math.max(-17.3,Math.min(17.3,x));z=Math.max(-11.4,Math.min(11.5,z));if(blocked(x,z)){var c=nearCell(x,z);return [gx(c%GXN),gz(Math.floor(c/GXN))];}return [x,z];}
'''
# ---- game text and positions ----
g=rep(g,"return o.zone===z&&!o.clue&&o.id!=='body';","return o.zone===z&&!o.clue&&o.id!=='body'&&o.id!=='pc';")
g=cut(g,"var CLUES=[","(function(){function pick(z)",r'''var CLUES=[
{topic:'고대 올림픽',text:'고대 올림픽은 기원전 776년, 그리스의 올림피아에서 처음 열렸습니다. 4년마다 한 번씩 열렸고, 대회 기간에는 전쟁도 멈췄다고 합니다.'},
{topic:'근대 올림픽',text:'근대 올림픽 제1회 대회는 1896년 그리스 아테네에서 열렸습니다. 프랑스의 쿠베르탱이 올림픽을 다시 살리자고 제안했습니다.'},
{topic:'우리나라의 올림픽',text:'1988년 서울에서 제24회 하계 올림픽이 열렸습니다. 2018년에는 평창에서 동계 올림픽이 열렸습니다.'},
{topic:'올림픽의 상징',text:'오륜기의 동그라미 다섯 개는 다섯 대륙을 뜻합니다. 올림픽 표어는 "더 빨리, 더 높이, 더 힘차게 — 다 함께"입니다.'}];
''')
g=rep(g,"var DOOR={id:'door',name:'나가는 문',v:new THREE.Vector3(-15,1.3,-12.85),stand:[-15,-11.3]};","var DOOR={id:'door',name:'나가는 문',v:new THREE.Vector3(-13,2.8,-11.85),stand:[-13,-10.4]};")
g=rep(g,"DOOR.gem.position.set(-15,3.3,-12.5)","DOOR.gem.position.set(-13,4.8,-11.5)")
g=cut(g,"var BX=25.6,BZ=-12.4,PARTS=[","var ring=new THREE.Mesh","var PARTS=PINS.map(function(q){return {name:q[0],key:q[1],v:new THREE.Vector3(BX+q[2],q[3],-11.8)};});\n")
g=rep(g,"goTo(player,BX,BZ+2.2);","goTo(player,BX,-9.4);")
g=rep(g,"goTo(n,BX-1.6+i*1.4,BZ+3.6);","goTo(n,BX-1.6+i*1.4,-8.2);")
g=rep(g,"goTo(o,-15+((i%2)?0.55:-0.55),-11.0+i*0.55);","goTo(o,-13+((i%2)?0.55:-0.55),-10.6+i*0.5);")
g=rep(g,"goTo(teacher,8.5,-8);","goTo(teacher,1,6.4);")
g=rep(g,"q:'농구에서 공을 들고 세 걸음 이상 걸으면 무슨 반칙일까요?',ans:['트래블링','트레블링','트래블링반칙','트레블링반칙','워킹'],hints:['모둠 수첩에서 [농구 규칙 쪽지]를 다시 읽어 보세요.','쪽지의 첫 번째 반칙 이름입니다.','네 글자이고 \"트\"로 시작해 \"링\"으로 끝납니다.']","q:'근대 올림픽 제1회 대회가 열린 도시는 어디일까요?',ans:['아테네','그리스아테네','아테네그리스'],hints:['모둠 수첩에서 [근대 올림픽 쪽지]를 다시 읽어 보세요.','그리스의 수도입니다.','세 글자이고 \"아\"로 시작해 \"네\"로 끝납니다.']")
g=rep(g,"q:'배구에서 한 팀은 공을 몇 번 안에 상대 코트로 넘겨야 할까요?'","q:'고대 올림픽이 처음 열린 해는 기원전 몇 년일까요?'")
g=rep(g,"""[['"3번 안이야!" 하고 알려 주기',function(){unlockNext(NAMES[n.kind]+'가 3번이라고 썼어요. 정답!');},1]]""","""[['"기원전 776년이야!" 하고 알려 주기',function(){unlockNext(NAMES[n.kind]+'가 776년이라고 썼어요. 정답!');},1]]""")
g=rep(g,"q:'골키퍼가 아닌 선수가 손으로 건드리면 반칙이 되는 공을 공 보관대에서 직접 눌러 보세요.',hints:['모둠 수첩에서 [축구 규칙 쪽지]를 다시 읽어 보세요.','보관대 위 칸을 살펴보세요.','흰 바탕에 검은 점이 있는 공입니다.']","q:'1988년에 하계 올림픽이 열린 도시를 2층 세계 지도에서 직접 눌러 보세요.',hints:['모둠 수첩에서 [우리나라의 올림픽 쪽지]를 다시 읽어 보세요.','지도의 오른쪽, 아시아를 살펴보세요.','우리나라의 수도입니다.']")
g=rep(g,"[['용구 창고의 공 보관대로 가기',","[['2층 세계 지도로 가기',")
g=rep(g,"$('note').textContent='공 보관대에서 알맞은 공을 누르세요';","$('note').textContent='세계 지도에서 알맞은 도시의 핀을 누르세요';")
g=rep(g,"if(pt.name==='축구공'){","if(pt.name==='서울'){")
g=rep(g,"BM.sc.forEach(","BM.seoul.forEach(")
g=rep(g,"showCard('win','체육관 탈출!',","showCard('win','도서관 탈출!',")
g=rep(g,"두 번째 열쇠 조각을 얻었습니다.","세 번째 열쇠 조각을 얻었습니다.")
g=rep(g,"toast('그건 '+pt.name+'이에요. 다시 찾아보세요');","toast('거기는 '+pt.name+'입니다. 다시 찾아보세요');")
g=rep(g,"say(['오호, 피구를 이기고 여기까지 들어왔군. 제법인데?','하지만 체육관은 내 구역이다. 문은 이미 잠갔다!','이번 수행평가 주제는 경기 규칙이다. 쪽지 4장을 구석구석 숨겨 두었다.','강당, 용구 창고, 화장실까지 다 뒤져야 할 거다. 쪽지를 다 모아서 자물쇠 5개를 풀어라. 규칙을 모르면 못 나간다. 하하하!']","say(['쉿! 도서관에서는 조용히 해라. 테니스 좀 쳤다고 우쭐대기는.','이번 수행평가 주제는 체육의 역사다. 쪽지 4장을 책 사이사이에 숨겨 두었다.','서가 골목과 열람석, 계단 위 2층까지 다 뒤져야 할 거다.','못 찾겠으면 도서 검색대라도 써 보든가. 자물쇠 5개를 풀기 전에는 못 나간다. 하하하!']")
g=rep(g,"banner('체육관',1500)","banner('도서관',1500)")
g=rep(g,"강당과 용구 창고, 화장실에 숨겨진 쪽지 4장을 모두 모아야","서가와 열람석, 2층에 숨겨진 쪽지 4장을 모두 모아야")
g=rep(g,"강당, 용구 창고, 화장실의 물건을 눌러서 살펴보세요. 쪽지 4장이 숨어 있습니다","서가, 열람석, 2층의 물건을 눌러서 살펴보세요. 쪽지 4장이 숨어 있습니다")
g=rep(g,"function trigger(o){if(done)return;","var pcT=-99;function trigger(o){if(done)return;\nif(o.id==='pc'){see(o);hud();sfx('look');var rs=CLUES.filter(function(c){return !c.found;});if(!rs.length){showCard('info','도서 검색대','검색어: 체육의 역사\\n\\n검색 결과가 없습니다. 쪽지를 이미 다 찾았습니다.',[['확인',null,1]]);return;}\nif(gt-pcT<40){showCard('info','도서 검색대','화면이 꺼져 있습니다. '+Math.ceil(40-(gt-pcT))+'초 뒤에 다시 켜집니다.',[['확인',null,1]]);return;}\npcT=gt;var c9=rs[Math.floor(Math.random()*rs.length)];showCard('info','도서 검색대','검색어: 체육의 역사\\n\\n검색 결과 1건\\n자료가 있는 곳: '+c9.at.name+'\\n\\n화면이 지직거리더니 꺼졌습니다. 40초 뒤에 다시 검색할 수 있습니다.',[['확인',null,1]]);return;}")
g=rep(g,"ray.setFromCamera(mp,cam);var hh=ray.intersectObject(floor);","ray.setFromCamera(mp,cam);var hh=ray.intersectObject(floor),h2=ray.intersectObject(floor2);if(h2.length&&h2[0].point.z<-6.2)hh=h2;")
L=rep(L,"flash('sc','#ffd34d')","flash('seoul','#ffd34d')")
L=rep(L,"tp.set(2.2,1.9,tall?-2.6:-4.6);tl.set(0,1.75,-8.2);","tp.set(3.2,1.9,tall?3.4:1.5);tl.set(1,1.75,-2.5);")
L=rep(L,"tp.set(-10.9,tall?6:4.2,tall?-5.4:-7.2);tl.set(-15,1.1,-12.4);","tp.set(-9.2,tall?7.6:5.8,tall?-4.2:-6.0);tl.set(-13,2.6,-11.6);")
L=rep(L,"tp.set(BX,2.3,BZ+(tall?6.4:4.8));tl.set(BX,1.2,BZ);","tp.set(BX,3.7,BZ+(tall?8.2:6.2));tl.set(BX,3.2,BZ);")
L=rep(L,"tp.set(p.x,tall?15:11.5,p.z+(tall?13:10.5));tl.set(p.x,0.5,p.z-0.8);","tp.set(p.x,(tall?15:11.5)+fy,p.z+(tall?13:10.5));tl.set(p.x,0.5+fy,p.z-0.8);")
L=rep(L,"else if(mode===1){tp.set(p.x-fx*4,2.7,p.z-fz*4);tl.set(p.x+fx*2,1.0,p.z+fz*2);}","else if(mode===1){tp.set(p.x-fx*4,2.7+fy,p.z-fz*4);tl.set(p.x+fx*2,1.0+fy,p.z+fz*2);}")
L=rep(L,"else{tp.set(p.x+fx*0.3,1.15,p.z+fz*0.3);tl.set(p.x+fx*5,1.0,p.z+fz*5);}","else{tp.set(p.x+fx*0.3,1.15+fy,p.z+fz*0.3);tl.set(p.x+fx*5,1.0+fy,p.z+fz*5);}")
L=rep(L,"goTo(o,(Math.random()*2-1)*17,-8+Math.random()*19);","goTo(o,(Math.random()*2-1)*15,4.8+Math.random()*6);")
L=rep(L,"var p=player.pos,fx=Math.sin(player.face)","[player,teacher].concat(npcs).forEach(function(o){o.g.position.y=floorY(o.pos.x,o.pos.z);});var fy=player.g.position.y;\nvar p=player.pos,fx=Math.sin(player.face)")
L=rep(L,"a1=area(ap.x),a2=area(ax);if(a1!==a2){var dq=a1?DR[a1][0]:DR[a2][0];ax=dq[0];az=dq[1];}","wp9=route(ap.x,ap.z,arrTo.stand[0],arrTo.stand[1]);if(wp9.length>1||Math.hypot(wp9[0][0]-ap.x,wp9[0][1]-ap.z)>0.6){ax=wp9[0][0];az=wp9[0][1];}")
L=rep(L,"arrow.position.set(ap.x+(fp?afx*2.4:0),(fp?1.5:3.0)+Math.sin(t*14)*0.08,","arrow.position.set(ap.x+(fp?afx*2.4:0),(fp?1.5:3.0)+floorY(ap.x,ap.z)+Math.sin(t*14)*0.08,")
CHARS=rep(CHARS,"makeChar('r',0,-8.2,2,0)","makeChar('r',1,-2.5,2,0)")
CHARS=rep(CHARS,"makeChar('b',0,5,0,0)","makeChar('b',0,7,0,0)")
CHARS=rep(CHARS,"makeChar('b',-3,4.5,3,10),makeChar('b',3,5,1,7),makeChar('b',1.5,6.6,2,8)","makeChar('b',-3,6.4,3,10),makeChar('b',3,7,1,7),makeChar('b',1.5,8.6,2,8)")
H=rep(H,'<title>체육관 탈출 체험판</title>','<title>도서관 탈출 체험판</title>')
H=rep(H,'<span id="room">체육관</span>','<span id="room">도서관</span>')
H=rep(H,'마지막 수행평가 · 체육관 체험판','마지막 수행평가 · 도서관 체험판')
H=re.sub(r'(<meta name="claude:se[^>]*content=")[^"]*"',lambda m:m.group(1)+'체육 지식 방탈출 게임의 세 번째 방 체험판. 서가 골목과 열람석, 계단으로 올라가는 2층이 있는 3D 도서관을 걸어 다니며 숨겨진 쪽지 네 장을 찾고, 체육의 역사·수학·상식 자물쇠 다섯 개를 풀어 문을 연다. 도서 검색대가 쪽지 위치를 알려 주고, 마지막 자물쇠는 세계 지도에서 도시를 고른다."',H)
script=A2+HELP+ROOM+TOON+CHARS+g+STEP+L+'''}
var booted=false;function go(){if(booted)return;booted=true;document.body.style.visibility='visible';boot();}
try{var txt=document.documentElement.textContent;Promise.all([document.fonts.load('400 40px Jua',txt),document.fonts.load('400 16px Jua','0123456789 ×·:/!?')]).then(go,go);}catch(e){go();}
setTimeout(go,7000);
'''
open('index.html','w',encoding='utf-8').write(H+script+'</script>\n</body>\n</html>\n')
open('chk.js','w',encoding='utf-8').write(script);open('path.js','w',encoding='utf-8').write(PATHJS)
objs=re.findall(r"obj\('(\w+)'\+?i?,?[^;]*?\);",ROOM)
print(len(script),'체육관' in script, '공 보관대' in script)
