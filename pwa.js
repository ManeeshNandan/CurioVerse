/* Offline/install controls. An update only takes effect after the learner accepts it. */
(function(){'use strict';
const $=id=>document.getElementById(id),status=$('offline-status'),install=$('install-app'),update=$('update-app');
let promptEvent=null,registration=null,accepted=false,hadController=!!navigator.serviceWorker?.controller;
let statusRequest=0;
function showStatus(){
 const token=++statusRequest;
 if(registration?.waiting&&navigator.serviceWorker?.controller){waiting();return}
 const worker=navigator.serviceWorker?.controller;
 if(!worker){status.textContent='Offline setup requires a supported browser and a first online visit.';return}
 status.textContent='Checking saved offline resources…';
 const channel=new MessageChannel();
 const timer=setTimeout(()=>{channel.port1.close();if(token===statusRequest&&!registration?.waiting)status.textContent='Offline readiness could not be confirmed. Revisit online before relying on offline use.'},4000);
 channel.port1.onmessage=e=>{clearTimeout(timer);channel.port1.close();if(token!==statusRequest||registration?.waiting)return;
  status.textContent=e.data?.ready?(navigator.onLine?'Offline ready — all 24 labs and classroom resources are cached.':'Offline mode — keep exploring!'):'Offline resources are incomplete. Revisit online and reinstall the app if necessary.';
 };
 try{worker.postMessage({type:'CURIOVERSE_CACHE_STATUS'},[channel.port2])}catch{clearTimeout(timer);channel.port1.close();if(token===statusRequest)status.textContent='Offline readiness could not be confirmed.'}
}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;install.hidden=false});
window.addEventListener('appinstalled',()=>{promptEvent=null;install.hidden=true});
install.onclick=async()=>{if(!promptEvent)return;const e=promptEvent;promptEvent=null;install.hidden=true;try{await e.prompt()}catch{}};
window.addEventListener('online',showStatus);window.addEventListener('offline',showStatus);
if(!('serviceWorker' in navigator)||!window.isSecureContext){showStatus();return}
navigator.serviceWorker.addEventListener('controllerchange',()=>{if(accepted||hadController){window.location.reload();return}hadController=true;showStatus()});
function waiting(){if(registration?.waiting&&navigator.serviceWorker.controller){statusRequest++;update.hidden=false;status.textContent='An update is ready. Apply it when you finish your experiment.'}}
update.onclick=()=>{if(!registration?.waiting)return;accepted=true;update.disabled=true;registration.waiting.postMessage({type:'CURIOVERSE_ACTIVATE'})};
navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>{
 registration=reg;waiting();reg.addEventListener('updatefound',()=>{const worker=reg.installing;if(worker)worker.addEventListener('statechange',()=>{if(worker.state==='installed')waiting();if(worker.state==='redundant'&&!navigator.serviceWorker.controller)status.textContent='Offline setup did not finish. Revisit online to retry.'})});
 return navigator.serviceWorker.ready;
}).then(()=>{if(!registration?.waiting)showStatus()}).catch(()=>{status.textContent='Offline setup unavailable. You can still use the online experiments.'});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&navigator.onLine&&registration)registration.update().catch(()=>{})});
})();
