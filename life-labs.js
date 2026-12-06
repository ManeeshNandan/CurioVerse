/* Six interactive life science, chemistry and sound experiments. */
(function(root){'use strict';
root.CurioLife=(M,slider,choice)=>{
const labs=[
{id:'heart',icon:'🫀',name:'Heart Lab',color:'#ffe0e5',desc:'Explore how a pump moves blood around the body.',initial:{rate:70,stroke:60},fields:[slider('rate','Model heart rate',40,160,5,' beats/min'),slider('stroke','Blood per beat',30,100,5,' mL')],mission:'Make the model pump at least 6 litres each minute.',win:s=>M.heart(s.rate,s.stroke).output>=6,explanation:'The heart pumps blood through the lungs and the rest of the body. Cardiac output is the number of beats per minute multiplied by blood moved per beat.',limit:'Independent fictional model inputs, not a healthy range or a personal medical assessment.'},
{id:'lungs',icon:'🫁',name:'Breathing Lab',color:'#dbf0ff',desc:'See how breath size and frequency change air movement.',initial:{rate:12,volume:350},fields:[slider('rate','Model breaths per minute',8,30,1),slider('volume','Air per breath',200,800,50,' mL')],mission:'Move at least 6 litres of air per minute into the model gas-exchange regions.',win:s=>M.lungs(s.rate,s.volume).alveolar>=6,explanation:'Air enters the lungs through airways. Oxygen and carbon dioxide can exchange in tiny air sacs called alveoli. Some inhaled air stays in conducting airways.',limit:'A teaching calculation with fixed 150 mL dead space; not a breathing exercise, target or medical assessment.'},
{id:'chemistry',icon:'🧪',name:'Chemistry Lab',color:'#e4f4cf',desc:'Use a virtual pH indicator to explore acids and bases.',initial:{value:3},fields:[slider('value','Virtual solution pH',0,14,1)],mission:'Find the neutral point on the pH scale.',win:s=>s.value===7,explanation:'The pH scale describes how acidic or basic a solution is. Each pH step corresponds to a tenfold change in hydrogen ion activity. Pure water is approximately neutral at room temperature.',limit:'Idealized pH scale with illustrative indicator colors, not a real chemical test. Virtual only; do not mix household chemicals.'},
{id:'sound',icon:'🎵',name:'Sound Wave Lab',color:'#e9ddff',desc:'Change pitch, amplitude and the material carrying a wave.',initial:{frequency:250,amplitude:50,medium:'Air'},fields:[slider('frequency','Frequency',100,1000,50,' Hz'),slider('amplitude','Wave amplitude',0,100,5,'%'),choice('medium','Travel through',['Air','Water','Steel'])],mission:'Make a wave in water with wavelength shorter than 2 metres.',win:s=>s.medium==='Water'&&M.sound(s.frequency,s.amplitude,s.medium).wavelength<2&&s.amplitude>0,explanation:'Frequency is the number of vibrations per second. A higher frequency gives a higher pitch. Wavelength equals wave speed divided by frequency. A larger amplitude carries more energy.',limit:'Illustrative wave with representative speeds. No audio plays; the graph is not a hearing or loudness measurement.'},
{id:'digestion',icon:'🍎',name:'Digestion Lab',color:'#ffebc9',desc:'Follow food through the digestive system one stop at a time.',initial:{progress:0},fields:[slider('progress','Journey stop',0,4,1)],mission:'Find the small intestine, where most nutrients are absorbed.',win:s=>M.digestion(s.progress).index===3,explanation:'Digestion breaks food down. Food moves from the mouth to the esophagus, stomach, small intestine and large intestine. Most nutrient absorption occurs in the small intestine; water is absorbed in both intestines.',limit:'A simplified sequence of organs, not a timing model or medical advice. Other organs help with digestion.'},
{id:'butterfly',icon:'🦋',name:'Butterfly Lab',color:'#d9f4dc',desc:'Explore the four stages of complete metamorphosis.',initial:{progress:0},fields:[slider('progress','Life cycle stage',0,3,1)],mission:'Find the chrysalis, where the caterpillar transforms.',win:s=>M.butterfly(s.progress).index===2,explanation:'A butterfly begins as an egg, hatches into a caterpillar, forms a chrysalis, and emerges as an adult butterfly. Adults can lay eggs and begin the cycle again.',limit:'Stages are ordered, not equally timed. Real development varies by species and environment.'}
];
const fmt=(v,d=1)=>v.toFixed(d);
function draw(id,s,scene,read,txt){
const ink='#253b55';
switch(id){
case 'heart':{
 const h=M.heart(s.rate,s.stroke),size=0.8+s.stroke/250;
 scene('<path d="M226 95V43H150V91M294 95V43H370V91" stroke="#557cb5" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M205 230V282H90V150H165M315 230V282H430V150H355" stroke="#d65b68" stroke-width="12" fill="none" stroke-linecap="round"/><g transform="translate(260 160) scale('+size+')"><path d="M0 90C-22 67-105 8-92-48C-79-94-24-93 0-52C24-93 79-94 92-48C105 8 22 67 0 90Z" fill="#e86b83" stroke="#99384d" stroke-width="4"/><path d="M0 -48V57" stroke="#ffb9c2" stroke-width="5"/><path d="M-67 0H-36L-20 -25L0 28L18 -15L33 0H67" fill="none" stroke="#fff" stroke-width="4"/></g>'+txt(260,24,'Lungs',ink,15)+txt(260,320,'Body circulation',ink,16)+txt(260,160,fmt(h.output)+' L/min','#fff',17),'#fff0f2','Simplified heart pump and circulation');
 read('Model output: '+fmt(h.output,2)+' L/min · Time per beat: '+fmt(h.interval,2)+' s');break;}
case 'lungs':{
 const l=M.lungs(s.rate,s.volume),w=58+s.volume/25;
 scene('<path d="M260 36V118M260 118L195 155M260 118L325 155" stroke="#789bb4" stroke-width="17" fill="none" stroke-linecap="round"/><ellipse cx="173" cy="200" rx="'+w+'" ry="91" fill="#f2a3ad" stroke="#c76d82" stroke-width="3"/><ellipse cx="347" cy="200" rx="'+w+'" ry="91" fill="#f2a3ad" stroke="#c76d82" stroke-width="3"/><path d="M260 118L173 200M260 118L347 200" stroke="#b76d83" stroke-width="8" stroke-linecap="round"/>'+[173,347].map(x=>'<g fill="#ffd9df" stroke="#b76d83">'+[[-20,0],[20,0],[0,22]].map(p=>'<circle cx="'+(x+p[0])+'" cy="'+(200+p[1])+'" r="13"/>').join('')+'</g>').join('')+txt(260,25,'Airways',ink,16)+txt(260,319,'Air sacs exchange gases',ink,17),'#eaf5fc','Two lungs with branching airways and illustrative air sacs');
 read('Total air: '+fmt(l.minute,2)+' L/min · Gas-exchange ventilation: '+fmt(l.alveolar,2)+' L/min');break;}
case 'chemistry':{
 const p=M.ph(s.value),colors=['#b83653','#d54f51','#ed764b','#f39942','#edbd48','#cdd24d','#90bf55','#43a66a','#39a5a2','#388ec8','#506fc0','#6958b3','#8751aa','#a14fa0','#793d87'];
 scene(colors.map((c,i)=>'<rect x="'+(35+i*30)+'" y="250" width="28" height="28" rx="4" fill="'+c+'"/>'+txt(49+i*30,296,i,ink,12)).join('')+'<path d="M'+(49+s.value*30)+' 239l-8 -12h16z" fill="#253b55"/><path d="M180 48H340L324 201Q322 215 307 215H213Q198 215 196 201Z" fill="#fff" stroke="#8495aa" stroke-width="4"/><path d="M187 105H333L321 199Q320 207 306 207H214Q201 207 200 199Z" fill="'+colors[s.value]+'"/>'+txt(260,155,'pH '+s.value,'#fff',24)+txt(260,320,p.kind,ink,19),'#f4f7ef','Virtual indicator beaker and labeled pH scale');
 read(p.kind+' · pH '+s.value+' · Hydrogen ion activity (ideal): '+p.concentration.toExponential(1));break;}
case 'sound':{
 const a=M.sound(s.frequency,s.amplitude,s.medium),cycles=1+s.frequency/200,amp=s.amplitude*.8;
 let path='';for(let x=0;x<=440;x+=2){const y=160-amp*Math.sin(x/440*cycles*2*Math.PI);path+=(x?'L':'M')+(x+40)+' '+y+' ';}
 scene('<path d="M40 65V255H480M40 160H480" stroke="#b1b5d4" stroke-width="2" fill="none"/><path d="'+path+'" stroke="#6853d4" stroke-width="4" fill="none"/>'+txt(260,32,'Wave in '+s.medium,ink,20)+txt(260,280,'Illustrative waveform',ink,15)+txt(260,315,'Frequency '+s.frequency+' Hz',ink,17),'#f1edff','Sine waveform with adjustable frequency and amplitude');
 read('Speed: '+a.speed+' m/s · Wavelength: '+fmt(a.wavelength,2)+' m · Relative intensity: '+fmt(a.relativeIntensity*100,0)+'%');break;}
case 'digestion':{
 const d=M.digestion(s.progress),names=['Mouth','Esophagus','Stomach','Small intestine','Large intestine'],icons=['👄','↓','🟠','〰','🔄'];
 const rows=names.map((n,i)=>{const y=22+i*61;return '<rect x="64" y="'+y+'" width="392" height="49" rx="12" fill="'+(d.index===i?'#ffd56a':'#fff')+'" stroke="'+(d.index===i?'#9b6c13':'#dfd2bc')+'" stroke-width="2"/>'+txt(95,y+32,icons[i],ink,23)+txt(140,y+31,n,ink,17,'start')+txt(430,y+31,i===d.index?'●':'○',ink,18);}).join('');
 scene(rows,'#fff3df','Ordered digestive organs, current stop '+d.stage);
 read('Stop '+(d.index+1)+' of 5 · '+d.stage);break;}
case 'butterfly':{
 const b=M.butterfly(s.progress),icons=['🥚','🐛','◆','🦋'],names=['Egg','Caterpillar','Chrysalis','Adult butterfly'],coords=[[130,82],[390,82],[390,250],[130,250]];
 const tiles=coords.map((p,i)=>'<rect x="'+(p[0]-101)+'" y="'+(p[1]-56)+'" width="202" height="112" rx="18" fill="'+(i===b.index?'#ffe08a':'#fff')+'" stroke="'+(i===b.index?'#ab7c20':'#bdd8ca')+'" stroke-width="2"/>'+txt(p[0],p[1]+6,icons[i],ink,42)+txt(p[0],p[1]+37,names[i],ink,16)).join('');
 scene(tiles+txt(260,87,'→',ink,30)+txt(390,174,'↓',ink,30)+txt(260,255,'←',ink,30)+txt(130,174,'↑',ink,30),'#eaf7e9','Four butterfly life cycle stages, current stage '+b.stage);
 read('Stage '+(b.index+1)+' of 4 · '+b.stage);break;}
default:throw Error('Unknown life science lab');
}
}
return {labs,draw};
};
})(globalThis);
