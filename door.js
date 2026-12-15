/* 학교탈출 — 방 문 앞 스포츠 게임 (6단계)
   복도에서 방 문을 고르면 그 방의 "문 앞 게임"(gate.js 의 DOORS)으로 온다.
   이 파일은 스포츠 게임 화면(피구·테니스·컬링·축구·배구·봅슬레이)에 붙어서
     1) 이기면 "우리 팀 복도"에 문이 열렸다고 기록한다 → sessions/{방}/spaces/T{팀}_corridor/state/open/{장소} = 이긴 사람 uid
        (팀에서 한 명만 이겨도 팀 모두 들어갈 수 있음)
     2) 결과 카드의 버튼을 "○○ 들어가기 / 복도로 돌아가기 / 다시 도전"으로 바꾼다.
     3) 화면 왼쪽 위에 "체육관 문 앞 게임 · 복도로" 버튼을 띄운다. 내가 하는 동안 팀 친구가 먼저 열면 "문이 열렸어요! 들어가기"로 바뀐다.
     4) 방이 닫히거나 선생님이 대기실로 모으면 따라간다.
   교사의 "해 보기"(#try)나 복도를 거치지 않고 연 경우에는 아무 일도 하지 않는다(체험판 그대로).
   게임 쪽에서 쓰는 것: window.SE_DOOR  .won()  .winBtns()  .loseBtns() */
(function(){
if(!window.SE||!window.SEN||window.SE_BLOCKED||!SE.page)return;
if(SE.isTeacher()&&/try/.test(String(location.hash||'')))return;
var d=null;try{d=JSON.parse(sessionStorage.getItem('se_door')||'null');}catch(e){}
var sid=SE.room();if(!sid||!d||!d.place||!SE.isRoom(d.place)||d.game!==SE.page||!SE.isDoorGame(SE.page))return;
var place=d.place,pname=SE.placeName(place),uid='',base=null,team=0,gone=false,won=false,open=false,chip=null,opRef=null,opCb=null;
function go(u){if(gone)return;gone=true;location.replace(u);}
function sset(k,v){try{if(v===null)sessionStorage.removeItem(k);else sessionStorage.setItem(k,v);}catch(e){}}
function enter(){sset('se_door',null);if(won)sset('se_via',JSON.stringify({sid:sid,place:place,game:SE.page}));go('../'+place+'/');}
function back(){sset('se_door',null);sset('se_from',place);go('../corridor/');}
function draw(){if(!chip)return;if(open||won){chip.textContent=pname+' 문이 열렸어요! 들어가기 ▶';chip.style.background='#4cb87a';chip.style.color='#fff';}
else{chip.textContent=pname+' 문 앞 게임 · 복도로 ◀';chip.style.background='#fbf3e2';chip.style.color='#2f2745';}}
function mount(){chip=document.createElement('button');chip.type='button';chip.id='seDoor';chip.setAttribute('aria-label','문 앞 게임 안내');
chip.style.cssText='position:fixed;left:10px;top:58px;z-index:9997;visibility:visible;font:14px Jua,sans-serif;border:3px solid #2f2745;border-radius:14px;padding:5px 11px;box-shadow:0 3px 0 #2f2745;max-width:72vw;cursor:pointer';
chip.onclick=function(){if(open||won)enter();else back();};document.body.appendChild(chip);draw();}
function save(){if(!won||!team||!base)return;var u={};u['open/'+place]=uid;u['played/'+SE.page]=uid;u['via/'+place]=SE.page;base.child('spaces/T'+team+'_corridor/state').update(u).catch(function(){});}
function watch(){if(opRef)opRef.off('value',opCb);opRef=base.child('spaces/T'+team+'_corridor/state/open/'+place);opCb=opRef.on('value',function(s){open=!!s.val();draw();});}
var D={place:place,name:pname,
won:function(){won=true;save();draw();},
winBtns:function(){return [[pname+' 들어가기',enter,1],['복도로 돌아가기',back]];},
loseBtns:function(){return [['다시 도전',function(){location.reload();},1],['복도로 돌아가기',back]];},
enter:enter,back:back};
window.SE_DOOR=D;
if(document.body)mount();else window.addEventListener('DOMContentLoaded',mount);
SEN.ready(function(err){if(err)return;uid=SEN.uid;base=SEN.ref('sessions/'+sid);
base.child('meta').on('value',function(s){var m=s.val();if(!m||m.state==='ended'){SE.clearRoom();sset('se_door',null);go('../../index.html#ended');}else if(m.state!=='playing'){sset('se_door',null);go('../lobby/#student');}});
base.child('players/'+uid).on('value',function(s){var me=s.val();if(!me||!me.name||!me.team){sset('se_door',null);go('../lobby/#student');return;}
if(me.team!==team){team=me.team;watch();save();}});
function present(){var me=base.child('players/'+uid);me.child('online').onDisconnect().set(false);me.update({online:true,place:SE.page});}
SEN.onConnect(present);});
})();
