/* Small, deterministic educational models; no DOM dependencies. */
(function(root){'use strict';const G={Earth:9.81,Moon:1.62,Mars:3.71,Jupiter:24.79};
function fall(height,gravity,time){const duration=Math.sqrt(2*height/gravity);return {duration,distance:Math.min(height,.5*gravity*Math.max(0,time)**2),speed:gravity*Math.min(duration,Math.max(0,time))};}
function orbit(radius,mass){return {speed:Math.sqrt(mass/radius),period:2*Math.PI*Math.sqrt(radius**3/mass)};}
function circuit(voltage,resistance,closed){const current=closed?voltage/resistance:0;return {current,power:current*voltage};}
function rgb(r,g,b){return [r,g,b].map(v=>Math.round(Math.max(0,Math.min(100,v))*255/100));}
function magnet(poleA,poleB,distance){return {attract:poleA!==poleB,strength:1/distance**2};}
function plant(light,water){const score=Math.min(light,water);return {score,condition:score>=65?'Thriving':score>=30?'Growing slowly':'Struggling'};}
// Earth science labs: explicitly idealized models, not hazard or weather forecasts.
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
function weather(temp,humidity,cooling){
  const rh=clamp(humidity,1,100),a=17.625,b=243.04;
  const gamma=Math.log(rh/100)+a*temp/(b+temp),dew=b*gamma/(a-gamma),cooled=temp-cooling;
  return {dew,cooled,cloud:cooled<=dew+1e-9};
}
function volcano(gas,viscosity){
  const index=clamp(gas,0,100)*clamp(viscosity,0,100)/100;
  return {index,style:index>=60?'More explosive':index>=25?'Mixed style':'Gentler flow'};
}
function waterCycle(sun,cooling,days){
  let sea=100,cloud=0,land=0,rain=0,evaporated=0;
  for(let i=0;i<clamp(Math.floor(days),0,30);i++){
    const e=sea*clamp(sun,0,100)/100*.2;sea-=e;cloud+=e;evaporated+=e;
    const p=cloud*clamp(cooling,0,100)/100*.5;cloud-=p;land+=p;rain+=p;
    const r=land*.25;land-=r;sea+=r;
  }
  return {sea,cloud,land,rain,evaporated};
}
function earthquake(magnitude,distance){
  return {p:distance/6,s:distance/3.5,gap:distance/3.5-distance/6,energy:10**(1.5*(magnitude-3))};
}
function ocean(depth,clarity){
  const k=.015+(.12-.015)*(1-clamp(clarity,0,100)/100);
  return {light:100*Math.exp(-k*depth),pressure:1+depth/10};
}
// Idealized life science and sound models. Not clinical measurements.
function heart(rate,stroke){return {output:rate*stroke/1000,interval:60/rate};}
function lungs(rate,volume,deadSpace=150){return {minute:rate*volume/1000,alveolar:rate*Math.max(0,volume-deadSpace)/1000};}
function ph(value){const p=clamp(value,0,14);return {concentration:10**(-p),kind:p<7?'Acidic':p>7?'Basic':'Neutral'};}
function sound(frequency,amplitude,medium){const speed={Air:343,Water:1480,Steel:5960}[medium];return {speed,wavelength:speed/frequency,relativeIntensity:(amplitude/100)**2};}
function digestion(progress){const stages=['Mouth','Esophagus','Stomach','Small intestine','Large intestine'];const i=clamp(Math.floor(progress),0,4);return {stage:stages[i],index:i};}
function butterfly(progress){const stages=['Egg','Caterpillar','Chrysalis','Adult butterfly'];const i=clamp(Math.floor(progress),0,3);return {stage:stages[i],index:i};}
// Idealized mechanics; units are SI unless explicitly noted.
function rocket(mass,thrust,fuel){
 const total=mass+fuel,weight=total*G.Earth;
 return {total,weight,ratio:thrust/weight,acceleration:(thrust-weight)/total,lifts:thrust>weight};
}
function projectile(speed,angle,gravity=G.Earth){
 const theta=angle*Math.PI/180,vx=speed*Math.cos(theta),vy=speed*Math.sin(theta),time=2*vy/gravity;
 return {vx,vy,time,range:vx*time,height:vy**2/(2*gravity)};
}
function gears(driver,driven,rpm){return {ratio:driver/driven,output:rpm*driver/driven,torqueRatio:driven/driver};}
function pendulum(length,gravity=G.Earth){return {period:2*Math.PI*Math.sqrt(length/gravity)};}
function bridge(span,load,position){
 const x=span*position/100,left=load*(span-x)/span,right=load*x/span;
 return {left,right,moment:left*x};
}
function balance(leftMass,leftDistance,rightMass,rightDistance){
 const left=leftMass*leftDistance,right=rightMass*rightDistance,difference=left-right;
 return {left,right,difference,balanced:Math.abs(difference)<1e-9};
}
function collision(m1,m2,u1,u2,e){
 const v1=(m1*u1+m2*u2-m2*e*(u1-u2))/(m1+m2),v2=(m1*u1+m2*u2+m1*e*(u1-u2))/(m1+m2);
 const before=.5*(m1*u1*u1+m2*u2*u2),after=.5*(m1*v1*v1+m2*v2*v2);
 return {v1,v2,before,after,momentum:m1*u1+m2*u2,finalMomentum:m1*v1+m2*v2};
}
const api={G,fall,orbit,circuit,rgb,magnet,plant,weather,volcano,waterCycle,earthquake,ocean,heart,lungs,ph,sound,digestion,butterfly,rocket,projectile,gears,pendulum,bridge,balance,collision};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.CurioModels=api;})(globalThis);
