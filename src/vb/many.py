import subprocess,re
w=0;n=0;tot=[0,0,0,0]
for i in range(8):
    o=subprocess.run(['python3','fast.py','z.jpg','file:///home/claude/vb/index.html#auto','640x360','0::window.__nr=1','330::__dbg()'],capture_output=True,text=True).stdout
    m=re.search(r'330 (\w+)\|(\d+):(\d+)\|(\w+)\|[\d,]+\|([\d,]+)',o)
    if not m: print('?',o[-200:]);continue
    n+=1;w+=int(m.group(2))>int(m.group(3));print(m.group(0))
    for k,v in enumerate(m.group(5).split(',')): tot[k]+=int(v)
print('wins',w,'/',n,tot)
