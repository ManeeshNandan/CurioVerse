'use strict';
const M=window.CurioModels,$=id=>document.getElementById(id), fmt=(n,d=1)=>n.toFixed(d);
const slider=(key,label,min,max,step,unit='')=>({key,label,min,max,step,unit});
const choice=(key,label,options)=>({key,label,options});
const earth=window.CurioEarth(M,slider,choice);
const life=window.CurioLife(M,slider,choice);
const engineering=window.CurioEngineering(M,slider,choice);
const labs=[
{id:'gravity',icon:'🏀',name:'Gravity Lab',color:'#ffe2c7',desc:'Drop a ball on different worlds. Which one falls fastest?',initial:{world:'Earth',height:5},fields:[choice('world','Choose a world',Object.keys(M.G)),slider('height','Drop height',1,10,1,' m')],mission:'Drop a ball on the Moon from at least 5 metres and watch it reach the ground.',win:(s,r)=>s.world==='Moon'&&s.height>=5&&r.done,explanation:'Gravity pulls objects toward a planet or moon. The Moon has weaker gravity than Earth, so a ball takes longer to fall from the same height.',limit:'This model ignores air resistance and assumes constant gravity near the surface.'},
{id:'orbit',icon:'🪐',name:'Orbit Lab',color:'#e6ddff',desc:'Move a planet closer to its star and explore orbital speed.',initial:{radius:3,mass:1},fields:[slider('radius','Orbit distance',1,5,.5,' AU'),slider('mass','Star mass',.5,3,.5,' Suns')],mission:'Make an orbit with a period shorter than 1 Earth year.',win:s=>M.orbit(s.radius,s.mass).period/(2*Math.PI)<1,explanation:'A closer planet generally travels faster and takes less time to orbit its star. A heavier star also makes a planet move faster at the same distance.',limit:'Circular orbits only. Distance is in astronomical units; mass is in solar masses. Animation is sped up.'},
{id:'circuit',icon:'💡',name:'Electricity Lab',color:'#fff0b6',desc:'Connect a virtual circuit and make a light glow.',initial:{voltage:3,resistance:10,closed:'Open'},fields:[slider('voltage','Battery voltage',1,9,1,' V'),slider('resistance','Resistance',5,30,5,' Ω'),choice('closed','Switch',['Open','Closed'])],mission:'Close the switch and produce at least 2 watts of power.',win:s=>M.circuit(s.voltage,s.resistance,s.closed==='Closed').power>=2,explanation:'Electric current flows around a closed circuit. More voltage pushes more current; more resistance reduces it. Electrical power is voltage multiplied by current.',limit:'An ideal resistor represents the lamp. Real bulbs can change resistance as they warm up. Virtual experiments only.'},
{id:'light',icon:'🌈',name:'Light Lab',color:'#ffddeb',desc:'Mix red, green and blue light to invent new colors.',initial:{red:100,green:0,blue:0},fields:[slider('red','Red light',0,100,5,'%'),slider('green','Green light',0,100,5,'%'),slider('blue','Blue light',0,100,5,'%')],mission:'Create bright yellow light by mixing red and green without blue.',win:s=>s.red===100&&s.green===100&&s.blue===0,explanation:'When colored light shines together, the colors add. Red and green light make yellow; all three at full intensity make white.',limit:'This is additive RGB screen color mixing, not paint mixing or a full spectral model.'},
{id:'magnet',icon:'🧲',name:'Magnet Lab',color:'#d5f0fa',desc:'Discover which magnetic poles attract or repel.',initial:{poleA:'N',poleB:'N',distance:3},fields:[choice('poleA','Facing pole A',['N','S']),choice('poleB','Facing pole B',['N','S']),slider('distance','Distance',1,5,1,' units')],mission:'Make the magnets attract and move them to 1 unit apart.',win:s=>M.magnet(s.poleA,s.poleB,s.distance).attract&&s.distance===1,explanation:'Opposite magnetic poles attract. Matching poles repel. Magnetic interactions generally become stronger when magnets are closer.',limit:'The strength meter is a qualitative inverse-square teaching proxy, not a quantitative model of real bar magnets.'},
{id:'nature',icon:'🌱',name:'Plant Lab',color:'#d6f3db',desc:'Give a virtual plant light and water to help it grow.',initial:{light:35,water:45},fields:[slider('light','Available sunlight',0,100,5,'%'),slider('water','Available water',0,100,5,'%')],mission:'Help the plant thrive with at least 65% of both resources.',win:s=>M.plant(s.light,s.water).score>=65,explanation:'Plants need light for photosynthesis and water to carry nutrients and support their cells. A shortage of either can limit growth.',limit:'A simplified resource-limitation model. Real plants also need suitable temperature, nutrients, and the right amount of water and light.'},
...earth.labs,
...life.labs,
...engineering.labs
];
const L=window.CurioLearning,C=window.CurioClassroom,ids=labs.map(l=>l.id);
let storage;try{storage=window.localStorage}catch{}
let saved=L.load(storage,L.keys.missions,ids),quizzes=L.load(storage,L.keys.quizzes,ids);
const I=window.CurioLanguages,Q=window.CurioQuizLocales,prefsKey='curioverse-preferences-v1';
let rawPrefs;try{rawPrefs=storage.getItem(prefsKey)}catch{}
let prefs=I.settings(rawPrefs),speechToken=0;
const synth=window.speechSynthesis;
function stopSpeech(){speechToken++;if(synth)try{synth.cancel()}catch{}$('stop-reading').disabled=true;$('narration-status').textContent='';}
function applyPrefs(){
 document.documentElement.dataset.theme=prefs.dark?'dark':'light';
 document.documentElement.classList.toggle('reading-mode',prefs.reading);
 $('learning-language').value=prefs.language;$('dark-mode').checked=prefs.dark;$('reading-mode').checked=prefs.reading;
 for(const e of document.querySelectorAll('[data-i18n]')){e.textContent=Q.label(e.dataset.i18n,prefs.language);e.lang=prefs.language;}
 const strings=I.strings(prefs.language);
 $('language-label').textContent=strings[0];$('language-label').lang=prefs.language;
 $('language-note').textContent=strings[5];$('language-note').lang=prefs.language;$('language-note').hidden=!strings[5];
 $('read-lesson').textContent=strings[1];$('read-lesson').lang=prefs.language;
 $('stop-reading').textContent=strings[2];$('stop-reading').lang=prefs.language;
}
function renderLanguage(){
 const lesson=lab&&I.lesson(lab.id,prefs.language),box=$('localized-lesson');
 box.hidden=!lesson;box.lang=prefs.language;
 if(lesson){$('localized-heading').textContent=I.strings(prefs.language)[4]+' · '+lesson[0];$('localized-text').textContent=lesson[1];}
 const voice=availableVoice();$('read-lesson').disabled=!voice;
 $('narration-status').lang=prefs.language;$('narration-status').textContent=voice?'':I.strings(prefs.language)[3];
}
function availableVoice(){try{return synth&&typeof window.SpeechSynthesisUtterance==='function'?I.chooseVoice(synth.getVoices(),prefs.language):null}catch{return null}}
function readLesson(){
 if(!lab)return;stopSpeech();const voice=availableVoice();if(!voice){renderLanguage();return;}
 const localized=I.lesson(lab.id,prefs.language),utterance=new SpeechSynthesisUtterance(localized?localized[1]:lab.explanation),token=++speechToken;
 utterance.voice=voice;utterance.lang=voice.lang;utterance.rate=.85;utterance.volume=.65;
 const finish=()=>{if(token===speechToken)$('stop-reading').disabled=true};
 utterance.onend=finish;utterance.onerror=()=>{finish();if(token===speechToken)$('narration-status').textContent=I.strings(prefs.language)[3]};
 $('stop-reading').disabled=false;try{synth.speak(utterance)}catch{finish();$('narration-status').textContent=I.strings(prefs.language)[3]}
}
function updatePrefs(){
 stopSpeech();prefs=I.settings(JSON.stringify({language:$('learning-language').value,dark:$('dark-mode').checked,reading:$('reading-mode').checked}));
 try{storage.setItem(prefsKey,JSON.stringify(prefs))}catch{}applyPrefs();if(lab){renderLanguage();renderQuiz()}else cards();
}
let lab=null,state={},runtime={},raf=0,last=0;
function stars(){
 $('stars').textContent='⭐ '+saved.size+' / '+labs.length;
 const p=L.summary(saved,quizzes,ids);
 $('progress-title').textContent=p.level;
 $('progress-summary').textContent=p.m+' of '+labs.length+' discoveries · '+p.q+' quizzes · '+p.complete+' fully completed labs';
 $('progress-bar').max=p.max;$('progress-bar').value=p.points;
 $('awards').replaceChildren(...p.awards.map(a=>{const el=document.createElement('span');el.textContent='★ '+a;return el}));
 $('certificate').disabled=!p.eligible;$('certificate').title=p.eligible?'Print your learning milestone':'Complete five labs and their quizzes to unlock';
}
function renderQuiz(){
 const q=L.questions[lab.id],local=Q.quiz(lab.id,prefs.language),lang=local?prefs.language:'en';$('quiz-question').textContent=local?local.question:q[1];$('quiz-question').lang=lang;$('quiz-options').lang=lang;$('quiz-feedback').lang=lang;$('quiz-feedback').textContent=quizzes.has(lab.id)?'✓ '+Q.label('completed',lang):'';
 $('quiz-options').replaceChildren(...(local?local.answers:q[2]).map((answer,i)=>{
  const b=document.createElement('button');b.type='button';b.className='quiz-option';b.textContent=answer;
  b.onclick=()=>{const correct=L.check(lab.id,i);if(correct){quizzes=L.addProgress(storage,L.keys.quizzes,quizzes,[lab.id],ids).next;stars();}
   for(const other of $('quiz-options').children)other.removeAttribute('data-result');b.dataset.result=correct?'correct':'retry';
   $('quiz-feedback').textContent=correct?'✓ '+Q.label('correct',lang)+' '+(local?I.lesson(lab.id,lang)[1]:q[4]):Q.label('retry',lang);
  };return b;
 }));
}
function renderExtra(){
 const q=C.question(lab.id);$('extra-question').textContent=q[0];$('extra-feedback').textContent='';$('extra-options').replaceChildren(...q[1].map((answer,i)=>{const b=document.createElement('button');b.type='button';b.className='quiz-option';b.textContent=answer;b.onclick=()=>{for(const other of $('extra-options').children)other.removeAttribute('data-result');b.dataset.result=i===q[2]?'correct':'retry';$('extra-feedback').textContent=i===q[2]?'✓ '+q[3]:'Try another answer.'};return b}));
}
function cards(){ const searchable=labs.map(l=>{const t=I.lesson(l.id,prefs.language);return t?{...l,desc:l.desc+' '+t.join(' ')}:l});const filtered=L.filter(searchable,$('lab-search').value,$('lab-category').value,$('lab-status').value,saved,quizzes);$('results-count').textContent=filtered.length?filtered.length+' of '+labs.length+' labs shown':'No matching labs. Try another search or filter.';$('lab-grid').replaceChildren(...filtered.map(l=>{const b=document.createElement('button');b.className='lab-card';b.dataset.lab=l.id;b.style.setProperty('--tile',l.color);b.innerHTML=`<span class="tile-art" aria-hidden="true">${l.icon}</span><span class="tile-name">${l.name} ${saved.has(l.id)?'⭐':''}${quizzes.has(l.id)?' ✓':''}</span><span class="tile-desc">${labs.find(item=>item.id===l.id).desc}</span><span class="tile-link" lang="${prefs.language}">${Q.label("open",prefs.language)} →</span>`;const t=I.lesson(l.id,prefs.language);if(t){const name=document.createElement('span');name.className='localized-name';name.lang=prefs.language;name.textContent=t[0];b.querySelector('.tile-name').after(name);}b.onclick=()=>location.hash=l.id;return b;}));}
function stop(){cancelAnimationFrame(raf);raf=0;last=0;}
function route(){const id=location.hash.slice(1),next=labs.find(l=>l.id===id);stop();stopSpeech();document.documentElement.classList.remove('focus-mode');$('focus-mode').setAttribute('aria-pressed','false');$('focus-mode').textContent='Focus mode';$('classroom').hidden=id!=='classroom';if(id==='classroom'){lab=null;$('landing').hidden=true;$('experiment').hidden=true;renderClassroom();window.scrollTo(0,0);$('main').focus({preventScroll:true});return;}if(!next){lab=null;$('landing').hidden=false;$('experiment').hidden=true;cards();stars();if(id==='labs')$('labs').scrollIntoView();else window.scrollTo(0,0);return;}lab=next;state={...lab.initial};runtime={time:0,angle:0,running:false,done:false};$('landing').hidden=true;$('experiment').hidden=false;$('lab-heading').innerHTML=`<div class="lab-header"><span class="eyebrow">SCIENCE EXPLORER / ${labs.indexOf(lab)+1} OF ${labs.length}</span><h1>${lab.icon} ${lab.name}</h1><p>${lab.desc}</p></div>`;$('mission').textContent=lab.mission;$('explanation').textContent=lab.explanation;$('limit').textContent=lab.limit;$('feedback').textContent='';buildControls();draw();renderQuiz();renderExtra();renderLanguage();window.scrollTo(0,0);$('main').focus({preventScroll:true});}
function buildControls(){const box=$('inputs');box.replaceChildren();for(const f of lab.fields){const wrap=document.createElement('div');wrap.className='field';const label=document.createElement('label');label.htmlFor='control-'+f.key;label.textContent=f.label;let input;if(f.options){input=document.createElement('select');for(const option of f.options){const o=document.createElement('option');o.value=option;o.textContent=option;input.append(o);}}else{input=document.createElement('input');input.type='range';input.min=f.min;input.max=f.max;input.step=f.step;const output=document.createElement('output');output.id='value-'+f.key;output.textContent=state[f.key]+f.unit;label.append(output);}input.id=label.htmlFor;input.value=state[f.key];input.addEventListener('input',()=>{state[f.key]=f.options?input.value:Number(input.value);if(!f.options)$('value-'+f.key).textContent=state[f.key]+f.unit;if(lab.id==='gravity'){stop();runtime={time:0,angle:0,running:false,done:false};actionLabel();} $('feedback').textContent='';draw();});wrap.append(label,input);box.append(wrap);}const a=$('actions');a.replaceChildren();if(['gravity','orbit','pendulum'].includes(lab.id)){const b=document.createElement('button');b.id='run';b.className='primary';b.onclick=toggle;a.append(b);actionLabel();}}
function actionLabel(){const b=$('run');if(b)b.textContent=runtime.running?'⏸ Pause':lab.id==='gravity'?(runtime.done?'↺ Drop again':runtime.time?'▶ Resume':'▶ Drop ball'):lab.id==='pendulum'?'▶ Start swing':'▶ Start orbit';}
function toggle(){if(runtime.running){runtime.running=false;stop();actionLabel();return;}if(runtime.done){runtime.time=0;runtime.done=false;}runtime.running=true;last=0;actionLabel();raf=requestAnimationFrame(tick);}
function tick(now){if(!lab||!runtime.running)return;const dt=last?Math.min(.05,(now-last)/1000):0;last=now;if(lab.id==='gravity'){runtime.time+=dt;if(runtime.time>=M.fall(state.height,M.G[state.world],0).duration){runtime.done=true;runtime.running=false;actionLabel();}}else if(lab.id==='orbit'){runtime.angle=(runtime.angle+dt*5/M.orbit(state.radius,state.mass).period)%(2*Math.PI);}else if(lab.id==='pendulum'){runtime.time+=dt;}draw();if(runtime.running)raf=requestAnimationFrame(tick);else stop();}
const txt=(x,y,t,fill='#fff',size=16,anchor='middle')=>`<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" font-weight="700" text-anchor="${anchor}">${t}</text>`;
function scene(content,bg,description){$('scene').innerHTML=`<svg class="scene" viewBox="0 0 520 340" role="img" aria-label="${description}" xmlns="http://www.w3.org/2000/svg"><rect width="520" height="340" rx="16" fill="${bg}"/>${content}</svg>`;}
function read(text){if($('readout').textContent!==text)$('readout').textContent=text;}
function draw(){if(!lab)return;const s=state;switch(lab.id){
case 'gravity':{const f=M.fall(s.height,M.G[s.world],runtime.time),y=284-(s.height-f.distance)*22;let ticks='';for(let i=0;i<=10;i+=2){const yy=284-i*22;ticks+=`<path d="M60 ${yy}h12" stroke="#59728c"/>${txt(50,yy+5,i+'m','#38506a',12,'end')}`;}scene(`<rect y="303" width="520" height="37" fill="#768e77"/><path d="M60 64V284" stroke="#59728c" stroke-width="2"/>${ticks}<path d="M85 ${284-s.height*22}H415" stroke="#6e87a3" stroke-dasharray="6 6"/><circle cx="260" cy="${y}" r="19" fill="#f78b47" stroke="#9e4925" stroke-width="2"/><path d="M241 ${y}h38M260 ${y-19}v38" stroke="#9e4925" stroke-width="2"/>${txt(410,35,s.world,'#243c59',20)}`,'#e4f1ff',`Ball falling on ${s.world}`);read(`Gravity: ${M.G[s.world]} m/s² · Fall time: ${fmt(f.duration,2)} s${runtime.done?' · Landed!':''}`);break;}
case 'orbit':{const o=M.orbit(s.radius,s.mass),r=34+s.radius*23,x=260+r*Math.cos(runtime.angle),y=170+r*Math.sin(runtime.angle),star=18+8*s.mass;const dots=Array.from({length:35},(_,i)=>`<circle cx="${(i*73+15)%520}" cy="${(i*47+21)%340}" r="${i%3===0?1.8:1}" fill="#aeb4ee"/>`).join('');scene(`${dots}<circle cx="260" cy="170" r="${r}" fill="none" stroke="#8793df" stroke-dasharray="5 5"/><circle cx="260" cy="170" r="${star+9}" fill="#fbbf24" opacity=".2"/><circle cx="260" cy="170" r="${star}" fill="#ffd56a"/><circle cx="${x}" cy="${y}" r="13" fill="#6fc6ff" stroke="#e1f2ff" stroke-width="2"/>`,'#191d3d','Planet circling a star');read(`Orbital period: ${fmt(o.period/(2*Math.PI),2)} years · Speed: ${fmt(o.speed*29.78,1)} km/s`);break;}
case 'circuit':{const closed=s.closed==='Closed',v=M.circuit(s.voltage,s.resistance,closed),bright=Math.min(1,v.power/8);scene(`<path d="M105 170V74H230 M290 74H415V266H105V204" fill="none" stroke="#607089" stroke-width="5" stroke-linecap="round"/><path d="M78 170h54M90 204h30" stroke="#243c59" stroke-width="6"/>${txt(65,240,s.voltage+' V','#243c59',14)}<circle cx="230" cy="74" r="6" fill="#243c59"/><circle cx="290" cy="74" r="6" fill="#243c59"/><path d="M230 74L290 ${closed?74:42}" stroke="#243c59" stroke-width="5" stroke-linecap="round"/><circle cx="415" cy="170" r="${45+bright*26}" fill="#ffc935" opacity="${bright*.55}"/><circle cx="415" cy="170" r="33" fill="${closed?'#ffe07a':'#d4d8e1'}" stroke="#6d7284" stroke-width="3"/><path d="M397 154l36 32m0-32l-36 32" stroke="#94712f" stroke-width="3"/>${txt(470,228,s.resistance+' Ω','#243c59',14)}${closed?'<path d="M177 74l-12 -7v14z M415 235l-7 -12h14z M210 266l12 -7v14z" fill="#168263"/>':''}${txt(260,307,closed?'Closed circuit':'Open circuit','#243c59',18)}`,'#f0f5ff',closed?'Closed circuit, lamp on':'Open circuit, lamp off');read(`Current: ${fmt(v.current,2)} A · Power: ${fmt(v.power,2)} W`);break;}
case 'light':{const [r,g,b]=M.rgb(s.red,s.green,s.blue),color=`rgb(${r},${g},${b})`;scene(`<circle cx="114" cy="87" r="36" fill="rgb(${r},0,0)" stroke="#fff" stroke-width="2"/><circle cx="260" cy="87" r="36" fill="rgb(0,${g},0)" stroke="#fff" stroke-width="2"/><circle cx="406" cy="87" r="36" fill="rgb(0,0,${b})" stroke="#fff" stroke-width="2"/><path d="M114 132L230 195M260 132V195M406 132L290 195" stroke="#aaaed2" stroke-width="2" stroke-dasharray="5 5"/><circle cx="260" cy="244" r="65" fill="${color}" stroke="#fff" stroke-width="3"/>${txt(114,35,'Red')}${txt(260,35,'Green')}${txt(406,35,'Blue')}${txt(260,330,'Mixed light')}`,'#202443','Red, green and blue lights mixed into one color');read(`RGB: ${r}, ${g}, ${b} · #${[r,g,b].map(n=>n.toString(16).padStart(2,'0')).join('').toUpperCase()}`);break;}
case 'magnet':{const m=M.magnet(s.poleA,s.poleB,s.distance),gap=20+s.distance*28,left=260-gap/2,right=260+gap/2,c=p=>p==='N'?'#db4857':'#427cdb',other=p=>p==='N'?'S':'N';const block=(x,p)=>`<rect x="${x}" y="132" width="58" height="68" rx="5" fill="${c(p)}"/>${txt(x+29,174,p)}`;scene(`${block(left-116,other(s.poleA))}${block(left-58,s.poleA)}${block(right,s.poleB)}${block(right+58,other(s.poleB))}<path d="M${left-15} 120 Q260 ${90-m.strength*40} ${right+15} 120 M${left-15} 212 Q260 ${242+m.strength*40} ${right+15} 212" fill="none" stroke="#718bad" stroke-dasharray="5 4" stroke-width="2"/>${txt(260,60,m.attract?'→  ←':'←  →','#243c59',30)}${txt(260,270,m.attract?'Opposite poles attract':'Matching poles repel','#243c59',19)}<rect x="110" y="292" width="300" height="13" rx="6" fill="#cad6ea"/><rect x="110" y="292" width="${300*m.strength}" height="13" rx="6" fill="#6555d9"/>`,'#eaf3fb','Two magnets with facing poles '+s.poleA+' and '+s.poleB);read(`${m.attract?'Attraction':'Repulsion'} · Relative strength: ${fmt(m.strength*100,0)}%`);break;}
case 'nature':{const p=M.plant(s.light,s.water),h=30+p.score*1.5,top=255-h;scene(`<circle cx="425" cy="65" r="${18+s.light*.21}" fill="#ffcf55" opacity="${.2+s.light*.008}"/><rect y="266" width="520" height="74" fill="#be956d"/><path d="M260 258V${top}" stroke="#308b54" stroke-width="8" stroke-linecap="round"/><ellipse cx="238" cy="${top+18}" rx="${10+p.score*.19}" ry="12" transform="rotate(28 238 ${top+18})" fill="#48ae65"/><ellipse cx="282" cy="${top+37}" rx="${10+p.score*.19}" ry="12" transform="rotate(-28 282 ${top+37})" fill="#48ae65"/>${p.score>=65?`<circle cx="260" cy="${top}" r="20" fill="#f8a6c8"/><circle cx="260" cy="${top}" r="8" fill="#ffd56a"/>`:''}${Array.from({length:Math.ceil(s.water/20)},(_,i)=>`<path d="M${90+i*25} 180q-12 17 0 21q12-4 0-21" fill="#52a8dc"/>`).join('')}${txt(425,120,'Light: '+s.light+'%','#243c59',14)}${txt(115,235,'Water: '+s.water+'%','#243c59',14)}${txt(260,313,p.condition,'#402e27',19)}`,'#e7f6e5','Plant condition: '+p.condition);read(`${p.condition} · Growth potential: ${p.score}%`);break;}
default:{const group=[earth,life,engineering].find(g=>g.labs.some(l=>l.id===lab.id));if(group)group.draw(lab.id,s,scene,read,txt,runtime);break;}}
}
$('check').onclick=()=>{if(!lab)return;const success=lab.win(state,runtime);if(success){saved=L.addProgress(storage,L.keys.missions,saved,[lab.id],ids).next;stars();$('feedback').textContent='⭐ Discovery unlocked! Great experimenting.';}else $('feedback').textContent='Keep exploring! Try changing a control to match the mission.';};
$('reset').onclick=()=>{if(lab)route();};$('home').onclick=$('back').onclick=()=>location.hash='home';window.addEventListener('hashchange',route);
for(const id of ['lab-search','lab-category','lab-status'])$(id).addEventListener('input',cards);
$('clear-progress').onclick=()=>{if(!window.confirm('Clear all discoveries and quizzes on this browser?'))return;saved.clear();quizzes.clear();L.save(storage,L.keys.missions,saved);L.save(storage,L.keys.quizzes,quizzes);stars();cards();};
$('certificate').onclick=()=>{const p=L.summary(saved,quizzes,ids);if(!p.eligible)return;$('certificate-level').textContent=p.level;$('certificate-summary').textContent=p.complete+' laboratories fully completed · '+p.m+' discoveries · '+p.q+' quizzes';$('print-certificate').hidden=false;try{window.print()}finally{$('print-certificate').hidden=true}};
window.addEventListener('afterprint',()=>{$('print-certificate').hidden=true});
for(const id of ['learning-language','dark-mode','reading-mode'])$(id).addEventListener('change',updatePrefs);
$('read-lesson').onclick=readLesson;$('stop-reading').onclick=()=>{stopSpeech();renderLanguage()};
if(synth&&typeof synth.addEventListener==='function')synth.addEventListener('voiceschanged',()=>{if(lab&&!synth.speaking)renderLanguage()});
window.addEventListener('pagehide',stopSpeech);
const B=window.CurioBackup;
$('export-progress').onclick=()=>{
 const url=URL.createObjectURL(new Blob([B.encode(saved,quizzes,prefs)],{type:'application/json'}));
 const a=document.createElement('a');a.href=url;a.download='curioverse-progress.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
 $('backup-status').textContent='Backup prepared. Keep the JSON file somewhere safe.';
};
$('import-progress').onclick=()=>$('backup-file').click();
$('backup-file').onchange=async()=>{
 const file=$('backup-file').files[0];$('backup-file').value='';if(!file)return;
 try{
  if(file.size>B.maxBytes)throw Error('Backup is too large.');
  const data=B.decode(await file.text(),ids);
  if(!window.confirm('Merge these discoveries and quizzes with your current progress and restore the backup preferences?'))return;
  const m=L.addProgress(storage,L.keys.missions,saved,data.missions,ids),q=L.addProgress(storage,L.keys.quizzes,quizzes,data.quizzes,ids);saved=m.next;quizzes=q.next;prefs=data.preferences;
  const a=m.persisted,b=q.persisted;let c=false;try{storage.setItem(prefsKey,JSON.stringify(prefs));c=true}catch{}
  stopSpeech();applyPrefs();stars();cards();if(!$('classroom').hidden)renderClassroom();$('backup-status').textContent=a&&b&&c?'Backup imported. Existing discoveries were preserved.':'Backup imported for this session; browser storage is unavailable.';
 }catch(e){$('backup-status').textContent=e instanceof Error?e.message:'Unable to import backup.'}
};
$('focus-mode').onclick=()=>{const active=document.documentElement.classList.toggle('focus-mode');$('focus-mode').setAttribute('aria-pressed',String(active));$('focus-mode').textContent=active?'Exit focus mode':'Focus mode';};
if(document.fullscreenEnabled&&document.documentElement.requestFullscreen){$('fullscreen').hidden=false;$('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await $('experiment').requestFullscreen()}catch{}};document.addEventListener('fullscreenchange',()=>{$('fullscreen').textContent=document.fullscreenElement?'Exit full screen':'Full screen'});}
function element(tag,value,cls){const e=document.createElement(tag);if(value!==undefined)e.textContent=value;if(cls)e.className=cls;return e}
function labLink(id){const l=labs.find(x=>x.id===id),a=element('a',l.icon+' '+l.name,'quiet');a.href='#'+id;return a}
function renderClassroom(){
 $('learning-paths').replaceChildren(...C.paths.map(p=>{const box=element('article',undefined,'path-card'),pr=C.pathProgress(p,saved,quizzes);box.append(element('h3',p.title),element('p','Ages '+p.age+' · about '+p.minutes+' min · '+pr.done+'/'+pr.total+' labs completed','muted'),element('p',p.goal));const links=element('div',undefined,'path-links');links.append(...p.ids.map(labLink));box.append(links);return box}));renderPlan();renderGlossary();
}
function renderPlan(){
 const id=$('teacher-lab').value,p=C.plan(id),l=labs.find(x=>x.id===id);if(!p||!l)return;
 const box=$('teacher-plan');box.replaceChildren(element('h3',l.name),element('p','Learning objective: '+p[0]),element('p','Predict: What do you think will happen?'),element('p','Explore: '+p[1]),element('p','Record and explain: '+p[2]),element('p','Suggested teacher discussion: '+p[3]),element('p','Model limitation: '+l.limit,'muted'),labLink(id));
}
function renderGlossary(){const rows=C.searchGlossary($('glossary-search').value);$('glossary-results').replaceChildren(...rows.map(([term,definition,id])=>{const d=element('article',undefined,'glossary-row');d.append(element('h3',term),element('p',definition),labLink(id));return d}));if(!rows.length)$('glossary-results').append(element('p','No matching terms.'))}
function printResource(teacher){
 const id=$('teacher-lab').value,p=C.plan(id),l=labs.find(x=>x.id===id);if(!p||!l)return;
 const q=L.questions[id],extra=C.question(id),sheet=element('article',undefined,'worksheet-sheet');
 sheet.append(element('p','CURIOVERSE · '+(teacher?'TEACHER GUIDE':'STUDENT WORKSHEET')),element('h1',l.name),element('p','Learning objective: '+p[0]),element('h2','1. Predict'),element('p','What do you think will happen when you change one variable?'),element('h2','2. Experiment'),element('p',p[1]),element('h2','3. Record and explain'),element('p',p[2]));
 if(!teacher)for(let i=0;i<4;i++)sheet.append(element('div',undefined,'answer-line'));
 sheet.append(element('h2','4. Check your understanding'),element('p',q[1]),element('p',q[2].map((a,i)=>String.fromCharCode(65+i)+'. '+a).join('   ')),element('p',extra[0]),element('p',extra[1].map((a,i)=>String.fromCharCode(65+i)+'. '+a).join('   ')));
 if(teacher)sheet.append(element('h2','Teacher notes and answers'),element('p',p[3]),element('p','Question 1: '+q[2][q[3]]+' — '+q[4]),element('p','Question 2: '+extra[1][extra[2]]+' — '+extra[3]));
 else for(let i=0;i<3;i++)sheet.append(element('div',undefined,'answer-line'));
 sheet.append(element('p','Model limitation: '+l.limit,'muted'),element('small','Free educational resource · CurioVerse · MIT License · mane eshnandan.github.io/CurioVerse/'.replace('mane esh','maneesh')));
 $('print-classroom').replaceChildren(sheet);$('print-classroom').hidden=false;document.documentElement.classList.add('printing-classroom');
 try{window.print()}finally{finishClassroomPrint()}
}
function finishClassroomPrint(){$('print-classroom').hidden=true;document.documentElement.classList.remove('printing-classroom')}
$('teacher-lab').replaceChildren(...labs.map(l=>{const o=element('option',l.name);o.value=l.id;return o}));
$('teacher-lab').onchange=renderPlan;$('glossary-search').oninput=renderGlossary;
$('print-worksheet').onclick=()=>printResource(false);$('print-teacher').onclick=()=>printResource(true);
window.addEventListener('afterprint',finishClassroomPrint);
$('skip-main').onclick=e=>{e.preventDefault();$('main').focus();};
window.addEventListener('storage',e=>{
 if(e.storageArea!==storage||![null,L.keys.missions,L.keys.quizzes].includes(e.key))return;
 saved=L.refresh(storage,L.keys.missions,saved,ids);quizzes=L.refresh(storage,L.keys.quizzes,quizzes,ids);
 stars();if(!lab){if(!$('classroom').hidden)renderClassroom();else cards();}
});

applyPrefs();route();
