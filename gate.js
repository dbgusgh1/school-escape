/* 학교탈출 — 공통 잠금 장치 (index.html 과 play/ 의 모든 화면이 함께 씀)
   - 교사: 비밀번호(config.js 의 pinHash)로 교사 모드에 들어감. 오늘 자정까지 유지.
   - 학생: 방 번호(여섯 자리 숫자)로 들어옴. 방 번호가 맞는지는 net.js 가 서버에서 확인.
   - 시험용 탭: 주소 끝에 #test 를 붙여 열면 그 탭은 "따로 떨어진 학생 한 명"이 됨(한 컴퓨터로 여러 학생 시험). */
(function(){
/* 학생 화면 "밤 운동장" 색(2026-12-15): 모든 화면에 night.css 를 붙임(gate.js 와 같은 폴더). 교사 화면은 원래 같은 색 */
try{var cs=document.currentScript,gsrc=(cs&&cs.src)||'',lk=document.createElement('link');lk.rel='stylesheet';lk.href=gsrc.replace(/gate\.js(\?.*)?$/,'')+'night.css';(document.head||document.documentElement).appendChild(lk);document.documentElement.classList.add('night');}catch(e){}
var C=window.SE_CONFIG||{salt:'',pinHash:''};
/* 새 게임은 맨 끝에만 추가 (기존 순서 유지) */
var GAMES=[
['science','과학실 탈출','근육과 뼈','방 탈출'],['gym','체육관 탈출','경기 규칙','방 탈출'],['library','도서관 탈출','체육의 역사','방 탈출'],['cafeteria','급식실 탈출','영양','방 탈출'],['corridor','복도','좀비를 피해 4층에서 1층까지','방 탈출'],
['dodgeball','피구','10 대 10 스포츠피구','스포츠'],['tennis','테니스','복식 2 대 2','스포츠'],['curling','컬링','스톤 4개씩','스포츠'],['soccer','축구','6 대 6','스포츠'],['volleyball','배구','5 대 5 · 7점','스포츠'],['bobsled','봅슬레이','컴퓨터와 대결','스포츠'],
['penalty','승부차기','체육 선생님과 다섯 번씩','보스'],['boss','보스전','체육 선생님 · 다섯 부위','보스'],
['story','이어하기','과학실 → 복도 → 피구 → 체육관','모음'],['characters','캐릭터 시안','동물 5종 · 옷 12가지','모음'],
['lobby','대기실','모두 함께 모이는 곳','함께 하기'],
['beach-volleyball','비치 배구','2 대 2 · 7점','스포츠'],
['archery','양궁','선생님과 3발 승부','스포츠'],['sprint','100m 달리기','왼발·오른발 번갈아 · 체력 조절','스포츠'],['freethrow','농구 슛 챌린지','스와이프 슛 · 50초 16점','스포츠'],['hurdles','400m 장애물 달리기','장애물 40개 · 점프·2단 점프·숙이기','스포츠'],
['music','음악실 탈출','음악 상식','방 탈출'],
['fitness','체력 단련실','좀비에게 잡히면 오는 곳 · 흔들기 + 체육퀴즈 10개','방 탈출'],
['dodge-survival','공 피하기 서바이벌','80초 버티기 · 난이도 하·중·상','스포츠'],
['snow-zone','3인칭 눈싸움','눈 벽 미로 · 체육샘 모두 쓰러뜨리기','스포츠'],
['climbing','암벽 클라이밍','왼손·오른손 번갈아 · 난이도 하·중·상','스포츠'],
['hellfire-seesaw','지옥불 시소','체육샘을 지옥불에 빠뜨리기','미니게임'],
['snowball-fight','눈싸움 대작전','우리 반 3명 vs 체육 선생님들','미니게임'],
['ball-collect','공을 피하고 넣기','80초 안에 바구니에 골인','미니게임'],
['tag-teacher','술래 선생님 피하기','80초 동안 안 잡히기','미니게임'],
['bean-shop','붕어빵 타이쿤 (팥붕 가게)','붕어빵 굽고 팔기','미니게임'],
['zombie-hall','좀비 복도 피하기','60초 · 열쇠 조각 3개 · 잡히면 끝','미니게임']];
/* 팀이 출발할 수 있는 방 (방탈출 방이 늘어나면 여기에 추가) */
var PLACES=[['science','과학실'],['gym','체육관'],['library','도서관'],['cafeteria','급식실'],['music','음악실']];
/* 방 문 앞 스포츠 게임 (6단계): 방 → 그 문 앞에서 이겨야 하는 게임. 바꾸려면 오른쪽 이름만 GAMES 에 있는 것으로 고치면 됨.
   비치 배구는 문 앞 게임으로 쓰지 않음(사용자 결정). */
var DOORS={science:'volleyball',gym:'dodgeball',library:'curling',cafeteria:'tennis'};
/* 교문(보스전)을 여는 데 필요한 열쇠 조각 수: 교사가 방을 만들 때 고름(sessions/{방}/meta/keysNeed, 1~방 개수).
   KEYS_NEED 는 그 값이 없을 때 쓰는 기본값. 방이 10개로 늘면 원래 규칙(10개 중 8개)에 맞춰 올리면 됨. */
var KEYS_NEED=3;
/* 문 앞 게임 고르기(2026-12-15 사용자 결정): 방 문을 고르면 아래 11개 가운데 무작위 2개가 나오고 학생이 하나를 골라 도전.
   우리 팀이 이미 이겨서 문을 연 게임(spaces/T{팀}_corridor/state/played)은 다시 나오지 않음. 팀원은 같은 문에서 같은 두 게임을 봄.
   비치 배구는 넣지 않음(사용자 결정). 위의 DOORS 는 더 이상 쓰지 않음(예전 기록용). */
var DOOR_POOL=['volleyball','dodgeball','curling','tennis','soccer','bobsled','penalty','archery','sprint','freethrow','hurdles','dodge-survival','snow-zone','climbing'];
/* 미니게임: 복도 아케이드 벽·보스전 대기 퀴즈에서 무작위로 하나 (문 앞·보스전 부위 게임에는 안 나옴) */
var MINI=['hellfire-seesaw','snowball-fight','ball-collect','tag-teacher','bean-shop','zombie-hall'];
var TEAMS=[null,{n:'1팀',c:'r',h:'#ef6a5e'},{n:'2팀',c:'b',h:'#4c8fe6'},{n:'3팀',c:'g',h:'#4cb87a'},{n:'4팀',c:'p',h:'#8f74dc'},{n:'5팀',c:'y',h:'#f2b632'},{n:'6팀',c:'r',h:'#ff7eb6'},{n:'7팀',c:'b',h:'#2bb5b0'}]; /* 54차: 7팀까지(옷 색 코드 c 는 기존 5가지 중에서, 팀 색 h 는 새 색) */
function h32(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}h^=h>>>15;h=Math.imul(h,2246822507);h^=h>>>13;return h>>>0;}
function today(){var d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*60000)/86400000);}
function get(k){try{return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return null;}}
function put(k,v){try{if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function sget(k){try{return JSON.parse(sessionStorage.getItem(k)||'null');}catch(e){return null;}}
function sput(k,v){try{if(v===null)sessionStorage.removeItem(k);else sessionStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function pinHash(pin){return h32(C.salt+'|pin|'+pin).toString(16);}
function tSig(day){return h32(C.salt+'|teacher|'+C.pinHash+'|'+day);}
/* 시험용 탭 */
var TAB=sget('se_tab')||'';
if(!TAB&&/(^|[#&])test($|&)/.test(String(location.hash||''))){TAB=Math.random().toString(36).slice(2,8);sput('se_tab',TAB);}
function okSid(s){return /^[0-9]{6}$/.test(String(s||''));}
var SE={GAMES:GAMES,PLACES:PLACES,TEAMS:TEAMS,DOORS:DOORS,KEYS_NEED:KEYS_NEED,DOOR_POOL:DOOR_POOL,MINI:MINI,
/* (41차) 한 번 한 미니게임은 다시 안 나옴: 이 기기 localStorage se_mp_{방 번호} 에 한 게임 목록. 다 해 보면 목록을 비우고 처음부터 */
miniPlayed:function(){try{return JSON.parse(localStorage.getItem('se_mp_'+(SE.room()||'x'))||'[]');}catch(e){return [];}},
markMini:function(g){try{var a=SE.miniPlayed();if(a.indexOf(g)<0)a.push(g);localStorage.setItem('se_mp_'+(SE.room()||'x'),JSON.stringify(a));sessionStorage.setItem('se_mlast',g);}catch(e){}},
miniLeft:function(){var p=SE.miniPlayed();var a=MINI.filter(function(g){return p.indexOf(g)<0;});if(!a.length){try{localStorage.removeItem('se_mp_'+(SE.room()||'x'));}catch(e){}a=MINI.slice();}return a;},
miniUnplayed:function(){var p=SE.miniPlayed();return MINI.filter(function(g){return p.indexOf(g)<0;});},
sportPlayed:function(){try{return JSON.parse(localStorage.getItem('se_sp_'+(SE.room()||'x'))||'[]');}catch(e){return [];}},
markSport:function(g){try{var a=SE.sportPlayed();if(a.indexOf(g)<0)a.push(g);localStorage.setItem('se_sp_'+(SE.room()||'x'),JSON.stringify(a));}catch(e){}},
/* (43차) 보스전 대기에서 고를 게임 2개: 안 해 본 미니게임 먼저, 모자라면 안 해 본 스포츠 게임(DOOR_POOL)으로 채움. 스포츠까지 다 했으면 스포츠 목록을 비우고 처음부터 */
waitChoices:function(n){n=n||2;function sh(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
var m=sh(SE.miniUnplayed()).slice(0,n).map(function(g){return {g:g,k:'mini'};});if(m.length>=n)return m;
var sp=SE.sportPlayed(),sl=DOOR_POOL.filter(function(g){return sp.indexOf(g)<0;});if(sl.length<n-m.length){try{localStorage.removeItem('se_sp_'+(SE.room()||'x'));}catch(e){}sl=DOOR_POOL.slice();}
return m.concat(sh(sl).slice(0,n-m.length).map(function(g){return {g:g,k:'sport'};}));},
miniName:function(g){for(var i=0;i<GAMES.length;i++)if(GAMES[i][0]===g)return GAMES[i][1];return g;},
pickMini:function(){var last='';try{last=sessionStorage.getItem('se_mlast')||'';}catch(e){}var a=SE.miniLeft(),b=a.filter(function(g){return g!==last;});if(b.length)a=b;var g=a[Math.floor(Math.random()*a.length)];SE.markMini(g);return g;},

isDoorGame:function(g){return DOOR_POOL.indexOf(g)>=0;},
/* 그 문에서 고를 두 게임: 팀·방 번호·장소·이미 한 게임으로 정해지는 순서(팀원 모두 같음) */
doorChoices:function(team,place,played,sid){played=played||{};var a=DOOR_POOL.filter(function(g){return !played[g];});if(a.length<2)a=DOOR_POOL.slice();var keys=Object.keys(played).filter(function(k){return played[k];}).sort().join(',');
var seed=h32(String(sid)+'|'+team+'|'+place+'|'+keys),b=a.slice();for(var i=b.length-1;i>0;i--){seed=Math.imul(seed^(seed>>>15),2246822519)>>>0;var j=seed%(i+1),x=b[i];b[i]=b[j];b[j]=x;}return b.slice(0,2);},
keysMax:function(){return PLACES.length;},
keysNeed:function(meta){var n=parseInt(meta&&meta.keysNeed,10);if(!(n>=1))n=KEYS_NEED;return Math.max(1,Math.min(PLACES.length,n));},
doorGame:function(place){var g=DOORS[place];return g&&SE.index(g)>=0?g:'';},
isRoom:function(id){for(var i=0;i<PLACES.length;i++)if(PLACES[i][0]===id)return true;return false;},
pinHash:pinHash,
testTab:function(){return TAB;},
teacherIn:function(pin){if(pinHash(String(pin))!==C.pinHash)return false;put('se_teacher',{d:today(),s:tSig(today())});return true;},
teacherOut:function(){put('se_teacher',null);},
isTeacher:function(){if(TAB)return false;var t=get('se_teacher');return !!(t&&t.d===today()&&t.s===tSig(today()));},
/* 학생이 들어와 있는 방 번호 */
room:function(){var r=TAB?sget('se_room'):get('se_room');return r&&okSid(r.sid)?r.sid:'';},
setRoom:function(sid){if(!okSid(sid))return;if(TAB)sput('se_room',{sid:String(sid)});else put('se_room',{sid:String(sid)});},
clearRoom:function(){if(TAB)sput('se_room',null);else put('se_room',null);},
/* 교사가 만든 방 번호 */
troom:function(){var r=get('se_troom');return r&&okSid(r.sid)?r.sid:'';},
setTroom:function(sid){put('se_troom',sid?{sid:String(sid)}:null);},
index:function(id){for(var i=0;i<GAMES.length;i++)if(GAMES[i][0]===id)return i;return -1;},
placeName:function(id){for(var i=0;i<PLACES.length;i++)if(PLACES[i][0]===id)return PLACES[i][1];var k=SE.index(id);return k<0?id:GAMES[k][1];},
startOf:function(team,teams){var s=teams&&teams[team]&&teams[team].start;if(s&&SE.index(s)>=0)return s;return PLACES[((team||1)-1)%PLACES.length][0];},
/* 받침에 맞는 조사: SE.josa('피구','을','를') → '를' */
josa:function(w,a,b){var c=String(w||'').charCodeAt(String(w||'').length-1);if(c>=0xAC00&&c<=0xD7A3)return (c-0xAC00)%28?a:b;return b;},
/* 이 방에 들어오기 직전에 우리 팀이 이긴 문 앞 게임 이름(없으면 ''). 팀의 첫 방이거나 체험판이면 '' */
viaName:function(){var S=window.SE_SPACE,g=(S&&S.viaG)||'';if(!g&&S){try{var l=JSON.parse(sessionStorage.getItem('se_via')||'null');if(l&&l.place===SE.page&&l.sid===S.sid)g=l.game;}catch(e){}}var k=g?SE.index(g):-1;return k<0?'':GAMES[k][1];},
allowed:function(id){if(SE.index(id)<0)return false;return SE.isTeacher()||SE.isSolo()||!!SE.room();},
/* 학생 혼자 체험판: 빔 화면에서 선생님이 연 뒤 QR(solo/?r=방) 로 들어온 탭 */
isSolo:function(){var v=sget('se_solo');return !!(v&&okSid(v.sid));},
soloRoom:function(){var v=sget('se_solo');return v&&okSid(v.sid)?v.sid:'';},
setSolo:function(sid){sput('se_solo',sid?{sid:sid}:null);},
/* 혼자 하는 체험판인가(교사 해 보기 #try 또는 학생 혼자 체험판) → 팀 기록·문 열기 같은 것을 하지 않음 */
trial:function(){return (SE.isTeacher()&&/try/.test(String(location.hash||'')))||SE.isSolo();}};
window.SE=SE;
/* 학생 전체 화면(2026-12-16): 학생 화면(첫 화면·게임 화면)에서 처음 화면을 누르는 순간 전체 화면으로 바꿈(브라우저는 누르기 없이 바꾸는 것을 막음).
   페이지를 옮기면 브라우저가 전체 화면을 풀기 때문에 화면마다 첫 누르기에서 다시 켬(학생이 껐어도 다음 화면에서 다시 켜짐).
   아이폰 Safari 는 전체 화면을 지원하지 않음 → 홈 화면에 추가해서 열면 주소창 없이 열리도록 메타 태그만 붙임. 교사(시험용 탭 아님)에게는 하지 않음. */
(function(){try{
var head=document.head||document.documentElement;[['apple-mobile-web-app-capable','yes'],['mobile-web-app-capable','yes'],['apple-mobile-web-app-status-bar-style','black-translucent']].forEach(function(m){var e=document.createElement('meta');e.name=m[0];e.content=m[1];head.appendChild(e);});
if(SE.isTeacher()||/\/watch\//.test(location.pathname))return;try{if(window.parent!==window)return;}catch(e){return;}
var D=document,de=D.documentElement,can=!!(de.requestFullscreen||de.webkitRequestFullscreen);
function isFS(){return !!(D.fullscreenElement||D.webkitFullscreenElement);}
SE.fullscreen=function(){if(!can||isFS())return;try{var r=(de.requestFullscreen||de.webkitRequestFullscreen).call(de,{navigationUI:'hide'});if(r&&r.catch)r.catch(function(){});}catch(e){}};
if(!can)return;
function first(){SE.fullscreen();}
D.addEventListener('pointerup',first,{capture:true,once:true});
}catch(e){}})();
/* 학교탈출 첫 화면(학생 입장)에 오면 혼자 체험판 표시를 지움 */
if(/school-escape\/?(index\.html)?$/.test(location.pathname)||/^\/(index\.html)?$/.test(location.pathname))SE.setSolo(null);
/* 게임 화면에서만: 방 번호 없이 들어오면 첫 화면으로 돌려보냄 */
var parts=location.pathname.split('/').filter(Boolean),last=parts[parts.length-1]||'',at=/\.html?$/i.test(last)?parts.length-2:parts.length-1;
if(at>=1&&parts[at-1]==='play'){var id=parts[at];SE.page=id;
if(!SE.allowed(id)){try{var st=document.createElement('style');st.textContent='html{display:none!important}';document.documentElement.appendChild(st);}catch(e){}window.SE_BLOCKED=true;location.replace('../../index.html#closed');return;}
/* 교사에게만: 교사 화면으로 돌아가는 버튼 */
window.addEventListener('DOMContentLoaded',function(){if(SE.isSolo()&&!SE.isTeacher()){var sb=document.createElement('a');sb.href='../../solo/?r='+SE.soloRoom();sb.textContent='🎮 게임 목록';sb.setAttribute('aria-label','혼자 게임하기 목록으로');
sb.style.cssText='position:fixed;left:0;top:42%;z-index:9999;background:rgba(47,39,69,.78);color:#fff;font:15px Jua,sans-serif;text-decoration:none;padding:10px 7px;border-radius:0 12px 12px 0;writing-mode:vertical-rl;letter-spacing:2px';document.body.appendChild(sb);return;}
if(!SE.isTeacher())return;var a=document.createElement('a');a.href='../../index.html';a.textContent='교사 화면';a.setAttribute('aria-label','교사 화면으로 돌아가기');
a.style.cssText='position:fixed;left:0;top:42%;z-index:9999;background:rgba(47,39,69,.72);color:#fff;font:15px Jua,sans-serif;text-decoration:none;padding:10px 7px;border-radius:0 12px 12px 0;writing-mode:vertical-rl;letter-spacing:2px';document.body.appendChild(a);});}
})();
/* 가로 화면(키 작은 폰)에서 설명·퀴즈 카드 작게 + 답 칸이 키보드에 가리지 않게 */
(function(){if(typeof document==='undefined')return;
var css='@media (orientation:landscape) and (max-height:540px){'+
'#ov{padding:6px!important;align-items:center!important}#ov.top{padding-top:6px!important}'+
'#card{max-height:calc(var(--seh,100vh) - 14px)!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch;max-width:min(640px,94vw)!important;padding-bottom:8px!important;border-width:3px!important;border-radius:16px!important;box-shadow:0 4px 0 #2f2745!important}'+
'#ct{font-size:15px!important;padding:6px 14px!important;border-bottom-width:3px!important}'+
'#cb{font-size:13px!important;line-height:1.45!important;margin:6px 14px!important}'+
'#card.clue #cb{line-height:20px!important;background:repeating-linear-gradient(transparent 0 19px,#e6d9bd 19px 20px)!important}'+
'#stars{font-size:24px!important;letter-spacing:3px!important}'+
'#btns{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(190px,1fr))!important;gap:6px!important;padding:0 14px!important}'+
'#btns .btn{font-size:14px!important;padding:7px 12px!important;min-height:0!important}#btns .btn b{width:22px!important;height:22px!important;font-size:12px!important}'+
'#inrow{margin:0 14px 5px!important}#ans{font-size:16px!important;padding:5px 10px!important}#inrow .btn{font-size:14px!important;padding:6px 12px!important}'+
'#hintbox{font-size:12px!important;line-height:1.4!important;margin:0 14px 6px!important;padding:4px 8px!important}'+
'#panel{max-height:calc(var(--seh,100vh) - 20px)!important;bottom:6px!important;border-width:3px!important}#qq{font-size:14px!important;margin:2px 0 6px!important}#quiz{padding:0 12px 8px!important}#quiz .btn{font-size:14px!important;padding:6px 12px!important}#ph{font-size:15px!important;padding:5px 12px!important}#pp{font-size:13px!important;margin:5px 12px!important;line-height:1.4!important}#qo{display:grid;grid-template-columns:1fr 1fr;gap:5px}#qo .btn{margin:0!important;font-size:13px!important;padding:6px 10px!important}#rep{font-size:17px!important;padding:8px 22px!important;margin:2px auto 8px!important}#cnt{font-size:17px!important;margin:3px 0!important}'+
'}';
function add(){var s=document.createElement('style');s.textContent=css;document.head.appendChild(s);}
if(document.head)add();else document.addEventListener('DOMContentLoaded',add);
function vh(){var h=window.visualViewport?visualViewport.height:innerHeight;document.documentElement.style.setProperty('--seh',Math.round(h)+'px');}
vh();window.addEventListener('resize',vh);if(window.visualViewport)visualViewport.addEventListener('resize',function(){vh();var a=document.activeElement;if(a&&a.tagName==='INPUT')setTimeout(function(){try{a.scrollIntoView({block:'center'});}catch(e){}},60);});
document.addEventListener('focusin',function(e){var a=e.target;if(a&&a.tagName==='INPUT')setTimeout(function(){try{a.scrollIntoView({block:'center'});}catch(er){}},300);});
})();
/* 배경음악(BGM) — sound/*.mp3 (OpenGameArt CC0 곡, sound/README.md)
   화면마다 SE.page 로 곡을 고름. 첫 터치 뒤에 시작(브라우저 자동 재생 막힘), 작게(Web Audio 로 음량 — 아이폰은 audio.volume 을 무시함).
   게임 화면의 「소리 켬/끔」(#snd)을 누르면 배경음악도 함께 켜고 끔(localStorage se_bgm_off). 겹친 창(미니게임) 안에서는 틀지 않음 → 바깥 화면이 SE.bgmSet 으로 바꿈.
   SE.bgmSet(이름, 한번만) : 이름 = lobby·science·gym·library·cafeteria·music·corridor·fitness·sports·mini·boss·final·win, ''=끄기 */
(function(){if(typeof document==='undefined'||!window.SE||window.SE_BLOCKED)return;
var GAIN={boss:.33,final:.33,cafeteria:.42,corridor:.58,fitness:.56,gym:.6,library:.69,lobby:.67,mini:.47,music:.73,science:.47,sports:.39,win:.72},VOL=0.42;
var root=(function(){var cs=document.currentScript,s=(cs&&cs.src)||'';return s.replace(/gate\.js(\?.*)?$/,'');})();
var p=SE.page||'',key='';
var ROOMS={science:1,gym:1,library:1,cafeteria:1,music:1,corridor:1,fitness:1,boss:1,lobby:1};
if(ROOMS[p])key=p;else if(p==='dodge-survival'){var fin=null;try{fin=JSON.parse(sessionStorage.getItem('se_final')||'null');}catch(e){}key=fin?'final':'sports';}
else if(SE.MINI&&SE.MINI.indexOf(p)>=0)key='mini';else if(SE.DOOR_POOL&&SE.DOOR_POOL.indexOf(p)>=0)key='sports';
var inFrame=false;try{inFrame=window.parent!==window;}catch(e){inFrame=true;}
var AC=null,G=null,el=null,cur='',want=key,once=false,unlocked=false;
function off(){try{return localStorage.getItem('se_bgm_off')==='1';}catch(e){return false;}}
function setOff(v){try{localStorage.setItem('se_bgm_off',v?'1':'0');}catch(e){}apply();}
function apply(){if(!el)return;if(!want||off()||document.hidden){try{el.pause();}catch(e){}return;}
if(cur!==want){cur=want;el.src=root+'sound/'+want+'.mp3';el.loop=!once;}
if(G)G.gain.value=VOL*(GAIN[want]||.5);else el.volume=VOL*(GAIN[want]||.5);var r=el.play();if(r&&r.catch)r.catch(function(){});}
function unlock(){if(unlocked)return;unlocked=true;el=new Audio();el.preload='auto';el.setAttribute('playsinline','');
try{var C=window.AudioContext||window.webkitAudioContext;if(C){AC=new C();var src=AC.createMediaElementSource(el);G=AC.createGain();src.connect(G);G.connect(AC.destination);if(AC.resume)AC.resume();}}catch(e){AC=null;G=null;}
el.addEventListener('ended',function(){if(once){once=false;want=key;apply();}});apply();}
SE.bgmSet=function(k,one){want=k||'';once=!!one;cur='';if(el)apply();};
SE.bgmOff=function(v){setOff(v);};SE.bgmIsOff=off;
if(inFrame||!key)return;
document.addEventListener('pointerup',unlock,{capture:true,once:true});document.addEventListener('keydown',unlock,{capture:true,once:true});
document.addEventListener('visibilitychange',function(){if(AC&&!document.hidden&&AC.resume)AC.resume();apply();});
document.addEventListener('click',function(e){var t=e.target&&e.target.closest&&e.target.closest('#snd');if(!t)return;setTimeout(function(){var txt=t.textContent||'';setOff(/끔|꺼짐|off/i.test(txt)&&!/켬/.test(txt)?true:/켬/.test(txt)?false:!off());},0);},true);
})();
