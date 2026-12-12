import re
p='index.html'
h=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global h
    assert h.count(a)==n,(h.count(a),a[:60])
    h=h.replace(a,b)
def cut(a,b,new):
    global h
    i=h.index(a);j=h.index(b,i);h=h[:i]+new+h[j:]
# fonts
rep("try{document.fonts.load('40px Jua').then(go,go);}catch(e){go();}\nsetTimeout(go,1800);",
    "try{var txt=document.documentElement.textContent;Promise.all([document.fonts.load('400 40px Jua',txt),document.fonts.load('400 16px Jua','0123456789 ×·:/!?')]).then(go,go);}catch(e){go();}\nsetTimeout(go,7000);")
rep("function go(){if(booted)return;booted=true;boot();}","function go(){if(booted)return;booted=true;document.body.style.visibility='visible';boot();}")
rep("html,body{margin:0;height:100%;overflow:hidden;background:#2a2340;","html{background:#2a2340}body{visibility:hidden}b,h1,h2,strong{font-weight:400}input{font:inherit;color:var(--ink)}\nhtml,body{margin:0;height:100%;overflow:hidden;background:#2a2340;")
rep("'① 단서 4개를 찾는다'","'1. 단서 4개를 찾는다'");rep("'② 자물쇠 3개를 푼다'","'2. 자물쇠 5개를 푼다'");rep("'③ 통과해야 집에 간다!'","'3. 통과해야 집에 간다!'")
rep("▼ 눌러서 계속","눌러서 계속")
rep("단서 4개를 찾고 자물쇠 3개를 풀어라.","단서 4개를 찾고 자물쇠 5개를 풀어라.")
# hud locks 5
rep('<span class="lk" id="l2">🔒</span>','<span class="lk" id="l2">🔒</span><span class="lk" id="l3">🔒</span><span class="lk" id="l4">🔒</span>')
rep("for(i=0;i<3;i++){$('l'+i).className","for(i=0;i<5;i++){$('l'+i).className")
# card html + css
rep('<p id="cb"></p><div id="btns"></div>','<p id="cb"></p><div id="hintbox"><div id="hints"></div><div id="hintT"></div></div><div id="inrow"><input id="ans" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="답을 써 주세요" aria-label="답"><button class="btn gold" id="ok">확인</button></div><div id="err"></div><div id="btns"></div>')
rep("#btns{display:flex;","""#ov.top{align-items:flex-start;padding-top:64px}
#hintbox{display:none;margin:0 20px 12px;background:#fff6d6;border:3px dashed var(--gold);border-radius:14px;padding:8px 12px;font-size:15px;line-height:1.55}
#hints div{margin-bottom:4px}#hintT{color:var(--violet);font-size:14px}
#inrow{display:none;gap:8px;margin:0 20px 6px}
#ans{flex:1;min-width:0;font-size:20px;padding:9px 12px;border:3px solid var(--ink);border-radius:14px;background:#fff;outline:none}
#ans:focus{border-color:var(--violet)}
#err{margin:0 20px 10px;min-height:20px;font-size:14px;color:#c0392b}
#btns{display:flex;""")
# showCard reset + no ABC badges
rep("function showCard(kind,title,text,btns,stars){card.className=kind;","function showCard(kind,title,text,btns,stars){curLock=null;ov.className='';$('inrow').style.display='none';$('hintbox').style.display='none';$('err').textContent='';card.className=kind;")
rep("if(kind==='lock'&&btns.length>1){var k=document.createElement('b');k.textContent='ABC'[i];e.appendChild(k);}","")
rep("function hideCard(){ov.style.display='none';cardOpen=false;}","function hideCard(){ov.style.display='none';cardOpen=false;curLock=null;try{$('ans').blur();}catch(e){}}")
# notebook with callback
cut("function notebook(){","function trigger(it)","""function notebook(back){var s=ITEMS.filter(function(it){return it.found;}).map(function(it){return '['+it.name+']\\n'+it.text;}).join('\\n\\n');
showCard('clue','모둠 수첩',s||'아직 찾은 단서가 없습니다.',[[typeof back==='function'?'문제로 돌아가기':'닫기',typeof back==='function'?back:null,1]]);}
""")
rep("$('nb').onclick=function(){sfx('click');notebook();};","$('nb').onclick=function(){sfx('click');var L=curLock;notebook(L?askLock:null);};")
# lock system
cut("function retry(){","function flash(",r'''var MA=100+Math.floor(Math.random()*900),MB=11+Math.floor(Math.random()*89),MS=String(MA*MB);
var GK=[['올림픽 깃발에 그려진 동그라미는 모두 몇 개일까요?',['5','다섯','다섯개','5개'],['올림픽을 다른 말로 "오륜"이라고도 합니다.','"오"는 숫자를 뜻합니다.','한 손의 손가락 수와 같습니다.']],
['축구 경기에서 한 팀은 몇 명이 경기장에 나올까요?',['11','11명','열한명'],['골키퍼 한 명을 포함한 숫자입니다.','10보다 크고 12보다 작습니다.','골키퍼 1명에 나머지 10명을 더해 보세요.']],
['무지개는 보통 몇 가지 색이라고 말할까요?',['7','7가지','일곱','일곱가지','7개'],['빨주노초파남보를 세어 보세요.','일주일의 날 수와 같습니다.','6보다 1 큽니다.']],
['한글을 만든 조선의 왕은 누구일까요?',['세종대왕','세종'],['만 원짜리 지폐에 그려진 분입니다.','이름이 "세"로 시작합니다.','"세종○왕"의 빈칸을 채워 보세요.']]];
var gk=GK[Math.floor(Math.random()*GK.length)];
var LOCKS=[
{kind:'체육',who:'me',q:'오래달리기를 꾸준히 하면 길러지는 체력 요소는 무엇일까요?',ans:['심폐지구력','심폐 지구력'],hints:['모둠 수첩에서 [칠판] 쪽지를 다시 읽어 보세요.','쪽지에서 "오래달리기" 바로 앞에 적힌 말입니다.','다섯 글자이고 "심"으로 시작해 "력"으로 끝납니다.']},
{kind:'수학',who:'me',q:MA+' × '+MB+' 의 값은 얼마일까요?',ans:[MS],hints:['답은 '+MS.length+'자리 수입니다. 종이에 세로셈으로 풀어 보세요.','앞의 두 자리는 '+MS.slice(0,2)+'입니다.','끝자리만 빼고 알려 드립니다: '+MS.slice(0,-1)+'□ 끝자리는 '+(MA%10)+' × '+(MB%10)+'의 일의 자리입니다.']},
{kind:'상식',who:'me',q:gk[0],ans:gk[1],hints:gk[2]},
{kind:'체육',who:'friend',q:'청소년에게 권하는 하루 신체 활동 시간은 얼마일까요?'},
{kind:'체육',who:'model',q:'스쿼트를 할 때 가장 많이 쓰는 근육을 인체 모형에서 직접 눌러 보세요.',hints:['모둠 수첩에서 [인체 모형] 이름표를 다시 읽어 보세요.','다리 쪽을 살펴보세요.','무릎 위, 허벅지 앞쪽입니다.']}];
var NTH=['첫째','둘째','셋째','넷째','다섯째'],curLock=null,gt=0,hintTick=0;
function normAns(s){return String(s).replace(/[\s,.]/g,'').toLowerCase();}
function nHints(L){return L.hints&&L.t0!==undefined?Math.min(L.hints.length,Math.floor((gt-L.t0)/60)):0;}
function drawHints(){var L=curLock;if(!L||!L.hints)return;var n=nHints(L),hb=$('hints');
if(L.shown!==n){if(n>0&&L.shown!==-1)sfx('clue');L.shown=n;hb.textContent='';for(var i=0;i<n;i++){var d=document.createElement('div');d.textContent='힌트 '+(i+1)+'. '+L.hints[i];hb.appendChild(d);}}
$('hintT').textContent=n>=L.hints.length?'힌트를 모두 열었습니다.':'다음 힌트까지 '+(60-Math.floor((gt-L.t0)%60))+'초';}
function unlockNext(msg){locks++;hud();sfx('unlock');toast(msg);if(locks<5)setTimeout(askLock,1300);}
function askLock(){var L=LOCKS[locks],title=NTH[locks]+' 자물쇠 · '+L.kind;if(L.t0===undefined)L.t0=gt;
if(L.who==='me'){showCard('lock',title+' · 내 차례',L.q,[['모둠 수첩 보기',function(){notebook(askLock);}],['나중에 풀기']]);
curLock=L;L.shown=-1;ov.className='top';$('inrow').style.display='flex';$('hintbox').style.display='block';$('ans').value='';$('ans').inputMode=L.kind==='수학'?'numeric':'text';drawHints();try{$('ans').focus();}catch(e){}}
else if(L.who==='friend'){var n=npcs[0];showCard('lock',title+' · '+NAMES[n.kind]+' 차례',L.q+'\n\n이 문제는 '+NAMES[n.kind]+'만 답을 쓸 수 있습니다. 실제 게임에서는 친구에게 수첩 내용을 말로 알려 줘야 합니다.',[['"60분 이상이야!" 하고 알려 주기',function(){unlockNext(NAMES[n.kind]+'가 60분이라고 썼어요. 정답!');},1]]);}
else showCard('lock',title+' · 모둠 전체',L.q,[['인체 모형으로 가기',function(){focus=true;L.shown=nHints(L);player.target.set(4.6,0,-2.6);npcs.forEach(function(n,i){n.job=null;n.hold=true;n.target.set(3.4+i*0.9,0,-1.5);});$('note').textContent='인체 모형에서 알맞은 근육을 누르세요';},1]]);}
function submit(){var L=curLock;if(!L)return;var v=normAns($('ans').value);if(!v){$('err').textContent='답을 먼저 써 주세요.';return;}
if(L.ans.some(function(a){return normAns(a)===v;})){var m=NTH[locks]+' 자물쇠가 열렸어요!';hideCard();unlockNext(m);}
else{wrong++;sfx('wrong');card.className='lock';void card.offsetWidth;card.className='lock bad';$('err').textContent='틀렸습니다. 다시 생각해 보세요.';$('ans').value='';}}
$('ok').onclick=submit;$('ans').onkeydown=function(e){if(e.key==='Enter')submit();};$('ans').oninput=function(){$('err').textContent='';};
''')
rep("if(pt.name==='넙다리네갈래근'){focus=false;locks=3;done=true;","if(pt.name==='넙다리네갈래근'){focus=false;locks=5;done=true;")
rep("if(started&&!done){clock+=dt;","if(started&&!done){gt+=dt;hintTick+=dt;if(hintTick>0.25){hintTick=0;if(curLock)drawHints();if(focus){var ML=LOCKS[4],mn=nHints(ML);if(mn!==ML.shown){ML.shown=mn;if(mn>0){toast('힌트 '+mn+'. '+ML.hints[mn-1]);sfx('clue');if(mn>=3)flash('thigh','#ffd34d');}}}}clock+=dt;")
open(p,'w',encoding='utf-8').write(h)
open('chk.js','w',encoding='utf-8').write(h[h.index('<script>\n')+9:h.rindex('</script>')])
