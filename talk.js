/* 학교탈출 — 체육 선생님 머리 위 말풍선 (게임은 멈추지 않음)
   방(과학실·체육관·도서관·급식실·음악실)과 보스전이 함께 씀.
   규칙
     · 선생님 머리 위에 말풍선이 3.2초 떠 있다가 사라진다. 선생님이 화면 밖이면 화면 가장자리에 붙어서 보인다.
     · 멘트 사이는 최소 20초 (보스전의 중요한 순간 — 부위 격파·회복·HP 구간·반칙·승리 — 은 바로 말함).
     · 같은 상황(첫 쪽지, 절반, 다 모음, 마지막 자물쇠, 오래 걸림, 탈출)은 한 번만.
       자주 생기는 상황(틀림, 자물쇠 풀림, 멈춰 있음, 친구가 찾음)은 같은 멘트를 두 번 하지 않음.
     · 방마다 전용 멘트가 먼저 나오고, 다 쓰면 공통 멘트.
     · "멈춰 있음"은 첫 번째만 놀리고, 두 번째부터는 그 방의 진짜 힌트.
   쓰는 법
     TT.init({who:선생님 3D 묶음, cam:카메라, room:'science'|'gym'|'library'|'cafeteria'|'music'|'boss'})
     TT.say(상황, {force:true, v:{부위:'왼손'}})   TT.found(쪽지 수, 찾은 친구 이름)   TT.progress()  */
