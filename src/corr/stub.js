const fs=require('fs');
let s=fs.readFileSync('chk.js','utf8');
s=s.replace("spawnZ();requestAnimationFrame(loop);","spawnZ();requestAnimationFrame(loop);global.T={act:act,FEAT:FEAT,goJail:goJail,rep:rep,clist:CL(),walk:walk,freeWalls:FL[4].free,FLs:FL,st:function(){return {floorN,keys,caught,phase,jailed,elevCD:Math.round(elevCD),done}}};");
const P=new Proxy(function(){}, {get:(t,k)=>k===Symbol.toPrimitive?()=>1:P, apply:()=>P, construct:()=>P, set:()=>true});
global.THREE=P;
const els={};let lastBtns=[];
function mk(id){return {id,style:{},classList:{toggle(){}},className:'',value:'',_t:'',children:[],offsetWidth:0,getContext:()=>P,appendChild(c){this.children.push(c);if(id==='btns')lastBtns=this.children;},get textContent(){return this._t+this.children.map(c=>c.textContent||'').join(' / ')},set textContent(v){this._t=v;this.children=[];if(id==='btns')lastBtns=this.children;}};}
function el(id){return els[id]||(els[id]=mk(id));}
global.document={getElementById:el,createElement:()=>mk(),createTextNode:(t)=>({textContent:t}),documentElement:{textContent:''},body:{style:{}},fonts:{load:()=>Promise.resolve()}};
global.window={innerWidth:800,innerHeight:600,devicePixelRatio:1,addEventListener(){}};
global.setTimeout=(f)=>f();
let n=0;global.requestAnimationFrame=f=>{if(n++<5)f(16*n+1000);};global.performance={now:()=>1000};
function click(label){const b=lastBtns.find(b=>b.textContent.includes(label));if(!b)throw new Error('no button '+label+' in '+lastBtns.map(b=>b.textContent));b.onclick();}
try{eval(s);
console.log('cells',T.clist.length,'free walls',T.freeWalls.length,'features',T.FEAT.map(f=>f.type[0]+(f.floor||'')).join(' '));
console.log('walk center',T.walk(10,-30),'walk outside',T.walk(10,-20),'walk junction',T.walk(0,0));
el('go').onclick();click('출발');console.log(JSON.stringify(T.st()));
const F=T.FEAT,room=(f,i)=>F.filter(x=>x.type==='room'&&x.floor===f)[i],st=F.filter(x=>x.type==='stair'),ev=F.find(x=>x.type==='elev'),gate=F.find(x=>x.type==='gate');
T.act(room(4,0));console.log('already:',el('toast').textContent);
T.act(room(4,1));click('열쇠');T.act(room(4,2));click('열쇠');console.log(JSON.stringify(T.st()));
T.act(st[1]);console.log('blocked:',el('toast').textContent);
T.act(st[0]);console.log(JSON.stringify(T.st()));
T.act(room(3,0));click('열쇠');T.act(room(3,1));click('열쇠');
T.act(ev);console.log(JSON.stringify(T.st()));T.act(ev);console.log('cooldown:',el('toast').textContent);
T.act(room(2,0));click('열쇠');T.act(room(2,1));click('열쇠');T.act(room(2,2));click('열쇠');
T.goJail();console.log('jail',JSON.stringify(T.st()));for(let i=0;i<60;i++)T.rep();console.log('freed',JSON.stringify(T.st()));
T.act(st[2]);console.log(JSON.stringify(T.st()));
T.act(gate);console.log(el('ct').textContent,'|',el('cb').textContent.split('\n')[0],JSON.stringify(T.st()));
}catch(e){console.log('ERR',e.message,(e.stack||'').split('\n').slice(1,4).join(' | '))}
