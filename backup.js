/* Strictly validated, anonymous, merge-only learning backups. */
(function(root){'use strict';
const maxBytes=32768;
function encode(missions,quizzes,prefs){return JSON.stringify({format:'curioverse-progress',version:1,missions:[...missions].sort(),quizzes:[...quizzes].sort(),preferences:{language:prefs.language,dark:prefs.dark,reading:prefs.reading}},null,2)}
function decode(raw,ids){
 if(typeof raw!=='string'||raw.length>maxBytes)throw Error('Backup is too large or unreadable.');
 let x;try{x=JSON.parse(raw)}catch{throw Error('This is not valid JSON.')}
 if(!x||Array.isArray(x)||x.format!=='curioverse-progress'||x.version!==1)throw Error('This is not a supported CurioVerse backup.');
 const allowed=new Set(ids);
 function readSet(a){if(!Array.isArray(a)||a.length>ids.length||a.some(v=>typeof v!=='string'||!allowed.has(v)))throw Error('Backup contains invalid lab identifiers.');return new Set(a)}
 const p=x.preferences;
 if(!p||!['en','ml','ta','hi'].includes(p.language)||typeof p.dark!=='boolean'||typeof p.reading!=='boolean')throw Error('Backup contains invalid preferences.');
 return {missions:readSet(x.missions),quizzes:readSet(x.quizzes),preferences:{language:p.language,dark:p.dark,reading:p.reading}};
}
function merge(a,b){return new Set([...a,...b])}
const api={maxBytes,encode,decode,merge};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.CurioBackup=api;
})(globalThis);
