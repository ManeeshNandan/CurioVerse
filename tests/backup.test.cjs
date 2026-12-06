const {test}=require('node:test'),assert=require('node:assert/strict'),B=require('../backup.js');
const ids=['gravity','orbit'],prefs={language:'ml',dark:true,reading:false};
const make=()=>B.encode(new Set(['gravity']),new Set(['orbit']),prefs);
test('backup round trip preserves anonymous progress and preferences',()=>{const x=B.decode(make(),ids);assert.deepEqual([...x.missions],['gravity']);assert.deepEqual([...x.quizzes],['orbit']);assert.deepEqual(x.preferences,prefs)});
test('merge never removes existing discoveries',()=>assert.deepEqual([...B.merge(new Set(['gravity']),new Set(['orbit','gravity']))],ids));
test('reject malformed, oversize and unsupported backups',()=>{for(const raw of ['{','null','[]','x'.repeat(B.maxBytes+1),make().replace('"version": 1','"version": 2')])assert.throws(()=>B.decode(raw,ids))});
test('reject unknown lab IDs and non-string progress',()=>{for(const v of ['unknown',7,'__proto__']){const x=JSON.parse(make());x.missions=[v];assert.throws(()=>B.decode(JSON.stringify(x),ids))}});
test('reject invalid settings without applying them',()=>{for(const p of [null,{language:'xx',dark:true,reading:false},{language:'en',dark:'true',reading:false}]){const x=JSON.parse(make());x.preferences=p;assert.throws(()=>B.decode(JSON.stringify(x),ids))}});
test('import strips extra fields and deduplicates valid IDs',()=>{const x=JSON.parse(make());x.missions=['gravity','gravity'];x.preferences.extra='ignored';x.extra='ignored';const y=B.decode(JSON.stringify(x),ids);assert.equal(y.missions.size,1);assert.equal(y.preferences.extra,undefined);assert.equal(y.extra,undefined)});
