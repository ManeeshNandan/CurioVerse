const {test}=require('node:test');const assert=require('node:assert/strict');
const M=require('../models.js');
require('../earth-labs.js');require('../life-labs.js');require('../engineering-labs.js');
const slider=(key,label,min,max,step,unit='')=>({key,label,min,max,step,unit});
const choice=(key,label,options)=>({key,label,options});
const packages=[globalThis.CurioEarth(M,slider,choice),globalThis.CurioLife(M,slider,choice),globalThis.CurioEngineering(M,slider,choice)];
const ids=new Set();
const txt=(x,y,t)=>'<text>'+t+'</text>';
for(const pkg of packages)for(const lab of pkg.labs){
 test(lab.id+' mission reachable and SVG/readout render at defaults and bounds',()=>{
  assert.ok(!ids.has(lab.id));ids.add(lab.id);
  assert.equal(lab.win(lab.initial,{}),false);
  const sets=lab.fields.map(f=>f.options||Array.from({length:Math.round((f.max-f.min)/f.step)+1},(_,i)=>f.min+i*f.step));
  let win=null;
  function search(i,s){if(win)return;if(i===sets.length){if(lab.win(s,{}))win={...s};return;}for(const value of sets[i])search(i+1,{...s,[lab.fields[i].key]:value});}
  search(0,{});assert.ok(win,'mission must be reachable');
  for(const s of [lab.initial,win,Object.fromEntries(lab.fields.map((f,i)=>[f.key,sets[i][0]])),Object.fromEntries(lab.fields.map((f,i)=>[f.key,sets[i].at(-1)]))]){
   let html='',readout='',label='';pkg.draw(lab.id,s,(markup,bg,desc)=>{html=markup;label=desc},v=>{readout=v},txt);
   assert.ok(html.length>20&&label.length>0&&readout.length>0);assert.doesNotMatch(html+' '+readout,/\b(?:NaN|undefined|Infinity)\b/);
  }
 });
}
