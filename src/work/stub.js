const fs=require('fs');
let s=fs.readFileSync('chk.js','utf8');
s=s.replace('var use3d=true;',"var use3d=true;for(var a=0;a<5;a++)for(var b=0;b<12;b++)['p','b','g','r'].forEach(function(c){critter(c,a,b);});");
const P=new Proxy(function(){}, {get:(t,k)=>k===Symbol.toPrimitive?()=>1:P, apply:()=>P, construct:()=>P, set:()=>true});
global.THREE=P;global.document={getElementById:()=>({appendChild(){},classList:{toggle(){}},set onclick(v){},className:''}),};
global.window={innerWidth:800,innerHeight:600,devicePixelRatio:1,addEventListener(){}};
let n=0;global.requestAnimationFrame=f=>{if(n++<3)f(16*n+1000);};global.performance={now:()=>1000};
try{eval(s);console.log('ran ok')}catch(e){console.log('ERR',e.message,e.stack.split('\n')[1])}
