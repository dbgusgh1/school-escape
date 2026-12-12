const fs=require('fs');const src=fs.readFileSync('chk.js','utf8').replace("cam.position.copy(cp);requestAnimationFrame(loop);","cam.position.copy(cp);requestAnimationFrame(loop);global.T={get phase(){return phase},get pts(){var s=score();return [s[0]===0?s[1]:0,s[0]===1?s[1]:0]},get maxRally(){return tk},get state(){return state}};");
class V{constructor(x=0,y=0,z=0){this.x=x;this.y=y;this.z=z;}set(x,y,z){this.x=x;this.y=y;this.z=z;return this;}copy(v){this.x=+v.x||0;this.y=+v.y||0;this.z=+v.z||0;return this;}clone(){return new V(this.x,this.y,this.z);}lerp(){return this;}distanceTo(v){return Math.hypot(this.x-v.x,this.y-v.y,this.z-v.z);}}
function run(){const P=new Proxy(function(){}, {get:(t,k)=>k==='Vector3'?V:k===Symbol.toPrimitive?()=>1:P, apply:()=>P, construct:()=>P, set:()=>true});
global.THREE=P;const els={};const why={};
function mk(id){return {id,style:{},classList:{toggle(){}},addEventListener(){},getBoundingClientRect(){return {left:0,top:0,width:1,height:1}},className:'',value:'',_t:'',children:[],offsetWidth:0,getContext:()=>P,appendChild(c){this.children.push(c);},get textContent(){return this._t},set textContent(v){this._t=v;this.children=[];if(id==='banner')why[v]=(why[v]||0)+1;}};}
const el=id=>els[id]||(els[id]=mk(id));
global.document={getElementById:el,createElement:()=>mk(),createTextNode:t=>({textContent:t}),documentElement:{textContent:''},body:{style:{}},fonts:{load:()=>Promise.resolve()}};
global.window={innerWidth:800,innerHeight:600,devicePixelRatio:1,addEventListener(){}};global.location={hash:'#auto',reload(){}};
global.setTimeout=f=>f();let cb=null,now=1000;global.requestAnimationFrame=f=>{cb=f;};global.performance={now:()=>now};
eval(src);let n=0;while(T.phase!=='end'&&n++<40000){now+=33;const f=cb;cb=null;f(now);}
return {sec:Math.round(n*0.033),pts:T.pts.slice(),rally:T.maxRally,phase:T.phase,why};}
let w=0,N=20,tot={},secs=0,ral=0;for(let i=0;i<N;i++){const r=run();if(r.pts[0]>r.pts[1])w++;secs+=r.sec;ral+=r.rally;for(const k in r.why)tot[k]=(tot[k]||0)+r.why[k];if(i<4)console.log(r.phase,r.sec+'s',r.pts,'maxRally',r.rally);}
console.log('wins',w,'/',N,'avg sec',Math.round(secs/N),'avg maxRally',(ral/N).toFixed(1));console.log(tot);
