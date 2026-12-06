/* Earth and environmental science experiments. All inputs are constrained UI values. */
(function(root){'use strict';
root.CurioEarth=(M,slider,choice)=>{
const labs=[
{id:'volcano',icon:'🌋',name:'Volcano Lab',color:'#ffdecf',desc:'Explore how gas and sticky magma influence eruption style.',initial:{gas:25,viscosity:30},fields:[slider('gas','Trapped gas',0,100,5,'%'),slider('viscosity','Magma stickiness',0,100,5,'%')],mission:'Set gas and stickiness high enough for the more explosive model style.',win:s=>M.volcano(s.gas,s.viscosity).index>=60,explanation:'Gas can expand as magma rises. Sticky magma can trap gas, which may contribute to explosive eruptions. Runny magma often flows more easily.',limit:'A qualitative teaching index, not a real eruption prediction. Actual volcanoes depend on many factors.'},
{id:'weather',icon:'🌦️',name:'Weather Lab',color:'#d9efff',desc:'Cool moist air and discover when a cloud can form.',initial:{temp:25,humidity:50,cooling:0},fields:[slider('temp','Starting air temperature',5,35,1,' °C'),slider('humidity','Relative humidity',10,100,5,'%'),slider('cooling','Cooling',0,25,1,' °C')],mission:'Cool the air until it reaches its dew point and a cloud can form.',win:s=>M.weather(s.temp,s.humidity,s.cooling).cloud,explanation:'Cool air can hold less water vapor than warm air. At the dew point, water vapor can condense into tiny droplets if suitable particles are present.',limit:'Approximate dew point at fixed vapor content until saturation. Cloud symbol represents possible condensation, not a rain forecast.'},
{id:'water',icon:'💧',name:'Water Cycle Lab',color:'#d7f3fa',desc:'Follow water from the ocean to clouds, land and back.',initial:{sun:30,cooling:30,days:1},fields:[slider('sun','Sunshine',0,100,5,'%'),slider('cooling','Cloud cooling',0,100,5,'%'),slider('days','Model days',0,10,1,' days')],mission:'Move at least 20 water units from clouds to land as total rainfall.',win:s=>M.waterCycle(s.sun,s.cooling,s.days).rain>=20,explanation:'Sunlight drives evaporation, water vapor cools and condenses, rain falls, and some water returns to the ocean. The same water cycles again and again.',limit:'A closed 100-unit water budget with invented daily rates, not a quantitative hydrology or rainfall model.'},
{id:'quake',icon:'🌍',name:'Earthquake Lab',color:'#e8dfcd',desc:'Compare how fast two kinds of earthquake waves arrive.',initial:{magnitude:4,distance:60},fields:[slider('magnitude','Magnitude',3,7,.5),slider('distance','Station distance',30,300,10,' km')],mission:'Move the station until S waves arrive at least 20 seconds after P waves.',win:s=>M.earthquake(s.magnitude,s.distance).gap>=20,explanation:'Earthquakes release energy as seismic waves. P waves generally travel faster than S waves, so they arrive first. A larger time gap can indicate a farther source.',limit:'Constant wave speeds in a uniform material; approximate magnitude-energy relationship. This is not a hazard or shaking forecast.'},
{id:'ocean',icon:'🌊',name:'Ocean Lab',color:'#d8eafa',desc:'Dive deeper and compare water pressure and available light.',initial:{depth:20,clarity:80},fields:[slider('depth','Dive depth',0,200,5,' m'),slider('clarity','Water clarity',0,100,5,'%')],mission:'Find a depth with at least 11 atmospheres of pressure and less than 5% surface light.',win:s=>{const o=M.ocean(s.depth,s.clarity);return o.pressure>=11&&o.light<5},explanation:'Water absorbs and scatters sunlight. Light usually fades with depth, while pressure increases because more water is above you.',limit:'Idealized light attenuation and approximately one extra atmosphere per 10 metres. Virtual dive only, not diving guidance.'}
];
const fmt=(n,d=1)=>n.toFixed(d);
function draw(id,s,scene,read,txt){
switch(id){
case 'volcano':{
 const v=M.volcano(s.gas,s.viscosity),plume=v.index>=60?14:Math.round(v.index/7),flow=70+s.gas*.65;
 const ash=Array.from({length:plume},(_,i)=>'<circle cx="'+(260+((i*47)%170)-85)+'" cy="'+(30+(i*29)%95)+'" r="'+(7+i%5)+'" fill="#697187" opacity=".6"/>').join('');
 scene('<rect y="288" width="520" height="52" fill="#647c58"/><path d="M48 288L219 112H301L472 288Z" fill="#92705b"/><path d="M219 112L260 145L301 112L285 200L322 288H198L235 200Z" fill="#e88a52"/><ellipse cx="260" cy="288" rx="66" ry="32" fill="#f6b14e"/><path d="M260 129Q308 158 345 211T'+(345+flow)+' 286" stroke="#ff913b" stroke-width="12" fill="none" stroke-linecap="round"/>'+ash+txt(260,320,v.style,'#fff',19),'#f8e7de','Volcano cross section with magma, lava and gas plume');
 read('Eruption style: '+v.style+' · Teaching index: '+fmt(v.index,0)+'/100');break;
}
case 'weather':{
 const w=M.weather(s.temp,s.humidity,s.cooling),cloud=w.cloud?'<g fill="#fff" stroke="#a8bad5" stroke-width="2"><circle cx="210" cy="112" r="38"/><circle cx="264" cy="92" r="50"/><circle cx="315" cy="120" r="32"/><rect x="185" y="115" width="160" height="35" rx="17"/></g>':'<circle cx="260" cy="100" r="43" fill="#ffd66b"/>';
 const dots=Array.from({length:Math.round(s.humidity/5)},(_,i)=>'<circle cx="'+(80+(i*71)%360)+'" cy="'+(174+(i*29)%73)+'" r="3" fill="#2e80be" opacity=".6"/>').join('');
 scene(cloud+dots+txt(260,165,w.cloud?'Condensation possible':'Water vapor in air','#214465',18)+txt(140,282,'Air '+fmt(w.cooled)+' °C','#214465',18)+txt(375,282,'Dew point '+fmt(w.dew)+' °C','#214465',18)+txt(260,317,w.cloud?'Air reached saturation':'Cool the air further','#214465',14),'#d8efff','Air temperature and dew point with possible cloud formation');
 read('Cooled air: '+fmt(w.cooled)+' °C · Dew point: '+fmt(w.dew)+' °C · '+(w.cloud?'Saturated':'Not saturated'));break;
}
case 'water':{
 const w=M.waterCycle(s.sun,s.cooling,s.days),bars=[['Ocean',w.sea,'#197db6'],['Air / cloud',w.cloud,'#8290cd'],['Land',w.land,'#3e9c70']];
 const graph=bars.map((a,i)=>{const x=65+i*152,h=a[1]*1.52;return '<rect x="'+x+'" y="80" width="86" height="152" rx="8" fill="#e0e9ed"/><rect x="'+x+'" y="'+(232-h)+'" width="86" height="'+h+'" rx="5" fill="'+a[2]+'"/>'+txt(x+43,65,fmt(a[1],1),'#214465',18)+txt(x+43,255,a[0],'#214465',15)}).join('');
 scene(txt(260,30,'Where is the water? (100 units)','#214465',19)+graph+txt(260,295,'Ocean → Air → Land → Ocean','#214465',17)+txt(260,320,'Total rain: '+fmt(w.rain)+' units','#214465',15),'#edf8fb','Water cycle budget showing ocean, air and land stores');
 read('Day '+s.days+' · Total rainfall: '+fmt(w.rain)+' units · Water conserved: '+fmt(w.sea+w.cloud+w.land,0)+' units');break;
}
case 'quake':{
 const q=M.earthquake(s.magnitude,s.distance),scale=300/Math.max(1,q.s),pX=110+q.p*scale,sX=110+q.s*scale;
 scene('<path d="M40 78H480" stroke="#78936d" stroke-width="8"/><path d="M80 78L130 147L100 198L160 240" stroke="#896850" stroke-width="6" fill="none"/><circle cx="130" cy="147" r="13" fill="#e99c45"/>'+txt(130,120,'Source','#3b4a52',15)+'<path d="M110 220H430M110 264H430" stroke="#bbc6cd" stroke-width="6" stroke-linecap="round"/><path d="M110 220H'+pX+'" stroke="#2a80b4" stroke-width="7"/><path d="M110 264H'+sX+'" stroke="#bb734b" stroke-width="7"/>'+txt(70,225,'P wave','#214465',14)+txt(70,269,'S wave','#214465',14)+txt(pX,207,fmt(q.p)+'s','#214465',13)+txt(sX,251,fmt(q.s)+'s','#214465',13)+txt(260,313,'P arrives before S','#214465',18),'#f1e9df','Seismic wave travel time comparison');
 read('P: '+fmt(q.p)+' s · S: '+fmt(q.s)+' s · Gap: '+fmt(q.gap)+' s · Energy: '+fmt(q.energy,1)+'× M3');break;
}
case 'ocean':{
 const o=M.ocean(s.depth,s.clarity),y=48+s.depth*1.25;
 scene('<defs><linearGradient id="oceanGradient" x2="0" y2="1"><stop stop-color="#56c4ed"/><stop offset="1" stop-color="#102951"/></linearGradient></defs><rect width="520" height="340" rx="16" fill="url(#oceanGradient)"/><path d="M0 48Q40 34 80 48T160 48T240 48T320 48T400 48T480 48T560 48" stroke="#fff" stroke-width="3" fill="none"/>'+[0,50,100,150,200].map(d=>txt(55,53+d*1.25,d+' m','#fff',12)).join('')+'<ellipse cx="270" cy="'+y+'" rx="45" ry="20" fill="#ffd56a"/><circle cx="275" cy="'+y+'" r="10" fill="#1e567d"/><path d="M225 '+y+'l-15 -12v24z" fill="#ffd56a"/><path d="M270 '+(y-20)+'v-12h16" stroke="#ffd56a" stroke-width="5" fill="none"/>'+txt(400,100,'Light '+fmt(o.light)+'%')+txt(400,128,'Pressure '+fmt(o.pressure)+' atm')+txt(260,326,'Depth '+s.depth+' m'),'#e2f0ff','Virtual submarine and ocean depth scale');
 read('Light remaining: '+fmt(o.light,2)+'% · Absolute pressure: '+fmt(o.pressure)+' atm');break;
}
default:throw Error('Unknown Earth lab');
}
}
return {labs,draw};
};
})(globalThis);
