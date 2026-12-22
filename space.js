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
   과학실 협동판(play/science)이 이 값을 써서 팀원 캐릭터·쪽지·자물쇠를 함께 씀.
   6단계(복도 연결)에서 더한 것
     .clear()       이 방을 깼다고 기록: teams/{팀}/cleared/{장소}=true, teams/{팀}/keys=깬 방 수(보스전 cleared/boss 는 열쇠로 세지 않음)
     .toCorridor()  복도로 나감(복도는 이 방 문 앞에서 시작)
     .selfClear     true 면 "우리 팀이 이 방을 탈출했어요" 안내를 이 파일이 띄우지 않음(방이 스스로 처리)
     이미 깬 방에 들어오면 바로 복도로 돌려보냄. 내가 방 안에 있는 동안 팀 친구가 먼저 깨면 안내 뒤 복도로. */
(function(){
if(!window.SE||!window.SEN||window.SE_BLOCKED||!SE.page)return;
if(SE.trial())return; /* 교사의 "해 보기"는 혼자 하는 체험판 그대로 */
var sid=SE.room();if(!sid)return;
var place=SE.page,uid='',base=null,team=0,roster={},gone=false,chip=null,open=false,cbs=[];
var S={sid:sid,place:place,team:0,key:'',uid:'',ref:null,here:{},names:names,roster:function(){return roster;},onChange:function(cb){cbs.push(cb);},test:false,quick:false,shake:100,fitQ:10,opt:null,o:function(k){if(S.help&&S.help[k]&&+S.help[k]>SEN.now())return true;return !!S.test&&!(S.opt&&S.opt[k]===false);},help:null,onHelp:function(cb){hcbs.push(cb);},onTest:function(cb){tcbs.push(cb);try{cb(S.test,S.shake);}catch(e){}}};var tcbs=[],hcbs=[];window.SE_SPACE=S;
var isRoom=SE.isRoom(place),clRef=null,clCb=null,fcRef=null;
function from(p){try{sessionStorage.setItem('se_from',p);}catch(e){}}
S.selfClear=false;
S.toCorridor=function(){from(place);go('../corridor/');};
S.clear=function(){S.selfClear=true;if(!team||!base)return Promise.resolve();var tb=base.child('teams/'+team);
return tb.child('cleared/'+place).set(true).then(function(){return tb.child('cleared').once('value');}).then(function(q){var c=q.val()||{},k=0;for(var pl in c)if(c[pl]&&SE.isRoom(pl))k++;return tb.child('keys').set(k);});};
/* 팀 친구가 먼저 이 방을 깼을 때 */
function teamCleared(why){if(gone||document.getElementById('seCleared'))return;var o=document.createElement('div');o.id='seCleared';o.setAttribute('role','dialog');
o.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(42,35,64,.72);display:flex;align-items:center;justify-content:center;padding:16px;font-family:Jua,sans-serif';
var c=document.createElement('div');c.style.cssText='background:#fbf3e2;border:4px solid #2f2745;border-radius:22px;box-shadow:0 8px 0 #2f2745;max-width:420px;width:100%;box-sizing:border-box;overflow:hidden;text-align:center;color:#2f2745';
var h=document.createElement('div');h.textContent=SE.placeName(place)+' 탈출 성공!';h.style.cssText='font-size:21px;padding:12px 16px;background:#4cb87a;color:#fff;border-bottom:4px solid #2f2745';
var p=document.createElement('p');p.textContent=(why||'우리 팀 친구가 이 방을 탈출했어요.')+' 열쇠 조각 하나를 얻었습니다! 복도로 나가 다음 방을 찾으세요.';p.style.cssText='margin:16px 20px;font-size:17px;line-height:1.6';
var b=document.createElement('button');b.type='button';b.textContent='복도로 나가기';b.style.cssText='font:19px Jua,sans-serif;color:#2f2745;margin:0 0 18px;padding:11px 26px;border-radius:16px;border:3px solid #2f2745;background:#f2b632;box-shadow:0 4px 0 #2f2745;cursor:pointer';
b.onclick=function(){S.toCorridor();};c.appendChild(h);c.appendChild(p);c.appendChild(b);o.appendChild(c);document.body.appendChild(o);}
/* 교사 도움(33차): teams/{팀}/help = {hint:끝시각, clue:끝시각, ans:끝시각, msg:{t,at}} — 교사 화면 팀 칸 「💡 도움」.
   S.o('hint'|'clue'|'ans') 가 그 시각까지 참 → 방은 힌트 전부·쪽지 위치·정답을 보여 줌. msg 는 화면에 「📣 선생님」 알림. */
var hRef=null,lastMsg=0,hFirst=true;function helpWatch(){if(hRef)hRef.off();if(!team||!base)return;hFirst=true;hRef=base.child('teams/'+team+'/help');
hRef.on('value',function(q){var h=q.val()||{};S.help=h;var m=h.msg;if(m&&m.at&&m.at!==lastMsg){var fresh=!hFirst||SEN.now()-m.at<120000;lastMsg=m.at;if(fresh&&m.t)say('📣 선생님: '+m.t);}
if(!hFirst){var now=SEN.now();if(h.hint>now&&h.hint!==S._lh){S._lh=h.hint;say('💡 선생님이 힌트를 열어 주셨어요!');}if(h.clue>now&&h.clue!==S._lc){S._lc=h.clue;say('📍 선생님이 쪽지 위치를 알려 주셨어요!');}if(h.ans>now&&h.ans!==S._la){S._la=h.ans;say('🔑 선생님이 정답을 잠깐 보여 주셨어요!');}}
hFirst=false;hcbs.forEach(function(cb){try{cb(h);}catch(e){}});});}
function watchClear(){if(!isRoom)return;if(clRef)clRef.off('value',clCb);/* 52차: 교사가 「방 열어 주기」를 누르면 teams/{팀}/forced/{장소} → 협동판 방(selfClear)에서도 안내 뒤 복도로 */if(fcRef)fcRef.off();var ff=true;fcRef=base.child('teams/'+team+'/forced/'+place);fcRef.on('value',function(q){if(ff){ff=false;return;}if(q.val())teamCleared('🔑 선생님이 이 방 문을 열어 주셨어요.');});var first=true;clRef=base.child('teams/'+team+'/cleared/'+place);
clCb=clRef.on('value',function(s){var v=s.val()===true;if(first){first=false;if(v)S.toCorridor();return;}if(v&&!S.selfClear)teamCleared();});}
function go(u,wait){if(gone)return;if(wait){setTimeout(function(){go(u);},wait);return;}gone=true;location.replace(u);}
function names(){var a=[];for(var k in S.here){var r=roster[k];if(r&&r.name)a.push(String(r.name)+(k===uid?'(나)':''));}return a.sort();}
function draw(){cbs.forEach(function(cb){try{cb();}catch(e){}});if(!chip)return;
if(!team){chip.textContent=SEN.err||'연결하는 중…';chip.style.background='#8d93a8';chip.style.color='#fff';return;}
var T=SE.TEAMS[team]||{n:team+'팀',h:'#8d93a8'},n=names();chip.style.background=T.h;chip.style.color=team===5?'#2f2745':'#fff';
chip.textContent=(S.test?'[테스트 모드] ':S.quick?'[시험 모드] ':'')+T.n+' · '+SE.placeName(place)+' · 함께 '+Math.max(1,n.length)+'명'+(open&&n.length?'\n'+n.join(', '):'');}
function present(){if(!S.ref)return;var me=base.child('players/'+uid),sp=S.ref.child('players/'+uid);me.child('online').onDisconnect().set(false);sp.onDisconnect().remove();me.update({online:true,place:place});sp.update({at:SEN.TS});}
function enter(t){var moved=!!team;if(S.ref){var old=S.ref.child('players/'+uid);S.ref.child('players').off();old.onDisconnect().cancel();old.remove();}
team=t;S.team=t;S.key='T'+t+'_'+place;try{localStorage.setItem('se_last',JSON.stringify({sid:sid,team:t,place:place,at:Date.now()}));}catch(e){}S.ref=base.child('spaces/'+S.key);S.here={};
S.ref.child('players').on('value',function(s){S.here=s.val()||{};draw();});present();watchClear();bugShow();helpWatch();
S.viaG='';if(isRoom)base.child('spaces/T'+t+'_corridor/state/via/'+place).once('value').then(function(q){S.viaG=q.val()||'';}).catch(function(){});
if(moved)say('선생님이 '+(SE.TEAMS[t]?SE.TEAMS[t].n:t+'팀')+'으로 옮겼어요');}
function say(txt){var e=document.createElement('div');e.textContent=txt;e.setAttribute('role','status');e.style.cssText='position:fixed;left:50%;top:96px;transform:translateX(-50%);z-index:9998;background:#2f2745;color:#fff;border:2px solid #f2b632;border-radius:999px;padding:9px 16px;font:16px Jua,sans-serif;max-width:90vw;text-align:center;cursor:pointer';e.title='눌러서 닫기';['pointerdown','touchstart','mousedown'].forEach(function(n){e.addEventListener(n,function(ev){ev.stopPropagation();},{passive:true});});e.onclick=function(ev){ev.stopPropagation();if(e.parentNode)e.parentNode.removeChild(e);};document.body.appendChild(e);setTimeout(function(){if(e.parentNode)e.parentNode.removeChild(e);},3200);}
function mount(){chip=document.createElement('button');chip.type='button';chip.id='seSpace';chip.setAttribute('aria-label','우리 팀 공간 정보');
chip.style.cssText='position:fixed;left:10px;top:58px;z-index:9997;visibility:visible;font:14px Jua,sans-serif;border:3px solid #2f2745;border-radius:14px;padding:5px 11px;box-shadow:0 3px 0 #2f2745;white-space:pre-line;text-align:left;max-width:72vw;cursor:pointer';
chip.onclick=function(){open=!open;draw();};document.body.appendChild(chip);draw();}
if(document.body)mount();else window.addEventListener('DOMContentLoaded',mount);
/* 🐞 이상해요 신고: 테스트 모드·학생 시험 모드일 때만 오른쪽 아래에 보임.
   우리 팀 공간 state/bugs/{키} = {by, name, at, place, k(종류), t(한 줄)} → 교사 빔 화면에 모임(보안 규칙 그대로: 팀 state 아래) */
var bugBtn=null,bugBox=null;
function bugShow(){if(!document.body)return;if(!bugBtn){bugBtn=document.createElement('button');bugBtn.type='button';bugBtn.id='seBug';bugBtn.textContent='🐞';bugBtn.setAttribute('aria-label','이상한 점 선생님께 알리기');
bugBtn.style.cssText='position:fixed;right:10px;bottom:150px;z-index:9997;width:46px;height:46px;border-radius:50%;border:3px solid #2f2745;background:#fff;font-size:22px;box-shadow:0 3px 0 #2f2745;cursor:pointer;display:none';bugBtn.onclick=bugOpen;
/* 59차: 복도처럼 위쪽에 「❓ 뭘 하지?」가 있으면 그 바로 왼쪽에 작게 붙임(아래 버튼들과 겹치지 않게) */var hb=document.getElementById('hintBtn');if(hb&&hb.parentNode){bugBtn.dataset.inl='1';bugBtn.style.cssText='position:relative;width:36px;height:36px;border-radius:50%;border:3px solid #2f2745;background:#fff;font-size:17px;line-height:1;padding:0;margin-right:4px;vertical-align:middle;box-shadow:0 2px 0 #2f2745;cursor:pointer;display:none';hb.parentNode.insertBefore(bugBtn,hb);}else{/* 59차: 다른 화면은 왼쪽 위 팀 이름표 바로 아래(아래쪽 안내 칸·버튼과 겹치지 않게) */bugBtn.style.right='auto';bugBtn.style.bottom='auto';bugBtn.style.left='10px';bugBtn.style.width=bugBtn.style.height='40px';bugBtn.style.fontSize='19px';document.body.appendChild(bugBtn);var bp=function(){var c=document.getElementById('seSpace'),r=c&&c.getBoundingClientRect();bugBtn.style.top=((r&&r.height?r.bottom:58)+8)+'px';};bp();setInterval(bp,1000);addEventListener('resize',bp);}}
bugBtn.style.display=(S.test||S.quick)&&S.ref?(bugBtn.dataset.inl?'inline-block':'block'):'none';}
function bugOpen(){if(bugBox){bugBox.remove();bugBox=null;return;}var o=document.createElement('div');bugBox=o;o.setAttribute('role','dialog');o.setAttribute('aria-label','선생님께 알리기');
o.style.cssText='position:fixed;right:10px;bottom:204px;z-index:9999;width:min(320px,90vw);background:#fbf3e2;color:#2f2745;border:3px solid #2f2745;border-radius:16px;padding:10px;font:15px Jua,sans-serif;box-shadow:0 4px 0 #2f2745';
var h=document.createElement('div');h.textContent='🐞 선생님께 알리기 (버그 수정 요청)';h.style.cssText='font-size:16px;margin-bottom:6px';o.appendChild(h);
var kind='기타',kb=[],kw=document.createElement('div');kw.style.cssText='margin-bottom:6px';
['멈췄어요','넘어가지 않아요','화면이 이상해요','너무 어려워요','기타'].forEach(function(k){var b=document.createElement('button');b.type='button';b.textContent=k;b.setAttribute('aria-pressed',k===kind?'true':'false');
b.style.cssText='font:14px Jua,sans-serif;margin:3px 3px 0 0;padding:5px 9px;border:2px solid #2f2745;border-radius:999px;cursor:pointer';kb.push(b);
b.onclick=function(){kind=k;paint();inp.focus();};kw.appendChild(b);});
function paint(){kb.forEach(function(b){var on=b.textContent===kind;b.style.background=on?'#ffd84a':'#fff';b.setAttribute('aria-pressed',on?'true':'false');});}paint();o.appendChild(kw);
var row=document.createElement('div');row.style.cssText='display:flex;gap:6px';
var inp=document.createElement('input');inp.type='text';inp.maxLength=80;inp.placeholder='무엇이 이상한지 써 주세요';inp.setAttribute('aria-label','무엇이 이상한지');inp.enterKeyHint='send';
inp.style.cssText='flex:1;min-width:0;box-sizing:border-box;font:16px Jua,sans-serif;padding:7px;border:2px solid #2f2745;border-radius:10px';
var send=document.createElement('button');send.type='button';send.textContent='보내기 ⏎';send.style.cssText='flex:none;font:15px Jua,sans-serif;padding:6px 12px;border:2px solid #2f2745;border-radius:10px;background:#ffd84a;color:#2f2745;cursor:pointer';
row.appendChild(inp);row.appendChild(send);o.appendChild(row);
var tip=document.createElement('div');tip.textContent='종류를 고르고 쓴 다음 엔터(보내기)를 누르세요. 선생님 화면 「피드백 받기」에 올라가요.';tip.style.cssText='font-size:12px;color:#5d5578;margin-top:6px;line-height:1.4';o.appendChild(tip);
var x=document.createElement('button');x.type='button';x.textContent='✕';x.setAttribute('aria-label','닫기');x.style.cssText='position:absolute;right:6px;top:4px;border:0;background:none;font:18px Jua,sans-serif;color:#2f2745;cursor:pointer';x.onclick=function(){o.remove();bugBox=null;};o.appendChild(x);
var sent=false;function go(){if(sent||!S.ref)return;var t=String(inp.value||'').trim().slice(0,80);if(!t&&kind==='기타'){inp.placeholder='무엇이 이상한지 한 줄 써 주세요';inp.focus();return;}sent=true;
var me=roster[uid]||{},key=Date.now().toString(36)+Math.random().toString(36).slice(2,6);S.ref.child('state/bugs/'+key).set({by:uid,name:String(me.name||''),at:SEN.TS,place:place,k:kind,t:t}).then(function(){say('선생님께 보냈어요. 고마워요! 🙏');},function(){say('보내지 못했어요. 다시 눌러 주세요');});o.remove();bugBox=null;}
send.onclick=go;inp.onkeydown=function(e){if(e.key==='Enter'&&!e.isComposing){e.preventDefault();go();}};
['pointerdown','keydown','keyup','touchstart'].forEach(function(ev){o.addEventListener(ev,function(e){e.stopPropagation();});});
document.body.appendChild(o);inp.focus();}
SEN.onStatus(function(){if(!team)draw();});
SEN.ready(function(err){if(err){draw();return;}uid=SEN.uid;S.uid=uid;base=SEN.ref('sessions/'+sid);
/* 방 상태: 닫히면 첫 화면으로, 교사가 다시 모으면 대기실로 */
base.child('meta').on('value',function(s){var m=s.val();S.test=!!(m&&m.test);S.opt=(m&&m.topt)||null;S.shake=(m&&(m.shake===1||m.shake===10||m.shake===50))?m.shake:100;S.fitQ=(m&&m.fitq>=1&&m.fitq<=10)?Math.floor(m.fitq):10;S.quick=!!(m&&m.quick);bugShow();tcbs.forEach(function(f){try{f(S.test,S.shake);}catch(e){}});if(chip)draw();if(!m||m.state==='ended'){SE.clearRoom();go('../../index.html#ended');}else if(m.state!=='playing')go('../lobby/#student');});
/* 명단: 내 팀이 바뀌면 그 팀의 공간으로 */
base.child('players').on('value',function(s){roster=s.val()||{};var me=roster[uid];if(!me||!me.name||!me.team){go('../lobby/#student',400);return;}if(me.team!==team)enter(me.team);else draw();});
SEN.onConnect(function(){if(team)present();});});
})();
