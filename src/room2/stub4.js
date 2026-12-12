const fs=require('fs');
let s=fs.readFileSync('chk.js','utf8');
s=s.replace("requestAnimationFrame(loop);\n}","requestAnimationFrame(loop);\nglobal.T={trigger:trigger,ITEMS:ITEMS,DOOR:DOOR,pickPart:pickPart,PARTS:PARTS,npcs:npcs,mark:mark,LOCKS:LOCKS,adv:function(x){gt+=x;drawHints();},st:function(){return [found,mine,locks,wrong,done,phase]}};\n}");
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
el('go').onclick();for(let i=0;i<6;i++)el('say').onclick();
T.ITEMS.forEach(it=>T.mark(it));
T.trigger(T.DOOR);console.log(el('ct').textContent,'|',el('cb').textContent,'|',el('hintT').textContent);
answer('');console.log('empty ->',el('err').textContent);
answer('유연성');console.log('wrong ->',el('err').textContent,T.st());
T.adv(61);console.log('hints@61:',el('hints').textContent);T.adv(120);console.log('hints@181:',el('hints').textContent,'|',el('hintT').textContent);
click('수첩');console.log(el('ct').textContent);click('문제로');console.log('back:',el('ct').textContent,'| hints kept:',el('hints').textContent.length>0);
answer('심폐 지구력');console.log(el('ct').textContent,'|',el('cb').textContent);
T.adv(185);console.log(el('hints').textContent);
answer(T.LOCKS[1].ans[0].replace(/(\d)(?=(\d{3})+$)/g,'$1,'));console.log(el('ct').textContent,'|',el('cb').textContent);
answer(T.LOCKS[2].ans[0]);console.log(el('ct').textContent);click('60분');console.log(el('ct').textContent);click('인체');
T.pickPart(T.PARTS[0]);T.pickPart(T.PARTS[4]);console.log(el('ct').textContent,'|',el('stars').textContent,T.st());
}catch(e){console.log('ERR',e.message,(e.stack||'').split('\n').slice(1,4).join(' | '))}
