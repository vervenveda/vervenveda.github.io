import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import assert from 'node:assert/strict';
import {spawn,spawnSync} from 'node:child_process';
const engine=fs.readFileSync(new URL('../tests/candidates/vnv-language-rc13.js',import.meta.url));
const chrome=[process.env.CHROME_BIN,'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','google-chrome','chromium','chromium-browser'].filter(Boolean).find(x=>x.includes('/')?fs.existsSync(x):spawnSync('which',[x]).status===0);
assert.ok(chrome,'Chrome required');
const boot="const calls=[];const mode=new URLSearchParams(location.search).get('mode');\nwindow.KhaemenesTranslatorLoader={ensure:async()=>({records:[]})};\nObject.defineProperty(window,'Translator',{configurable:true,value:{availability:async()=>'available',create:async()=>({translate:async s=>{calls.push(['chrome',s]);return s.includes('fallback')?s:'Résultat local fictif'},destroy(){}})}});\nwindow.fetch=async u=>{const s=new URL(u).searchParams.get('q');calls.push(['mymemory',s]);return {ok:true,json:async()=>({responseStatus:200,responseData:{translatedText:'Résultat distant fictif'}})}};\nsessionStorage.setItem('vnv_public_translation_consent_v3',mode==='denied'?'no':'yes');\nconst day=new Date().toISOString().slice(0,10),key='vnv-rain-mymemory-budget-v1';\nif(mode==='budget')localStorage.setItem(key,JSON.stringify({day,used:4500}));\nif(mode==='renewal')localStorage.setItem(key,JSON.stringify({day:'2000-01-01',used:4500}));\nif(mode==='corrupt')localStorage.setItem(key,'invalid-json');\n";
const finish="window.addEventListener('load',async()=>{\n let result;\n try{\n  const api=window.VNVLanguage;\n  api.setLanguage('fr');\n  // Auto completion and manual completion share the engine's busy guard.\n  // Wait for observable provider completion, not an arbitrary virtual clock.\n  const start=performance.now();\n  while(performance.now()-start<12000){\n   const s=api.rainProviderStatus();\n   if(s.metrics.browserAttempts>=2&&!document.querySelector('.vnv-translate-complete').disabled&&s.metrics.browserSuccess+s.metrics.myMemorySuccess+s.metrics.failedPhrases>=2)break;\n   await new Promise(r=>setTimeout(r,50));\n  }\n  const status=api.rainProviderStatus(),remote=calls.filter(x=>x[0]==='mymemory');\n  const local=document.getElementById('local').textContent==='Résultat local fictif';\n  const fallback=document.getElementById('fallback').textContent==='Résultat distant fictif';\n  const privateSafe=calls.every(x=>!x[1]?.includes('private'));\n  const order=calls.findIndex(x=>x[0]==='chrome'&&x[1].includes('fallback'))<calls.findIndex(x=>x[0]==='mymemory');\n  const expectedBytes=new TextEncoder().encode('Fixture fallback acquisition').length;\n  const completed=status.metrics.browserAttempts===2&&status.metrics.browserSuccess===1&&!document.querySelector('.vnv-translate-complete').disabled;\n  const remoteExpected=mode==='normal'||mode==='renewal';\n  const budgetOK=remoteExpected?status.localBudget.used===expectedBytes:mode==='budget'?status.localBudget.used===4500&&status.metrics.budgetBlocked===1:mode==='corrupt'?status.localBudget.used===null&&status.metrics.budgetBlocked===1:status.localBudget.used===0;\n  const pass=completed&&local&&privateSafe&&budgetOK&&(remoteExpected?fallback&&remote.length===1&&order&&status.metrics.myMemorySuccess===1:!fallback&&remote.length===0&&status.metrics.failedPhrases===1);\n  result={pass,mode,completed,local,fallback,privateSafe,order,budgetOK,status,calls:calls.length};\n }catch(e){result={pass:false,mode,error:String(e)}}\n // Dedicated loopback receipt, separate from the mocked provider fetch.\n const xhr=new XMLHttpRequest();xhr.open('POST','/receipt?mode='+encodeURIComponent(mode));xhr.setRequestHeader('Content-Type','application/json');xhr.send(JSON.stringify(result));\n});";
const html='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'self\' \'unsafe-inline\'; style-src \'unsafe-inline\'; connect-src \'self\'"></head><body><header><div data-vnv-language-slot data-i18n-ignore></div></header><section data-i18n-section="public"><p id="local">Fixture local acquisition</p><p id="fallback">Fixture fallback acquisition</p><p>Fixture fallback acquisition</p><div data-private><p>Fixture private acquisition</p></div></section><script>'+boot+'</script><script defer src="/engine.js"></script><script>'+finish+'</script></body></html>';
const pending=new Map();
const server=http.createServer((req,res)=>{
 const url=new URL(req.url,'http://127.0.0.1');
 if(req.method==='POST'&&url.pathname==='/receipt'){
  let body='';req.on('data',chunk=>{body+=chunk;if(body.length>20000)req.destroy()});
  req.on('end',()=>{const callback=pending.get(url.searchParams.get('mode'));try{const receipt=JSON.parse(body);res.writeHead(204);res.end();callback?.(receipt)}catch{res.writeHead(400);res.end()}});
  return;
 }
 if(url.pathname==='/engine.js'){res.setHeader('Content-Type','text/javascript');return res.end(engine)}
 if(url.pathname==='/'){res.setHeader('Content-Type','text/html');return res.end(html)}
 res.writeHead(404);res.end();
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
try{
 for(const mode of ['normal','denied','budget','renewal','corrupt']){
  const profile=fs.mkdtempSync(path.join(os.tmpdir(),'rain-acceptance-'));
  let child,stderr='',timer;
  try{
   const receipt=await new Promise((resolve,reject)=>{
    pending.set(mode,resolve);
    child=spawn(chrome,['--headless=new','--no-sandbox','--disable-dev-shm-usage','--disable-background-networking','--no-first-run','--no-default-browser-check','--user-data-dir='+profile,'http://127.0.0.1:'+server.address().port+'/?mode='+mode],{stdio:['ignore','ignore','pipe']});
    child.stderr.on('data',x=>{stderr=(stderr+x).slice(-3000)});
    child.once('error',reject);
    child.once('exit',code=>reject(Error(mode+' browser exited before receipt: '+code+' '+stderr)));
    timer=setTimeout(()=>reject(Error(mode+' receipt timeout: '+stderr)),25000);
   });
   console.log('RAIN_PROVIDER',mode,JSON.stringify(receipt));
   assert.equal(receipt.mode,mode);assert.equal(receipt.pass,true,mode+' provider acceptance failed');
  }finally{
   clearTimeout(timer);pending.delete(mode);
   if(child&&child.exitCode===null&&child.signalCode===null){const stopped=new Promise(r=>child.once('exit',r));child.kill('SIGKILL');await stopped;}
   try{fs.rmSync(profile,{recursive:true,force:true,maxRetries:3,retryDelay:100})}catch{}
  }
 }
 console.log('RAIN_PROVIDER_ACCEPTANCE=PASS');
}finally{server.close()}
