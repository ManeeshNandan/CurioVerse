const {test}=require('node:test');const assert=require('node:assert/strict');const m=require('../models.js');
test('fall time and distance are physically consistent',()=>{const earth=m.fall(5,m.G.Earth,0),moon=m.fall(5,m.G.Moon,0);assert.ok(moon.duration>earth.duration);assert.equal(m.fall(5,9.81,100).distance,5);assert.equal(m.fall(5,9.81,-1).distance,0);assert.ok(Math.abs(earth.duration-Math.sqrt(10/9.81))<1e-9)});
test('Kepler circular orbit relationships',()=>{assert.ok(m.orbit(1,1).speed>m.orbit(4,1).speed);assert.ok(m.orbit(1,2).period<m.orbit(1,1).period);assert.equal(m.orbit(1,1).period,2*Math.PI)});
test('Ohm law and open switch',()=>{assert.deepEqual(m.circuit(6,10,true),{current:.6,power:3.5999999999999996});assert.deepEqual(m.circuit(6,10,false),{current:0,power:0})});
test('RGB mixing and clipping',()=>{assert.deepEqual(m.rgb(100,100,0),[255,255,0]);assert.deepEqual(m.rgb(-1,50,101),[0,128,255])});
test('magnetic direction and qualitative distance proxy',()=>{assert.equal(m.magnet('N','S',1).attract,true);assert.equal(m.magnet('N','N',1).attract,false);assert.ok(m.magnet('N','S',1).strength>m.magnet('N','S',3).strength)});
test('plant needs both resources',()=>{assert.equal(m.plant(100,0).score,0);assert.equal(m.plant(65,65).condition,'Thriving');assert.equal(m.plant(50,90).condition,'Growing slowly')});

test('weather reaches dew point when cooled; saturated air needs no cooling',()=>{assert.equal(m.weather(25,50,0).cloud,false);assert.equal(m.weather(25,50,15).cloud,true);assert.equal(m.weather(20,100,0).cloud,true);assert.ok(Math.abs(m.weather(20,50,0).dew-9.26)<.1)});
test('volcano teaching index increases with gas and viscosity',()=>{assert.equal(m.volcano(100,100).style,'More explosive');assert.equal(m.volcano(0,100).index,0);assert.ok(m.volcano(80,80).index>m.volcano(80,20).index)});
test('water cycle conserves water for all allowed days and resource settings',()=>{for(let a=0;a<=100;a+=10)for(let b=0;b<=100;b+=10)for(let d=0;d<=10;d++){const w=m.waterCycle(a,b,d);assert.ok(Math.abs(w.sea+w.cloud+w.land-100)<1e-9);assert.ok(w.sea>=0&&w.cloud>=0&&w.land>=0&&w.rain>=0)}assert.equal(m.waterCycle(0,100,10).rain,0);assert.equal(m.waterCycle(100,0,10).rain,0);assert.ok(m.waterCycle(100,100,10).rain>=20)});
test('P waves arrive first and energy increases with magnitude',()=>{assert.equal(m.earthquake(3,60).p,10);assert.ok(m.earthquake(4,300).gap>=20);assert.ok(m.earthquake(5,60).energy>m.earthquake(4,60).energy);assert.ok(m.earthquake(4,60).s>m.earthquake(4,60).p)});
test('ocean pressure increases and light decreases with depth and turbidity',()=>{assert.deepEqual(m.ocean(0,100),{light:100,pressure:1});assert.equal(m.ocean(100,0).pressure,11);assert.ok(m.ocean(100,0).light<5);assert.ok(m.ocean(100,100).light>m.ocean(100,0).light)});

test('cardiac output is rate times stroke volume',()=>{assert.equal(m.heart(100,60).output,6);assert.equal(m.heart(60,50).interval,1);assert.ok(m.heart(120,50).output>m.heart(60,50).output)});
test('minute and alveolar ventilation are distinct',()=>{assert.deepEqual(m.lungs(20,450),{minute:9,alveolar:6});assert.equal(m.lungs(10,100).alveolar,0)});
test('pH classification and logarithmic activity',()=>{assert.equal(m.ph(7).kind,'Neutral');assert.equal(m.ph(2).kind,'Acidic');assert.equal(m.ph(12).kind,'Basic');assert.ok(Math.abs(m.ph(2).concentration/m.ph(3).concentration-10)<1e-9)});
test('sound wavelength and relative intensity',()=>{assert.equal(m.sound(740,50,'Water').wavelength,2);assert.equal(m.sound(500,50,'Air').relativeIntensity,.25);assert.ok(m.sound(1000,50,'Water').wavelength<2);assert.equal(m.sound(500,0,'Air').relativeIntensity,0)});
test('digestive organ sequence',()=>{assert.equal(m.digestion(0).stage,'Mouth');assert.equal(m.digestion(3).stage,'Small intestine');assert.equal(m.digestion(4).stage,'Large intestine')});
test('butterfly life cycle sequence',()=>{assert.deepEqual([0,1,2,3].map(i=>m.butterfly(i).stage),['Egg','Caterpillar','Chrysalis','Adult butterfly'])});
