/* Regenerate the embedded offline-shell manifest after changing assets or version. */
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto');
const root=path.resolve(__dirname,'..'),file=path.join(root,'sw.js'),source=fs.readFileSync(file,'utf8');
const files=source.match(/const FILES=\[(.*?)\];/s)[1].match(/'[^']+'/g).map(x=>x.slice(1,-1));
const hashes=Object.fromEntries(files.map(name=>[name,createHash('sha256').update(fs.readFileSync(path.join(root,name))).digest('hex')]));
const next=source.replace(/const DIGESTS=\{[\s\S]*?\};/,'const DIGESTS='+JSON.stringify(hashes,null,2)+';');
if(!source.includes('const DIGESTS='))throw Error('Missing digest manifest');
if(process.argv.includes('--check')){if(next!==source){console.error('Shell manifest is stale');process.exitCode=1}else console.log('Shell manifest matches every cached asset.')}
else {fs.writeFileSync(file,next);console.log('Updated '+files.length+' SHA-256 digests.')}
