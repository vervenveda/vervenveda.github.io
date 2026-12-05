import fs from 'node:fs';
import http from 'node:http';
import assert from 'node:assert/strict';
import {spawn,spawnSync} from 'node:child_process';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const sources=Object.fromEntries(['vnv','middle'].map(k=>[k,JSON.parse(read('tests/candidates/homepage-pilots/'+k+'.json'))]));
const engines={rc12:read('assets/vnv-language.js'),rc13:read('tests/candidates/vnv-language-rc13.js')};
const chrome=['google-chrome','chromium','chromium-browser'].find(x=>spawnSync('which',[x]).status===0);
assert.ok(chrome,'Chrome required');
for(const fixture of Object.values(sources)){
 assert.equal(fixture.sections.length,3);
 assert.equal(new Set(fixture.sectionIds).size,3);
 assert.ok(/^[a-f0-9]{40}$/.test(fixture.sourceBlob));
 for(let i=0;i<3;i++){
  assert.ok(fixture.sections[i].startsWith('<section '));
  assert.ok(fixture.sections[i].split('id="'+fixture.sectionIds[i]+'"').length===2);
  assert.ok(!/<(?:script|form|input|iframe|object|embed)\b|\bon\w+\s*=/i.test(fixture.sections[i]));
 }
}
const boot="\nwindow.VNV_TRANSLATION_OFFLINE_ONLY=true;\nObject.defineProperty(window,'Translator',{value:undefined,configurable:true});\nlet calls=0;window.fetch=()=>{calls++;return Promise.reject(Error('blocked'))};\nconst norm=s=>String(s).replace(/\\s+/g,' ').trim();\nconst main=document.querySelector('main'),rows=[],pairs={};\nconst walker=document.createTreeWalker(main,NodeFilter.SHOW_TEXT);let n;\nwhile((n=walker.nextNode())){\n const el=n.parentElement,source=norm(n.nodeValue);\n if(!/[\\p{L}]/u.test(source)||source.length<2||source.length>4000||/(?:https?:\\/\\/|www\\.|@|\\b\\d{5,}\\b)/i.test(source))continue;\n if(!el.matches('h1,h2,h3,h4,h5,h6,p,li,dt,dd,th,td,caption,figcaption,label,a,strong,em,b,i,span,small,sub,sup')||el.closest('button,form,[hidden],[aria-hidden=true],[data-private],[data-learner],[data-student],[data-account],[data-i18n-ignore],[data-i18n-section-exclude],[aria-live]'))continue;\n rows.push({node:n,source,original:n.nodeValue,section:el.closest('section').id});\n pairs['fr|'+source]='Équivalent synthétique '+String(Object.keys(pairs).length+1);\n}\nif(new URLSearchParams(location.search).get('mode')==='synthetic')localStorage.setItem('vnv_translated_phrases_v2',JSON.stringify(pairs));\nelse localStorage.removeItem('vnv_translated_phrases_v2');\n";
const finish="\nwindow.addEventListener('load',async()=>{\n try{\n const api=window.VNVLanguage,expected=new URLSearchParams(location.search).get('engine');\n const controls=document.querySelectorAll('#vnv-language-select').length;\n const before=[...main.querySelectorAll('a')].map(x=>x.getAttribute('href'));\n api.setLanguage('fr');\n const sections=[...main.querySelectorAll('section')].map(el=>{\n  const selected=rows.filter(r=>r.section===el.id);\n  return {id:el.id,total:selected.length,changed:selected.filter(r=>norm(r.node.nodeValue)!==r.source).length};\n });\n const report=api.sectionCoverage?.()??null;\n api.setLanguage('en');\n const restored=rows.filter(r=>r.node.nodeValue===r.original).length;\n const links=JSON.stringify(before)===JSON.stringify([...main.querySelectorAll('a')].map(x=>x.getAttribute('href')));\n await Promise.resolve();\n const result={engine:expected,release:api.release,sections,total:rows.length,changed:sections.reduce((a,s)=>a+s.changed,0),restored,controls,links,calls,sectionReport:report?.totals??null};\n document.body.dataset.pilotResult=JSON.stringify(result);\n document.body.dataset.pilotStatus=controls===1&&restored===rows.length&&links&&calls===0&&api.release.includes(expected)&&rows.length>0?'PASS':'FAIL';\n }catch(e){document.body.dataset.pilotError=String(e);document.body.dataset.pilotStatus='FAIL'}\n});\n";

