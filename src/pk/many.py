import sys,subprocess,re
w=0;n=0;gu=gt=ku=kt=0
for i in range(12):
    o=subprocess.run(['python3','fast.py','z.jpg','file:///home/claude/pk/index.html#auto','640x360','0::window.__nr=1','200::__dbg()'],capture_output=True,text=True).stdout
    m=re.search(r'200 (\w+)\|(\d*)\|(\d*)\|(\w+)',o)
    if not m: print('?',o[-200:]);continue
    u,t=m.group(2),m.group(3);n+=1;w+=u.count('1')>t.count('1');gu+=u.count('1');ku+=len(u);gt+=t.count('1');kt+=len(t);print(m.group(0))
print('wins',w,'/',n,'my goals',gu,'/',ku,'teacher goals',gt,'/',kt)
