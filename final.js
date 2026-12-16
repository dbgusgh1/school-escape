/* 학교탈출 — 보스 최종전: 공 피하기 서바이벌 (play/dodge-survival 에서 door.js 뒤에 붙임)
   보스 HP 가 1% 가 되면 보스전 화면이 우리 팀 spaces/T{팀}_boss/state/final 을 만듦:
     final = { at: 만든 시각(서버 기준 ms), ids: {uid:true…} 그때 접속 중인 팀원, here/{uid}, res/{uid}: 'alive'|'out', out: 'win'|'fail' }
   (24차) 팀원 모두(ids, 접속 여부와 상관없이 팀 전원)가 이 화면에 와야(here) 시작 시각 start = 지금+6초 를 정하고 함께 시작.
   랙 등으로 못 오는 친구가 있으면 교사가 교사 화면·빔 화면의 「최종전 승인」을 눌러 final/ok=true → 온 사람끼리 시작.
   80초를 버틴 사람(alive)이 min(2, 팀원 수) 명 이상이면 out='win' → 보스 격파.
   더 이상 그 수를 채울 수 없으면 out='fail' → 보스전 화면이 부위 하나를 회복시키고 final 을 지움.
   sessionStorage se_final = {sid, at} 가 없으면(교사 "게임 해 보기"·문 앞 게임) 아무것도 안 함. */
