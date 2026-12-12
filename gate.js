/* 학교 탈출 게임 저장소 — 공통 잠금 장치 (index.html 과 play/ 의 모든 게임이 함께 씀) */
(function(){
var C=window.SE_CONFIG||{salt:'',pinHash:''};
var GAMES=[
['science','과학실 탈출','근육과 뼈','방 탈출'],['gym','체육관 탈출','경기 규칙','방 탈출'],['library','도서관 탈출','체육의 역사','방 탈출'],['cafeteria','급식실 탈출','영양','방 탈출'],['corridor','복도','좀비를 피해 4층에서 1층까지','방 탈출'],
['dodgeball','피구','10 대 10 스포츠피구','스포츠'],['tennis','테니스','복식 2 대 2','스포츠'],['curling','컬링','스톤 4개씩','스포츠'],['soccer','축구','6 대 6','스포츠'],['volleyball','배구','5 대 5 · 7점','스포츠'],['bobsled','봅슬레이','컴퓨터와 대결','스포츠'],
['penalty','승부차기','체육 선생님과 다섯 번씩','보스'],['boss','보스전','체육 선생님 · 다섯 부위','보스'],
['story','이어하기','과학실 → 복도 → 피구 → 체육관','모음'],['characters','캐릭터 시안','동물 5종 · 옷 12가지','모음'],
['lobby','대기실','모두 함께 모이는 곳 · 연결 시험','함께 하기']];
var AL='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function h32(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}h^=h>>>15;h=Math.imul(h,2246822507);h^=h>>>13;return h>>>0;}
function today(){var d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*60000)/86400000);}
function sig(mask,day){return h32(C.salt+'|open|'+mask+'|'+day)&1023;}
function encode(mask){var v=mask*1024+sig(mask,today()),s='';for(var i=0;i<6;i++){s=AL[v%32]+s;v=Math.floor(v/32);}return s;}
function decode(code){code=String(code||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(code.length!==6)return 0;var v=0;for(var i=0;i<6;i++){var k=AL.indexOf(code[i]);if(k<0)return 0;v=v*32+k;}var mask=Math.floor(v/1024);if(!mask||mask>=(1<<GAMES.length))return 0;return sig(mask,today())===(v%1024)?mask:0;}
function get(k){try{return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return null;}}
function put(k,v){try{if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function pinHash(pin){return h32(C.salt+'|pin|'+pin).toString(16);}
function tSig(day){return h32(C.salt+'|teacher|'+C.pinHash+'|'+day);}
function pSig(mask,day){return h32(C.salt+'|pass|'+mask+'|'+day);}
var SE={GAMES:GAMES,encode:encode,decode:decode,pinHash:pinHash,
teacherIn:function(pin){if(pinHash(String(pin))!==C.pinHash)return false;put('se_teacher',{d:today(),s:tSig(today())});return true;},
teacherOut:function(){put('se_teacher',null);},
isTeacher:function(){var t=get('se_teacher');return !!(t&&t.d===today()&&t.s===tSig(today()));},
enter:function(code){var m=decode(code);if(!m)return 0;put('se_pass',{m:m,d:today(),s:pSig(m,today())});return m;},
leave:function(){put('se_pass',null);},
mask:function(){var p=get('se_pass');return p&&p.d===today()&&p.s===pSig(p.m,today())?p.m:0;},
index:function(id){for(var i=0;i<GAMES.length;i++)if(GAMES[i][0]===id)return i;return -1;},
allowed:function(id){var i=SE.index(id);if(i<0)return false;if(id==='lobby'&&SE.mask())return true;return SE.isTeacher()||!!(SE.mask()&(1<<i));}};
window.SE=SE;
/* 게임 페이지에서만: 열리지 않은 게임이면 저장소로 돌려보냄 */
var parts=location.pathname.split('/').filter(Boolean),last=parts[parts.length-1]||'',at=/\.html?$/i.test(last)?parts.length-2:parts.length-1;
if(at>=1&&parts[at-1]==='play'){var id=parts[at];
if(!SE.allowed(id)){try{var st=document.createElement('style');st.textContent='html{display:none!important}';document.documentElement.appendChild(st);}catch(e){}window.SE_BLOCKED=true;location.replace('../../index.html#closed');return;}
window.addEventListener('DOMContentLoaded',function(){var T=SE.isTeacher();if(!T&&id==='lobby')return;var a=document.createElement('a');a.href=T?'../../index.html':'../lobby/';a.textContent=T?'목록':'대기실';a.setAttribute('aria-label',T?'게임 목록으로 돌아가기':'대기실로 돌아가기');
a.style.cssText='position:fixed;left:0;top:42%;z-index:9999;background:rgba(47,39,69,.72);color:#fff;font:15px Jua,sans-serif;text-decoration:none;padding:10px 7px;border-radius:0 12px 12px 0;writing-mode:vertical-rl;letter-spacing:2px';document.body.appendChild(a);});}
})();
