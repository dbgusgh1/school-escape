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
/* (13차, 2026-12-15) 보스전 부위 게임 모드
   보스전에서 부위(배·왼손·오른손·왼다리·오른다리)를 누르고 게임을 고르면 sessionStorage se_boss = {part, game} 를 들고 이 게임 화면으로 온다.
   이 모드에서는 문 앞 게임 대신
     이기면  spaces/T{팀}_boss/state/dead/{부위} = 내 uid(아직 아무도 안 깼을 때만), by/{uid}=true, ev={k:'win',…}
     지면    spaces/T{팀}_boss/state/fails/{uid} 를 1 늘림(선생님 HP 5,000 회복 = 가슴 50번), ev={k:'fail',…}
             (내가 게임하는 동안 친구가 그 부위를 먼저 깼거나 보스전이 끝났으면 회복하지 않음)
   결과 카드 버튼: 이기면 "보스전으로 돌아가기", 지면 "다시 도전 / 보스전으로 돌아가기".
   왼쪽 위 버튼 "왼손 공략 · 보스전으로 ◀" = 언제든 나가기. 친구가 같은 부위를 먼저 깨면 버튼이 "○○(이)가 왼손 격파! 보스전으로 ▶"로 바뀜(게임은 저절로 닫히지 않음).
   게임 쪽 코드는 고치지 않음: 이길 때 부르는 SE_DOOR.won(), 질 때 결과 카드에 쓰는 SE_DOOR.loseBtns() 를 그대로 받아서 씀. */
