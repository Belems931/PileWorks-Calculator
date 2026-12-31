const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
let source;
if(fs.existsSync(path.join(__dirname,'../dist/calc.js')))source=fs.readFileSync(path.join(__dirname,'../dist/calc.js'),'utf8');
else source=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8').match(/<script>\s*(function calculate[\s\S]*?)<\/script>/)[1];
const ctx=vm.createContext({});vm.runInContext(source,ctx);
const calc=ctx.calculate;
const base={top:10,len:12,a:0,s:2,cut:8,rt:8.5,g:.25,stock:13,d:1000,sd:500,p:8,w:10};
function check(label,actual,expected){assert.ok(Math.abs(actual-expected)<1e-8,label+' expected '+expected+', got '+actual)}
const v=calc(base,'toe');
// Straight vertical lengths by inspection. Casing 10 m, socket 2 m.
for(const [k,x] of Object.entries({toe:-2,base:-4,rb:-3.75,rebar:12.25,margin:.75,pour:12,vc:2.5*Math.PI,vs:.125*Math.PI,vol:2.625*Math.PI,total:2.8875*Math.PI,trim:2,offset:0}))check('vertical '+k,v[k],x);
const a={...base,top:12,len:18,a:15,s:3,cut:9,rt:9.15,g:.25,stock:20,d:600,sd:450,p:9,w:0};
// Independently computed with the half-angle identity: cos(15°)=(sqrt(6)+sqrt(2))/4.
const c=(Math.sqrt(6)+Math.sqrt(2))/4;
const toe=12-18*c, bottom=12-21*c;
const cage=21-(12-9.15)/c-.25, pour=21-(12-9)/c;
const areaC=.09*Math.PI,areaS=.050625*Math.PI;
const inclined=calc(a,'toe');
for(const [k,x] of Object.entries({toe,base:bottom,rb:bottom+.25*c,rebar:cage,margin:20-cage,pour,vc:areaC*(pour-3),vs:areaS*3,vol:areaC*(pour-3)+areaS*3,trim:3/c,offset:18*(Math.sqrt(6)-Math.sqrt(2))/4}))check('inclined '+k,inclined[k],x);
check('inverse top',calc({...a,toe},'top').top,12);
check('inverse length',calc({...a,toe},'len').len,18);
const zero=calc({...base,s:0,sd:0},'toe');check('no socket',zero.base,-2);check('no socket concrete',zero.vol,2.5*Math.PI);
const partial=calc({...base,p:-3},'toe');check('partial socket pour',partial.vol,Math.PI/16);
assert.throws(()=>calc({...base,a:90},'toe'));assert.throws(()=>calc({...base,s:-1},'toe'));assert.throws(()=>calc({...base,p:11},'toe'));
console.log('PASS: vertical, inclined, inverse top/length, zero socket, partial socket, three invalid input cases.');
