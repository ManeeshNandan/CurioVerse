/* Local-only learning catalog and progress rules; no network or personal information. */
(function(root){'use strict';
const questions={
 gravity:['physics','Which world has weaker gravity than Earth?',['Jupiter','Moon','Both have equal gravity'],1,'The Moon has weaker gravity, so a falling ball accelerates more slowly.'],
 orbit:['physics','At the same star mass, which circular orbit takes longer?',['A farther orbit','A closer orbit','All take the same time'],0,'Farther circular orbits have longer periods.'],
 circuit:['physics','What happens to current when an ideal switch is opened?',['It doubles','It stays the same','It stops'],2,'Opening the switch breaks the conducting path.'],
 light:['physics','Red and green light at full intensity make which color?',['Yellow','Blue','Black'],0,'Additive red and green light make yellow.'],
 magnet:['physics','Which facing poles attract?',['North and north','North and south','South and south'],1,'Opposite poles attract.'],
 nature:['life','If light is plentiful but water is scarce, what can limit growth?',['Nothing','Only sunlight','Water'],2,'A shortage of water can limit plant growth.'],
 volcano:['earth','Which combination can contribute to a more explosive eruption?',['Sticky magma and trapped gas','Only cool rain','No gas at all'],0,'Sticky magma can trap gas, which may contribute to explosive eruptions.'],
 weather:['earth','What may happen when moist air cools to its dew point?',['Gravity stops','Water vapor condenses','Air turns into rock'],1,'At saturation, water vapor may condense into droplets.'],
 water:['earth','Where does water go during evaporation?',['It disappears','It becomes soil','It moves into the air as vapor'],2,'Evaporation changes liquid water into water vapor.'],
 quake:['earth','Which seismic waves generally arrive first?',['P waves','S waves','They always arrive together'],0,'P waves generally travel faster than S waves.'],
 ocean:['earth','What generally happens to water pressure as depth increases?',['It decreases','It increases','It becomes zero'],1,'More water above you produces more pressure.'],
 heart:['life','If blood per beat stays constant, more beats per minute mean what in this model?',['Less blood per minute','No change','More blood per minute'],2,'Cardiac output equals rate multiplied by volume per beat.'],
 lungs:['life','Where does gas exchange occur in the lungs?',['Alveoli','Teeth','Esophagus'],0,'Tiny air sacs called alveoli allow gas exchange.'],
 chemistry:['chemistry','Which pH is approximately neutral at room temperature?',['2','7','13'],1,'Pure water is approximately pH 7 at room temperature.'],
 sound:['physics','In the same medium, increasing frequency does what to wavelength?',['Makes it longer','Leaves it unchanged','Makes it shorter'],2,'Wavelength equals wave speed divided by frequency.'],
 digestion:['life','Where are most nutrients absorbed?',['Small intestine','Mouth','Esophagus'],0,'Most nutrient absorption occurs in the small intestine.'],
 butterfly:['life','Which stage comes after the caterpillar?',['Egg','Chrysalis','Adult before chrysalis'],1,'A caterpillar forms a chrysalis before emerging as an adult.'],
 rocket:['engineering','For the same thrust, adding mass does what to acceleration?',['Increases it','Has no effect','Decreases it'],2,'With the same thrust, a greater mass accelerates less.'],
 projectile:['engineering','What pulls a thrown ball toward the ground?',['Gravity','Color','Sound'],0,'Gravity accelerates the ball downward.'],
 gears:['engineering','A smaller driven gear turns how compared with a larger driver?',['Slower','Faster','It cannot turn'],1,'Fewer driven teeth produce a faster rotation in ideal meshed gears.'],
 pendulum:['engineering','At the same gravity, a longer pendulum has what period?',['Shorter','Always equal','Longer'],2,'A longer pendulum takes more time for a small-angle swing.'],
 bridge:['engineering','Where should one load sit to share it equally between identical end supports?',['At the center','At the left end','At the right end'],0,'The ideal centered point load produces equal reactions.'],
 balance:['engineering','How can a lighter weight balance a heavier one?',['Place it at the pivot','Place it farther from the pivot','Remove the pivot'],1,'Turning effect depends on both mass and distance.'],
 collision:['engineering','What is conserved in an isolated cart collision?',['Always kinetic energy','Always individual speeds','Total momentum'],2,'Total momentum is conserved even if kinetic energy changes.']
};
const categories=['physics','earth','life','chemistry','engineering'];
const keys={missions:'curioverse-stars-v1',quizzes:'curioverse-quizzes-v1'};
function clean(raw,valid){
 try{const x=JSON.parse(raw||'[]');return new Set(Array.isArray(x)?x.filter(v=>typeof v==='string'&&valid.includes(v)):[])}catch{return new Set()}
}
function load(storage,key,valid){try{return clean(storage.getItem(key),valid)}catch{return new Set()}}
function save(storage,key,set){try{storage.setItem(key,JSON.stringify([...set]));return true}catch{return false}}
function refresh(storage,key,current,ids){
 try{return clean(storage.getItem(key),ids)}catch{return new Set(current)}
}
function addProgress(storage,key,current,additions,ids){
 const next=refresh(storage,key,current,ids),valid=new Set(ids);
 for(const id of additions)if(valid.has(id))next.add(id);
 const persisted=save(storage,key,next);
 if(!persisted)for(const id of current)if(valid.has(id))next.add(id);
 return {next,persisted};
}
function summary(missions,quizzes,ids){
 const m=ids.filter(id=>missions.has(id)).length,q=ids.filter(id=>quizzes.has(id)).length,complete=ids.filter(id=>missions.has(id)&&quizzes.has(id)).length;
 const points=m+q,max=ids.length*2,ratio=max?points/max:0;
 const level=ratio===1&&max?'Curiosity Champion':ratio>=.75?'Science Star':ratio>=.5?'Discovery Expert':ratio>=.25?'Junior Scientist':points?'Curious Explorer':'Curious Beginner';
 const awards=[];
 if(m>=1)awards.push('First discovery');
 if(q>=1)awards.push('First quiz');
 if(complete>=5)awards.push('Five labs mastered');
 if(max&&ratio===1)awards.push('Every challenge completed');
 return {m,q,complete,points,max,level,awards,eligible:complete>=5};
}
function filter(labs,query,category,status,missions,quizzes){
 const term=String(query).trim().toLowerCase();
 return labs.filter(l=>{const q=questions[l.id],done=missions.has(l.id)&&quizzes.has(l.id);return (!term||(l.name+' '+l.desc).toLowerCase().includes(term))&&(category==='all'||q?.[0]===category)&&(status==='all'||(status==='complete'?done:!done))});
}
function check(id,index){return Number.isInteger(index)&&questions[id]?.[3]===index}
const api={questions,categories,keys,clean,load,save,refresh,addProgress,summary,filter,check};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.CurioLearning=api;
})(globalThis);
