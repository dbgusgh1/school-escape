import re
p='/home/claude/room/index.html'
h=open(p,encoding='utf-8').read()
def rep(a,b):
    global h
    assert h.count(a)==1,a[:50]
    h=h.replace(a,b)
def cut(a,b,new,incl=False):
    global h
    i=h.index(a);j=h.index(b,i)+(len(b) if incl else 0)
    h=h[:i]+new+h[j:]
rep('<title>학교 탈출 캐릭터 시안</title>','<title>과학실 탈출 체험판</title>')
cut('<meta name="claude:search"','>','<meta name="claude:search" content="체육 지식 방탈출 게임의 첫 번째 방 체험판. 3D 과학실에서 동물 캐릭터를 움직여 단서 네 개를 찾고, 체력 요소와 근육에 관한 자물쇠 문제 세 개를 풀어 문을 연다. 모둠 친구 캐릭터가 함께 단서를 찾는 협동 방탈출 미리보기.">',True)
rep('.note{','''#hud{position:absolute;left:10px;top:58px;background:rgba(246,236,217,.93);border:2px solid var(--ink);border-radius:12px;padding:8px 12px;font-size:14px;line-height:1.6;pointer-events:none}
#nb{position:absolute;right:10px;top:58px}
#toast{position:absolute;left:50%;top:112px;transform:translateX(-50%);background:var(--ink);color:#fff;padding:8px 14px;border-radius:999px;font-size:14px;opacity:0;transition:opacity .3s;pointer-events:none;white-space:nowrap}
#ov{position:absolute;inset:0;background:rgba(47,39,69,.45);display:none;align-items:center;justify-content:center;padding:16px}
#card{background:var(--paper);border:3px solid var(--ink);border-radius:18px;padding:18px 20px;max-width:420px;width:100%;box-sizing:border-box}
#card h2{margin:0 0 8px;font-size:19px}#card p{margin:0 0 12px;font-size:15px;line-height:1.65;white-space:pre-line}
#btns{display:flex;flex-direction:column;gap:8px}#btns button{pointer-events:auto;text-align:left;border-radius:12px}
.note{''')
cut('<div class="bar bot"','<script src=','''<div class="bar bot"><span class="note" id="note">반짝이는 금색 보석을 누르면 그곳으로 걸어가 살펴봅니다</span></div>
<div id="hud">단서 <b id="hc">0</b>/4 · 자물쇠 <b id="hl">0</b>/3<br>시간 <b id="ht">0:00</b></div>
<button id="nb">모둠 수첩</button>
<div id="toast"></div>
<div id="ov"><div id="card"><h2 id="ct"></h2><p id="cb"></p><div id="btns"></div></div></div>
''')
rep("add(room,box(1.6,2.3,0.2),'#7a4a2b',-6,1.15,-5.9);","var doorM=add(room,box(1.6,2.3,0.2),'#7a4a2b',-6,1.15,-5.9);")
cut("var body=new THREE.Group();","body.position.set(6.3,0,-4.6);room.add(body);",'''var body=new THREE.Group();
add(body,cyl(0.75,0.2),'#d9a93a',0,0.1,0);add(body,cyl(0.06,2.4),'#8d84a6',0,1.3,-0.3);
add(body,S,'#f4c9b0',0,2.55,0,0.3,0.33,0.3);
add(body,S,'#e0736a',0,1.95,0.02,0.42,0.3,0.26);add(body,S,'#f08a80',0,1.5,0.02,0.34,0.27,0.22);
add(body,S,'#e0736a',-0.56,1.85,0,0.13,0.3,0.13);add(body,S,'#e0736a',0.56,1.85,0,0.13,0.3,0.13);
add(body,S,'#f4c9b0',-0.6,1.4,0,0.1,0.26,0.1);add(body,S,'#f4c9b0',0.6,1.4,0,0.1,0.26,0.1);
add(body,S,'#c9584f',-0.2,0.98,0.02,0.17,0.34,0.17);add(body,S,'#c9584f',0.2,0.98,0.02,0.17,0.34,0.17);
add(body,S,'#e0736a',-0.2,0.45,-0.02,0.12,0.27,0.13);add(body,S,'#e0736a',0.2,0.45,-0.02,0.12,0.27,0.13);
''',False)
rep("var player=makeChar('p',0,3,0,0);","var player=makeChar('b',0,3,0,0);")
cut("var npcs=[","var all=","var npcs=[makeChar('b',-3,2,3,10),makeChar('b',3,2.5,1,7),makeChar('b',1.5,4.3,2,8)];\nvar teacher=makeChar('r',0,-4.4,2,0);teacher.face=0;teacher.g.scale.set(1.45,1.45,1.45);\n")
cut("function setOn(pre,n,k)","var mode=0;",'''var NAMES=['토끼','고양이','곰','여우','병아리'];
function $(id){return document.getElementById(id);}
var ov=$('ov'),cardOpen=false,toastT=0;
function showCard(title,text,btns){$('ct').textContent=title;$('cb').textContent=text;var b=$('btns');b.textContent='';
btns.forEach(function(q){var e=document.createElement('button');e.textContent=q[0];e.onclick=function(){hideCard();if(q[1])q[1]();};b.appendChild(e);});
ov.style.display='flex';cardOpen=true;}
function hideCard(){ov.style.display='none';cardOpen=false;}
function toast(s){var e=$('toast');e.textContent=s;e.style.opacity=1;toastT=2.6;}
var gemG=new THREE.OctahedronGeometry(0.22),ITEMS=[
{id:'board',name:'칠판',at:[0,3.25,-5.6],stand:[0,-3.2],title:'칠판에 적힌 글',text:'건강 체력의 요소\\n· 심폐지구력: 오래달리기, 왕복오래달리기\\n· 근력·근지구력: 팔굽혀펴기, 윗몸말아올리기\\n· 유연성: 앉아윗몸앞으로굽히기\\n· 순발력: 제자리멀리뛰기'},
{id:'body',name:'인체 모형',at:[6.3,3.25,-4.6],stand:[5.2,-3.3],title:'인체 모형의 이름표',text:'넙다리네갈래근\\n허벅지 앞쪽에 있는 큰 근육입니다. 무릎을 펼 때 힘을 냅니다. 스쿼트를 하거나 점프할 때 가장 많이 쓰입니다.'},
{id:'chest',name:'낡은 상자',at:[-6.3,1.9,3.8],stand:[-5.2,3],title:'상자 속 건강 수첩',text:'청소년은 하루에 60분 이상, 숨이 조금 찰 정도의 신체 활동을 하는 것이 좋습니다. 한 번에 다 하지 않고 나눠서 해도 됩니다.'},
{id:'table',name:'실험대',at:[0,2.05,-2],stand:[0,-0.4],title:'실험대 위의 쪽지',text:'준비 운동을 하면 체온과 심박수가 천천히 올라가서 다칠 위험이 줄어듭니다. 운동이 끝난 뒤에는 정리 운동으로 몸을 천천히 식힙니다.'}],
DOOR={id:'door',name:'문',at:[-6,3.2,-5.6],stand:[-6,-4.4]};
ITEMS.concat([DOOR]).forEach(function(it){it.gem=new THREE.Mesh(gemG,new THREE.MeshLambertMaterial({color:it.id==='door'?'#ef6a5e':'#f2c14e',emissive:it.id==='door'?'#7a2018':'#8a6a10'}));it.gem.position.set(it.at[0],it.at[1],it.at[2]);scene.add(it.gem);it.v=new THREE.Vector3(it.at[0],it.at[1]-0.5,it.at[2]);});
var PARTS=[['가슴 근육(큰가슴근)',0,1.95,0.25],['배 근육(배곧은근)',0,1.5,0.22],['위팔 근육',-0.56,1.85,0.1],['위팔 근육',0.56,1.85,0.1],['넙다리네갈래근',-0.2,0.98,0.17],['넙다리네갈래근',0.2,0.98,0.17],['종아리 근육(장딴지근)',-0.2,0.45,0.1],['종아리 근육(장딴지근)',0.2,0.45,0.1]].map(function(q){return {name:q[0],v:new THREE.Vector3(6.3+q[1],q[2],-4.6+q[3])};});
var found=0,mine=0,locks=0,wrong=0,started=false,done=false,clock=0,pend=null,focus=false,helping=false;
function hud(){$('hc').textContent=found;$('hl').textContent=locks;var s=Math.floor(clock);$('ht').textContent=Math.floor(s/60)+':'+(s%60<10?'0':'')+s%60;}
function mark(it,who){it.found=true;found++;it.gem.material.color.set('#4cb87a');it.gem.material.emissive.set('#1f5a3a');it.gem.scale.set(0.6,0.6,0.6);hud();
if(who)toast(who+'가 '+it.name+'에서 단서를 찾았어요');
if(found===4){DOOR.gem.material.color.set('#f2c14e');DOOR.gem.material.emissive.set('#8a6a10');setTimeout(function(){toast('단서를 모두 모았어요. 문으로 가세요');},2800);}}
function sendHelpers(){if(helping)return;helping=true;var rest=ITEMS.filter(function(it){return !it.found;});
rest.forEach(function(it,i){var n=npcs[i%npcs.length];n.job=it;n.target.set(it.stand[0]+(i?0.6:-0.6),0,it.stand[1]+0.5);});}
function notebook(){var s=ITEMS.filter(function(it){return it.found;}).map(function(it){return '['+it.name+']\\n'+it.text;}).join('\\n\\n');
showCard('모둠 수첩',s||'아직 찾은 단서가 없습니다.',[['닫기']]);}
$('nb').onclick=notebook;
function trigger(it){if(done)return;
if(it.id==='door'){if(found<4){showCard('잠긴 문','자물쇠가 세 개 달려 있습니다. 단서 네 개를 모두 모아야 문제를 읽을 수 있습니다. (지금 '+found+'/4)',[['알겠어요']]);return;}askLock();return;}
if(it.found){showCard(it.title,it.text,[['닫기']]);return;}
if(mine>=2){showCard('단서는 한 사람이 2개까지','나는 이미 단서 2개를 열었습니다. 나머지는 모둠 친구가 열어야 합니다.',[['친구에게 부탁하기',sendHelpers]]);return;}
mine++;mark(it);showCard(it.title,it.text,[['수첩에 적기',function(){if(mine>=2&&found<4){toast('친구들이 나머지 단서를 찾으러 갑니다');sendHelpers();}}]]);}
function miss(){wrong++;showCard('땡!','자물쇠가 덜컹거리기만 합니다. 모둠 수첩을 다시 읽어 보세요.',[['수첩 보기',notebook],['다시 풀기',askLock]]);}
function askLock(){if(locks===0)showCard('첫째 자물쇠 · 내 차례','오래달리기를 꾸준히 하면 길러지는 체력 요소는 무엇일까요?',[['유연성',miss],['심폐지구력',function(){locks=1;hud();toast('첫째 자물쇠가 열렸어요');setTimeout(askLock,900);}],['순발력',miss]]);
else if(locks===1){var n=npcs[0];showCard('둘째 자물쇠 · '+NAMES[n.kind]+' 차례','청소년에게 권하는 하루 신체 활동 시간은 얼마일까요?\\n\\n이 문제는 '+NAMES[n.kind]+'만 답할 수 있습니다. 실제 게임에서는 친구에게 수첩 내용을 말로 알려 줘야 합니다.',[['"60분 이상이야!" 하고 알려 주기',function(){toast(NAMES[n.kind]+'가 60분을 골랐어요. 정답!');locks=2;hud();setTimeout(askLock,1400);}]]);}
else if(locks===2)showCard('셋째 자물쇠 · 모둠 전체','스쿼트를 할 때 가장 많이 쓰는 근육을 인체 모형에서 직접 눌러 보세요.',[['인체 모형으로 가기',function(){focus=true;player.target.set(4.6,0,-2.6);npcs.forEach(function(n,i){n.job=null;n.hold=true;n.target.set(3.6+i*0.9,0,-1.6);});$('note').textContent='인체 모형에서 알맞은 근육을 누르세요';}]]);}
function pickPart(pt){if(pt.name==='넙다리네갈래근'){focus=false;locks=3;done=true;hud();doorM.position.x-=1.7;scene.remove(DOOR.gem);
all.forEach(function(o,i){o.hold=true;o.target.set(-6+((i%2)?0.5:-0.5),0,-3.6+i*0.5);});
setTimeout(function(){var s=Math.floor(clock);showCard('과학실 탈출!','걸린 시간 '+Math.floor(s/60)+'분 '+(s%60)+'초 · 틀린 횟수 '+wrong+'번\\n\\n열쇠 조각 하나를 얻었습니다. 실제 게임에서는 여기서 모둠 3D 게임(복도 달리기)이 시작됩니다.',[['확인']]);},1600);}
else{wrong++;toast('거기는 '+pt.name+'이에요. 다시 찾아보세요');}}
function scr(v){var q=v.clone().project(cam);return [(q.x+1)/2*window.innerWidth,(1-q.y)/2*window.innerHeight,q.z];}
function nearest(list,e,r){var best=null,bd=r;list.forEach(function(it){var s=scr(it.v);if(s[2]>1)return;var d=Math.hypot(s[0]-e.clientX,s[1]-e.clientY);if(d<bd){bd=d;best=it;}});return best;}
showCard('체육 선생님','"너희는 과학실에 갇혔다! 지금부터 마지막 수행평가를 시작한다. 통과해야 집에 갈 수 있다."\\n\\n단서 4개를 찾고 자물쇠 3개를 풀어 과학실을 탈출하세요.',[['시작',function(){started=true;teacher.target.set(7,0,4.6);}]]);
''')
cut("renderer.domElement.addEventListener('pointerdown'","function norm(a)",'''renderer.domElement.addEventListener('pointerdown',function(e){if(cardOpen||!started)return;
if(focus){var pt=nearest(PARTS,e,46);if(pt){pickPart(pt);return;}}
if(!done){var it=nearest(ITEMS.concat([DOOR]),e,70);if(it&&!focus){pend=it;player.target.set(it.stand[0],0,it.stand[1]);return;}}
mp.x=(e.clientX/window.innerWidth)*2-1;mp.y=-(e.clientY/window.innerHeight)*2+1;
ray.setFromCamera(mp,cam);var hh=ray.intersectObject(floor);
if(hh.length){pend=null;player.target.set(Math.max(-7.3,Math.min(7.3,hh[0].point.x)),0,Math.max(-5,Math.min(5.3,hh[0].point.z)));}});
''')
cut("npcs.forEach(function(o){if(!step(","step(player,dt,t,2.4);",'''if(started&&!done){clock+=dt;hud();}
if(toastT>0){toastT-=dt;if(toastT<=0)$('toast').style.opacity=0;}
ITEMS.concat([DOOR]).forEach(function(it,i){it.gem.rotation.y=t*1.5+i;it.gem.position.y=it.at[1]+(it.found?0:Math.sin(t*2.5+i)*0.12);});
npcs.forEach(function(o){var moving=step(o,dt,t,1.7);if(!moving){if(o.job){if(!o.job.found)mark(o.job,NAMES[o.kind]);o.job=null;o.wait=1.5;}
else if(!o.hold){o.wait-=dt;if(o.wait<0){o.wait=1.5+Math.random()*3;o.target.set((Math.random()*2-1)*6.5,0,(Math.random()*2-1)*4.2);}}}});
step(teacher,dt,t,1.6);
if(!step(player,dt,t,2.6)&&pend){var q=pend;pend=null;trigger(q);}
''',True)
rep("player.g.visible=mode!==2;","if(focus){tp.set(4.7,2.2,-0.4);tl.set(6.3,1.35,-4.6);}\nplayer.g.visible=mode!==2||focus;")
open(p,'w',encoding='utf-8').write(h)
open('chk.js','w',encoding='utf-8').write(re.findall(r'<script>(.*?)</script>',h,re.S)[0])