(function(){
var ONCE={find1:1,half:1,all:1,last:1,long:1,win:1,start:1,lastPart:1,victory:1};
var ORDER={idle:1};
var L={
common:{
find1:['어쭈? 그걸 벌써 찾았어?','흥, 첫 장은 일부러 쉽게 숨겼다.'],
half:['절반이나 찾았다고? 운이 좋았을 뿐이다!','남은 쪽지는 그렇게 쉽지 않을걸?'],
all:['쪽지를 다 모았다고 끝이 아니다. 자물쇠가 남았지!'],
wrong:['땡! 수업 시간에 졸았구나?','틀렸다! 쪽지를 다시 잘 읽어 봐라.','하하하, 그 실력으로는 집에 못 간다!'],
lock:['윽… 그건 맞혔군.','제법인데? 하지만 다음 건 어려울 거다.'],
last:['잠깐, 잠깐! 마지막 하나는 정말 어렵다고!'],
idle:['뭐 하냐? 쪽지가 저절로 걸어오진 않는다.','구석구석 뒤져 보라고 했지? 구석!'],
long:['벌써 종 칠 시간이다. 이러다 보충 수업이다!','다른 팀은 벌써 나갔다던데~?'],
mate:['친구 덕 보는구나? 팀워크는 인정하지.','혼자서는 못 하더니, 역시 팀이 무섭군.'],
win:['안 돼! 내 수행평가가…!','좋다, 이번엔 보내 준다. 복도에서 좀비 조심해라, 하하하!']},
science:{
find1:['실험 도구는 함부로 만지지 마라! …쪽지는 가져가도 되고.'],
wrong:['실험은 실패해도 되지만, 수행평가는 안 된다!'],
lock:['그 정도 실험 결과는 예상했다.'],
idle:['비커만 쳐다보지 말고 서랍이랑 상자도 열어 봐라.','실험대 위아래를 잘 살펴봐라. 힌트는 여기까지다!'],
win:['내 실험실이… 폭발하는 줄 알았다!']},
gym:{
find1:['체육관은 넓다. 그 한 장 찾는 데 땀 좀 났겠군.'],
wrong:['규칙도 모르고 경기를 하겠다고?'],
lock:['반칙은 아니군. 인정!'],
idle:['농구 골대만 보지 말고 용구 창고도 뒤져 봐라.','강당이랑 화장실까지 가 봤나? 힌트는 여기까지다!'],
win:['휘슬! 경기 종료… 너희 승리다.']},
library:{
find1:['쉿! 쪽지 찾았다고 소리 지르지 마라.'],
wrong:['책을 안 읽으니 틀리지!'],
lock:['역사 공부 좀 했구나?'],
idle:['책장 사이사이를 봐라. 계단 위 2층도!','못 찾겠으면 도서 검색대라도 써 보든가.'],
long:['도서관 문 닫을 시간이다~']},
cafeteria:{
find1:['어허, 반찬 통에 손대지 마라! 쪽지만 가져가.'],
wrong:['편식하듯 문제도 골라 푸는구나?'],
lock:['영양 점수는 통과… 일단은.'],
idle:['배식대 뒤 조리실은 가 봤나?','냉장고 안쪽까지 열어 봐라. 힌트는 여기까지다!'],
long:['배꼽시계 울리겠다. 빨리빨리!']},
music:{
find1:['쪽지 찾는 소리가 박자에 안 맞는다!'],
wrong:['음 이탈! 다시!'],
lock:['오, 박자 감각은 있군.'],
idle:['연주하는 친구들 주변도 살펴봐라.','악기 보관대 쪽은 가 봤나? 힌트는 여기까지다!'],
win:['앙코르는 없다! 어서 나가라!']},
boss:{
start:['드디어 교문까지 왔군. 최종 수행평가는 나다!','모두 모였나? 한 명이라도 빠지면 탈출은 없다!'],
part:['크악! 내 {부위}가…!','{게임}에서 지다니… 연습 좀 할걸.','좋아, 이제 좀 진지해져 볼까?','{부위} 하나쯤은 줄 수 있지. 하하… 하.','아직 부위가 {n}개나 남았다!'],
lastPart:['마, 마지막 부위다! 여기만은 못 준다!'],
idle:['터치로 반은 깎아야 부위가 열린다. 할 수 있겠냐?','부위를 누르면 게임을 고를 수 있다. 자신 있으면 해 봐라!','한 명씩 부위를 나눠 맡아 봐라… 아, 이건 말하지 말 걸.'],
tap:['누가 제일 빠른지 보자!','손 아프면 친구랑 교대해라!','팀워크가 좀 되는구나?','그 속도면 PAPS 1등급이다!'],
fail:['다른 게임 골라도 된다. 아무거나 다 자신 있으니까!','졌다고 울지 마라. 다시 오면 되지!'],
whistle:['삐익! 호루라기 소리가 들리면 손 떼야지!'],
victory:['졌다… 너희 정말 많이 컸구나.','좋아, 합격이다! 학교 탈출을 축하한다!']}};
var room='',who=null,cam=null,el=null,txt=null,on=false,hideAt=0,lastAt=-1e9,used={},usedKind={},prog=0,t0=0,idleN=0,head=2.2,v=null;
function now(){return performance.now()/1000;}
function mount(){el=document.createElement('div');el.id='tTalk';el.setAttribute('role','status');el.setAttribute('aria-live','polite');
el.style.cssText='position:fixed;left:0;top:0;z-index:55;max-width:min(300px,70vw);background:#fff;color:#2f2745;border:3px solid #2f2745;border-radius:16px;padding:7px 12px 7px;font:16px/1.4 Jua,sans-serif;box-shadow:0 3px 0 #2f2745;pointer-events:none;opacity:0;transition:opacity .2s;transform:translate(-50%,-100%);text-align:center;word-break:keep-all';
var n=document.createElement('b');n.textContent='체육 선생님';n.style.cssText='display:block;font-weight:400;font-size:12px;color:#c0392b';el.appendChild(n);
txt=document.createElement('span');el.appendChild(txt);
var tail=document.createElement('i');tail.style.cssText='position:absolute;left:50%;bottom:-11px;margin-left:-8px;width:0;height:0;border-left:8px solid transparent;border-right:8px solid transparent;border-top:10px solid #2f2745';el.appendChild(tail);
document.body.appendChild(el);}
function pool(kind){var a=(L[room]&&L[room][kind])||[],b=L.common[kind]||[];if(room==='boss')b=[];
if(ORDER[kind])return (b.length?[b[0]]:[]).concat(a).concat(b.slice(1));return a.concat(b);}
function fill(s,o){o=o||{};return s.replace(/\{(.+?)\}/g,function(m,k){return o[k]!==undefined?o[k]:m;});}
function show(s,dur){if(!who)return false;if(!el)mount();txt.textContent=s;el.style.opacity=1;on=true;hideAt=now()+(dur||3.2);lastAt=now();return true;}
function say(kind,opt){opt=opt||{};if(!who)return false;var t=now();
if(ONCE[kind]&&usedKind[kind])return false;
if(!opt.force&&t-lastAt<20)return false;
var vv=opt.v||{},p=pool(kind).filter(function(s){if(used[s])return false;var ok=true;s.replace(/\{(.+?)\}/g,function(m,k){if(vv[k]===undefined||vv[k]==='')ok=false;});return ok;});
if(!p.length)return false;var mine=(L[room]&&L[room][kind])||[],p2=ORDER[kind]?p:p.filter(function(q){return mine.indexOf(q)>=0;});if(!p2.length)p2=p;var s=ORDER[kind]?p2[0]:p2[Math.floor(Math.random()*p2.length)];
used[s]=1;usedKind[kind]=1;show(fill(s,opt.v),opt.dur);return true;}
function tick(){requestAnimationFrame(tick);if(!el||!who||!cam)return;var t=now();
if(on&&t>hideAt){on=false;el.style.opacity=0;}
if(room!=='boss'&&t0){if(t-prog>60&&say('idle')){prog=t;}if(t-t0>180)say('long');}
if(!on)return;
v.set(0,0,0);who.localToWorld(v);v.y+=head;v.project(cam);
var W=window.innerWidth,H=window.innerHeight,x=(v.x+1)/2*W,y=(1-v.y)/2*H,beh=v.z>1;
var side=false;if(beh){x=W-x;y=H*0.2;}if(!beh&&y<125){side=true;x+=x<W-260?175:-175;y=Math.max(125,y+70);}x=Math.max(90,Math.min(W-90,x));y=Math.max(125,Math.min(H-40,y));el.lastChild.style.display=side?'none':'';
el.style.left=x+'px';el.style.top=y+'px';}
window.TT={init:function(o){who=o.who;cam=o.cam;room=o.room||'';v=new THREE.Vector3();
try{var b=new THREE.Box3().setFromObject(who),c=new THREE.Vector3();who.getWorldPosition(c);head=Math.max(0.5,b.max.y-c.y)+0.25;}catch(e){}
t0=prog=now();if(!el)mount();if(!TT._t){TT._t=1;requestAnimationFrame(tick);}},
say:say,show:show,
add:function(kind,arr){var R=L[room]||(L[room]={});R[kind]=(R[kind]||[]).concat(arr);},
progress:function(){prog=now();},
found:function(n,mate){prog=now();if(mate&&say('mate'))return;say(n===1?'find1':n===2?'half':n===4?'all':'');}};
})();