(function(){
if(window.SE_BLOCKED||!window.SE||!window.SEN)return;
function sget(k){try{return sessionStorage.getItem(k);}catch(e){return null;}}
function sset(k,v){try{if(v===null)sessionStorage.removeItem(k);else sessionStorage.setItem(k,v);}catch(e){}}
var f=null;try{f=JSON.parse(sget('se_final')||'null');}catch(e){}
var sid=SE.room();if(!f||!sid||f.sid!==sid||!f.at)return;
window.SE_FINAL=f;
var LEAD=6000,GAME=80000,GRACE=25000;function gameMs(){return ((F&&F.time)||80)*1000;}
var uid='',base=null,team=0,fref=null,F=null,started=false,myRes='',gone=false,names={},box=null,list=null,head=null,cd=null,btn=null;
function now(){return SEN.now?SEN.now():Date.now();}
function back(){if(gone)return;gone=true;sset('se_final',null);location.replace('../boss/');}
function el(t,css,txt){var e=document.createElement(t);if(css)e.style.cssText=css;if(txt!==undefined)e.textContent=txt;return e;}
function mount(){var st=el('style');st.textContent='#title .lv,#title [data-l],#go{display:none!important}';document.head.appendChild(st);
box=el('div','position:fixed;left:50%;top:52px;transform:translateX(-50%);z-index:9996;width:min(460px,94vw);background:rgba(23,28,54,.94);color:#fff;border:3px solid #ffd84a;border-radius:18px;padding:10px 14px;font:15px/1.45 Jua,sans-serif;text-align:center;box-shadow:0 4px 0 #0008');
box.setAttribute('role','status');box.setAttribute('aria-live','polite');
head=el('div','font-size:19px;color:#ffd84a','🔥 최종전! 공 피하기 서바이벌');box.appendChild(head);
var sub=el('div','font-size:13px;opacity:.85','팀 모두 동시에 · 끝까지 2명 이상 살아남으면 보스 격파!');box.appendChild(sub);box._sub=sub;
cd=el('div','font-size:20px;margin:3px 0','');box.appendChild(cd);
list=el('div','display:flex;flex-wrap:wrap;gap:5px;justify-content:center;font-size:13px');box.appendChild(list);
btn=el('button','display:none;margin-top:8px;font:17px Jua,sans-serif;border:3px solid #2f2745;border-radius:999px;padding:8px 18px;background:#ffd84a;color:#2f2745;cursor:pointer','교문 앞으로 ▶');btn.type='button';btn.onclick=back;box.appendChild(btn);
box.style.cursor='pointer';box.addEventListener('pointerdown',function(e){e.stopPropagation();});box.addEventListener('click',function(e){e.stopPropagation();if(started&&F&&!F.out){mini=!mini;clearTimeout(miniT);draw();}});
document.body.appendChild(box);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
var mini=false,miniT=0,lastKey='';
function need(){var ids=F&&F.ids?Object.keys(F.ids):[],n=ids.length||1;if(F&&F.start&&F.ok){var h=F.here||{};n=ids.filter(function(k){return h[k];}).length||1;}return Math.min(2,Math.max(1,n));}
function counts(){var ids=F&&F.ids?Object.keys(F.ids):[],r=(F&&F.res)||{},a=0,o=0,late=!!(F&&F.start)&&now()>F.start+gameMs()+GRACE;ids.forEach(function(k){if(r[k]==='alive')a++;else if(r[k]==='out'||late)o++;});return {n:ids.length,a:a,o:o,p:ids.length-a-o};}
function draw(){if(!list||!F)return;list.textContent='';var ids=F.ids?Object.keys(F.ids):[],r=F.res||{},h=F.here||{};
ids.forEach(function(k){var s=r[k]==='alive'?'🏆 생존':r[k]==='out'?'💥 아웃':started||h[k]?'🏃 도전 중':'⏳ 오는 중';
var c=r[k]==='alive'?'#3ec46d':r[k]==='out'?'#ef6a5e':'#343f7a';list.appendChild(el('span','background:'+c+';border-radius:999px;padding:3px 9px',(k===uid?'나':(names[k]||'친구'))+' '+s));});
var c=counts();if(F.out==='win'&&!window.__finWinS){window.__finWinS=1;if(SE.bgmSet)SE.bgmSet('win',true);}if(F.out&&box._sub)box._sub.textContent='팀 모두 동시에 · 끝까지 2명 이상 살아남으면 보스 격파!';if(F.out==='win'){head.textContent='🎉 최종전 승리! 보스 격파!';cd.textContent='살아남은 친구 '+c.a+'명';btn.style.display='inline-block';}
else if(F.out==='fail'){head.textContent='😢 최종전 실패…';cd.textContent='살아남은 친구 '+c.a+'명 (필요 '+need()+'명) · 선생님이 부위 하나를 회복해요';btn.style.display='inline-block';}
else if(!started){var ids0=F.ids?Object.keys(F.ids):[],hn=ids0.filter(function(k){return h[k];}).length;if(!F.start){cd.textContent='친구 기다리는 중 '+hn+'/'+ids0.length+'명 · 모두 와야 시작!';if(box._sub)box._sub.textContent='못 오는 친구가 있으면 선생님께 「최종전 승인」을 부탁하세요 🙋';}else{var s=Math.ceil((F.start-now())/1000);cd.textContent=s>0?s+'초 뒤 함께 시작!'+(F.ok&&hn<ids0.length?' (선생님 승인)':''):'시작!';if(box._sub)box._sub.textContent='팀 모두 동시에 · 끝까지 2명 이상 살아남으면 보스 격파!';}}
else cd.textContent='살아남기 '+need()+'명 필요 · 생존 확정 '+c.a+'명';
var playing=started&&!F.out;
if(playing){var key=c.a+'|'+c.o;if(key!==lastKey){lastKey=key;mini=false;clearTimeout(miniT);miniT=setTimeout(function(){mini=true;draw();},4000);}}else mini=false;
var sm=playing&&mini;head.style.display=sm?'none':'block';list.style.display=sm?'none':'flex';
if(sm)cd.textContent='🔥 생존 '+c.a+'/'+need()+'명 ▾';else if(playing)cd.textContent=cd.textContent+' · 터치하면 접혀요';
box.style.width=sm?'auto':'min(460px,94vw)';box.style.top='52px';box.style.borderWidth=sm?'2px':'3px';box.style.borderRadius=sm?'999px':'18px';
box.style.padding=sm?'3px 12px':playing?'5px 10px':'10px 14px';box.style.opacity=playing?'0.88':'1';if(box._sub)box._sub.style.display=playing?'none':'block';head.style.fontSize=playing?'15px':'19px';cd.style.fontSize=sm?'13px':playing?'14px':'20px';cd.style.margin=sm?'0':'3px 0';}
function decide(){if(!F||F.out||!fref||!F.start)return;var c=counts(),res=c.a>=need()?'win':(c.a+c.p<need()?'fail':'');if(!res)return;
var r=fref.child('out');if(r.transaction)r.transaction(function(cur){return cur||res;});else r.set(res).catch(function(){});}
function report(v){if(myRes)return;myRes=v;if(fref)fref.child('res/'+uid).set(v).catch(function(){});}
function startGame(){if(started)return;started=true;if(F&&F.res&&F.res[uid]){myRes=F.res[uid];var t=document.getElementById('title');if(t)t.style.display='none';draw();return;}window.SE_FINAL.time=(F&&F.time)||80;var l=document.querySelector('[data-l="'+((F&&F.lv!==undefined)?F.lv:1)+'"]');if(l)l.click();var g=document.getElementById('go');if(g)g.click();draw();}
/* 게임이 이기면 won()/winBtns(), 지면 loseBtns() 를 부름 */
window.SE_DOOR={final:true,
won:function(){report('alive');fix();},
winBtns:function(){fix();return [['결과 기다리기',function(){},1]];},
loseBtns:function(){report('out');fix();return [['친구 응원하기 📣',function(){},1]];}};
function fix(){[0,60,300].forEach(function(ms){setTimeout(function(){var c=document.getElementById('cb');if(!c)return;var t=c.textContent,o=t;
t=t.replace(/방 문이 열렸습니다!?/g,'살아남았어요! 🏆 친구들의 결과를 기다리는 중…').replace(/문은 아직 잠겨 있습니다\.?\s*다시 도전해 보세요\.?/g,'아웃! 위쪽에서 친구들을 응원해 주세요 📣');if(t!==o)c.textContent=t;},ms);});}
SEN.ready(function(err){if(err)return;uid=SEN.uid;base=SEN.ref('sessions/'+sid);
base.child('players').on('value',function(s){var ro=s.val()||{},k;for(k in ro)if(ro[k]&&ro[k].name)names[k]=String(ro[k].name);var me=ro[uid];
if(!me||!me.name||!me.team){sset('se_final',null);gone=true;location.replace('../lobby/#student');return;}
var pm=base.child('players/'+uid);pm.child('online').onDisconnect().set(false);pm.update({online:true,place:SE.page}).catch(function(){});
if(me.team===team)return;team=me.team;if(fref)fref.off('value');
fref=base.child('spaces/T'+team+'_boss/state/final');fref.child('here/'+uid).set(true).catch(function(){});
fref.on('value',function(q){var v=q.val();if(!v||v.at!==f.at){if(F&&F.out)return;back();return;}F=v;draw();decide();});draw();});});
setInterval(function(){if(!F||F.at!==f.at)return;if(!started&&!F.start&&fref&&F.ids){var ks=Object.keys(F.ids),h=F.here||{},all=ks.every(function(k){return h[k];});if(all||F.ok){var st0=Math.round(now())+LEAD,r=fref.child('start');if(r.transaction)r.transaction(function(cur){return cur||st0;});else r.set(st0).catch(function(){});}}
if(!started&&F.start&&now()>=F.start)startGame();draw();decide();},250);
})();
