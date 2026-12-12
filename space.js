/* 학교탈출 — 공간 나누기 (방 화면들이 함께 씀: 과학실·체육관·도서관·급식실·복도)
   핵심 규칙: 장소 이름이 같아도 팀마다 따로 만든 공간이다.
     공간 열쇠 = 방 번호 + 팀 + 장소  →  sessions/{방 번호}/spaces/T{팀}_{장소}
   이 파일이 하는 일
     1) 내 팀을 읽어 "우리 팀 전용 공간"에 들어간다(같은 팀·같은 장소면 같은 공간).
     2) 화면 왼쪽 위에 "1팀 · 과학실 · 함께 3명" 표시를 띄운다(누르면 이름).
     3) 교사가 팀을 옮기면 새 팀의 공간으로 바로 옮긴다. 방이 닫히거나 대기실로 모으면 따라간다.
   다음 단계(협동판)에서 쓸 것: window.SE_SPACE
     .key  공간 열쇠(예: T1_science)   .ref  그 공간의 데이터 위치(.child('state') 에 쪽지·자물쇠 상태를 두면 됨)
     .team .uid .sid .place            .here {uid:{...}} 지금 같은 공간에 있는 사람
     .names() 같은 공간 팀원 이름       .onChange(cb) 사람·팀이 바뀔 때마다 cb()
     .roster() 방 전체 명단 {uid:{name,animal,team,…}}
   과학실 협동판(play/science)이 이 값을 써서 팀원 캐릭터·쪽지·자물쇠를 함께 씀. */
(function(){
if(!window.SE||!window.SEN||window.SE_BLOCKED||!SE.page)return;
if(SE.isTeacher()&&/try/.test(String(location.hash||'')))return; /* 교사의 "해 보기"는 혼자 하는 체험판 그대로 */
var sid=SE.room();if(!sid)return;
var place=SE.page,uid='',base=null,team=0,roster={},gone=false,chip=null,open=false,cbs=[];
var S={sid:sid,place:place,team:0,key:'',uid:'',ref:null,here:{},names:names,roster:function(){return roster;},onChange:function(cb){cbs.push(cb);}};window.SE_SPACE=S;
function go(u,wait){if(gone)return;if(wait){setTimeout(function(){go(u);},wait);return;}gone=true;location.replace(u);}
function names(){var a=[];for(var k in S.here){var r=roster[k];if(r&&r.name)a.push(String(r.name)+(k===uid?'(나)':''));}return a.sort();}
function draw(){cbs.forEach(function(cb){try{cb();}catch(e){}});if(!chip)return;
if(!team){chip.textContent=SEN.err||'연결하는 중…';chip.style.background='#8d93a8';chip.style.color='#fff';return;}
var T=SE.TEAMS[team]||{n:team+'팀',h:'#8d93a8'},n=names();chip.style.background=T.h;chip.style.color=team===5?'#2f2745':'#fff';
chip.textContent=T.n+' · '+SE.placeName(place)+' · 함께 '+Math.max(1,n.length)+'명'+(open&&n.length?'\n'+n.join(', '):'');}
function present(){if(!S.ref)return;var me=base.child('players/'+uid),sp=S.ref.child('players/'+uid);me.child('online').onDisconnect().set(false);sp.onDisconnect().remove();me.update({online:true,place:place});sp.update({at:SEN.TS});}
function enter(t){var moved=!!team;if(S.ref){var old=S.ref.child('players/'+uid);S.ref.child('players').off();old.onDisconnect().cancel();old.remove();}
team=t;S.team=t;S.key='T'+t+'_'+place;S.ref=base.child('spaces/'+S.key);S.here={};
S.ref.child('players').on('value',function(s){S.here=s.val()||{};draw();});present();
if(moved)say('선생님이 '+(SE.TEAMS[t]?SE.TEAMS[t].n:t+'팀')+'으로 옮겼어요');}
function say(txt){var e=document.createElement('div');e.textContent=txt;e.setAttribute('role','status');e.style.cssText='position:fixed;left:50%;top:96px;transform:translateX(-50%);z-index:9998;background:#2f2745;color:#fff;border:2px solid #f2b632;border-radius:999px;padding:9px 16px;font:16px Jua,sans-serif;max-width:90vw;text-align:center';document.body.appendChild(e);setTimeout(function(){if(e.parentNode)e.parentNode.removeChild(e);},3200);}
function mount(){chip=document.createElement('button');chip.type='button';chip.id='seSpace';chip.setAttribute('aria-label','우리 팀 공간 정보');
chip.style.cssText='position:fixed;left:10px;top:58px;z-index:9997;visibility:visible;font:14px Jua,sans-serif;border:3px solid #2f2745;border-radius:14px;padding:5px 11px;box-shadow:0 3px 0 #2f2745;white-space:pre-line;text-align:left;max-width:72vw;cursor:pointer';
chip.onclick=function(){open=!open;draw();};document.body.appendChild(chip);draw();}
if(document.body)mount();else window.addEventListener('DOMContentLoaded',mount);
SEN.onStatus(function(){if(!team)draw();});
SEN.ready(function(err){if(err){draw();return;}uid=SEN.uid;S.uid=uid;base=SEN.ref('sessions/'+sid);
/* 방 상태: 닫히면 첫 화면으로, 교사가 다시 모으면 대기실로 */
base.child('meta').on('value',function(s){var m=s.val();if(!m||m.state==='ended'){SE.clearRoom();go('../../index.html#ended');}else if(m.state!=='playing')go('../lobby/#student');});
/* 명단: 내 팀이 바뀌면 그 팀의 공간으로 */
base.child('players').on('value',function(s){roster=s.val()||{};var me=roster[uid];if(!me||!me.name||!me.team){go('../lobby/#student',400);return;}if(me.team!==team)enter(me.team);else draw();});
SEN.onConnect(function(){if(team)present();});});
})();
