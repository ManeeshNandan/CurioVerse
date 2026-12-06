const engines=require('playwright'),engine=process.argv[2]||'chromium',assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json','.svg':'image/svg+xml','.png':'image/png'};
let originUnavailable=false,servedWhileUnavailable=0;
const server=http.createServer((req,res)=>{if(originUnavailable){res.writeHead(503,{'Cache-Control':'no-store'}).end('Test origin unavailable');return}const pathname=new URL(req.url,'http://localhost').pathname;if(!pathname.startsWith('/CurioVerse/')){res.writeHead(404).end();return}const name=pathname.slice('/CurioVerse/'.length)||'index.html';if(!/^[a-zA-Z0-9_.-]+$/.test(name)||!types[path.extname(name)]){res.writeHead(404).end();return}const file=path.join(root,name);if(!fs.existsSync(file)){res.writeHead(404).end();return}if(originUnavailable)servedWhileUnavailable++;res.writeHead(200,{'Content-Type':types[path.extname(name)],'Cache-Control':'no-store'});fs.createReadStream(file).pipe(res)});
(async()=>{let browser;try{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const url='http://127.0.0.1:'+server.address().port+'/CurioVerse/';
 assert.ok(['chromium','firefox','webkit'].includes(engine));browser=await engines[engine].launch({headless:true});const context=await browser.newContext({viewport:{width:390,height:844},acceptDownloads:true});const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(url);await page.waitForFunction(()=>document.querySelectorAll('.lab-card').length===24);
 const ids=await page.locator('.lab-card').evaluateAll(nodes=>nodes.map(n=>n.dataset.lab));
 // Independent full-completion context, using the real DOM controls rather than direct application state.
 const mastery=await browser.newContext({viewport:{width:390,height:844}}),learner=await mastery.newPage(),masteryErrors=[];
 learner.on('pageerror',e=>masteryErrors.push(e.message));
 const wins={"gravity":{"world":"Moon","height":5},"orbit":{"radius":1,"mass":2},"circuit":{"voltage":6,"resistance":10,"closed":"Closed"},"light":{"green":100},"magnet":{"poleB":"S","distance":1},"nature":{"light":65,"water":65},"volcano":{"gas":100,"viscosity":100},"weather":{"cooling":25},"water":{"sun":100,"cooling":100,"days":10},"quake":{"distance":300},"ocean":{"depth":100,"clarity":0},"heart":{"rate":100,"stroke":60},"lungs":{"rate":20,"volume":450},"chemistry":{"value":7},"sound":{"frequency":1000,"medium":"Water"},"digestion":{"progress":3},"butterfly":{"progress":2},"rocket":{"mass":50,"fuel":0,"thrust":1000},"projectile":{"speed":20,"angle":45},"gears":{"driver":20,"driven":10},"pendulum":{"length":3},"bridge":{"load":200,"position":50},"balance":{"rd":2},"collision":{"m1":2,"m2":2,"bounce":100}},L=require('../learning.js'),C=require('../classroom.js');
 async function setControl(p,key,value){const field=p.locator('#control-'+key);if(typeof value==='string')await field.selectOption(value);else await field.evaluate((el,v)=>{el.value=String(v);el.dispatchEvent(new Event('input',{bubbles:true}))},value);}
 try{
  await learner.goto(url);await learner.locator('.lab-card').first().waitFor();
  assert.deepEqual(Object.keys(wins).sort(),[...ids].sort());
  for(const id of ids){
   await learner.goto(url+'#'+id);await learner.locator('#scene svg').waitFor();
   await learner.locator('#check').click();assert.match(await learner.locator('#feedback').innerText(),/Keep exploring/);
   for(const [key,value] of Object.entries(wins[id]))await setControl(learner,key,value);
   if(id==='gravity'){await learner.locator('#run').click();await learner.waitForFunction(()=>document.querySelector('#run')?.textContent.includes('Drop again'),{},{timeout:15000});}
   await learner.locator('#check').click();assert.match(await learner.locator('#feedback').innerText(),/unlocked/,id);
   await learner.locator('#quiz-options button').nth(L.questions[id][3]).click();assert.match(await learner.locator('#quiz-feedback').innerText(),/✓/,id);
   await learner.locator('#extra-options button').nth(C.question(id)[2]).click();assert.match(await learner.locator('#extra-feedback').innerText(),/✓/,id);
  }
  await learner.goto(url+'#home');await learner.locator('#progress-title').waitFor();assert.equal(await learner.locator('#progress-title').innerText(),'Curiosity Champion');assert.equal(await learner.locator('#progress-bar').getAttribute('value'),'48');assert.equal(await learner.locator('#certificate').isEnabled(),true);
  // Cross-tab sync and reset with a stale tab open.
  const second=await mastery.newPage();await second.goto(url);await second.locator('.lab-card').first().waitFor();assert.match(await second.locator('#stars').innerText(),/24 \/ 24/);
  learner.once('dialog',d=>d.accept());await learner.locator('#clear-progress').click();await second.waitForFunction(()=>document.querySelector('#stars').textContent.includes('0 / 24'));
  await second.goto(url+'#light');await second.locator('#scene svg').waitFor();await setControl(second,'green',100);await second.locator('#check').click();
  await learner.waitForFunction(()=>document.querySelector('#stars').textContent.includes('1 / 24'));
  await learner.goto(url+'#chemistry');await learner.locator('#scene svg').waitFor();await setControl(learner,'value',7);await learner.locator('#check').click();await second.waitForFunction(()=>document.querySelector('#stars').textContent.includes('2 / 24'));
  assert.deepEqual(masteryErrors,[]);
 }finally{await mastery.close()}

 for(const id of ids){await page.goto(url+'#'+id);await page.waitForFunction(()=>!document.querySelector('#experiment').hidden&&document.querySelector('#scene svg'));assert.equal(await page.locator('#quiz-options button').count(),3);assert.equal(await page.locator('#extra-options button').count(),3);assert.ok(await page.locator('#readout').innerText());const slider=page.locator('#inputs input[type=range]').first();if(await slider.count()){await slider.evaluate(el=>{el.value=el.max;el.dispatchEvent(new Event('input',{bubbles:true}))});assert.doesNotMatch(await page.locator('#readout').innerText(),/NaN|undefined|Infinity/)}await page.locator('#reset').click();await page.locator('#back').click();await page.waitForFunction(()=>!document.querySelector('#landing').hidden);}
 await page.goto(url+'#light');await page.locator('#control-green').evaluate(el=>{el.value=100;el.dispatchEvent(new Event('input',{bubbles:true}))});await page.locator('#check').click();assert.match(await page.locator('#feedback').innerText(),/unlocked/);await page.locator('#quiz-options button').first().click();await page.locator('#learning-language').selectOption('ml');assert.equal(await page.locator('#localized-lesson').getAttribute('lang'),'ml');assert.equal(await page.locator('#quiz-question').getAttribute('lang'),'ml');assert.match(await page.locator('#quiz-question').innerText(),/[\u0D00-\u0D7F]/);await page.locator('#quiz-options button').first().click();assert.match(await page.locator('#quiz-feedback').innerText(),/ശരിയാണ്/);await page.locator('#dark-mode').check();await page.locator('#reading-mode').check();await page.locator('#focus-mode').click();assert.equal(await page.locator('#focus-mode').getAttribute('aria-pressed'),'true');await page.locator('#focus-mode').click();
 await page.locator('#back').click();await page.locator('#lab-search').fill('light');assert.ok(await page.locator('.lab-card').count()<24);await page.locator('#lab-search').fill('');
 const downloadPromise=page.waitForEvent('download');await page.locator('#export-progress').click();const download=await downloadPromise;const savedPath=await download.path();const data=JSON.parse(fs.readFileSync(savedPath,'utf8'));assert.ok(data.missions.includes('light'));assert.ok(data.quizzes.includes('light'));
 page.once('dialog',d=>d.accept());await page.locator('#backup-file').setInputFiles({name:'backup.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({...data,missions:['gravity'],quizzes:['gravity']}))});await page.waitForFunction(()=>document.querySelector('#backup-status').textContent.includes('imported'));assert.match(await page.locator('#stars').innerText(),/2 \/ 24/);
 // Reload a deep link without visiting the landing page; the header must reflect stored progress.
 for(const route of ['light','classroom']){
  await page.goto(url+'#'+route);await page.reload({waitUntil:'domcontentloaded'});
  await page.waitForFunction(()=>document.querySelector('#stars').textContent.includes('2 / 24'));
  assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('curioverse-stars-v1')).sort()),['gravity','light']);
 }
 await page.goto(url+'#pendulum');await page.locator('#run').click();await page.locator('#run').click();await page.locator('#skip-main').focus();await page.keyboard.press('Enter');assert.equal(await page.evaluate(()=>location.hash),'#pendulum');await page.goto(url+'#classroom');await page.locator('#learning-paths .path-card').first().waitFor();assert.equal(await page.locator('.path-card').count(),5);await page.locator('#teacher-lab').selectOption('gravity');assert.match(await page.locator('#teacher-plan').innerText(),/gravitational acceleration/);await page.locator('#glossary-search').fill('wavelength');assert.ok(await page.locator('.glossary-row').count()>=1);await page.evaluate(()=>{window.print=()=>{window.__worksheet=document.querySelector('#print-classroom').innerText}});await page.locator('#print-worksheet').click();assert.match(await page.evaluate(()=>window.__worksheet),/STUDENT WORKSHEET/);assert.doesNotMatch(await page.evaluate(()=>window.__worksheet),/Teacher notes and answers/);await page.locator('#print-teacher').click();assert.match(await page.evaluate(()=>window.__worksheet),/Teacher notes and answers/);await page.goto(url+'#home');await page.locator('.lab-card').first().waitFor();
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller,{},{timeout:20000});
 await page.waitForFunction(()=>document.querySelector('#offline-status').textContent.includes('Offline ready'),{},{timeout:20000});
 // Test actual service-worker shell access with an origin that cannot serve ANY successful responses.
 // WebKit's v0.9.0 setOffline + reload produced a browser-internal error; avoid that emulation only on WebKit.
 originUnavailable=true;
 const probe=await fetch(url+'?network-probe=1');assert.equal(probe.status,503);
 await page.goto(url+'?offline-check=1#home',{waitUntil:'domcontentloaded'});
 await page.waitForFunction(()=>document.querySelectorAll('.lab-card').length===24);
 assert.equal(servedWhileUnavailable,0);
 if(engine!=='webkit'){await context.setOffline(true);await page.reload({waitUntil:'domcontentloaded'});}
await page.waitForFunction(()=>document.querySelectorAll('.lab-card').length===24);assert.match(await page.locator('#stars').innerText(),/2 \/ 24/);assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');await page.goto(url+'#classroom');await page.locator('.path-card').first().waitFor();assert.equal(await page.locator('.path-card').count(),5);await page.goto(url+'#home');await page.locator('[data-lab="ocean"]').click();await page.locator('#scene svg').waitFor({state:'visible'});assert.deepEqual(errors,[]);console.log('Browser regression passed ('+engine+'): 24 routes, controls, quizzes, preferences, backup merge, classroom and unavailable-origin navigation'+(engine==='webkit'?' (network emulation not asserted)':' plus network-offline reload')+'.');
 }finally{if(browser)await browser.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1});
