import subprocess,re
w=0;n=0
for i in range(6):
    o=subprocess.run(['python3','fast.py','z.jpg','file:///home/claude/bob/index.html#auto','640x360','0::window.__nr=1','75::__dbg()'],capture_output=True,text=True).stdout
    m=re.search(r'75 (\w+)\|([\d.]+)\|([\d.]+)\|(\d+)\|(\d+)\|(\d+)\|(\d+)',o)
    if not m: print('?',o[-200:]);continue
    n+=1;w+=float(m.group(2))<float(m.group(3));print(m.group(0))
print('wins',w,'/',n)