const html=(slug,engine,mode)=>{
 const f=sources[slug],sections=f.sections.map(x=>engine==='rc13'?x.replace(/^<section /,'<section data-i18n-section="public" '):x);
 return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'self\' \'unsafe-inline\'; style-src \'unsafe-inline\'; connect-src \'none\'; img-src data:; form-action \'none\'; base-uri \'none\'"><title>Static homepage translation pilot</title><style>'+f.styles+'</style></head><body><header><div data-vnv-language-slot data-i18n-ignore></div></header><main id="main">'+sections.join('\n')+'</main><script>'+boot+'</script><script defer src="/engine/'+engine+'.js"></script><script>'+finish+'</script></body></html>';
};
const server=http.createServer((req,res)=>{
 const u=new URL(req.url,'http://127.0.0.1');
 const engine=u.searchParams.get('engine'),mode=u.searchParams.get('mode'),slug=u.pathname.slice(1);
 if(u.pathname.startsWith('/engine/')){const key=u.pathname.split('/').pop().replace('.js','');if(Object.hasOwn(engines,key)){res.setHeader('Content-Type','text/javascript');return res.end(engines[key]);}}
 if(Object.hasOwn(sources,slug)&&Object.hasOwn(engines,engine)&&['synthetic','curated'].includes(mode)){res.setHeader('Content-Type','text/html');return res.end(html(slug,engine,mode));}
 res.statusCode=404;res.end();
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const root='http://127.0.0.1:'+server.address().port;
if(process.argv.includes('--serve')){console.log('Offline pilot URLs:');for(const slug of Object.keys(sources))for(const engine of Object.keys(engines))console.log(root+'/'+slug+'?engine='+engine+'&mode=curated');}
else try{
 for(const slug of Object.keys(sources))for(const mode of ['curated','synthetic']){
  const results=[];
  for(const engine of Object.keys(engines)){
   const url=root+'/'+slug+'?engine='+engine+'&mode='+mode;
   const out=await new Promise((resolve,reject)=>{let stdout='',stderr='';const child=spawn(chrome,['--headless=new','--no-sandbox','--disable-dev-shm-usage','--disable-background-networking','--virtual-time-budget=5000','--dump-dom',url]);const timer=setTimeout(()=>child.kill('SIGKILL'),30000);child.stdout.on('data',x=>stdout+=x);child.stderr.on('data',x=>stderr+=x);child.on('error',e=>{clearTimeout(timer);reject(e)});child.on('close',status=>{clearTimeout(timer);resolve({stdout,stderr,status})});});
   const match=out.stdout.match(/data-pilot-result="([^"]+)"/);
   assert.ok(out.status===0&&out.stdout.includes('data-pilot-status="PASS"')&&match,slug+' '+engine+' '+mode+' '+(out.stdout.match(/data-pilot-error="([^"]+)"/)?.[1]??'missing or failed result'));
   const result=JSON.parse(match[1].replaceAll('&quot;','"').replaceAll('&amp;','&'));
   console.log('HOMEPAGE_PILOT',slug,mode,JSON.stringify(result));results.push(result);
  }
  assert.equal(results[0].total,results[1].total);
  assert.deepEqual(results[0].sections.map(s=>[s.id,s.total]),results[1].sections.map(s=>[s.id,s.total]));
  if(mode==='synthetic'){assert.ok(results[1].changed>=results[0].changed);assert.ok(results[1].sectionReport?.eligible>0);}
 }
 console.log('STATIC_HOMEPAGE_PILOTS=PASS');
}finally{server.close()}
