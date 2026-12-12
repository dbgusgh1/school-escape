import re
p='/home/claude/game/index.html'
h=open(p,encoding='utf-8').read()
def rep(a,b):
    global h
    assert h.count(a)==1,a[:50]
    h=h.replace(a,b)
rep("eyes.push(tadd(hd,S,INK,s*0.19,0.94,0.41,0.095,0.115,0.04,true));eyes.push(tadd(hd,S,kind===4?'#7a4a2b':'#f0a020',s*0.19,0.925,0.435,0.066,0.08,0.025,true));",
    "eyes.push(tadd(hd,S,'#3a2a22',s*0.2,0.93,0.402,0.055,0.068,0.03,true));")
rep("eyes.push(tadd(hd,S,WH,s*0.19-0.03,0.985,0.455,0.03,0.03,0.012,true));eyes.push(tadd(hd,S,WH,s*0.19+0.03,0.9,0.458,0.014,0.014,0.008,true));",
    "eyes.push(tadd(hd,S,WH,s*0.2-0.016,0.955,0.426,0.018,0.02,0.008,true));")
rep("tadd(hd,S,'#f8a9a2',s*0.32,0.83,0.33,0.075,0.05,0.03,true);}","tadd(hd,S,'#fcc3bb',s*0.31,0.84,0.335,0.08,0.045,0.018,true);}")
rep("tadd(hd,S,INK,-0.028,0.835,kind>=2?0.47:0.442,0.022,0.014,0.012,true);tadd(hd,S,INK,0.028,0.835,kind>=2?0.47:0.442,0.022,0.014,0.012,true);}",
    "tadd(hd,S,'#3a2a22',0,0.842,kind>=2?0.472:0.446,0.026,0.013,0.01,true);}")
open(p,'w',encoding='utf-8').write(h)
open('chk.js','w',encoding='utf-8').write(re.findall(r'<script>(.*?)</script>',h,re.S)[0])