(function(){
if(!window.SE||!window.SEN||window.SE_BLOCKED||!SE.page)return;
if(SE.isTeacher()&&/try/.test(String(location.hash||'')))return;
var b=null;try{b=JSON.parse(sessionStorage.getItem('se_boss')||'null');}catch(e){}
var PN={bd:'배',lh:'왼손',rh:'오른손',ll:'왼다리',rl:'오른다리'};
var sid=SE.room();if(!sid||!b||!PN[b.part]||b.game!==SE.page||!SE.isDoorGame(SE.page))return;
window.SE_BOSSMODE=true;
var part=b.part,pname=PN[part],game=SE.page,uid='',base=null,team=0,gone=false,result='',chip=null,bref=null,ST={},stOK=false,friend='',startDead=null;
function go(u){if(gone)return;gone=true;location.replace(u);}
function sset(k,v){try{if(v===null)sessionStorage.removeItem(k);else sessionStorage.setItem(k,v);}catch(e){}}
function back(){sset('se_boss',null);sset('se_bossback',JSON.stringify({part:part,res:result||'quit'}));go('../boss/');}
function nameOf(id){return D.names[id]||'친구';}
function draw(){if(!chip)return;if(result==='win'){chip.textContent=pname+' 격파! 보스전으로 ▶';chip.style.background='#4cb87a';chip.style.color='#fff';}
else if(friend){chip.textContent=friend+'(이)가 '+pname+' 격파! 보스전으로 ▶';chip.style.background='#ffd84a';chip.style.color='#2f2745';}
else{chip.textContent=pname+' 공략 · 보스전으로 ◀';chip.style.background='#fbf3e2';chip.style.color='#2f2745';}}
function mount(){chip=document.createElement('button');chip.type='button';chip.id='seDoor';chip.setAttribute('aria-label','보스전으로 돌아가기');
chip.style.cssText='position:fixed;left:10px;top:58px;z-index:9997;visibility:visible;font:14px Jua,sans-serif;border:3px solid #2f2745;border-radius:14px;padding:5px 11px;box-shadow:0 3px 0 #2f2745;max-width:72vw;cursor:pointer';
chip.onclick=back;document.body.appendChild(chip);draw();}
function say(txt){var e=document.createElement('div');e.textContent=txt;e.setAttribute('role','status');e.style.cssText='position:fixed;left:50%;top:96px;transform:translateX(-50%);z-index:9998;background:#2f2745;color:#fff;border:2px solid #f2b632;border-radius:999px;padding:9px 16px;font:16px Jua,sans-serif;max-width:90vw;text-align:center';document.body.appendChild(e);setTimeout(function(){if(e.parentNode)e.parentNode.removeChild(e);},3600);}
/* 결과 카드 글을 보스전에 맞게 바꿈(게임마다 "방 문이 열렸습니다" 같은 글이 들어 있음) */
function fixText(win){setTimeout(function(){var c=document.getElementById('cb');if(!c)return;var t=c.textContent;
t=t.replace(/\n*방 문이 열렸습니다!?/g,'').replace(/\n*문은 아직 잠겨 있습니다\.?\s*다시 도전해 보세요\.?/g,'').replace(/\n*다시 도전해서 이기면 방 문이 열립니다\.?/g,'');
t+=win?'\n\n'+pname+' 격파! 체육 선생님 HP −20,000':(save.healed?'\n\n체육 선생님 HP +5,000 회복… (가슴 50번이 늘었어요)\n다시 도전하거나 보스전으로 돌아가세요.':'\n\n다시 도전하거나 보스전으로 돌아가세요.');c.textContent=t;},0);}
var save={healed:false};
function saveWin(){if(!team||!base||!stOK)return;var u={};if(!(ST.dead&&ST.dead[part]))u['dead/'+part]=uid;u['by/'+uid]=true;u.ev={k:'win',by:uid,p:part,g:game,at:SEN.TS};bref.update(u).catch(function(){});}
function saveFail(){if(!team||!base||!stOK)return;if(ST.doneAt||(ST.dead&&ST.dead[part]))return;save.healed=true;var u={};u['fails/'+uid]=((ST.fails&&+ST.fails[uid])||0)+1;u.ev={k:'fail',by:uid,p:part,g:game,at:SEN.TS};bref.update(u).catch(function(){});}
var pend='';
var D={boss:true,part:part,name:pname,names:{},
won:function(){if(result)return;result='win';if(stOK)saveWin();else pend='win';draw();},
lost:function(){if(result)return;result='lose';save.healed=!(stOK&&(ST.doneAt||(ST.dead&&ST.dead[part])));if(stOK)saveFail();else pend='lose';draw();},
winBtns:function(){D.won();fixText(true);return [['보스전으로 돌아가기',back,1]];},
loseBtns:function(){D.lost();fixText(false);return [['다시 도전',function(){location.reload();},1],['보스전으로 돌아가기',back]];},
enter:back,back:back};
window.SE_DOOR=D;
if(document.body)mount();else window.addEventListener('DOMContentLoaded',mount);
SEN.ready(function(err){if(err)return;uid=SEN.uid;base=SEN.ref('sessions/'+sid);
base.child('meta').on('value',function(s){var m=s.val();if(!m||m.state==='ended'){SE.clearRoom();sset('se_boss',null);go('../../index.html#ended');}else if(m.state!=='playing'){sset('se_boss',null);go('../lobby/#student');}});
base.child('players').on('value',function(s){var ro=s.val()||{},k;for(k in ro)if(ro[k]&&ro[k].name)D.names[k]=String(ro[k].name);var me=ro[uid];if(!me||!me.name||!me.team){sset('se_boss',null);go('../lobby/#student');return;}
if(me.team!==team){team=me.team;if(bref)bref.off('value');stOK=false;bref=base.child('spaces/T'+team+'_boss/state');
bref.on('value',function(q){ST=q.val()||{};var dd=ST.dead&&ST.dead[part];if(startDead===null)startDead=dd||'';stOK=true;
if(pend){var p=pend;pend='';if(p==='win')saveWin();else saveFail();}
if(dd&&dd!==uid&&!startDead&&!friend&&result!=='win'){friend=nameOf(dd);draw();say(friend+'(이)가 '+pname+'을(를) 먼저 격파했어요! 계속해도 되고, 왼쪽 위 버튼으로 보스전에 돌아가도 돼요');}
if(ST.doneAt&&!D.doneSaid){D.doneSaid=true;say('우리 팀이 학교를 탈출했어요! 보스전으로 돌아가세요');}});}});
function present(){var me=base.child('players/'+uid);me.child('online').onDisconnect().set(false);me.update({online:true,place:SE.page});}
SEN.onConnect(present);});
})();

(function(){
if(!window.SE||!window.SEN||window.SE_BLOCKED||!SE.page)return;
if(SE.isTeacher()&&/try/.test(String(location.hash||'')))return;
if(window.SE_BOSSMODE)return;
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
