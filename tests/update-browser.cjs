/* Exercise a real service-worker upgrade: reject partial deployment, then activate a coherent successor. */
const engines=require('playwright'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto');
const engine=process.argv[2]||'chromium',root=path.resolve(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),worker=fs.readFileSync(path.join(root,'sw.js'),'utf8');
const version=worker.match(/VERSION='([^']+)'/)[1],nextVersion=version+'-update-test',nextHtml=html.replaceAll(version,nextVersion),nextHash=createHash('sha256').update(nextHtml).digest('hex');
const nextWorker=worker.replace("VERSION='"+version+"'","VERSION='"+nextVersion+"'").replace(/("index\.html": ")[a-f0-9]{64}(")/,(_,a,b)=>a+nextHash+b);
let phase='baseline';const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webmanifest':'application/manifest+json','.svg':'image/svg+xml','.png':'image/png'};
const server=http.createServer((req,res)=>{
 const name=new URL(req.url,'http://localhost').pathname.split('/').pop()||'index.html';
 if(!/^[a-z0-9_.-]+$/i.test(name)||!types[path.extname(name)]||!fs.existsSync(path.join(root,name))){res.writeHead(404).end();return}
 res.writeHead(200,{'Content-Type':types[path.extname(name)],'Cache-Control':'no-store'});
 if(name==='sw.js')return res.end(phase==='baseline'?worker:phase==='partial'?nextWorker+'\n// partial test attempt\n':nextWorker);
 if(name==='index.html')return res.end(phase==='complete'?nextHtml:html);
 res.end(fs.readFileSync(path.join(root,name)));
});
(async()=>{let browser;try{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port+'/CurioVerse/';
 browser=await engines[engine].launch({headless:true});const ctx=await browser.newContext(),page=await ctx.newPage(),other=await ctx.newPage();
 await page.goto(url+'#light');await page.waitForFunction(()=>document.querySelector('#offline-status').textContent.includes('Offline ready'));
 await page.locator('#control-green').evaluate(el=>{el.value=100;el.dispatchEvent(new Event('input',{bubbles:true}))});await page.locator('#check').click();assert.match(await page.locator('#feedback').innerText(),/unlocked/);
 await other.goto(url);await other.waitForFunction(()=>document.querySelector('#offline-status').textContent.includes('Offline ready'));assert.match(await other.locator('#stars').innerText(),/1 \/ 24/);
 phase='partial';
 const rejected=await page.evaluate(async()=>{const reg=await navigator.serviceWorker.ready;return new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Partial update did not terminate')),20000);reg.addEventListener('updatefound',()=>{const worker=reg.installing;if(worker)worker.addEventListener('statechange',()=>{if(worker.state==='redundant'||worker.state==='installed'){clearTimeout(timer);resolve(worker.state)}})},{once:true});reg.update().catch(e=>{clearTimeout(timer);reject(e)})})});
 assert.equal(rejected,'redundant');assert.equal(await page.locator('meta[name=curioverse-version]').getAttribute('content'),version);assert.equal(await page.locator('#update-app').isVisible(),false);
 phase='complete';
 await page.evaluate(async()=>{const reg=await navigator.serviceWorker.ready;await reg.update()});
 await page.locator('#update-app').waitFor({state:'visible',timeout:30000});
 assert.equal(await page.locator('meta[name=curioverse-version]').getAttribute('content'),version);
 await page.locator('#update-app').click();
 for(const tab of [page,other]){
  await tab.waitForFunction(v=>document.querySelector('meta[name=curioverse-version]')?.content===v,nextVersion,{timeout:30000});
  await tab.waitForFunction(()=>document.querySelector('#offline-status').textContent.includes('Offline ready'));
  assert.match(await tab.locator('#stars').innerText(),/1 \/ 24/);
  assert.deepEqual(await tab.evaluate(()=>JSON.parse(localStorage.getItem('curioverse-stars-v1'))),['light']);
 }
 console.log('Update qualification passed: '+engine+' rejected partial deployment, activated coherent successor, preserved progress across tabs.');
 }finally{if(browser)await browser.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1});
