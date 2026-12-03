#!/usr/bin/env node
// Explicit opt-in, synthetic corpus only. Never reads learner data or production storage.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const raw=readFileSync(new URL('../tests/fixtures/translation-provider-benchmark.v1.json',import.meta.url));
const corpus=JSON.parse(raw);
const sha=createHash('sha256').update(raw).digest('hex');
const args=process.argv.slice(2);
const targets=corpus.targets;
if(corpus.schema!=='vnv-provider-benchmark-v1'||corpus.sourceLanguage!=='en'||new Set(targets).size!==12||corpus.entries.length!==18||new Set(corpus.entries.map(x=>x.id)).size!==18)throw Error('Corpus integrity');
for(const e of corpus.entries)if(typeof e.source!=='string'||e.source.length<2||e.source.length>410||/https?:|@|\b\d{5,}\b/i.test(e.source))throw Error('Unsafe or invalid fixture');
if(args.length===0){console.log(JSON.stringify({schema:corpus.schema,sha256:sha,phrases:corpus.entries.length,targets,cases:corpus.entries.length*targets.length,mode:'validation-only'},null,2));process.exit(0)}
if(args.length!==2||args[0]!=='--mymemory-public-only'||!targets.includes(args[1]))throw Error('Usage: node scripts/translation-provider-benchmark.mjs --mymemory-public-only fr');
const language=args[1],rows=[];
for(const entry of corpus.entries){
 const start=performance.now();let status='failed',translation=null;
 try{
  const url=new URL('https://api.mymemory.translated.net/get');url.searchParams.set('q',entry.source);url.searchParams.set('langpair','en|'+language);
  const response=await fetch(url,{signal:AbortSignal.timeout(15000),credentials:'omit',redirect:'error'});
  if(!response.ok)throw Error('http');
  const body=await response.json();
  const value=body?.responseData?.translatedText;
  if(Number(body.responseStatus||200)>=400||typeof value!=='string'||!value.trim()||value.length>4000)throw Error('invalid response');
  translation=value.trim();status=translation===entry.source?'unchanged':'returned';
 }catch{}
 rows.push({id:entry.id,category:entry.category,source:entry.source,translation,status,elapsedMs:Math.round(performance.now()-start),linguisticReview:'pending'});
 await new Promise(r=>setTimeout(r,300));
}
const count=status=>rows.filter(x=>x.status===status).length;
console.log(JSON.stringify({schema:'vnv-provider-benchmark-result-v1',corpusSha256:sha,provider:'mymemory',language,recordedAt:new Date().toISOString(),attempted:rows.length,returned:count('returned'),unchanged:count('unchanged'),failed:count('failed'),renderedCoverage:null,accuracy:null,rows},null,2));
