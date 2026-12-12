import os,re
os.chdir('/home/claude/lib');ns={};exec(open('build.py',encoding='utf-8').read(),ns);os.chdir('/home/claude/caf')
PRE2,WIN,DOORT,A2,HELP,TOON,STEP,PATHJS=[ns[k] for k in ['PRE2','WIN','DOORT','A2','HELP','TOON','STEP','PATHJS']]
g,L,CHARS,H=ns['g'],ns['L'],ns['CHARS'],ns['H']
def rep(s,a,b,n=1):
    assert s.count(a)==n,(s.count(a),a[:70]); return s.replace(a,b)
def cut(s,a,b,new):
    i=s.index(a);j=s.index(b,i);return s[:i]+new+s[j:]
TX=[-13,-4.5,4.5,13];TZ=[2.4,8.4]
OB=[[-14.5,8.5,-5.6,-4.6],[-20,-14.5,-5.4,-4.8],[12.8,20,-7.2,-6.8],[12.8,13.2,-14,-11.4],[12.8,13.2,-9.6,-7],[-4,0,-10.5,-9.1],[-12.8,-11.2,-12.3,-10.7]]+[[x-3,x+3,z-1.5,z+1.5] for x in TX for z in TZ]
P=cut(PATHJS,"var OB=[","function blocked(","var OB="+str(OB).replace(' ','')+";\n")
P=rep(P,"if(!(x>=-17.4&&x<=17.4&&z>=-11.5&&z<=11.6))return true;","if(!(x>=-19.4&&x<=19.4&&z>=-13.5&&z<=11.6))return true;")
P=rep(P,"var GS=0.5,GXN=71,GZN=48,FREE=[];","var GS=0.5,GXN=79,GZN=52,FREE=[];")
P=rep(P,"function gx(i){return -17.5+i*GS;}function gz(j){return -11.75+j*GS;}","function gx(i){return -19.5+i*GS;}function gz(j){return -13.75+j*GS;}")
P=rep(P,"Math.round((x+17.5)/GS),cj=Math.round((z+11.75)/GS)","Math.round((x+19.5)/GS),cj=Math.round((z+13.75)/GS)")
P=P.replace("35+24*GXN","39+38*GXN");assert "35+24" not in P
P=cut(P,"function floorY(x,z){","\n","function floorY(x,z){return 0;}")
ROOM=PRE2+r'''
var room=new THREE.Group();scene.add(room);
var tileT=ctex(128,128,function(g,w,h){g.fillStyle='#f3ead6';g.fillRect(0,0,w,h);g.fillStyle='#bcd9e6';g.fillRect(0,0,64,64);g.fillRect(64,64,64,64);g.strokeStyle='rgba(120,110,90,.35)';g.lineWidth=2;g.strokeRect(0,0,64,64);g.strokeRect(64,64,64,64);g.strokeRect(64,0,64,64);g.strokeRect(0,64,64,64);},[20,13]);
var kitT=ctex(64,64,function(g,w,h){g.fillStyle='#a9aeb8';g.fillRect(0,0,w,h);g.strokeStyle='#8a8f9a';g.lineWidth=3;g.strokeRect(0,0,w,h);},[26,7]);
function slab(w,d,x,z,t,y){var m=new THREE.Mesh(box(w,0.4,d),TXM(t));m.position.set(x,(y||0)-0.2,z);m.receiveShadow=true;room.add(m);return m;}
slab(40.5,26.5,0,-1,tileT);var kf=new THREE.Mesh(new THREE.PlaneGeometry(32.8,8.6),TXM(kitT));kf.rotation.x=-Math.PI/2;kf.position.set(-3.6,0.006,-9.9);kf.receiveShadow=true;room.add(kf);
var ff=new THREE.Mesh(new THREE.PlaneGeometry(7,7),new THREE.MeshLambertMaterial({color:'#cfeaf7'}));ff.rotation.x=-Math.PI/2;ff.position.set(16.7,0.008,-10.5);ff.receiveShadow=true;room.add(ff);
var floor=new THREE.Mesh(new THREE.PlaneGeometry(90,60),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));floor.rotation.x=-Math.PI/2;floor.position.y=0.001;room.add(floor);
var floor2=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({transparent:true,opacity:0}));floor2.position.set(0,-50,0);room.add(floor2);
function wall(w,h,d,x,z,rp){tbox(room,w,h,d,wallT(rp||Math.max(1,(w+d)/3.2)),x,h/2,z);add(room,box(w+0.14,0.24,d+0.14),'#e0b040',x,h+0.12,z);}
wall(40.5,2.8,0.5,0,-14.25);wall(0.5,2.8,26.5,-20.25,-1);wall(0.5,2.8,26.5,20.25,-1);
var OBJ=[];function obj(id,name,x,y,z,sx,sz,msg){OBJ.push({id:id,name:name,v:new THREE.Vector3(x,y,z),stand:[sx,sz],msg:msg,zone:(x>13&&z<-7)?2:z<-6?1:0});}
function at(x,z,ry,y){var g=new THREE.Group();g.position.set(x,y||0,z);g.rotation.y=ry||0;room.add(g);return g;}
function sh(m){m.castShadow=true;return m;}
function sign(text,x,y,z,w,col,ry,fs){return pic(room,w||1.3,0.4,ctex(360,110,function(g,W,Hh){g.fillStyle=col||'#fbf3e2';rr(g,4,4,W-8,Hh-8,18);g.fill();g.strokeStyle='#2f2745';g.lineWidth=8;g.stroke();g.fillStyle='#2f2745';g.font=(fs||52)+'px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText(text,W/2,60);}),x,y,z,ry);}
var G0,ST='#c9ced8',ST2='#9aa1ad';
/* 배식대 */
sh(add(room,box(23,1.0,1.0),ST,-3,0.5,-5.1));add(room,box(23.1,0.06,1.1),'#e6e9ef',-3,1.03,-5.1);add(room,box(23,0.06,0.4),ST2,-3,0.8,-4.4);for(var rx=-14;rx<=8;rx+=2.75)add(room,box(0.06,0.8,0.06),ST2,rx,0.4,-4.25);
var gl=new THREE.Mesh(box(13,0.7,0.05),new THREE.MeshLambertMaterial({color:'#bfe6f7',transparent:true,opacity:0.3}));gl.position.set(-5,1.75,-4.75);gl.rotation.x=-0.35;room.add(gl);[-11.5,-5,1.5].forEach(function(x){add(room,box(0.06,0.9,0.06),ST2,x,1.5,-5.0);});
sh(add(room,box(5.5,1.0,0.6),'#e6dcc6',-17.25,0.5,-5.1));add(room,box(5.6,0.08,0.7),'#a8703f',-17.25,1.04,-5.1);
var BX=-5,BZ=-5.1,BM={},FOODS=[['사과','apple'],['밥','rice'],['사탕','candy'],['불고기','meat'],['우유','milk'],['시금치나물','veg']].map(function(q,i){var x=BX-5+i*2,gp=at(x,-5.1,0,1.06),ms=[];add(gp,box(1.5,0.16,0.8),ST2,0,0.08,0);
function bl(c,px,py,pz,sx,sy,sz){var m=add(gp,S,c,px,py,pz,sx,sy,sz);ms.push(m);return m;}
if(q[1]==='rice'){bl('#fbf7ee',0,0.2,0,0.62,0.2,0.3);}
if(q[1]==='meat'){[[-0.3,0],[0.05,0.1],[0.35,-0.05],[-0.05,-0.15]].forEach(function(p){bl('#8a5733',p[0],0.2,p[1],0.26,0.12,0.2);});}
if(q[1]==='veg'){[[-0.3,0.05],[0.05,-0.08],[0.35,0.06]].forEach(function(p){bl('#3f9a6c',p[0],0.2,p[1],0.28,0.1,0.22);});}
if(q[1]==='apple'){[[-0.4,0],[0,0.05],[0.4,-0.02]].forEach(function(p){bl('#e2574c',p[0],0.3,p[1],0.19,0.19,0.19);});}
if(q[1]==='milk'){[[-0.4,'#ffffff'],[0,'#ffffff'],[0.4,'#ffffff']].forEach(function(p){var m=add(gp,box(0.24,0.36,0.24),p[1],p[0],0.34,0);ms.push(m);add(gp,box(0.25,0.1,0.25),'#4c8fe6',p[0],0.3,0);});}
if(q[1]==='candy'){[['#ff9fb2',-0.4,0.1],['#ffd34d',-0.1,-0.1],['#8f74dc',0.2,0.1],['#ff9fb2',0.45,-0.08]].forEach(function(p){bl(p[0],p[1],0.24,p[2],0.12,0.12,0.12);});}
BM[q[1]]=ms;sign(q[0],x,0.6,-4.58,1.5,'#fff6d6',0,q[0].length>4?40:52);return [q[0],q[1],x];});
obj('body','배식대',BX,1.3,-5.1,BX,-3.3,'음식 통마다 이름표가 붙어 있어요.');
G0=at(-15.6,-3.9);sh(add(G0,box(0.9,0.9,0.7),ST2,0,0.45,0));for(var tk=0;tk<6;tk++)add(G0,box(0.8,0.04,0.6),tk%2?'#d9dde6':'#c3c8d4',0,0.94+tk*0.05,0);
obj('trays','식판 더미',-15.6,1.1,-3.9,-15.6,-2.8,'식판을 한 장씩 들춰 봤어요. 물기만 남아 있어요.');
G0=at(6.9,-3.9);sh(add(G0,box(1.0,0.95,0.6),ST2,0,0.47,0));[-0.25,0.25].forEach(function(x){add(G0,cyl(0.16,0.3),ST,x,1.1,0);for(var k=0;k<4;k++)add(G0,box(0.02,0.3,0.02),'#e6e9ef',x-0.08+k*0.05,1.3,(k%2)*0.05);});
obj('spoon','수저통',6.9,1.2,-3.9,6.9,-2.8,'숟가락과 젓가락뿐이에요. 짝이 안 맞는 젓가락도 있어요.');
/* 식탁 */
function tbl(x,z,k){var gp=at(x,z);sh(add(gp,box(6,0.1,1.4),'#f3eee6',0,0.8,0));add(gp,box(6,0.08,0.45),'#4c8fe6',0,0.45,-1.1);add(gp,box(6,0.08,0.45),'#4c8fe6',0,0.45,1.1);[[-2.7,-0.5],[2.7,-0.5],[-2.7,0.5],[2.7,0.5]].forEach(function(q){add(gp,box(0.1,0.76,0.1),ST2,q[0],0.38,q[1]);});[[-2.7,-1.1],[2.7,-1.1],[-2.7,1.1],[2.7,1.1]].forEach(function(q){add(gp,box(0.08,0.42,0.08),ST2,q[0],0.21,q[1]);});
if(k===1){add(gp,box(0.8,0.04,0.6),ST,-1.2,0.87,0);add(gp,S,'#fbf7ee',-1.4,0.93,0.05,0.14,0.07,0.12);add(gp,S,'#3f9a6c',-1.0,0.92,-0.1,0.12,0.05,0.1);}
if(k===2){add(gp,cyl(0.09,0.2),'#bfe6f7',1.5,0.95,0.1);add(gp,box(0.24,0.3,0.24),'#ffffff',0.6,1.0,-0.1);}
if(k===3){add(gp,box(0.5,0.04,0.36),'#fbf3e2',0,0.87,0);add(gp,S,'#e2574c',1.9,0.98,0.2,0.14,0.14,0.14);}
if(k===4){add(gp,box(0.8,0.04,0.6),ST,2.0,0.87,0.1);add(gp,box(0.3,0.02,0.02),'#e6e9ef',2.0,0.9,0.3);}}
[-13,-4.5,4.5,13].forEach(function(x,i){[2.4,8.4].forEach(function(z,j){tbl(x,z,(i*2+j)%5);});});
obj('t0','창가 식탁',13,1.0,8.4,13,6.5,'누가 흘린 밥풀이 말라붙어 있어요.');
obj('t1','가운데 식탁',-4.5,1.0,2.4,-4.5,4.3,'식탁 밑에 껌이 붙어 있어요. 못 본 걸로 해요.');
obj('t2','선생님 식탁',13,1.0,2.4,13,4.3,'선생님이 남긴 우유가 있어요. 유통기한은 보지 않기로 해요.');
obj('t3','구석 식탁',-13,1.0,8.4,-13,6.5,'의자 밑까지 들여다봤어요. 떨어진 숟가락뿐이에요.');
/* 왼쪽 벽 */
add(room,box(0.2,1.0,3.0),'#2f2745',-19.95,1.5,1.5);add(room,box(0.9,0.08,3.2),ST,-19.5,0.98,1.5);sign('퇴식구',-19.94,2.3,1.5,1.3,'#fbf3e2',Math.PI/2);
obj('ret','퇴식구',-19.6,1.3,1.5,-18.3,1.5,'안을 들여다봤어요. 식판만 줄줄이 쌓여 있어요.');
add(room,cyl(0.42,0.9),'#4c8fe6',-18.7,0.45,4.6);add(room,cyl(0.45,0.06),'#2f6fd0',-18.7,0.93,4.6);
obj('waste','잔반통',-18.7,0.9,4.6,-17.4,5.2,'으, 냄새! 얼른 뚜껑을 닫았어요.');
G0=at(-19.3,10);add(G0,box(0.7,1.3,0.7),'#f3eee6',0,0.65,0);var jug=new THREE.Mesh(cyl(0.26,0.6),new THREE.MeshLambertMaterial({color:'#7fd0ff',transparent:true,opacity:0.6}));jug.position.set(0,1.6,0);G0.add(jug);
obj('cool','정수기',-19.3,1.2,10,-18,10,'물이 꼴꼴꼴. 컵 받침에는 아무것도 없어요.');
G0=at(-19.45,-2.4);add(G0,box(0.7,0.2,2.6),'#ffffff',0,0.9,0);add(G0,box(0.5,0.9,2.4),'#e6e2d8',-0.05,0.45,0);[-0.7,0.7].forEach(function(z){add(G0,cyl(0.03,0.24),ST2,-0.2,1.1,z);});add(G0,box(0.2,0.14,0.2),'#f2b632',0.1,1.05,0);
obj('wash','손 씻는 곳',-19.4,1.1,-2.4,-18,-2.4,'비누가 미끄덩. 손만 깨끗해졌어요.');
/* 오른쪽 벽 */
pic(room,2.6,1.9,ctex(416,304,function(g,w,h){g.fillStyle='#fbf3e2';g.fillRect(0,0,w,h);g.fillStyle='#4cb87a';g.fillRect(0,0,w,52);g.fillStyle='#fff';g.font='34px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText('오늘의 식단표',w/2,28);g.strokeStyle='#2f2745';g.lineWidth=3;for(var r=0;r<5;r++){g.strokeRect(14,64+r*46,w-28,46);g.fillStyle='#2f2745';g.font='24px '+FONT;g.textAlign='left';g.fillText(['밥 · 미역국','불고기','시금치나물','배추김치','사과 · 우유'][r],28,88+r*46);}}),19.96,1.7,2,-Math.PI/2);
obj('pc','오늘의 식단표',19.9,1.7,2,18.5,2,'');
pic(room,2.2,2.2,ctex(360,360,function(g,w,h){g.fillStyle='#fbf3e2';g.fillRect(0,0,w,h);g.fillStyle='#2f2745';g.font='30px '+FONT;g.textAlign='center';g.fillText('식품 구성 자전거',w/2,36);var cs=['#f2b632','#e2574c','#4cb87a','#f08a3c','#4c8fe6','#8f74dc'];for(var i=0;i<6;i++){g.fillStyle=cs[i];g.beginPath();g.moveTo(180,200);g.arc(180,200,130,i*Math.PI/3,(i+1)*Math.PI/3);g.closePath();g.fill();}g.fillStyle='#fbf3e2';g.beginPath();g.arc(180,200,36,0,7);g.fill();g.strokeStyle='#2f2745';g.lineWidth=6;g.beginPath();g.arc(180,200,130,0,7);g.stroke();}),19.96,1.75,7,-Math.PI/2);
obj('poster','식품 구성 자전거 포스터',19.9,1.7,7,18.5,7,'여섯 가지 색 칸이 그려져 있어요. 뒤에는 아무것도 없어요.');
'''+WIN+r'''
pic(room,2.7,1.7,winT,19.96,1.72,10.6,-Math.PI/2,true);add(room,box(0.16,0.1,2.9),'#fbf3e2',19.92,0.83,10.6);
obj('win0','창문',19.9,1.7,10.6,18.5,10.6,'창문은 잠겨 있어요. 급식차가 텅 빈 채 서 있어요.');
G0=at(17.6,-4.6);sh(add(G0,box(1.2,0.5,0.9),'#4c8fe6',0,0.25,0));add(G0,box(1.2,0.5,0.9),'#4c8fe6',0.1,0.75,0.05);[-0.3,0,0.3].forEach(function(x){add(G0,box(0.24,0.3,0.24),'#ffffff',x,1.1,0);});
obj('milkbox','우유 상자',17.6,0.9,-4.6,16.3,-3.7,'빈 우유갑만 가득해요. 딸기우유는 누가 다 가져갔어요.');
sh(add(room,box(0.6,0.7,0.5),'#c99a62',8,0.35,11.6));add(room,box(0.3,0.03,0.06),'#2f2745',8,0.71,11.6);sign('건의함',8,0.36,11.87,0.56,'#fbf3e2',0,44);
obj('sug','건의함',8,0.6,11.6,8,10.5,'쪽지가 가득해요. 전부 "돈가스 더 주세요"예요.');
/* 조리실 */
G0=at(-12,-11.5);sh(add(G0,cyl(0.8,1.0),ST,0,0.5,0));add(G0,cyl(0.84,0.08),ST2,0,1.04,0);add(G0,S,'#2f2745',0,1.14,0,0.12,0.08,0.12);add(G0,box(0.3,0.08,0.1),'#2f2745',-0.95,0.8,0);add(G0,box(0.3,0.08,0.1),'#2f2745',0.95,0.8,0);
obj('pot','큰 솥',-12,1.1,-11.5,-12,-9.9,'뚜껑을 열어 봤어요. 미역국 냄새만 남아 있어요.');
G0=at(-7,-13);sh(add(G0,box(1.4,1.1,1.0),'#f3eee6',0,0.55,0));add(G0,box(1.3,0.14,0.9),'#e2574c',0,1.17,0);add(G0,box(0.3,0.16,0.04),'#2f2745',0,0.7,0.51);
obj('rice','대형 밥솥',-7,1.1,-13,-7,-11.5,'밥알 하나 안 남았어요. 오늘 급식이 맛있었나 봐요.');
G0=at(-2,-9.8);sh(add(G0,box(4,0.95,1.4),ST,0,0.47,0));add(G0,box(4.1,0.06,1.5),'#e6e9ef',0,0.98,0);add(G0,box(0.9,0.06,0.6),'#c99a62',-1.0,1.04,0);add(G0,box(0.06,0.02,0.4),'#e6e9ef',-0.7,1.08,0.05);add(G0,S,'#f08a3c',0.6,1.1,0.1,0.1,0.1,0.26);add(G0,S,'#f08a3c',0.9,1.1,-0.1,0.1,0.1,0.26);add(G0,cyl(0.3,0.2),ST2,1.5,1.1,0);
obj('isl','조리대',-2,1.1,-9.8,-2,-8.3,'도마 위에 당근이 썰다 만 채로 있어요.');
G0=at(3,-13.3);sh(add(G0,box(2.6,0.95,0.9),ST,0,0.47,0));add(G0,box(1.0,0.1,0.6),ST2,-0.6,0.96,0);add(G0,box(1.0,0.1,0.6),ST2,0.6,0.96,0);add(G0,cyl(0.03,0.4),ST2,0,1.2,-0.3);add(G0,box(0.06,0.06,0.3),ST2,0,1.4,-0.15);
obj('sink','싱크대',3,1.1,-13.2,3,-11.8,'수세미와 고무장갑이 걸려 있어요.');
G0=at(8,-13.2);sh(add(G0,box(1.8,1.6,1.1),ST,0,0.8,0));add(G0,box(1.6,0.6,0.04),'#2f2745',0,1.1,0.56);add(G0,box(0.2,0.1,0.04),'#4cb87a',0.6,0.5,0.56);
obj('dish','식기세척기',8,1.2,-13.1,8,-11.6,'문을 열었더니 김이 훅 나와요. 안경이 뿌옇게 됐어요.');
add(room,box(0.3,0.06,2.4),'#8a5733',-19.8,1.6,-9.6);add(room,box(0.3,0.06,2.4),'#8a5733',-19.8,1.0,-9.6);['#e2574c','#f2b632','#fbf3e2','#3f9a6c','#8a5733'].forEach(function(c,i){add(room,cyl(0.11,0.3),c,-19.8,1.78,-10.5+i*0.44);add(room,cyl(0.1,0.24),c,-19.8,1.15,-10.3+i*0.4);});
obj('spice','양념 선반',-19.8,1.5,-9.6,-18.3,-9.6,'고춧가루 통을 열었다가 재채기만 했어요.');
[[-16.4,-7.3,0.1],[-15.6,-7.2,-0.2],[-16,-7.25,0.4]].forEach(function(q,i){var sk=add(room,S,'#e6dcc6',q[0],0.28+(i===2?0.4:0),q[1],0.5,0.26,0.36);sk.rotation.y=q[2];sk.castShadow=true;});
obj('sack','쌀 포대',-16,0.7,-7.3,-16,-8.6,'포대 사이에 손을 넣어 봤어요. 쌀알만 만져져요.');
add(room,box(0.08,0.08,1.6),'#8a5733',12.72,1.7,-8.3);['#fbf3e2','#ff9fb2','#fbf3e2'].forEach(function(c,i){add(room,box(0.06,0.9,0.44),c,12.66,1.2,-8.8+i*0.5);});
obj('apron','앞치마 걸이',12.7,1.3,-8.3,11.4,-8.3,'앞치마 주머니를 뒤져 봤어요. 머리망이 나왔어요.');
/* 냉장고 */
sh(add(room,box(7.3,1.0,0.4),'#dfeef6',16.6,0.5,-7));add(room,box(7.4,0.1,0.5),'#9fd0e8',16.6,1.05,-7);
add(room,box(0.4,2.5,2.6),'#dfeef6',13,1.25,-12.7);add(room,box(0.4,2.5,2.6),'#dfeef6',13,1.25,-8.3);add(room,box(0.4,0.5,1.8),'#dfeef6',13,2.25,-10.5);
var fd=add(room,box(0.12,2.0,1.7),ST,12.3,1.0,-11.5);fd.rotation.y=0.9;add(room,box(0.06,0.4,0.08),ST2,11.9,1.1,-11.1);sign('냉장고',16.6,0.55,-6.78,1.5,'#cfeaf7');
add(room,box(6.6,0.08,0.7),ST2,16.6,1.2,-13.5);add(room,box(6.6,0.08,0.7),ST2,16.6,0.5,-13.5);[13.6,16.6,19.6].forEach(function(x){add(room,box(0.08,1.6,0.08),ST2,x,0.8,-13.2);});
[['#e2574c',18.4,-12.4],['#c0392b',19.0,-12.0]].forEach(function(q){sh(add(room,cyl(0.38,0.8),q[0],q[1],0.4,q[2]));add(room,cyl(0.4,0.06),'#fbf3e2',q[1],0.83,q[2]);});
obj('kimchi','김치 통',18.6,0.9,-12.2,17.3,-11.4,'뚜껑을 열자 시큼한 냄새가 확 올라와요.');
[0,1,2].forEach(function(k){add(room,box(0.9,0.08,0.6),'#e6dcc6',16+ (k-1)*1.0,1.28+0,-13.5);for(var e=0;e<4;e++)add(room,S,'#fbf3e2',15.7+(k-1)*1.0+e*0.2,1.38,-13.5,0.08,0.1,0.08);});
obj('egg','달걀판',16,1.4,-13.4,16,-11.9,'달걀을 세어 봤어요. 서른 개, 전부 그냥 달걀이에요.');
sh(add(room,box(1.1,0.5,0.8),'#bfe6f7',18.9,0.25,-9));add(room,S,'#8fb6d6',18.7,0.56,-9,0.36,0.08,0.14);add(room,S,'#8fb6d6',19.1,0.56,-8.9,0.34,0.08,0.13);
obj('fish','생선 상자',18.9,0.7,-9,17.6,-9.4,'꽁꽁 언 생선이 나를 쳐다봐요.');
[[14.3,-13.0,0.5],[14.9,-13.1,0.36],[14.5,-12.5,0.3]].forEach(function(q){var ic=add(room,box(q[2],q[2],q[2]),'#dff3fb',q[0],q[2]/2,q[1]);ic.material=new THREE.MeshLambertMaterial({color:'#dff3fb',transparent:true,opacity:0.8});ic.rotation.y=q[0];});
obj('ice','얼음 덩어리',14.5,0.5,-12.9,14.8,-11.7,'손이 시려서 금방 내려놨어요.');
/* 뒷문 */
'''+DOORT+r'''
pic(room,1.5,2.2,null,-17,1.15,-13.985).material=new THREE.MeshBasicMaterial({color:'#fff0b8'});
var doorP=new THREE.Group();doorP.position.set(-17.8,0,-13.93);room.add(doorP);
var doorM=new THREE.Mesh(box(1.6,2.3,0.12),TXM(doorT));doorM.position.set(0.8,1.15,0);doorM.castShadow=true;doorP.add(doorM);
add(doorP,S,'#e0b040',1.42,1.1,0.1,0.07,0.07,0.07);
add(room,box(1.9,0.16,0.2),'#e0b040',-17,2.38,-13.91);add(room,box(0.14,2.4,0.2),'#e0b040',-17.88,1.2,-13.91);add(room,box(0.14,2.4,0.2),'#e0b040',-16.12,1.2,-13.91);
sign('뒷문',-17,2.62,-13.96,0.9);sign('조리실',10.6,2.3,-13.96,1.3);
pic(room,6,1.6,ctex(768,200,function(g,w,h){g.fillStyle='#3f3463';g.fillRect(0,0,w,h);g.fillStyle='#f2c14e';g.font='78px '+FONT;g.textAlign='center';g.textBaseline='middle';g.fillText('골고루 먹고 튼튼하게',w/2,104);}),-3,2.0,-13.98);
'''+P+r'''
function goTo(o,x,z){var r=route(o.pos.x,o.pos.z,x,z),q=r.shift();o.path=r;o.target.set(q[0],0,q[1]);}
function walk(o,dt,t,sp){var m=step(o,dt,t,sp);if(!m&&o.path&&o.path.length){var q=o.path.shift();o.target.set(q[0],0,q[1]);return true;}return m;}
function clampPt(x,z){x=Math.max(-19.3,Math.min(19.3,x));z=Math.max(-13.4,Math.min(11.5,z));if(blocked(x,z)){var c=nearCell(x,z);return [gx(c%GXN),gz(Math.floor(c/GXN))];}return [x,z];}
'''
g=cut(g,"var CLUES=[","(function(){function pick(z)",r'''var CLUES=[
{topic:'여섯 가지 식품군',text:'식품 구성 자전거의 여섯 가지 식품군\n· 곡류 (밥, 빵, 국수)\n· 고기·생선·달걀·콩류\n· 채소류\n· 과일류\n· 우유·유제품류\n· 유지·당류 (기름, 사탕)'},
{topic:'에너지를 내는 영양소',text:'에너지를 내는 영양소는 탄수화물, 단백질, 지방입니다. 1g마다 탄수화물은 4kcal, 단백질은 4kcal, 지방은 9kcal의 에너지를 냅니다.'},
{topic:'뼈와 근육',text:'칼슘은 뼈와 이를 튼튼하게 합니다. 우유, 멸치에 많이 들어 있습니다. 단백질은 근육을 만드는 재료입니다.'},
{topic:'물',text:'우리 몸의 절반 이상은 물입니다. 운동할 때는 목이 마르기 전에 조금씩 자주 물을 마시는 것이 좋습니다.'}];
''')
g=rep(g,"var DOOR={id:'door',name:'나가는 문',v:new THREE.Vector3(-13,2.8,-11.85),stand:[-13,-10.4]};","var DOOR={id:'door',name:'뒷문',v:new THREE.Vector3(-17,1.3,-13.6),stand:[-17,-12.2]};")
g=rep(g,"DOOR.gem.position.set(-13,4.8,-11.5)","DOOR.gem.position.set(-17,3.3,-13.3)")
g=rep(g,"var PARTS=PINS.map(function(q){return {name:q[0],key:q[1],v:new THREE.Vector3(BX+q[2],q[3],-11.8)};});","var PARTS=FOODS.map(function(q){return {name:q[0],key:q[1],v:new THREE.Vector3(q[2],1.3,-5.0)};});")
g=rep(g,"goTo(player,BX,-9.4);","goTo(player,BX,-3.2);")
g=rep(g,"goTo(n,BX-1.6+i*1.4,-8.2);","goTo(n,BX-1.6+i*1.4,-2.3);")
g=rep(g,"goTo(o,-13+((i%2)?0.55:-0.55),-10.6+i*0.5);","goTo(o,-17+((i%2)?0.55:-0.55),-12.2+i*0.45);")
g=rep(g,"goTo(teacher,1,6.4);","goTo(teacher,6,-2.6);")
g=rep(g,"q:'근대 올림픽 제1회 대회가 열린 도시는 어디일까요?',ans:['아테네','그리스아테네','아테네그리스'],hints:['모둠 수첩에서 [근대 올림픽 쪽지]를 다시 읽어 보세요.','그리스의 수도입니다.','세 글자이고 \"아\"로 시작해 \"네\"로 끝납니다.']","q:'지방 1g은 몇 kcal의 에너지를 낼까요? (숫자만 쓰세요)',ans:['9','9kcal','9칼로리','구','9킬로칼로리'],hints:['모둠 수첩에서 [에너지를 내는 영양소 쪽지]를 다시 읽어 보세요.','탄수화물과 단백질(4kcal)보다 두 배 넘게 많습니다.','10보다 1 작은 수입니다.']")
g=rep(g,"q:'고대 올림픽이 처음 열린 해는 기원전 몇 년일까요?'","q:'뼈와 이를 튼튼하게 하는 영양소는 무엇일까요?'")
g=rep(g,"""[['"기원전 776년이야!" 하고 알려 주기',function(){unlockNext(NAMES[n.kind]+'가 776년이라고 썼어요. 정답!');},1]]""","""[['"칼슘이야!" 하고 알려 주기',function(){unlockNext(NAMES[n.kind]+'가 칼슘이라고 썼어요. 정답!');},1]]""")
g=rep(g,"q:'1988년에 하계 올림픽이 열린 도시를 2층 세계 지도에서 직접 눌러 보세요.',hints:['모둠 수첩에서 [우리나라의 올림픽 쪽지]를 다시 읽어 보세요.','지도의 오른쪽, 아시아를 살펴보세요.','우리나라의 수도입니다.']","q:'배식대에서 식판에 음식 세 가지를 차례로 담으세요.\\n① 곡류 → ② 고기·생선·달걀·콩류 → ③ 채소류',hints:['모둠 수첩에서 [여섯 가지 식품군 쪽지]를 다시 읽어 보세요.','곡류는 밥, 빵, 국수 같은 음식입니다.','밥 → 불고기 → 시금치나물 순서입니다.']")
g=rep(g,"[['2층 세계 지도로 가기',","[['배식대로 가기',")
g=rep(g,"$('note').textContent='세계 지도에서 알맞은 도시의 핀을 누르세요';","$('note').textContent='배식대에서 곡류 → 고기·생선·달걀·콩류 → 채소류 순서로 음식을 누르세요';")
g=rep(g,"function pickPart(pt){if(pt.name==='서울'){","var TRAY=['밥','불고기','시금치나물'],trayN=0;function pickPart(pt){if(trayN<2&&pt.name===TRAY[trayN]){trayN++;sfx('clue');BM[pt.key].forEach(function(m){m.material.emissive=new THREE.Color('#7a5a00');});toast('식판에 '+pt.name+' 담기 성공! ('+trayN+'/3)');return;}\nif(trayN===2&&pt.name===TRAY[2]){trayN=3;")
g=rep(g,"BM.seoul.forEach(function(m){m.material.color.set('#ffd34d');m.material.emissive=new THREE.Color('#7a5a00');});","BM[pt.key].forEach(function(m){m.material.emissive=new THREE.Color('#7a5a00');});")
g=rep(g,"toast('거기는 '+pt.name+'입니다. 다시 찾아보세요');","toast(pt.name+'은(는) 지금 담을 차례가 아니에요. '+(trayN+1)+'번째 식품군을 다시 생각해 보세요');")
g=rep(g,"showCard('win','도서관 탈출!',","showCard('win','급식실 탈출!',")
g=rep(g,"세 번째 열쇠 조각을 얻었습니다.","네 번째 열쇠 조각을 얻었습니다.")
g=rep(g,"say(['쉿! 도서관에서는 조용히 해라. 테니스 좀 쳤다고 우쭐대기는.','이번 수행평가 주제는 체육의 역사다. 쪽지 4장을 책 사이사이에 숨겨 두었다.','서가 골목과 열람석, 계단 위 2층까지 다 뒤져야 할 거다.','못 찾겠으면 도서 검색대라도 써 보든가. 자물쇠 5개를 풀기 전에는 못 나간다. 하하하!']","say(['컬링을 이겼다고? 배고프지? 안됐지만 급식은 끝났다.','이번 수행평가 주제는 영양이다. 쪽지 4장을 식당과 조리실에 숨겨 두었다.','배식대 뒤 조리실, 그 안쪽 냉장고까지 다 뒤져야 할 거다.','나가는 문은 조리실 뒷문 하나뿐이다. 자물쇠 5개를 풀기 전에는 못 나간다. 하하하!']")
g=rep(g,"banner('도서관',1500)","banner('급식실',1500)")
g=rep(g,"서가와 열람석, 2층에 숨겨진 쪽지 4장을 모두 모아야","식당과 조리실, 냉장고에 숨겨진 쪽지 4장을 모두 모아야")
g=rep(g,"서가, 열람석, 2층의 물건을 눌러서 살펴보세요. 쪽지 4장이 숨어 있습니다","식당, 조리실, 냉장고의 물건을 눌러서 살펴보세요. 쪽지 4장이 숨어 있습니다")
g=cut(g,"if(o.id==='pc'){","if(o.id==='door'){","if(o.id==='pc'){see(o);hud();sfx('look');var rs=CLUES.filter(function(c){return !c.found;});if(!rs.length){showCard('info','오늘의 식단표','식단표 뒤를 들춰 봤지만 더는 메모가 없습니다.',[['확인',null,1]]);return;}\nif(gt-pcT<40){showCard('info','오늘의 식단표','메모가 붙어 있던 자리에 풀 자국만 있습니다. '+Math.ceil(40-(gt-pcT))+'초 뒤에 다시 살펴보세요.',[['확인',null,1]]);return;}\npcT=gt;var c9=rs[Math.floor(Math.random()*rs.length)],ZN=['식당','조리실','냉장고'];showCard('info','오늘의 식단표','식단표 뒤에 영양 선생님의 메모가 붙어 있습니다.\\n\\n\"쪽지 하나는 '+ZN[c9.at.zone]+'에 있는 '+c9.at.name+' 근처에 둠\"\\n\\n메모가 바람에 날아갔습니다. 40초 뒤에 다시 살펴볼 수 있습니다.',[['확인',null,1]]);return;}\n")
L=rep(L,"flash('seoul','#ffd34d')","flash(['rice','meat','veg'][Math.min(2,trayN)],'#ffd34d')")
L=rep(L,"tp.set(-9.2,tall?7.6:5.8,tall?-4.2:-6.0);tl.set(-13,2.6,-11.6);","tp.set(-13,tall?6.2:4.6,tall?-6.4:-8.0);tl.set(-17,1.1,-13.4);")
L=rep(L,"tp.set(BX,3.7,BZ+(tall?8.2:6.2));tl.set(BX,3.2,BZ);","tp.set(BX,4.4,BZ+(tall?7.4:5.6));tl.set(BX,0.9,BZ);")
L=rep(L,"goTo(o,(Math.random()*2-1)*15,4.8+Math.random()*6);","goTo(o,(Math.random()*2-1)*17,4.3+Math.random()*2.2);")
L=rep(L,"var fy=player.g.position.y;","var fy=0;if(!coldSaid&&player.pos.x>13.4&&player.pos.z<-7.4){coldSaid=true;toast('으, 추워! 냉장고 안이에요');}")
L=rep(L,"var cp=new THREE.Vector3(0,11,17)","var coldSaid=false;var cp=new THREE.Vector3(0,11,17)")
CHARS=rep(CHARS,"makeChar('b',0,7,0,0)","makeChar('b',0,5.4,0,0)")
CHARS=rep(CHARS,"makeChar('b',-3,6.4,3,10),makeChar('b',3,7,1,7),makeChar('b',1.5,8.6,2,8)","makeChar('b',-3,5.6,3,10),makeChar('b',3,5.2,1,7),makeChar('b',1.2,6.3,2,8)")
H=rep(H,'<title>도서관 탈출 체험판</title>','<title>급식실 탈출 체험판</title>')
H=rep(H,'<span id="room">도서관</span>','<span id="room">급식실</span>')
H=rep(H,'마지막 수행평가 · 도서관 체험판','마지막 수행평가 · 급식실 체험판')
H=re.sub(r'(<meta name="claude:se[^>]*content=")[^"]*"',lambda m:m.group(1)+'체육 지식 방탈출 게임의 네 번째 방 체험판. 식탁이 늘어선 식당, 배식대 뒤 조리실, 그 안쪽 냉장고로 이루어진 3D 급식실을 걸어 다니며 숨겨진 쪽지 네 장을 찾고, 영양·수학·상식 자물쇠 다섯 개를 풀어 뒷문을 연다. 마지막 자물쇠는 배식대에서 식품군 순서대로 음식 세 가지를 식판에 담는다."',H)
script=A2+HELP+ROOM+TOON+CHARS+g+STEP+L+'''}
var booted=false;function showErr(m){var d=document.getElementById('errbox');if(!d){d=document.createElement('div');d.id='errbox';d.style.cssText='position:fixed;left:8px;right:8px;bottom:8px;z-index:99;background:#fff;border:3px solid #c0392b;border-radius:12px;padding:8px 12px;font-size:14px;color:#c0392b';document.body.appendChild(d);}d.textContent=m;document.body.style.visibility='visible';}
window.addEventListener('error',function(e){showErr('문제가 생겼습니다: '+(e.message||'알 수 없는 오류')+' (줄 '+(e.lineno||'?')+') — 이 문구를 그대로 알려 주세요.');});
function go(){if(booted)return;if(typeof THREE==='undefined'){if(!go.tried){go.tried=1;var s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js';s.onload=go;s.onerror=function(){showErr('3D 부품을 불러오지 못했습니다. 인터넷 연결을 확인하고 새로 고침해 주세요.');};document.head.appendChild(s);}return;}booted=true;document.body.style.visibility='visible';boot();}
try{var txt=document.documentElement.textContent;Promise.all([document.fonts.load('400 40px Jua',txt),document.fonts.load('400 16px Jua','0123456789 ×·:/!?①②③→')]).then(go,go);}catch(e){go();}
setTimeout(go,7000);
'''
open('index.html','w',encoding='utf-8').write(H+script+'</script>\n</body>\n</html>\n')
open('chk.js','w',encoding='utf-8').write(script)
print(len(script),[k for k in ['도서관','세계 지도','올림픽','서울'] if k in script])
