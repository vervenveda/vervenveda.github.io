#!/usr/bin/env node
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
const raw=readFileSync(new URL('../tests/fixtures/translation-provider-benchmark.v1.json',import.meta.url));
const corpus=JSON.parse(raw),sha=createHash('sha256').update(raw).digest('hex');
const providers=['mymemory','browser-translator','google-manual'];
const states=['returned','unchanged','failed','unavailable','not-run'];
const dimensions=['meaning','terminology','grammar','completeness'];
export function reconcile(reports,review=null){
 if(!Array.isArray(reports)||!reports.length||reports.length>3)throw Error('Supply one to three provider reports');
 const language=reports[0].language,seen=new Set();
 if(!corpus.targets.includes(language))throw Error('Unknown language');
 const groups=reports.map(r=>{
  if(r.schema!=='vnv-provider-benchmark-result-v1'||r.corpusSha256!==sha||r.language!==language||!providers.includes(r.provider)||seen.has(r.provider))throw Error('Incompatible or duplicate report');
  seen.add(r.provider);
  if(!Array.isArray(r.rows)||r.rows.length!==corpus.entries.length)throw Error('Incomplete case inventory');
  const byId=new Map(r.rows.map(x=>[x.id,x]));
  if(byId.size!==corpus.entries.length)throw Error('Duplicate case');
  const rows=corpus.entries.map(e=>{
   const x=byId.get(e.id);
   if(!x||x.source!==e.source||x.category!==e.category||!states.includes(x.status))throw Error('Case mismatch: '+e.id);
   const delivered=['returned','unchanged'].includes(x.status);
   if(delivered?typeof x.translation!=='string'||!x.translation.trim()||x.translation.length>4000:x.translation!==null)throw Error('Invalid output: '+e.id);
   if(x.elapsedMs!==null&&(!Number.isFinite(x.elapsedMs)||x.elapsedMs<0))throw Error('Invalid duration');
   if(x.fixtureTextApplied!==undefined&&typeof x.fixtureTextApplied!=='boolean')throw Error('Invalid fixture marker');
   if(x.fixtureTextApplied===true&&!delivered)throw Error('Invalid applied marker');
   return {id:e.id,category:e.category,source:e.source,translation:x.translation,status:x.status,elapsedMs:x.elapsedMs,fixtureTextApplied:x.fixtureTextApplied??null};
  });
  const counts=Object.fromEntries(states.map(s=>[s,rows.filter(x=>x.status===s).length]));
  const delivered=counts.returned+counts.unchanged,attempted=delivered+counts.failed;
  const times=rows.filter(x=>['returned','unchanged','failed'].includes(x.status)&&x.elapsedMs!==null).map(x=>x.elapsedMs).sort((a,b)=>a-b);
  const median=times.length?(times[Math.floor((times.length-1)/2)]+times[Math.floor(times.length/2)])/2:null;
  return {provider:r.provider,rows,counts,attempted,delivered,deliveryPercent:100*delivered/rows.length,attemptSuccessPercent:attempted?100*delivered/attempted:null,medianAttemptMs:median,timedAttempts:times.length,fixtureApplied:rows.some(x=>x.fixtureTextApplied!==null)?rows.filter(x=>x.fixtureTextApplied).length:null,reviewed:0,meanQualityPercent:null};
 });
 groups.sort((a,b)=>providers.indexOf(a.provider)-providers.indexOf(b.provider));
 const matched=corpus.entries.filter(e=>groups.every(g=>['returned','unchanged'].includes(g.rows.find(r=>r.id===e.id).status))).map(e=>e.id);
 if(review!==null){
  if(review.schema!=='vnv-provider-review-v1'||review.corpusSha256!==sha||review.language!==language||!Array.isArray(review.rows))throw Error('Invalid review receipt');
  const keys=new Set();
  for(const row of review.rows){
   const g=groups.find(x=>x.provider===row.provider),x=g?.rows.find(x=>x.id===row.id),key=row.provider+'|'+row.id;
   if(!x||!['returned','unchanged'].includes(x.status)||keys.has(key)||row.translation!==x.translation||!dimensions.every(d=>Number.isInteger(row.scores?.[d])&&row.scores[d]>=0&&row.scores[d]<=2))throw Error('Invalid or mismatched review');
   keys.add(key);x.score=dimensions.reduce((n,d)=>n+row.scores[d],0);
  }
  for(const g of groups){const scored=g.rows.filter(x=>x.score!==undefined);g.reviewed=scored.length;g.meanQualityPercent=scored.length?100*scored.reduce((n,x)=>n+x.score,0)/(8*scored.length):null;}
 }
 const commonReviewed=matched.filter(id=>groups.every(g=>g.rows.find(r=>r.id===id).score!==undefined));
 for(const g of groups)g.commonReviewedQualityPercent=commonReviewed.length?100*commonReviewed.reduce((n,id)=>n+g.rows.find(r=>r.id===id).score,0)/(8*commonReviewed.length):null;
 return {schema:'vnv-provider-comparison-v1',corpusSha256:sha,language,cases:corpus.entries.length,providerCount:groups.length,matchedDeliveredCases:matched.length,commonReviewedCases:commonReviewed.length,productionRenderedCoverage:null,groups:groups.map(({rows,...g})=>g),limitations:['Delivery is not accuracy. Unchanged strings may be valid.','Fixture application is not production page coverage.','Timing depends on execution environment and provider availability.','Review receipt scores are supplied by reviewer, not independently certified.']};
}
export function syntheticReports(){
 return providers.map((provider,i)=>({schema:'vnv-provider-benchmark-result-v1',corpusSha256:sha,provider,language:'fr',rows:corpus.entries.map((e,j)=>({...e,translation:j===0&&i===1?null:'Synthetic output '+j,status:j===0&&i===1?'unavailable':'returned',elapsedMs:i===2?null:10+j}))}));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const args=process.argv.slice(2);if(!args.length)throw Error('Usage: node scripts/translation-provider-analysis.mjs report.json [report.json ...] [--review review.json]');
 const ix=args.indexOf('--review');let review=null;
 if(ix>=0){if(ix!==args.length-2)throw Error('Review must be final argument');review=JSON.parse(readFileSync(args[ix+1],'utf8'));args.splice(ix);}
 console.log(JSON.stringify(reconcile(args.map(p=>JSON.parse(readFileSync(p,'utf8'))),review),null,2));
}
