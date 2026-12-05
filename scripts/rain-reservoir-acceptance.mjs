import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import http from 'node:http';
import assert from 'node:assert/strict';
import {spawn,spawnSync} from 'node:child_process';
const engine=fs.readFileSync(new URL('../tests/candidates/vnv-language-rc13.js',import.meta.url));
const reservoir=fs.readFileSync(new URL('../tests/candidates/vnv-rain-reservoir.js',import.meta.url));
const chrome=[process.env.CHROME_BIN,'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','google-chrome','chromium','chromium-browser'].filter(Boolean).find(x=>x.includes('/')?fs.existsSync(x):spawnSync('which',[x]).status===0);
assert.ok(chrome,'Chrome required');
const boot="const calls=[];window.VNV_TRANSLATION_OFFLINE_ONLY=true;\nwindow.VNV_RAIN_REUSE_POLICY=Object.freeze({\"browser-translator\":Object.freeze({allowLocalReuse:true,reference:\"synthetic-test-permission-only\"})});\nwindow.KhaemenesTranslatorLoader={ensure:async()=>({records:[]})};\nObject.defineProperty(window,'Translator',{configurable:true,value:{availability:async()=>'available',create:async()=>({translate:async s=>{calls.push(s);return \"Traduction fictive \"+s},destroy(){}})}});\n";
const finish="window.addEventListener('load',async()=>{\n let receipt;\n try{\n  const api=window.VNVLanguage,rain=window.VNVRainReservoir;\n  api.setLanguage('fr');\n  const start=performance.now();\n  while(performance.now()-start<12000){\n   if(api.rainProviderStatus().metrics.browserSuccess>=3&&!document.querySelector('.vnv-translate-complete').disabled)break;\n   await new Promise(r=>setTimeout(r,50));\n  }\n  const initial=await rain.status();\n  const row={source:\"Synthetic conservation phrase\",translation:\"Traduction fictive\",from:\"en\",to:\"fr\",provider:\"browser-translator\",release:\"fixture\",authorized:true,sourceType:\"audited-static-public-text\"};\n  const policy=window.VNV_RAIN_REUSE_POLICY;\n  const outcomes=[];\n  outcomes.push(await rain.conserve(row,{},()=>true));\n  outcomes.push(await rain.conserve({...row,source:\"private@example.invalid\"},policy,()=>true));\n  outcomes.push(await rain.conserve(row,policy,()=>false));\n  outcomes.push(await rain.conserve(row,policy,()=>true));\n  outcomes.push(await rain.conserve(row,policy,()=>true));\n  outcomes.push(await rain.conserve({...row,translation:\"Autre traduction fictive\"},policy,()=>true));\n  const end=await rain.status();\n  const checks={initial:initial.records===1,denied:outcomes.slice(0,3).every(x=>!x.ok),accepted:outcomes.slice(3).every(x=>x.ok),duplicates:end.duplicates===1,conflict:end.conflictedRecords===1,records:end.records===2,privateSafe:!calls.some(s=>s.includes(\"private\")),publication:end.publicationApproved===false,displayOnly:document.getElementById(\"display\").textContent.startsWith(\"Traduction fictive\"),excluded:document.getElementById(\"excluded\").textContent.startsWith(\"Traduction fictive\")};\n  receipt={pass:Object.values(checks).every(Boolean),checks,initial,end};\n }catch(e){receipt={pass:false,error:String(e)}}\n const xhr=new XMLHttpRequest();xhr.open(\"POST\",\"/receipt\");xhr.setRequestHeader(\"Content-Type\",\"application/json\");xhr.send(JSON.stringify(receipt));\n});";
const html='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'self\' \'unsafe-inline\'; style-src \'unsafe-inline\'; connect-src \'self\'"></head><body><header><div data-vnv-language-slot data-i18n-ignore></div></header><section data-i18n-section="public" data-i18n-conserve="public"><p>Fixture permitted acquisition</p><p data-i18n-conserve="exclude" id="excluded">Fixture excluded conservation</p><div data-private><p>Fixture private acquisition</p></div></section><section data-i18n-section="public"><p id="display">Fixture display only acquisition</p></section><script>'+boot+'</script><script defer src="/reservoir.js"></script><script defer src="/engine.js"></script><script>'+finish+'</script></body></html>';
let receive;
const server=http.createServer((req,res)=>{
 if(req.method==='POST'&&req.url==='/receipt'){let body='';req.on('data',x=>{body+=x;if(body.length>20000)req.destroy()});req.on('end',()=>{try{const r=JSON.parse(body);res.writeHead(204);res.end();receive?.(r)}catch{res.writeHead(400);res.end()}});return}
 if(req.url==='/engine.js'||req.url==='/reservoir.js'){res.setHeader('Content-Type','text/javascript');return res.end(req.url==='/engine.js'?engine:reservoir)}
 if(req.url==='/'){res.setHeader('Content-Type','text/html');return res.end(html)}
 res.writeHead(404);res.end();
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'rain-reservoir-'));
let child,timer,stderr='';
try{
 const receipt=await new Promise((resolve,reject)=>{
  receive=resolve;
  child=spawn(chrome,['--headless=new','--no-sandbox','--disable-dev-shm-usage','--disable-background-networking','--no-first-run','--user-data-dir='+profile,'http://127.0.0.1:'+server.address().port+'/'],{stdio:['ignore','ignore','pipe']});
  child.stderr.on('data',x=>{stderr=(stderr+x).slice(-3000)});child.once('error',reject);child.once('exit',code=>reject(Error('Browser exited '+code+' '+stderr)));timer=setTimeout(()=>reject(Error('Receipt timeout '+stderr)),25000);
 });
 console.log('RAIN_RESERVOIR',JSON.stringify(receipt));assert.equal(receipt.pass,true);
}finally{clearTimeout(timer);if(child&&child.exitCode===null&&child.signalCode===null){const stopped=new Promise(r=>child.once('exit',r));child.kill('SIGKILL');await stopped}try{fs.rmSync(profile,{recursive:true,force:true,maxRetries:3,retryDelay:100})}catch{}server.close()}
