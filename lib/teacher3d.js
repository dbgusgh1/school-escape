/* 학교탈출 — 체육 선생님 3D 모델(46차). models/teacher.glb (Tripo, 걷기·달리기·가만히 동작 3개, 약 1.1만 면)
   게임마다 있던 humanT()(상자로 만든 선생님)를 감싸서: 처음엔 상자 선생님을 보여 주다가 모델을 다 불러오면
   상자 부분만 숨기고 같은 자리·크기에 모델을 붙임. 게임 코드는 그대로 그 Group(g)을 움직이고 돌림 →
   이 파일이 g 의 움직인 속도를 재서 가만히/걷기/달리기 동작을 저절로 바꿈. 팔 들기·던지기 같은 상자 선생님 몸짓은 안 보임.
   필요: three r128, lib/GLTFLoader.js, lib/SkeletonUtils.js. 쓰는 법: humanT 를 humanT0 으로 바꾸고 function humanT(){return SE_T3D.wrap(humanT0.apply(this,arguments));} */
(function(){if(typeof THREE==='undefined')return;
var root=(function(){var cs=document.currentScript,s=(cs&&cs.src)||'';return s.replace(/lib\/teacher3d\.js(\?.*)?$/,'');})();
var G=null,loading=false,wait=[],list=[],clock=null,raf=0;
function load(){if(loading||!THREE.GLTFLoader)return;loading=true;new THREE.GLTFLoader().load(root+'models/teacher.glb',function(g){G=g;g.scene.traverse(function(o){if(o.isMesh&&o.material){var ms=[].concat(o.material);ms.forEach(function(mt){/* 47차: 밝게 — glTF 기본 금속도 1 때문에 어둡게 보였음 */if('metalness' in mt){mt.metalness=0;mt.roughness=0.8;}if(mt.map&&mt.emissive){mt.emissive.setRGB(0.55,0.55,0.55);mt.emissiveMap=mt.map;}mt.needsUpdate=true;});}});var c={};g.animations.forEach(function(a){c[a.name.toLowerCase()]=a;});G.clips=c;wait.splice(0).forEach(attach);},undefined,function(){loading=false;});}
function attach(g){if(g.userData.t3d||!G)return;var bx=new THREE.Box3(),inv=new THREE.Matrix4();g.updateMatrixWorld(true);inv.copy(g.matrixWorld).invert();
g.traverse(function(o){if(o.isMesh&&o.visible&&o.geometry){o.geometry.computeBoundingBox&&o.geometry.computeBoundingBox();var b=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld).applyMatrix4(inv);bx.union(b);}});
var H=bx.isEmpty()?2.3:Math.max(0.5,bx.max.y-Math.max(0,bx.min.y)),kids=g.children.slice();kids.forEach(function(k){k.visible=false;});
var m=THREE.SkeletonUtils?THREE.SkeletonUtils.clone(G.scene):G.scene.clone(true);m.scale.setScalar(H*(window.SE_T3D_SCALE||1)); /* 47차: 방 5곳만 SE_T3D_SCALE=2 */m.traverse(function(o){if(o.isMesh){o.frustumCulled=false;o.castShadow=true;}});
var w=new THREE.Group();w.add(m);g.add(w);var mix=new THREE.AnimationMixer(m),A={};['idle','walk','run'].forEach(function(n){if(G.clips[n]){A[n]=mix.clipAction(G.clips[n]);}});
var st={g:g,w:w,m:m,mix:mix,A:A,cur:'',H:H,last:null,spd:0,n:0,lo:99,kids:kids};g.userData.t3d=st;play(st,'idle');list.push(st);
if(!raf){clock=new THREE.Clock();raf=requestAnimationFrame(tick);}}
function play(st,n){if(st.cur===n||!st.A[n])return;var a=st.A[n];a.reset().play();if(st.cur&&st.A[st.cur])st.A[st.cur].crossFadeTo(a,0.25,false);st.cur=n;}
var V=new THREE.Vector3();
function foot(st){var lo=99;st.m.traverse(function(b){if(b.isBone&&/Toe|Foot/i.test(b.name)){b.getWorldPosition(V);lo=Math.min(lo,V.y);}});return lo;}
function tick(){raf=requestAnimationFrame(tick);var dt=Math.min(0.05,clock.getDelta());for(var i=list.length-1;i>=0;i--){var st=list[i],g=st.g;
if(!g.parent){continue;}g.getWorldPosition(V);var p=st.last;if(p&&dt>0){var s=Math.hypot(V.x-p.x,V.z-p.z)/dt;var sc=g.getWorldScale(new THREE.Vector3()).y||1;s/=sc;st.spd+=(Math.min(s,12)-st.spd)*Math.min(1,dt*6);}st.last=V.clone();
var want=st.spd<0.35?'idle':st.spd<3.2?'walk':'run';play(st,want);if(st.A[want]&&want!=='idle')st.A[want].timeScale=Math.max(0.6,Math.min(1.6,st.spd/(want==='walk'?1.6:4.2)));
st.mix.update(dt);st.kids.forEach(function(k){if(k.visible)k.visible=false;});
/* 발 높이 맞추기: 처음 2초 동안 발 뼈의 가장 낮은 높이를 g 바닥(0)에 맞춤 */
if(st.n<120){st.n++;g.updateMatrixWorld(true);var inv=new THREE.Matrix4().copy(g.matrixWorld).invert(),fv=new THREE.Vector3();var lo=99;st.m.traverse(function(b){if(b.isBone&&/Toe|Foot/i.test(b.name)){b.getWorldPosition(fv);fv.applyMatrix4(inv);lo=Math.min(lo,fv.y);}});if(lo<99){st.lo=Math.min(st.lo,lo);if(st.n===3||st.n===120){st.w.position.y-=st.lo-0.02;st.lo=99;}}}}}
window.SE_T3D={wrap:function(g){if(!g||!g.isObject3D)return g;if(G)attach(g);else{wait.push(g);load();}return g;},ready:function(){return !!G;},count:function(){return list.length;},info:function(){return list.map(function(st){var hi=-99,lo=99,v=new THREE.Vector3();st.m.updateMatrixWorld(true);st.m.traverse(function(b){if(b.isBone){b.getWorldPosition(v);hi=Math.max(hi,v.y);lo=Math.min(lo,v.y);}});var gp=st.g.getWorldPosition(new THREE.Vector3());return {H:+st.H.toFixed(2),boneTop:+(hi-gp.y).toFixed(2),boneLo:+(lo-gp.y).toFixed(2),scale:+st.m.scale.x.toFixed(2)};});}};
})();
