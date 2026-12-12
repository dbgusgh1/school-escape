/* 학교탈출 — 실시간 연결 부품 (첫 화면·대기실·방이 함께 씀)
   - firebase-config.js 에 설정이 있으면: Firebase Realtime Database + 익명 로그인
   - 설정이 없으면(null): 서버 없이 "이 기기의 탭끼리만" 연결되는 연습 모드
   두 경우 모두 SEN.ref('경로') 로 같은 방식(set / update / remove / on / once / onDisconnect)으로 씁니다.

   SEN.ready(cb)      연결과 로그인이 끝나면 cb(오류글자 또는 null)
   SEN.uid            이 학생(또는 교사)의 고유 번호. 새로 고침해도 같음
   SEN.ref(path)      데이터 위치
   SEN.TS             "서버 시각"으로 바뀌는 값
   SEN.now()          서버 기준 지금 시각(ms)
   SEN.onConnect(cb)  서버에 연결될 때마다(다시 연결 포함) cb()
   SEN.onStatus(cb)   연결 상태가 바뀔 때마다 cb()  (SEN.ok, SEN.err) */
(function(){
var cfg=window.SE_FIREBASE,fb=!!(cfg&&cfg.databaseURL),TAB=(window.SE&&SE.testTab&&SE.testTab())||'';
var N={mode:fb?'fb':'local',uid:'',ok:false,err:'',offset:0,TS:{'.sv':'timestamp'}};
var state=0,waiters=[],statusCbs=[],connCbs=[],connected=false,db=null;
function status(ok,err){N.ok=ok;N.err=err||'';statusCbs.forEach(function(cb){try{cb();}catch(e){}});}
function done(err){state=err?3:2;if(err)status(false,err);else status(true,'');var w=waiters;waiters=[];w.forEach(function(cb){try{cb(err||null);}catch(e){setTimeout(function(){throw e;},0);}});}
function setConn(c){connected=c;if(state===2)status(c,c?'':'서버와 연결이 끊겼어요. 다시 연결하는 중…');if(c&&state===2)connCbs.forEach(function(cb){try{cb();}catch(e){}});}
N.ready=function(cb){if(state===2){cb(null);return;}if(state===3){cb(N.err);return;}waiters.push(cb);if(state===0){state=1;start();}};
N.onStatus=function(cb){statusCbs.push(cb);cb();};
N.onConnect=function(cb){connCbs.push(cb);if(state===2&&connected)cb();};
N.now=function(){return Date.now()+N.offset;};
N.ref=function(path){return db.ref(path);};
N.why=function(e){var c=String(e&&(e.code||e.message)||e||'');if(/permission/i.test(c))return '서버가 막았어요. Firebase 보안 규칙을 확인해 주세요.';return '서버에 저장하지 못했어요. ('+c+')';};
var start;

if(fb){
/* ================= Firebase ================= */
var V='https://www.gstatic.com/firebasejs/10.14.1/';
function load(src,cb){var s=document.createElement('script');s.src=src;s.onload=cb;s.onerror=function(){done('서버 부품을 불러오지 못했어요. 인터넷 연결을 확인하고 새로 고침해 주세요.');};document.head.appendChild(s);}
start=function(){load(V+'firebase-app-compat.js',function(){load(V+'firebase-auth-compat.js',function(){load(V+'firebase-database-compat.js',function(){
try{
/* 시험용 탭은 따로 이름 붙인 앱을 써서 탭마다 다른 익명 계정을 받는다 */
var app=TAB?firebase.initializeApp(cfg,'tab-'+TAB):firebase.initializeApp(cfg),auth=app.auth();
db=app.database();N.TS=firebase.database.ServerValue.TIMESTAMP;
db.ref('.info/serverTimeOffset').on('value',function(s){N.offset=s.val()||0;});
db.ref('.info/connected').on('value',function(s){setConn(!!s.val());});
auth.onAuthStateChanged(function(u){if(u){N.uid=u.uid;if(state===1){done(null);if(connected)setConn(true);}}});
auth.signInAnonymously().catch(function(e){var c=String(e&&e.code||'');
done(/operation-not-allowed|admin-restricted/.test(c)?'Firebase 콘솔에서 "익명" 로그인을 켜 주세요. (Authentication > 로그인 방법)':'로그인하지 못했어요. 인터넷 연결을 확인하고 새로 고침해 주세요. ('+c+')');});
}catch(e){done('서버 설정에 문제가 있어요: '+(e&&e.message||e));}
});});});};
}else{
/* ================= 연습 모드: 이 기기의 탭끼리만 ================= */
var KEY='se-db',tree={},ch=null,listeners=[],disc=[];
function parts(p){return String(p||'').split('/').filter(Boolean);}
function getAt(ps){var v=tree;for(var i=0;i<ps.length;i++){if(v===null||typeof v!=='object')return null;v=v[ps[i]];if(v===undefined)return null;}return v===undefined?null:v;}
function clean(v){if(v===undefined||v===null)return null;if(typeof v==='object'){if(v['.sv']==='timestamp')return Date.now();var o={},n=0;for(var k in v){var c=clean(v[k]);if(c!==null){o[k]=c;n++;}}return n?o:null;}return v;}
function setAt(root,ps,v){if(!ps.length)return v&&typeof v==='object'?v:{};var stack=[root],node=root,i;
for(i=0;i<ps.length-1;i++){if(node[ps[i]]===null||typeof node[ps[i]]!=='object'){if(v===null)return root;node[ps[i]]={};}node=node[ps[i]];stack.push(node);}
if(v===null)delete node[ps[ps.length-1]];else node[ps[ps.length-1]]=v;
for(i=ps.length-1;i>0;i--){var has=false;for(var k in stack[i]){has=true;break;}if(has)break;delete stack[i-1][ps[i-1]];}return root;}
function related(a,b){var n=Math.min(a.length,b.length);for(var i=0;i<n;i++)if(a[i]!==b[i])return false;return true;}
function copy(v){return v===null||typeof v!=='object'?v:JSON.parse(JSON.stringify(v));}
function snap(key,v){return {key:key,val:function(){return copy(v);},exists:function(){return v!==null&&v!==undefined;},child:function(p){var c=v,ps=parts(p);for(var i=0;i<ps.length;i++){c=(c&&typeof c==='object'&&c[ps[i]]!==undefined)?c[ps[i]]:null;}return snap(ps[ps.length-1],c);}};}
function fire(L,ov,nv){if(L.dead)return;if(L.ev==='value'){L.cb(snap(L.key,nv));return;}
var o=(ov&&typeof ov==='object')?ov:{},n=(nv&&typeof nv==='object')?nv:{},k;
for(k in n){if(L.dead)return;if(!(k in o)){if(L.ev==='child_added')L.cb(snap(k,n[k]));}else if(L.ev==='child_changed'&&JSON.stringify(o[k])!==JSON.stringify(n[k]))L.cb(snap(k,n[k]));}
if(L.ev==='child_removed')for(k in o){if(L.dead)return;if(!(k in n))L.cb(snap(k,o[k]));}}
function apply(ops){var rel=listeners.filter(function(L){return L.init&&ops.some(function(o){return related(L.ps,o[0]);});}),old=rel.map(function(L){return JSON.stringify(getAt(L.ps));});
ops.forEach(function(o){tree=setAt(tree,o[0],copy(o[1]));});
rel.forEach(function(L,i){var nv=getAt(L.ps),ns=JSON.stringify(nv);if(ns===old[i])return;try{fire(L,JSON.parse(old[i]),nv);}catch(e){setTimeout(function(){throw e;},0);}});}
/* 저장소(localStorage)의 최신 내용에 이번 변경만 덧붙여 저장.
   여러 탭이 같은 순간에 쓰면 서로의 변경을 덮어쓸 수 있어서, 탭끼리 차례를 지키는 잠금(Web Locks)을 걸고 저장한다. */
var LK=(typeof navigator!=='undefined'&&navigator.locks&&navigator.locks.request)?navigator.locks:null;
function persist(ops,now){var f=function(){try{var t=JSON.parse(localStorage.getItem(KEY)||'{}')||{};ops.forEach(function(o){t=setAt(t,o[0],o[1]);});localStorage.setItem(KEY,JSON.stringify(t));}catch(e){}};if(LK&&!now){try{LK.request(KEY,f);return;}catch(e){}}f();}
function write(ops,now){apply(ops);persist(ops,now);if(ch)try{ch.postMessage({ops:ops});}catch(e){}return Promise.resolve();}
function Ref(ps){this.ps=ps;this.key=ps.length?ps[ps.length-1]:null;}
Ref.prototype={
child:function(p){return new Ref(this.ps.concat(parts(p)));},
set:function(v){return write([[this.ps,clean(v)]]);},
update:function(o){var ops=[];for(var k in o)ops.push([this.ps.concat(parts(k)),clean(o[k])]);return write(ops);},
remove:function(){return write([[this.ps,null]]);},
on:function(ev,cb){var L={ps:this.ps,key:this.key,ev:ev,cb:cb,init:false,dead:false};listeners.push(L);
setTimeout(function(){if(L.dead)return;L.init=true;var v=getAt(L.ps);if(ev==='value')cb(snap(L.key,v));else if(ev==='child_added'&&v&&typeof v==='object'){for(var k in v){if(L.dead)return;cb(snap(k,v[k]));}}},0);return cb;},
off:function(ev,cb){var ps=this.ps.join('/');listeners=listeners.filter(function(L){var hit=L.ps.join('/')===ps&&(!ev||L.ev===ev)&&(!cb||L.cb===cb);if(hit)L.dead=true;return !hit;});},
once:function(){var me=this;return Promise.resolve(snap(me.key,getAt(me.ps)));},
onDisconnect:function(){var ps=this.ps;return {
set:function(v){disc.push([ps,clean(v)]);return Promise.resolve();},
remove:function(){disc.push([ps,null]);return Promise.resolve();},
update:function(o){for(var k in o)disc.push([ps.concat(parts(k)),clean(o[k])]);return Promise.resolve();},
cancel:function(){var p=ps.join('/');disc=disc.filter(function(d){var q=d[0].join('/');return !(q===p||q.indexOf(p+'/')===0);});return Promise.resolve();}};}};
db={ref:function(p){return new Ref(parts(p));}};
start=function(){var loaded=false,early=[];try{ch=new BroadcastChannel(KEY);ch.onmessage=function(ev){var q=ev.data||{};if(!q.ops)return;if(loaded)apply(q.ops);else early.push(q.ops);};}catch(e){}
function begin(){try{tree=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch(e){tree={};}loaded=true;early.forEach(function(o){apply(o);});early=[];
var id=null;try{if(TAB){id='tab-'+TAB;}else{id=localStorage.getItem('se_luid');if(!id){id='u'+Math.random().toString(36).slice(2,10);localStorage.setItem('se_luid',id);}}}catch(e){id='u'+Math.random().toString(36).slice(2,10);}
N.uid=id;
window.addEventListener('pagehide',function(){if(disc.length){var d=disc;disc=[];write(d,true);}});
setTimeout(function(){connected=true;done(null);setConn(true);},0);}
/* 다른 탭들이 저장을 끝낸 뒤의 내용을 읽고 시작 */
if(LK){try{LK.request(KEY,function(){}).then(begin,begin);}catch(e){begin();}}else begin();};
}
window.SEN=N;
})();
