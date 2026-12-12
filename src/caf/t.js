const fs=require('fs');
let s=fs.readFileSync('chk.js','utf8');
s=s.replace("requestAnimationFrame(loop);\n}","requestAnimationFrame(loop);\nglobal.T={trigger:trigger,OBJ:OBJ,CLUES:CLUES,DOOR:DOOR,pickPart:pickPart,PARTS:PARTS,npcs:npcs,mark:mark,LOCKS:LOCKS,nextJob:nextJob,blocked:blocked,route:route,player:player,goTo:goTo,floorY:floorY,st:function(){return [found,mine,locks,wrong,done,phase]}};\n}");
class V{constructor(x=0,y=0,z=0){this.x=x;this.y=y;this.z=z;}set(x,y,z){this.x=x;this.y=y;this.z=z;return this;}copy(v){this.x=+v.x||0;this.y=+v.y||0;this.z=+v.z||0;return this;}clone(){return new V(this.x,this.y,this.z);}lerp(){return this;}project(){return this;}distanceTo(v){return 1;}}
const P=new Proxy(function(){}, {get:(t,k)=>k==='Vector3'?V:k===Symbol.toPrimitive?()=>1:P, apply:()=>P, construct:()=>P, set:()=>true});
global.THREE=P;const els={};let lastBtns=[];
function mk(id){return {id,style:{},classList:{toggle(){}},addEventListener(){},blur(){},focus(){},className:'',value:'',_t:'',children:[],offsetWidth:0,getContext:()=>P,appendChild(c){this.children.push(c);if(id==='btns')lastBtns=this.children;},get textContent(){return this._t+this.children.map(c=>c.textContent||'').join(' / ')},set textContent(v){this._t=v;this.children=[];if(id==='btns')lastBtns=this.children;}};}
const el=id=>els[id]||(els[id]=mk(id));
global.document={getElementById:el,createElement:()=>mk(),createTextNode:t=>({textContent:t}),documentElement:{textContent:''},body:{style:{}},fonts:{load:()=>Promise.resolve()}};
global.window={innerWidth:800,innerHeight:600,devicePixelRatio:1,addEventListener(){}};
global.setTimeout=f=>f();let cb=null,now=1000;global.requestAnimationFrame=f=>{cb=f;};global.performance={now:()=>now};
function frames(n){for(let i=0;i<n&&cb;i++){now+=33;const f=cb;cb=null;f(now);}}
function click(label){const b=lastBtns.find(b=>b.textContent.includes(label));if(!b)throw new Error('no button '+label+' in '+lastBtns.map(b=>b.textContent));b.onclick();}
function answer(v){el('ans').value=v;el('ok').onclick();}
eval(s);frames(3);
let bad=[];const all=T.OBJ.concat([T.DOOR]);
for(const o of all){if(T.blocked(o.stand[0],o.stand[1]))bad.push('blocked '+o.name);const r=T.route(0,5.4,o.stand[0],o.stand[1]);const e=r[r.length-1];if(Math.hypot(e[0]-o.stand[0],e[1]-o.stand[1])>0.01)bad.push('noroute '+o.name);o._len=r.length;}
console.log('objects',T.OBJ.length,'zones',[0,1,2].map(z=>T.OBJ.filter(o=>o.zone===z).length),'problems',bad.length?bad:'none');
console.log('route to fridge',JSON.stringify(T.route(0,5.4,16,-11.9).map(p=>p.map(v=>+v.toFixed(1)))));
console.log('route to door',JSON.stringify(T.route(0,5.4,-17,-12.2).map(p=>p.map(v=>+v.toFixed(1)))));
console.log('floorY',T.floorY(15,-3.5),T.floorY(4,-9),T.floorY(0,0));
el('go').onclick();for(let i=0;i<10;i++)el('say').onclick();console.log('phase',T.st(),'clues at',T.CLUES.map(c=>c.at.name+'(z'+c.at.zone+')').join(', '));
// walk player to map to test walking with path
T.goTo(T.player,16,-11.9);let n=0;while(n++<1500){frames(1);if(Math.hypot(T.player.pos.x-16,T.player.pos.z+11.9)<0.1)break;}console.log('walk frames',n,'pos',T.player.pos.x.toFixed(1),T.player.pos.z.toFixed(1));
const pc=T.OBJ.find(o=>o.id==='pc');T.trigger(pc);console.log(el('ct').textContent,'|',el('cb').textContent.split('\n')[3]);click('확인');
const cl=T.CLUES.map(c=>c.at),dec=T.OBJ.filter(o=>!o.clue&&o.id!=='pc');
T.trigger(dec[0]);console.log('decoy ->',el('lookn').textContent,'|',el('lookm').textContent);
T.trigger(cl[0]);click('수첩');T.trigger(cl[1]);click('수첩');T.trigger(cl[2]);console.log(el('ct').textContent);click('친구');
T.npcs.forEach(n=>{while(n.job){if(n.job.clue&&!n.job.clue.found)T.mark(n.job,'여우');T.nextJob(n);}});console.log('after help',T.st());
T.trigger(T.DOOR);console.log(el('ct').textContent,'|',el('cb').textContent);answer('9');answer(T.LOCKS[1].ans[0]);answer(T.LOCKS[2].ans[0]);console.log(el('ct').textContent,'|',el('cb').textContent.split('\n')[0]);click('칼슘');console.log(el('cb').textContent);click('배식대');
T.pickPart(T.PARTS[0]);T.pickPart(T.PARTS[1]);T.pickPart(T.PARTS[5]);T.pickPart(T.PARTS[3]);console.log('before last',T.st());T.pickPart(T.PARTS[5]);console.log(el('ct').textContent,'|',T.st());
