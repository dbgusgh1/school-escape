import base64,json
def rd(p): return open(p,encoding='utf-8').read()
def rep(s,a,b,n=1):
    assert s.count(a)==n,(s.count(a),a[:70]); return s.replace(a,b)
sci=rd('/home/claude/room2/index.html')
sci=rep(sci,"열쇠 조각 하나를 얻었습니다. 실제 게임에서는 여기서 이 방의 스포츠 게임이 열리고, 이기면 복도로 나갑니다.',[['확인',null,1]]","첫 번째 열쇠 조각을 얻었습니다. 이제 복도로 나가 다음 방을 찾으세요. 복도에는 좀비가 돌아다닙니다.',[['복도로 나가기',function(){parent.postMessage('next','*');},1]]")
cor=rd('/home/claude/corr/index.html')
cor=rep(cor,"['음악실',-5,-6,'N']","['체육관',-5,-6,'N']")
cor=rep(cor,"['체육관',-6,-6,'N']","['음악실',-6,-6,'N']")
cor=rep(cor,"if(x.type==='room'){if(x.done){toast(x.name+'의 열쇠는 이미 얻었어요');return;}","if(x.type==='room'){if(x.done){toast(x.name+'의 열쇠는 이미 얻었어요');return;}\nif(x.name==='체육관'){showCard('info','체육관','문 앞에 쪽지가 붙어 있습니다.\\n\\n\"이 방에 들어오려면 피구에서 이겨라. — 체육 선생님\"\\n\\n피구를 이기면 체육관 안으로 들어가 방탈출을 시작합니다. 방 안에 있는 동안은 좀비가 들어오지 못합니다.',[['피구 시작',function(){joyOff();phase='away';awayRoom=x;parent.postMessage('gym','*');},1],['아직 안 들어가기']]);return;}")
cor=rep(cor,"function act(x){","var awayRoom=null;window.addEventListener('message',function(e){if(e.data==='gymdone'&&awayRoom){var x=awayRoom;awayRoom=null;x.done=true;keys++;x.sign.material.map=doneT;x.sign.material.needsUpdate=true;phase='play';safeT=5;hud();sfx('key');toast('체육관 열쇠 조각을 얻었어요! ('+keys+'/10) 다음 방을 찾으세요');}});\nfunction act(x){")
cor=rep(cor,"showCard('info','과학실을 탈출했다!','하지만 복도에는","showCard('info','복도로 나왔다!','4층 어딘가에 체육관이 있습니다. 먼저 체육관을 찾아보세요.\\n\\n복도에는")
dg=rd('/home/claude/dodge/index.html')
dg=rep(dg,"[['다시 하기',function(){location.reload();}],['확인',null,1]]","[['체육관으로 들어가기',function(){parent.postMessage('next','*');},1]]")
dg=rep(dg,"[['다시 도전',function(){location.reload();},1]]","[['다시 도전',function(){parent.postMessage('retry','*');},1]]")
dg=rep(dg,"방 문이 열렸습니다. 실제 게임에서는 이제 방 안으로 들어가 방탈출을 시작합니다.","체육관 문이 열렸습니다. 이제 안으로 들어가 방탈출을 시작합니다.")
gym=rd('/home/claude/gym/index.html')
gym=rep(gym,"두 번째 열쇠 조각을 얻었습니다. 실제 게임에서는 이제 복도로 나가 다음 방을 찾습니다.',[['확인',null,1]]","두 번째 열쇠 조각을 얻었습니다. 복도로 나가 다음 방을 찾으세요.',[['복도로 나가기',function(){parent.postMessage('next','*');},1]]")
for n,p in [('sci',sci),('cor',cor),('dg',dg),('gym',gym)]:
    assert 'location.reload' not in p or n in('sci','gym','cor'),n
    print(n,len(p),p.count('location.reload'))
P={k:base64.b64encode(v.encode('utf-8')).decode() for k,v in [('sci',sci),('cor',cor),('dg',dg),('gym',gym)]}
html='''<!DOCTYPE html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>학교 탈출 이어하기 체험판</title>
<meta name="claude:search" content="학교 탈출 게임의 단계를 하나로 이은 체험판. 과학실 방탈출을 마치면 좀비가 있는 4층 복도로 나가고, 체육관 문에서 피구를 이기면 체육관 방탈출로 들어간 뒤 다시 복도로 돌아온다.">
<style>html,body{margin:0;height:100%;background:#2a2340;overflow:hidden}iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:none}
#step{position:absolute;left:50%;bottom:4px;transform:translateX(-50%);z-index:5;font:12px sans-serif;color:rgba(255,255,255,.75);background:rgba(47,39,69,.55);padding:2px 10px;border-radius:999px;pointer-events:none;white-space:nowrap}</style></head>
<body><iframe id="st" title="방과 게임" allow="accelerometer; gyroscope; fullscreen"></iframe><iframe id="co" title="복도" allow="accelerometer; gyroscope; fullscreen"></iframe><div id="step"></div>
<script>
var B='''+json.dumps(P)+''';
function page(k){var bin=atob(B[k]),u=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return new TextDecoder('utf-8').decode(u);}
var st=document.getElementById('st'),co=document.getElementById('co'),cur='',coOn=false;
var NM={sci:'1단계 · 과학실 방탈출',cor:'2단계 · 4층 복도',dg:'3단계 · 피구',gym:'4단계 · 체육관 방탈출',back:'5단계 · 다시 복도'};
function label(k){document.getElementById('step').textContent=NM[k]+'  (전체 5단계)';}
function stage(k){cur=k;co.style.display='none';st.style.display='block';st.srcdoc=page(k);label(k);setTimeout(function(){try{st.focus();}catch(e){}},300);}
function corridor(msg){cur='cor';st.style.display='none';st.srcdoc='';co.style.display='block';if(!coOn){coOn=true;co.srcdoc=page('cor');}label(msg?'back':'cor');setTimeout(function(){try{co.focus();if(msg)co.contentWindow.postMessage(msg,'*');}catch(e){}},msg?350:300);}
window.addEventListener('message',function(e){var d=e.data;if(typeof d!=='string')return;
if(e.source===st.contentWindow){if(d==='retry')stage(cur);else if(d==='next'){if(cur==='sci')corridor();else if(cur==='dg')stage('gym');else if(cur==='gym')corridor('gymdone');}}
else if(e.source===co.contentWindow&&d==='gym')stage('dg');});
stage('sci');
</script></body></html>
'''
open('index.html','w',encoding='utf-8').write(html)
print(len(html))
