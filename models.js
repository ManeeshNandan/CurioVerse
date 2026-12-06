/* Small, deterministic educational models; no DOM dependencies. */
(function(root){'use strict';const G={Earth:9.81,Moon:1.62,Mars:3.71,Jupiter:24.79};
function fall(height,gravity,time){const duration=Math.sqrt(2*height/gravity);return {duration,distance:Math.min(height,.5*gravity*Math.max(0,time)**2),speed:gravity*Math.min(duration,Math.max(0,time))};}
function orbit(radius,mass){return {speed:Math.sqrt(mass/radius),period:2*Math.PI*Math.sqrt(radius**3/mass)};}
function circuit(voltage,resistance,closed){const current=closed?voltage/resistance:0;return {current,power:current*voltage};}
function rgb(r,g,b){return [r,g,b].map(v=>Math.round(Math.max(0,Math.min(100,v))*255/100));}
function magnet(poleA,poleB,distance){return {attract:poleA!==poleB,strength:1/distance**2};}
function plant(light,water){const score=Math.min(light,water);return {score,condition:score>=65?'Thriving':score>=30?'Growing slowly':'Struggling'};}
const api={G,fall,orbit,circuit,rgb,magnet,plant};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.CurioModels=api;})(globalThis);
