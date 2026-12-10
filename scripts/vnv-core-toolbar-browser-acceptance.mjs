import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import {spawn,spawnSync} from 'node:child_process';
const root=new URL('../',import.meta.url);
const names=['vnv-class-tools-toolbar.js','vnv-ecosystem-toolbar.js','vnv-core-toolbar-pilot.js','vnv-core-toolbar-pilot.css'];
const assets=new Map(names.map(n=>[n,fs.readFileSync(new URL('assets/'+n,root),'utf8')]));
const widths=[1280,768,500,360];
const fixture=`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="stylesheet" href="/vnv-core-toolbar-pilot.css"><style>body{margin:0;font:16px Arial}main{min-height:600px}</style></head><body data-vnv-core-toolbar-pilot="v1"><main><h1>Public pilot fixture</h1></main><script>
window.KhaemenesClassToolsConfigV1={id:"core02-fixture",tools:["Index","Research","Halls","Language","Profile","Guide"].map(label=>({type:"link",label,href:"#fixture"}))};
window.fetch=()=>{throw Error("external fetch not permitted")};
</script><script src="/vnv-class-tools-toolbar.js"></script><script src="/vnv-ecosystem-toolbar.js"></script><script src="/vnv-core-toolbar-pilot.js"></script><script>
(async()=>{
 const wait=async fn=>{const start=performance.now();while(!fn()){if(performance.now()-start>6000)throw Error("toolbar mount timeout");await new Promise(r=>setTimeout(r,20))}};
 const rect=el=>{const r=el.getBoundingClientRect();return {w:r.width,h:r.height,x:r.x,y:r.y}};
 const eq=(a,b)=>Math.abs(a-b)<.2;
 const same=(rows)=>rows.every(r=>eq(r.w,rows[0].w)&&eq(r.h,rows[0].h));
 const id=x=>document.getElementById(x);
 let receipt;
 try{
  await wait(()=>id("vnvClassToolsToggle")&&id("vnvEcosystemDockToggle"));
  const l=id("vnvClassToolsToggle"),r=id("vnvEcosystemDockToggle"),p=id("vnvClassToolsPanel"),d=id("vnvEcosystemUtilityDock");
  const right=[...d.querySelectorAll(":scope > a,:scope > button")].map(rect);
  const rightToggle=rect(r);l.click();
  await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  const left=[...p.querySelectorAll(".vct-grid .vct-tool")].map(rect),leftToggle=rect(l);
  const narrow=innerWidth<=519;
  const leftOpen=l.getAttribute("aria-expanded")==="true",rightOpen=r.getAttribute("aria-expanded")==="true";
  const checks={six:left.length===6&&right.length===6,tiles:same(left.concat(right))&&eq(left[0].h,44),toggles:eq(leftToggle.w,rightToggle.w)&&eq(leftToggle.h,rightToggle.h)&&eq(leftToggle.w,72)&&eq(leftToggle.h,44),leftOpen,rightState:narrow?!rightOpen:rightOpen,viewport:innerWidth===Number(location.search.slice(1)),oneOwner:document.querySelectorAll("#vnvClassToolsToolbar").length===1&&document.querySelectorAll("#vnvEcosystemUtilityDock").length===1};
  if(narrow){r.click();checks.switchBack=r.getAttribute("aria-expanded")==="true"&&l.getAttribute("aria-expanded")==="false"}
  receipt={width:innerWidth,checks,pass:Object.values(checks).every(Boolean),left:left[0],right:right[0],leftToggle,rightToggle};
 }catch(e){receipt={width:innerWidth,pass:false,error:String(e)}}
 const xhr=new XMLHttpRequest();xhr.open("POST","/receipt");xhr.setRequestHeader("Content-Type","application/json");xhr.send(JSON.stringify(receipt));
})();
</script></body></html>`;
let resolveAll;const receipts=[];
const server=http.createServer((req,res)=>{
 if(req.method==='POST'&&req.url==='/receipt'){let data='';req.on('data',c=>{data+=c;if(data.length>10000)req.destroy()});req.on('end',()=>{try{receipts.push(JSON.parse(data));res.writeHead(204);res.end();if(receipts.length===widths.length)resolveAll?.(receipts)}catch{res.writeHead(400);res.end()}});return}
 const key=req.url.slice(1);
 if(assets.has(key)){res.setHeader('Content-Type',key.endsWith('.css')?'text/css':'application/javascript');return res.end(assets.get(key))}
 if(req.url.startsWith('/fixture?')){res.setHeader('Content-Security-Policy',"default-src 'none';script-src 'self' 'unsafe-inline';style-src 'self' 'unsafe-inline';connect-src 'self'");res.setHeader('Content-Type','text/html');return res.end(fixture)}
 if(req.url==='/'){res.setHeader('Content-Type','text/html');return res.end('<!doctype html><html><body style="margin:0">'+widths.map(w=>'<iframe title="Width '+w+'" style="display:block;width:'+w+'px;height:800px;border:0" src="/fixture?'+w+'"></iframe>').join('')+'</body></html>')}
 res.writeHead(404);res.end();
});
const chrome=[process.env.CHROME_BIN,'google-chrome','chromium','chromium-browser'].filter(Boolean).find(x=>x.includes('/')?fs.existsSync(x):spawnSync('which',[x]).status===0);
assert.ok(chrome,'Chrome required');
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'vnv-core02-'));let child,timer,stderr='';
await new Promise(r=>server.listen(0,'127.0.0.1',r));
try{
 const rows=await new Promise((resolve,reject)=>{resolveAll=resolve;child=spawn(chrome,['--headless=new','--no-sandbox','--disable-dev-shm-usage','--disable-background-networking','--no-first-run','--window-size=1400,1000','--user-data-dir='+profile,'http://127.0.0.1:'+server.address().port+'/'],{stdio:['ignore','ignore','pipe']});child.stderr.on('data',c=>{stderr=(stderr+c).slice(-2000)});child.once('error',reject);child.once('exit',code=>reject(Error('browser exit '+code)));timer=setTimeout(()=>reject(Error('receipt timeout '+stderr)),30000)});
 for(const row of rows)console.log('CORE02_TOOLBAR_BROWSER',JSON.stringify(row));
 assert.deepEqual(rows.map(r=>r.width).sort((a,b)=>a-b),widths.slice().sort((a,b)=>a-b));
 assert.ok(rows.every(r=>r.pass),'one or more browser fixtures failed');
}finally{clearTimeout(timer);if(child&&child.exitCode===null&&child.signalCode===null){const stop=new Promise(r=>child.once('exit',r));child.kill('SIGKILL');await stop}server.close();try{fs.rmSync(profile,{recursive:true,force:true,maxRetries:3,retryDelay:100})}catch{}}
