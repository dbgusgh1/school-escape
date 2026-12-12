import os,re
os.chdir('/home/claude/gym');ns={};exec(open('build.py',encoding='utf-8').read(),ns);HUMAN=ns['HUMAN']
gym=open('index.html',encoding='utf-8').read()
os.chdir('/home/claude/room2');ns2={};exec(open('build3.py',encoding='utf-8').read(),ns2)
s=open('index.html',encoding='utf-8').read()
def rep(s,a,b,n=1):
    assert s.count(a)==n,(s.count(a),a[:60]); return s.replace(a,b)
face=re.search(r'<div id="face"><svg.*?</svg></div>',gym,re.S).group(0)
css=re.search(r'#face\{overflow:hidden\}.*?\n',gym).group(0)
s=rep(s,'<div id="face"><i></i><i></i><u></u><s></s><em></em></div>',face)
s=rep(s,"#face i{",css+"#face i{")
s=rep(s,"teacher.g.scale.set(1.45,1.45,1.45);",HUMAN)
s=rep(s,"tag(teacher,'체육 선생님','#ef6a5e');","tag(teacher,'체육 선생님','#ef6a5e');teacher.g.children[teacher.g.children.length-1].position.y=2.7;")
s=rep(s,"step(teacher,dt,t,2.0);","step(teacher,dt,t,2.4);(function(){var u=teacher.model.userData,sw=Math.sin((teacher.wp||0)*0.55)*(teacher.amp||0);u.legs[0].rotation.x=sw*0.55;u.legs[1].rotation.x=-sw*0.55;u.armsP[0].rotation.x=-sw*0.45;u.armsP[1].rotation.x=sw*0.45;teacher.model.rotation.z=0;})();")
s=rep(s,"tp.set(1.4,2.1,tall?-1.6:-3.4);tl.set(-1,1.75,-7.3);","tp.set(1.2,1.9,tall?-1.9:-3.7);tl.set(-1,1.75,-7.3);")
open('index.html','w',encoding='utf-8').write(s)
js='\n'.join(re.findall(r'<script>(.*?)</script>',s,re.S));open('chk.js','w',encoding='utf-8').write(js)
print(len(s))
