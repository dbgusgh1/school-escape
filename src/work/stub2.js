const fs=require('fs');
let s=fs.readFileSync('chk.js','utf8');
// expose internals for a scripted playthrough
s=s.replace("requestAnimationFrame(loop);\n})();","requestAnimationFrame(loop);\nglobal.T={trigger:trigger,ITEMS:ITEMS,DOOR:DOOR,askLock:askLock,pickPart:pickPart,PARTS:PARTS,sendHelpers:sendHelpers,npcs:npcs,mark:mark,notebook:notebook,st:function(){return [found,mine,locks,wrong,done]}};\n})();");
const P=new Proxy(function(){}, {get:(t,k)=>k===Symbol.toPrimitive?()=>1:P, apply:()=>P, construct:()=>P, set:()=>true});
global.THREE=P;
const els={};let lastBtns=[];
function el(id){return els[id]||(els[id]={id,style:{},classList:{toggle(){}},textContent:'',children:[],appendChild(c){this.children.push(c);if(id==='btns')lastBtns=this.children;},set onclick(v){this._c=v},get onclick(){return this._c}});}
global.document={getElementById:el,createElement:()=>({style:{},textContent:'',onclick:null})};
Object.defineProperty(el('btns'),'textContent',{set(v){this.children=[];lastBtns=this.children;},get(){return ''}});
global.window={innerWidth:800,innerHeight:600,devicePixelRatio:1,addEventListener(){}};
global.setTimeout=(f)=>f();
let n=0;global.requestAnimationFrame=f=>{if(n++<3)f(16*n+1000);};global.performance={now:()=>1000};
function click(label){const b=lastBtns.find(b=>b.textContent.includes(label));if(!b)throw new Error('no button '+label+' in '+lastBtns.map(b=>b.textContent));b.onclick();}
try{eval(s);
console.log('intro:',el('ct').textContent);click('시작');
T.trigger(T.DOOR);console.log(el('ct').textContent);click('알겠');
T.trigger(T.ITEMS[0]);click('수첩');T.trigger(T.ITEMS[1]);click('수첩');console.log('after2',T.st(),T.npcs.map(n=>n.job&&n.job.id));
T.trigger(T.ITEMS[2]);console.log(el('ct').textContent);click('친구');
T.npcs.forEach(n=>{if(n.job){T.mark(n.job,'여우');n.job=null;}});console.log('after help',T.st());
T.trigger(T.DOOR);console.log(el('ct').textContent);click('유연성');console.log(el('ct').textContent);click('다시');click('심폐');
console.log(el('ct').textContent);click('60분');console.log(el('ct').textContent);click('인체');
T.pickPart(T.PARTS[0]);T.pickPart(T.PARTS[4]);console.log(el('ct').textContent,'|',el('cb').textContent.split('\n')[0],T.st());
}catch(e){console.log('ERR',e.message,(e.stack||'').split('\n').slice(1,3).join(' | '))}
