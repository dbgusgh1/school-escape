import os,base64,json,re
os.chdir('/home/claude/link');ns={};exec(open('build.py',encoding='utf-8').read(),ns);os.chdir('/home/claude/demo')
sci,cor,dg,gym=ns['sci'],ns['cor'],ns['dg'],ns['gym']
def rep(s,a,b,n=1):
    assert s.count(a)==n,(s.count(a),a[:70]); return s.replace(a,b)
COMMON=r'''
var DT=0;function at(ms,f){DT+=ms;setTimeout(function(){try{f();}catch(e){console.log('demo',e);}},DT);}
function cap(s){parent.postMessage('cap:'+s,'*');}
function btn(i){var b=$('btns').children[i||0];if(b)b.onclick();}
'''
SCI=COMMON+r'''
function dlgSkip(){var n=0;while(dlgLines.length&&n++<40)$('say').onclick();}
function goObj(o){pend=o;player.target.set(o.stand[0],0,o.stand[1]);}
function typeAns(txt,ms){var i=0,iv=setInterval(function(){i++;$('ans').value=txt.slice(0,i);if(i>=txt.length)clearInterval(iv);},ms/txt.length);}
function ob(id){return OBJ.filter(function(o){return o.id===id;})[0];}
CLUES.forEach(function(c){c.at.clue=null;});['t1','shelf','fish','p2'].forEach(function(id,i){var o=ob(id);o.clue=CLUES[i];CLUES[i].at=o;});
at(400,function(){$('go').onclick();cap('① 과학실 · 체육 선생님의 마지막 수행평가가 시작됩니다');});
at(1900,function(){$('say').onclick();$('say').onclick();});
at(1700,function(){dlgSkip();cap('방 안의 물건을 하나씩 눌러 살펴봅니다');});
at(300,function(){goObj(ob('t4'));});
at(2300,function(){goObj(ob('t1'));cap('숨겨진 쪽지에는 운동 지식이 적혀 있습니다');});
at(3800,function(){btn(0);CLUES.forEach(function(c){if(!c.found)mark(c.at,'여우');});cap('모둠 친구들과 쪽지 4장을 모으면 문의 자물쇠를 풀 수 있습니다');});
at(1100,function(){goObj(DOOR);});
at(2700,function(){cap('자물쇠 문제 · 쪽지에서 배운 내용을 주관식으로 답합니다');typeAns('심폐지구력',1200);});
at(2100,function(){submit();});
at(1200,function(){cap('체육 문제와 함께 수학 · 상식 문제도 나옵니다');});
at(1400,function(){hideCard();locks=4;pickPart(PARTS[4]);cap('자물쇠 5개를 모두 풀면 문이 열립니다. 탈출 성공!');});
at(2800,function(){parent.postMessage('end','*');});
'''
COR=COMMON+r'''
var gymF=FEAT.filter(function(x){return x.type==='room'&&x.name==='체육관';})[0],dst=0,dt0=0;
at(500,function(){$('go').onclick();btn(0);yaw=Math.PI/2;safeT=0;evT=999;
zombies.forEach(function(z,i){var q=i===0?[38,-48]:i===1?[45,-50]:i===2?[52,-46]:[64-(i%3)*8,48];z.pos.set(q[0],0,q[1]);z.target.copy(z.pos);z.g.position.copy(z.pos);z.tc=[cellOf(q[0]),cellOf(q[1])];z.mode='w';});pcell='';
cap('② 복도 · 운동을 안 해서 몸이 굳은 좀비들이 쫓아옵니다');dst=1;dt0=Date.now();
var iv=setInterval(function(){var el=(Date.now()-dt0)/1000,p=player.pos;
if(dst===1){if(el>1.4){dst=2;dt0=Date.now();}}
else if(dst===2){yaw=Math.PI/2-Math.PI*Math.min(1,el/0.9);if(el>=0.9){dst=3;cap('1인칭 시점으로 복도를 달려 다음 방을 찾습니다');}}
else if(dst===3){var dx=gymF.at[0]-p.x;yaw=-Math.PI/2+Math.max(-0.25,Math.min(0.25,(-48-p.z)*0.08));keysDown.ArrowUp=1;if(Math.abs(dx)<1.6){keysDown.ArrowUp=0;dst=4;dt0=Date.now();}}
else if(dst===4){yaw=-Math.PI/2-Math.PI/2*Math.min(1,el/0.6);if(el>=0.7){dst=5;clearInterval(iv);act(gymF);cap('체육관 문 앞에 도착! 들어가려면 스포츠 게임을 이겨야 합니다');setTimeout(function(){btn(0);},1800);}}
},30);});
'''
DG=COMMON+r'''
at(400,function(){lobbyT=10;cap('③ 피구 · 방에 들어가려면 모둠이 함께 스포츠 게임을 이겨야 합니다');});
at(1600,function(){$('go').onclick();});
at(1300,function(){var n=0;setInterval(function(){if(phase!=='play')return;n++;var h=human,p=h.o.pos,tb=null,bd=99;
BALLS.forEach(function(b){if(b.holder||b.live)return;var zn=zone(b.pos.x,b.pos.z);if(zn.team!==0||zn.out!==h.out)return;var d=Math.hypot(b.pos.x-p.x,b.pos.z-p.z);if(d<bd){bd=d;tb=b;}});
keysDown.ArrowLeft=keysDown.ArrowRight=keysDown.ArrowUp=keysDown.ArrowDown=0;
if(h.ball){if(n%14===0)humanThrow();else if(n%20<10)keysDown.ArrowLeft=1;else keysDown.ArrowRight=1;}
else if(tb){if(tb.pos.x<p.x-0.3)keysDown.ArrowLeft=1;if(tb.pos.x>p.x+0.3)keysDown.ArrowRight=1;if(tb.pos.z<p.z-0.3)keysDown.ArrowUp=1;if(tb.pos.z>p.z+0.3)keysDown.ArrowDown=1;}
else{if(Math.floor(n/18)%2)keysDown.ArrowLeft=1;else keysDown.ArrowRight=1;}
if(n%9===0&&!h.ball)$('cat').onclick();},50);});
at(1800,function(){cap('10 대 10 경기 · 아웃되면 외야에서 계속 공격합니다');});
at(4800,function(){parent.postMessage('end','*');});
'''
GYM=COMMON+r'''
function dlgSkip(){var n=0;while(dlgLines.length&&n++<40)$('say').onclick();}
function goObj(o){pend=o;goTo(player,o.stand[0],o.stand[1]);}
function ob(id){return OBJ.filter(function(o){return o.id===id;})[0];}
CLUES.forEach(function(c){c.at.clue=null;});['cart','piano','wc1','desk'].forEach(function(id,i){var o=ob(id);o.clue=CLUES[i];CLUES[i].at=o;});
at(400,function(){$('go').onclick();cap('④ 체육관 · 피구를 이기면 넓은 강당에서 다시 방탈출이 시작됩니다');});
at(2400,function(){dlgSkip();});
at(300,function(){goObj(ob('t5'));cap('강당, 용구 창고, 화장실을 돌아다니며 단서를 찾습니다');});
at(2500,function(){goObj(ob('cart'));});
at(3300,function(){cap('이 방의 주제는 경기 규칙 · 쪽지마다 종목별 규칙이 적혀 있습니다');});
at(2800,function(){btn(0);CLUES.forEach(function(c){if(!c.found)mark(c.at,'여우');});locks=4;hud();askLock();cap('마지막 자물쇠 · 알맞은 공을 직접 골라야 합니다');});
at(2300,function(){btn(0);});
at(1600,function(){pickPart(PARTS[0]);});
at(1400,function(){pickPart(PARTS[1]);cap('정답은 축구공! 문이 열리고 두 번째 열쇠 조각을 얻습니다');});
at(2800,function(){parent.postMessage('end','*');});
'''
def inject(p,code):
    k="}\nvar booted=false;"
    assert p.count(k)==1,p.count(k)
    return p.replace(k,"setTimeout(function(){"+code+"},500);\n"+k)
