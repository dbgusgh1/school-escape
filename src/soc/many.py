import subprocess,re,sys
N=int(sys.argv[1]);w=d=l=0;tot=[0]*6
for i in range(N):
    o=subprocess.run(['python3','fast.py','z.jpg','file:///home/claude/soc/index.html#auto','640x360','0::window.__nr=1','175::__dbg()','330::__dbg()'],capture_output=True,text=True).stdout
    m=re.findall(r'(\d+) \w+\|(\d+):(\d+)\|(-?\d+)\|(\w+)\|([\d,]+)',o)
    if len(m)<2: print('?',o[-300:]);continue
    a,b=int(m[1][1]),int(m[1][2]);reg=(int(m[0][1]),int(m[0][2]));w+=a>b;l+=a<b;d+=reg[0]==reg[1]
    for k,v in enumerate(m[1][5].split(',')): tot[k]+=int(v)
    print(reg,'->',a,b,m[1][4],m[1][5])
print('W',w,'L',l,'drawn at 150s',d,'tot goals/steals/saves',tot)
