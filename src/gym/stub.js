const fs=require('fs');
let s=fs.readFileSync('chk.js','utf8');
s=s.replace("requestAnimationFrame(loop);\n}","requestAnimationFrame(loop);\nglobal.T={trigger:trigger,OBJ:OBJ,CLUES:CLUES,DOOR:DOOR,pickPart:pickPart,PARTS:PARTS,npcs:npcs,mark:mark,LOCKS:LOCKS,nextJob:nextJob,adv:function(x){gt+=x;drawHints();},st:function(){return [found,mine,locks,wrong,done,phase]}};\n}");
const P=new Proxy(function(){}, {get:(t,k)=>k===Symbol.toPrimitive?()=>1:P, apply:()=>P, construct:()=>P, set:()=>true});
global.THREE=P;
const els={};let lastBtns=[];
function mk(id){return {id,style:{},classList:{toggle(){}},className:'',value:'',_t:'',children:[],offsetWidth:0,getContext:()=>P,appendChild(c){this.children.push(c);if(id==='btns')lastBtns=this.children;},get textContent(){return this._t+this.children.map(c=>c.textContent||'').join(' / ')},set textContent(v){this._t=v;this.children=[];if(id==='btns')lastBtns=this.children;}};}
function el(id){return els[id]||(els[id]=mk(id));}
global.document={getElementById:el,createElement:()=>mk(),createTextNode:(t)=>({textContent:t}),documentElement:{textContent:''},body:{style:{}},fonts:{load:()=>Promise.resolve()}};
global.window={innerWidth:800,innerHeight:600,devicePixelRatio:1,addEventListener(){}};
global.setTimeout=(f)=>f();
let n=0;global.requestAnimationFrame=f=>{if(n++<4)f(16*n+1000);};global.performance={now:()=>1000};
function click(label){const b=lastBtns.find(b=>b.textContent.includes(label));if(!b)throw new Error('no button '+label+' in '+lastBtns.map(b=>b.textContent));b.onclick();}
function answer(v){el('ans').value=v;el('ok').onclick();}
try{eval(s);
el('go').onclick();for(let i=0;i<8;i++)el('say').onclick();console.log('phase',T.st());
const dec=T.OBJ.filter(o=>!o.clue),cl=T.CLUES.map(c=>c.at);console.log('objects',T.OBJ.length,'clue spots',cl.map(o=>o.name).join(','));
T.trigger(dec[0]);console.log('decoy ->',el('lookn').textContent,'|',el('lookm').textContent,'|',el('hs').textContent);
T.trigger(T.DOOR);console.log(el('ct').textContent);click('알겠');
T.trigger(cl[0]);console.log(el('ct').textContent);click('수첩');T.trigger(cl[1]);click('수첩');
T.trigger(cl[0]);console.log('re-look ->',el('lookm').textContent);
T.trigger(cl[2]);console.log(el('ct').textContent);click('친구');console.log('queues',T.npcs.map(n=>(n.job?n.job.name:'-')+'>'+(n.queue||[]).map(o=>o.name).join('>')));
T.npcs.forEach(n=>{while(n.job){if(n.job.clue&&!n.job.clue.found)T.mark(n.job,'여우');T.nextJob(n);}});console.log('after help',T.st(),el('hs').textContent);
T.trigger(T.DOOR);console.log(el('ct').textContent);answer('포켓몬');console.log('wrong ->',el('err').textContent);answer('트레블링');answer(T.LOCKS[1].ans[0]);answer(T.LOCKS[2].ans[0]);console.log(el('ct').textContent);click('3번');click('공 보관대');
T.pickPart(T.PARTS[0]);T.pickPart(T.PARTS[1]);console.log(el('ct').textContent,'|',el('cb').textContent.split('\n')[0],T.st());
}catch(e){console.log('ERR',e.message,(e.stack||'').split('\n').slice(1,4).join(' | '))}
