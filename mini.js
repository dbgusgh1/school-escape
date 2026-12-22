/* 학교탈출 — 미니게임 공통 (play/{미니게임}/ 에서 gate.js·net.js 뒤에 붙임)
   복도 아케이드 벽이나 보스전 대기 퀴즈에서 오면 sessionStorage se_mini = {from:'corridor'|'boss', sid}.
   · 왼쪽 위에 "🎮 미니게임 · 복도로 ◀ / 교문 앞으로 ◀" 버튼
   · 보스전 대기에서 왔으면: 우리 팀 보스전 공간(T{팀}_boss)에 "미니게임 중"으로 자리를 지킴
     → 팀 친구 화면에서도 "도착"으로 셈. 누가 보스전을 시작하면 3초 뒤 저절로 교문 앞으로 돌아감.
   · 미니게임을 이기면(게임이 SE_DOOR.won() 을 부름) 우리 팀 복도에 이동 속도 ×2 부스터 30초:
     spaces/T{팀}_corridor/state/boost = {by:uid, at:서버 시각, sec:30, g:게임}. 복도가 읽어서 팀 모두 빨라짐.
     결과 카드의 "방 문이 열렸습니다" 같은 문 앞 게임 글은 부스터 안내로 바꿈.
   · se_mini 가 없으면(교사 "게임 해 보기") 아무것도 안 함 → 게임 혼자 하기. */
(function(){
if(window.SE_BLOCKED||!window.SE)return;
function sget(k){try{return sessionStorage.getItem(k);}catch(e){return null;}}
function sset(k,v){try{if(v===null)sessionStorage.removeItem(k);else sessionStorage.setItem(k,v);}catch(e){}}
var m=null;try{m=JSON.parse(sget('se_mini')||'null');}catch(e){}
var INF=false;try{INF=window.parent!==window&&window.parent.location.origin===location.origin;}catch(e){}
var sid=SE.room();if(!m||!sid||m.sid!==sid||(m.from!=='corridor'&&m.from!=='boss'))return;
window.SE_MINI=m;
var gone=false,chip=null,uid='',base=null,team=0,spRef=null,goRef=null,goCb=null,won=false,BOOST_SEC=30;
function back(){if(gone)return;gone=true;if(INF){try{window.parent.postMessage({se:'mini-close'},location.origin);}catch(e){}return;}sset('se_mini',null);if(spRef){try{spRef.onDisconnect().cancel();spRef.remove();}catch(e){}}location.replace(m.from==='boss'?'../boss/':'../corridor/');}
function say(txt){var e=document.createElement('div');e.textContent=txt;e.setAttribute('role','status');e.style.cssText='position:fixed;left:50%;top:96px;transform:translateX(-50%);z-index:9998;background:#2f2745;color:#fff;border:2px solid #f2b632;border-radius:999px;padding:9px 16px;font:16px Jua,sans-serif;max-width:90vw;text-align:center';document.body.appendChild(e);setTimeout(function(){if(e.parentNode)e.parentNode.removeChild(e);},3600);}
function mount(){if(INF)return; /* 겹친 창이면 바깥(복도·보스전)이 「돌아가기」 버튼을 보여 줌 */
chip=document.createElement('button');chip.type='button';chip.id='seMini';
chip.textContent='🎮 미니게임 · '+(m.from==='boss'?'교문 앞으로 ◀':'복도로 ◀');chip.setAttribute('aria-label',m.from==='boss'?'보스전 교문 앞으로 돌아가기':'복도로 돌아가기');
chip.id='seMini';chip.style.cssText='position:fixed;left:10px;top:58px;z-index:9997;font:14px Jua,sans-serif;border:3px solid #2f2745;border-radius:14px;padding:5px 11px;box-shadow:0 3px 0 #2f2745;background:#ffd84a;color:#2f2745;max-width:72vw;cursor:pointer';
chip.onclick=back;document.body.appendChild(chip);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
function saveBoost(){if(!won||!team||!base)return;base.child('spaces/T'+team+'_corridor/state/boost').set({by:uid,at:SEN.TS,sec:BOOST_SEC,g:SE.page}).catch(function(){});}
/* 게임들은 window.SE_DOOR 가 있으면 won()/winBtns()/loseBtns() 를 씀 → 미니게임용으로 바꿔 끼움 */
window.SE_DOOR={mini:true,
won:function(){if(won)return;won=true;saveBoost();say('⚡ 우리 팀 이동 속도 ×2 부스터! ('+BOOST_SEC+'초)');fix();},
winBtns:function(){fix();return [[m.from==='boss'?'교문 앞으로 돌아가기':'복도로 돌아가기 ⚡',back,1]];},
loseBtns:function(){fix();return [['다시 도전',function(){location.reload();},1],[m.from==='boss'?'교문 앞으로':'복도로 돌아가기',back]];}};
function fix(){[0,60,300].forEach(function(ms){setTimeout(function(){var c=document.getElementById('cb');if(!c)return;var t=c.textContent,o=t;
t=t.replace(/방 문이 열렸습니다!?/g,'⚡ 우리 팀 모두 복도 이동 속도 ×2 부스터 '+BOOST_SEC+'초!').replace(/문은 아직 잠겨 있습니다\.?\s*다시 도전해 보세요\.?/g,'이기면 우리 팀 모두 복도 이동 속도 ×2 부스터! 다시 도전해 보세요.').replace(/다시 도전해서 이기면 방 문이 열립니다\.?/g,'이기면 우리 팀 이동 부스터 ×2!');if(t!==o)c.textContent=t;},ms);});}
if(!window.SEN)return;
SEN.ready(function(err){if(err)return;uid=SEN.uid;base=SEN.ref('sessions/'+sid);
var me=base.child('players/'+uid);if(m.from!=='boss'||INF){me.child('online').onDisconnect().set(false);me.update({online:true,place:SE.page}).catch(function(){});me.on('value',function(s){var v=s.val();if(v&&v.team&&v.team!==team){team=v.team;saveBoost();}});return;}me.child('online').onDisconnect().set(false);me.update({online:true,place:SE.page}).catch(function(){});
me.on('value',function(s){var v=s.val();if(!v||!v.name||!v.team){sset('se_mini',null);gone=true;location.replace('../lobby/#student');return;}
if(v.team===team)return;team=v.team;saveBoost();
if(spRef){try{spRef.onDisconnect().cancel();spRef.remove();}catch(e){}}
var sp=base.child('spaces/T'+team+'_boss');spRef=sp.child('players/'+uid);spRef.onDisconnect().remove();spRef.set({at:SEN.TS,mini:SE.page}).catch(function(){});
if(goRef)goRef.off('value',goCb);goRef=sp.child('state/go');goCb=goRef.on('value',function(q){if(!q.val()||gone)return;say('팀 친구가 보스전을 시작했어요! 교문 앞으로 돌아갑니다');setTimeout(back,3000);});});});
})();
