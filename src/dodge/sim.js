const fs=require('fs');
const src=fs.readFileSync('chk.js','utf8').replace("cam.position.copy(cp);requestAnimationFrame(loop);","cam.position.copy(cp);requestAnimationFrame(loop);global.T={PL:PL,BALLS:BALLS,alive:alive,get phase(){return phase},get timeLeft(){return timeLeft},get hearts(){return hearts},get human(){return human},thr:function(){humanThrow();},keys:keysDown};");
class V{constructor(x=0,y=0,z=0){this.x=x;this.y=y;this.z=z;}set(x,y,z){this.x=x;this.y=y;this.z=z;return this;}copy(v){this.x=+v.x||0;this.y=+v.y||0;this.z=+v.z||0;return this;}clone(){return new V(this.x,this.y,this.z);}lerp(v,k){this.x+=(v.x-this.x)*k;this.y+=(v.y-this.y)*k;this.z+=(v.z-this.z)*k;return this;}distanceTo(v){return Math.hypot(this.x-v.x,this.y-v.y,this.z-v.z);}}
function run(seed,bot){
const P=new Proxy(function(){}, {get:(t,k)=>k==='Vector3'?V:k===Symbol.toPrimitive?()=>1:P, apply:()=>P, construct:()=>P, set:()=>true});
global.THREE=P;const els={};
function mk(id){return {id,style:{},classList:{toggle(){}},addEventListener(){},getBoundingClientRect(){return {left:0,top:0,width:1,height:1}},className:'',value:'',_t:'',children:[],offsetWidth:0,getContext:()=>P,appendChild(c){this.children.push(c);},get textContent(){return this._t},set textContent(v){this._t=v;this.children=[];}};}
const el=id=>els[id]||(els[id]=mk(id));
global.document={getElementById:el,createElement:()=>mk(),createTextNode:t=>({textContent:t}),documentElement:{textContent:''},body:{style:{}},fonts:{load:()=>Promise.resolve()}};
global.window={innerWidth:800,innerHeight:600,devicePixelRatio:1,addEventListener(){}};global.location={reload(){}};
global.setTimeout=f=>f();let cb=null,now=1000;global.requestAnimationFrame=f=>{cb=f;};global.performance={now:()=>now};
eval(src);
const tick=()=>{now+=33;const f=cb;cb=null;f(now);};
for(let i=0;i<30;i++)tick();el('go').onclick();const early=el('toast').textContent;
for(let i=0;i<220;i++)tick();el('go').onclick();
let frames=0;while(T.phase==='play'&&frames<8000){if(bot){const h=T.human;if(1){if(frames%20===0){T.keys.ArrowLeft=Math.random()<0.4?1:0;T.keys.ArrowRight=!T.keys.ArrowLeft&&Math.random()<0.6?1:0;T.keys.ArrowUp=Math.random()<0.3?1:0;T.keys.ArrowDown=!T.keys.ArrowUp&&Math.random()<0.3?1:0;}if(h.ball&&frames%25===0)T.thr();}}tick();frames++;}
return {early,phase:T.phase,sec:Math.round(frames*0.033),ours:T.alive(0).length,theirs:T.alive(1).length,out:T.human.out,title:el('ct').textContent,party:el('go').textContent};}
let res=[];for(let s=0;s<24;s++)res.push(run(s,s%2===1));
console.log(res[0].early,'|',res[0].party);
res.forEach((r,i)=>console.log(i%2?'bot ':'idle',r.phase,r.sec+'s','ours',r.ours,'theirs',r.theirs,'meOut',r.out,r.title));
