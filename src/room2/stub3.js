const fs=require('fs');
let s=fs.readFileSync('chk.js','utf8');
s=s.replace("requestAnimationFrame(loop);\n}","requestAnimationFrame(loop);\nglobal.T={trigger:trigger,ITEMS:ITEMS,DOOR:DOOR,pickPart:pickPart,PARTS:PARTS,npcs:npcs,mark:mark,st:function(){return [found,mine,locks,wrong,done,phase]}};\n}");
s=s.replace('var use3d=true;',"var use3d=true;for(var a=0;a<5;a++)for(var b=0;b<12;b++)['p','b','g','r'].forEach(function(c){critter(c,a,b);});");
const P=new Proxy(function(){}, {get:(t,k)=>k===Symbol.toPrimitive?()=>1:P, apply:()=>P, construct:()=>P, set:()=>true});
global.THREE=P;
const els={};let lastBtns=[];
function mk(id){return {id,style:{},classList:{toggle(){}},className:'',_t:'',children:[],offsetWidth:0,getContext:()=>P,appendChild(c){this.children.push(c);if(id==='btns')lastBtns=this.children;},get textContent(){return this._t+this.children.map(c=>c.textContent||'').join('')},set textContent(v){this._t=v;this.children=[];if(id==='btns')lastBtns=this.children;}};}
function el(id){return els[id]||(els[id]=mk(id));}
global.document={getElementById:el,createElement:()=>mk(),createTextNode:(t)=>({textContent:t}),documentElement:{},fonts:{load:()=>({then:(f)=>f()})}};
global.window={innerWidth:800,innerHeight:600,devicePixelRatio:1,addEventListener(){}};
global.setTimeout=(f)=>f();
let n=0;global.requestAnimationFrame=f=>{if(n++<4)f(16*n+1000);};global.performance={now:()=>1000};
function click(label){const b=lastBtns.find(b=>b.textContent.includes(label));if(!b)throw new Error('no button '+label+' in '+lastBtns.map(b=>b.textContent));b.onclick();}
try{eval(s);
el('go').onclick();console.log('phase',T.st()[5],'| line el exists');
el('say').onclick();el('say').onclick();el('say').onclick();el('say').onclick();el('say').onclick();el('say').onclick();console.log('after dialog',T.st());
T.trigger(T.DOOR);console.log(el('ct').textContent);click('알겠');
T.trigger(T.ITEMS[0]);click('수첩');T.trigger(T.ITEMS[1]);click('수첩');console.log('after2',T.st(),T.npcs.map(n=>n.job&&n.job.id));
T.npcs.forEach(n=>{if(n.job){T.mark(n.job,'여우');n.job=null;}});
T.trigger(T.DOOR);console.log(el('ct').textContent);click('유연성');console.log(el('ct').textContent);click('다시');click('심폐');
console.log(el('ct').textContent);click('60분');console.log(el('ct').textContent);click('인체');
T.pickPart(T.PARTS[0]);T.pickPart(T.PARTS[4]);console.log(el('ct').textContent,'|',el('stars').textContent,T.st());
el('vw').onclick();el('snd').onclick();el('fs').onclick();el('nb').onclick();console.log('buttons ok');
}catch(e){console.log('ERR',e.message,(e.stack||'').split('\n').slice(1,4).join(' | '))}