sci=rep(sci,"step(player,dt,t,3.4)","step(player,dt,t,6)");sci=inject(sci,SCI)
gym=rep(gym,"walk(player,dt,t,4.8)","walk(player,dt,t,8)");gym=inject(gym,GYM)
cor=inject(cor,COR);dg=inject(dg,DG)
for n,p in [('sci',sci),('cor',cor),('dg',dg),('gym',gym)]:
    open(n+'.js','w',encoding='utf-8').write('\n'.join(re.findall(r'<script>(.*?)</script>',p,re.S)))
P={k:base64.b64encode(v.encode('utf-8')).decode() for k,v in [('sci',sci),('cor',cor),('dg',dg),('gym',gym)]}
html=r'''<!DOCTYPE html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>학교 탈출 소개 영상</title>
<meta name="claude:search" content="학교 탈출 게임 소개용 자동 재생 영상. 과학실 방탈출, 좀비 복도, 피구, 체육관 방탈출을 실제 게임 화면으로 약 70초 동안 자동으로 보여 주며 자막과 배경 음악이 함께 나온다.">
<link href="https://fonts.googleapis.com/css2?family=Jua&display=swap" rel="stylesheet">
<style>
:root{--ink:#2f2745;--gold:#f2b632;--paper:#fbf3e2}
html,body{margin:0;height:100%;background:#1d1830;overflow:hidden;font-family:Jua,"Noto Sans KR",sans-serif;color:#fff}
iframe{position:absolute;inset:0;width:100%;height:100%;border:0;pointer-events:none}
#shield{position:absolute;inset:0;z-index:3}
#cap{position:absolute;left:50%;bottom:17vh;transform:translateX(-50%);z-index:6;width:max-content;max-width:min(1000px,92vw);text-align:center;font-size:clamp(18px,2.7vw,32px);line-height:1.35;color:#fff;background:rgba(29,24,48,.86);border:3px solid var(--gold);border-radius:18px;padding:10px 22px;opacity:0;transition:opacity .3s;text-wrap:balance}
#cap.top{bottom:auto;top:62px}
#fade{position:absolute;inset:0;background:#1d1830;z-index:7;opacity:0;transition:opacity .35s;pointer-events:none}
.full{position:absolute;inset:0;z-index:8;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;text-align:center;padding:24px;background:radial-gradient(circle at 50% 35%,#4a3d78,#1d1830 75%)}
.full h1{font-weight:400;font-size:clamp(40px,8vw,96px);margin:0;color:var(--gold);text-shadow:0 5px 0 var(--ink)}
.full h2{font-weight:400;font-size:clamp(22px,3.6vw,44px);margin:0;color:var(--gold)}
.full p{margin:0;font-size:clamp(16px,2.3vw,28px);line-height:1.6;color:var(--paper);max-width:900px;text-wrap:balance}
.full ul{list-style:none;margin:6px 0;padding:0;font-size:clamp(16px,2.2vw,26px);line-height:1.8;color:#fff;text-align:left}
.full li::before{content:"· ";color:var(--gold)}
button{font:inherit;font-size:clamp(18px,2.4vw,28px);color:var(--ink);background:var(--gold);border:4px solid var(--ink);border-radius:18px;padding:12px 30px;box-shadow:0 5px 0 var(--ink);cursor:pointer}
button:active{transform:translateY(3px);box-shadow:0 2px 0 var(--ink)}
#bar{position:absolute;left:0;bottom:0;height:5px;background:var(--gold);z-index:9;width:0}
small{font-size:clamp(13px,1.5vw,17px);color:#cfc6e6}
</style></head>
<body>
<iframe id="st" title="게임 화면" allow="accelerometer; gyroscope"></iframe><div id="shield"></div>
<div id="cap" aria-live="polite"></div><div id="fade"></div><div id="bar"></div>
<div class="full" id="start"><h1>학교 탈출</h1><p>교실에서 하는 체육 지식 3D 방탈출 게임 · 소개 영상 (약 70초)</p><button id="play">영상 재생</button><small>실제 게임 화면이 자동으로 재생됩니다. 소리가 함께 나옵니다.</small></div>
<div class="full" id="intro" style="display:none"><h1>학교 탈출</h1><p>체육 선생님의 마지막 수행평가.<br>통과해야 집에 갈 수 있다!</p></div>
<div class="full" id="outro" style="display:none"><h2>이런 게임을 만들고 있습니다</h2><ul><li>한 반 30명이 동시에 접속해 모둠끼리 협동하고 모둠 사이에는 경쟁</li><li>학교의 방 10곳 · 방마다 다른 체육 지식과 스포츠 게임</li><li>좀비가 쫓아오는 4층 복도, 잡히면 운동을 해야 탈출</li><li>열쇠 8개를 모으면 교문에서 체육 선생님과 최종 대결</li></ul><button id="again">다시 보기</button></div>
<script>
var B='''+json.dumps(P)+r''';
function page(k){var bin=atob(B[k]),u=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return new TextDecoder('utf-8').decode(u);}
function $(id){return document.getElementById(id);}
var st=$('st'),ORDER=['sci','cor','dg','gym'],MAXS={sci:32,cor:22,dg:15,gym:30},idx=-1,guard=null,capT=null,t0=0,TOTAL=74,barIv=null;
function cap(s){var c=$('cap');clearTimeout(capT);if(!s){c.style.opacity=0;return;}c.textContent=s;c.className=ORDER[idx]==='dg'?'top':'';c.style.opacity=1;capT=setTimeout(function(){c.style.opacity=0;},5200);}
function fade(f){$('fade').style.opacity=1;setTimeout(function(){f();setTimeout(function(){$('fade').style.opacity=0;},650);},380);}
function next(){clearTimeout(guard);idx++;cap('');if(idx>=ORDER.length){fade(function(){st.srcdoc='';$('outro').style.display='flex';bgmEnd();clearInterval(barIv);$('bar').style.width='100%';});return;}
var k=ORDER[idx],my=idx;fade(function(){st.srcdoc=page(k);});guard=setTimeout(function(){if(idx===my)next();},MAXS[k]*1000);}
window.addEventListener('message',function(e){var d=e.data;if(typeof d!=='string'||e.source!==st.contentWindow)return;
if(d.indexOf('cap:')===0)cap(d.slice(4));else if(d==='end'||d==='gym'||d==='next')next();});
/* 배경 음악 */
var AC=null,master=null,bgmOn=false,nextT=0,stepN=0,timer=null;
var CH=[[60,64,67],[57,60,64],[53,57,60],[55,59,62]],MEL=[0,1,2,1,0,2,1,2, 2,1,0,1,2,0,1,0];
function hz(m){return 440*Math.pow(2,(m-69)/12);}
function note(f,t,d,type,v){var o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v,t+0.012);g.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(g);g.connect(master);o.start(t);o.stop(t+d+0.03);}
function kick(t){var o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(45,t+0.12);g.gain.setValueAtTime(0.22,t);g.gain.exponentialRampToValueAtTime(0.0001,t+0.16);o.connect(g);g.connect(master);o.start(t);o.stop(t+0.2);}
var nb=null;function hat(t,v){if(!nb){nb=AC.createBuffer(1,2205,44100);var a=nb.getChannelData(0);for(var i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length);}var s=AC.createBufferSource(),g=AC.createGain(),f=AC.createBiquadFilter();f.type='highpass';f.frequency.value=6000;s.buffer=nb;g.gain.value=v;s.connect(f);f.connect(g);g.connect(master);s.start(t);}
function sched(){if(!bgmOn)return;var S=60/126/2;while(nextT<AC.currentTime+0.25){var bar=Math.floor(stepN/8)%8,ch=CH[Math.floor(bar/2)%4],s8=stepN%8,m16=stepN%16;
if(s8%4===0)kick(nextT);if(s8%2===1)hat(nextT,0.05);else hat(nextT,0.02);
if(s8===0||s8===3||s8===6)note(hz(ch[0]-24),nextT,S*1.6,'triangle',0.16);
note(hz(ch[MEL[m16]]+12+(bar%4===3&&s8>5?2:0)),nextT,S*0.9,'square',0.035);
if(s8===0)ch.forEach(function(n){note(hz(n),nextT,S*7,'sine',0.03);});
nextT+=S;stepN++;}}
function bgmStart(){try{if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();AC.resume();master=AC.createGain();master.gain.value=0.9;master.connect(AC.destination);bgmOn=true;nextT=AC.currentTime+0.1;stepN=0;timer=setInterval(sched,80);}catch(e){}}
function bgmEnd(){if(!master)return;try{master.gain.setValueAtTime(master.gain.value,AC.currentTime);master.gain.linearRampToValueAtTime(0.0001,AC.currentTime+2.5);}catch(e){}setTimeout(function(){bgmOn=false;clearInterval(timer);},2700);}
function run(){$('start').style.display='none';$('outro').style.display='none';$('intro').style.display='flex';idx=-1;bgmOn=false;clearInterval(timer);bgmStart();
t0=Date.now();clearInterval(barIv);barIv=setInterval(function(){$('bar').style.width=Math.min(99,(Date.now()-t0)/1000/TOTAL*100)+'%';},250);
setTimeout(function(){next();setTimeout(function(){$('intro').style.display='none';},400);},3200);}
$('play').onclick=run;$('again').onclick=run;
</script></body></html>
'''
open('index.html','w',encoding='utf-8').write(html)
open('w.js','w',encoding='utf-8').write(re.findall(r'<script>(.*?)</script>',html,re.S)[0])
print(len(html))
