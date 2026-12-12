const fs=require('fs');
class V{constructor(x=0,y=0,z=0){this.x=x;this.y=y;this.z=z;}set(x,y,z){this.x=x;this.y=y;this.z=z;return this;}copy(v){this.x=+v.x||0;this.y=+v.y||0;this.z=+v.z||0;return this;}clone(){return new V(this.x,this.y,this.z);}lerp(v,k){return this;}distanceTo(v){return Math.hypot(this.x-v.x,this.y-v.y,this.z-v.z);}project(){return this;}}
for(const name of process.argv.slice(2)){
const P=new Proxy(function(){}, {get:(t,k)=>k==='Vector3'?V:k===Symbol.toPrimitive?()=>1:P, apply:()=>P, construct:()=>P, set:()=>true});
global.THREE=P;const els={};const msgs=[];
function mk(id){return {id,style:{},classList:{toggle(){}},addEventListener(){},getBoundingClientRect(){return {left:0,top:0,width:1,height:1}},blur(){},focus(){},className:'',value:'',_t:'',children:[],offsetWidth:0,getContext:()=>P,appendChild(c){this.children.push(c);},get textContent(){return this._t},set textContent(v){this._t=v;this.children=[];}};}
const el=id=>els[id]||(els[id]=mk(id));
global.document={getElementById:el,createElement:()=>mk(),createTextNode:t=>({textContent:t}),documentElement:{textContent:''},body:{style:{}},fonts:{load:()=>Promise.resolve()}};
global.window={innerWidth:800,innerHeight:600,devicePixelRatio:1,addEventListener(){}};global.location={reload(){}};global.parent={postMessage:m=>msgs.push(m)};
const q=[];global.setTimeout=(f,ms)=>{q.push(f);};let ivs=[];global.setInterval=(f)=>{ivs.push(f);return ivs.length;};global.clearInterval=(i)=>{ivs[i-1]=null;};let fake=1e6;Date.now=()=>fake;
let cb=null,now=1000;global.requestAnimationFrame=f=>{cb=f;};global.performance={now:()=>now};
const log=console.log;let errs=[];console.log=(...a)=>{if(a[0]==='demo')errs.push(String(a[1]&&a[1].stack||a[1]).split('\n').slice(0,2).join(' | '));};
try{eval(fs.readFileSync(name+'.js','utf8'));
let n=0;while((q.length||cb)&&n++<1500){if(q.length&&n%10===0){q.shift()();}fake+=33;ivs.forEach(f=>f&&f());if(cb){now+=33;const f=cb;cb=null;f(now);}}
}catch(e){errs.push('TOP '+(e.stack||e).toString().split('\n').slice(0,3).join(' | '));}
console.log=log;console.log(name,'errors:',errs.length?errs:'none','| msgs:',msgs.filter(m=>!m.startsWith('cap:')),'caps',msgs.filter(m=>m.startsWith('cap:')).length);}
