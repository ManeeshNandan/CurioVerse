/* Offline/install controls. An update only takes effect after the learner accepts it. */
(function(){'use strict';
const $=id=>document.getElementById(id),status=$('offline-status'),install=$('install-app'),update=$('update-app');
let promptEvent=null,registration=null,accepted=false,hadController=!!navigator.serviceWorker?.controller;
function showStatus(){if(registration?.waiting&&navigator.serviceWorker?.controller){waiting();return}status.textContent=navigator.serviceWorker?.controller?(navigator.onLine?'Offline ready — all 24 labs are cached.':'Offline mode — keep exploring!'):'Offline setup requires a supported browser and a first online visit.'}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;install.hidden=false});
window.addEventListener('appinstalled',()=>{promptEvent=null;install.hidden=true});
install.onclick=async()=>{if(!promptEvent)return;const e=promptEvent;promptEvent=null;install.hidden=true;try{await e.prompt()}catch{}};
window.addEventListener('online',showStatus);window.addEventListener('offline',showStatus);
if(!('serviceWorker' in navigator)||!window.isSecureContext){showStatus();return}
navigator.serviceWorker.addEventListener('controllerchange',()=>{if(accepted||hadController){window.location.reload();return}hadController=true;showStatus()});
function waiting(){if(registration?.waiting&&navigator.serviceWorker.controller){update.hidden=false;status.textContent='An update is ready. Apply it when you finish your experiment.'}}
update.onclick=()=>{if(!registration?.waiting)return;accepted=true;update.disabled=true;registration.waiting.postMessage({type:'CURIOVERSE_ACTIVATE'})};
navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>{
 registration=reg;waiting();reg.addEventListener('updatefound',()=>{const worker=reg.installing;if(worker)worker.addEventListener('statechange',()=>{if(worker.state==='installed')waiting();if(worker.state==='redundant'&&!navigator.serviceWorker.controller)status.textContent='Offline setup did not finish. Revisit online to retry.'})});
 return navigator.serviceWorker.ready;
}).then(()=>{if(!registration?.waiting)showStatus()}).catch(()=>{status.textContent='Offline setup unavailable. You can still use the online experiments.'});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&navigator.onLine&&registration)registration.update().catch(()=>{})});
})();
