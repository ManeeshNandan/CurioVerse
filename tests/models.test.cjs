const {test}=require('node:test');const assert=require('node:assert/strict');const m=require('../models.js');
test('fall time and distance are physically consistent',()=>{const earth=m.fall(5,m.G.Earth,0),moon=m.fall(5,m.G.Moon,0);assert.ok(moon.duration>earth.duration);assert.equal(m.fall(5,9.81,100).distance,5);assert.equal(m.fall(5,9.81,-1).distance,0);assert.ok(Math.abs(earth.duration-Math.sqrt(10/9.81))<1e-9)});
test('Kepler circular orbit relationships',()=>{assert.ok(m.orbit(1,1).speed>m.orbit(4,1).speed);assert.ok(m.orbit(1,2).period<m.orbit(1,1).period);assert.equal(m.orbit(1,1).period,2*Math.PI)});
test('Ohm law and open switch',()=>{assert.deepEqual(m.circuit(6,10,true),{current:.6,power:3.5999999999999996});assert.deepEqual(m.circuit(6,10,false),{current:0,power:0})});
test('RGB mixing and clipping',()=>{assert.deepEqual(m.rgb(100,100,0),[255,255,0]);assert.deepEqual(m.rgb(-1,50,101),[0,128,255])});
test('magnetic direction and qualitative distance proxy',()=>{assert.equal(m.magnet('N','S',1).attract,true);assert.equal(m.magnet('N','N',1).attract,false);assert.ok(m.magnet('N','S',1).strength>m.magnet('N','S',3).strength)});
test('plant needs both resources',()=>{assert.equal(m.plant(100,0).score,0);assert.equal(m.plant(65,65).condition,'Thriving');assert.equal(m.plant(50,90).condition,'Growing slowly')});
