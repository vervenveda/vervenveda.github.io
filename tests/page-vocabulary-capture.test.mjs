import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const src=readFileSync(new URL('../assets/vnv-language.js',import.meta.url),'utf8');
const capture=src.slice(src.indexOf('const PAGE_PAIRS_KEY='),src.indexOf('function shouldTranslateText('));
const eligibility=src.slice(src.indexOf('const PAGE_PRIVATE_SELECTOR='),src.indexOf('// Display-only eligibility'));
const ignore=src.match(/function ignored\(el\)\{[^]*?\n\}/)?.[0];
assert.ok(capture.includes('function rememberPagePair(')&&eligibility.includes('function eligiblePublicSource(')&&ignore);
function fixture({initial=null,fail=false,lang='fr',evidence='curated-public-copy',imported=null}={}){
 let value=initial,writes=0;const elements=new Map(),publicSources=new WeakMap(),tasks=[];
 const ctx={lang,publicSources,normalize:s=>String(s).replace(/\s+/g,' ').trim(),
 translationEvidence:()=>evidence,importedPublicDraft:()=>imported,retainedPublicDraft:()=>null,draftProviders:new Map(),cacheKey:(s,l)=>l+'|'+s,
 queueMicrotask:fn=>tasks.push(fn),location:{pathname:'/synthetic-public-page/'},
 localStorage:{getItem(){return value},setItem(k,v){assert.equal(k,'vnv_page_dictionary_candidates_v1');if(fail)throw Error('quota');value=v;writes++}}};
 const api=vm.runInNewContext(eligibility+'\n'+capture+'\n'+ignore+'\n({rememberPagePair,vocabularyCaptureStatus})',ctx);
 function element(a,{blocked='',marked=true,connected=true,captured=true,children=[]}={}){
  const key=JSON.stringify([a,blocked,marked,connected,captured,children.length]);
  if(!elements.has(key)){
   const el={isConnected:connected,children,hasAttribute:k=>k==='data-i18n-public'&&marked,getAttribute:()=>null,closest(selector){return blocked&&selector.split(',').includes(blocked)?this:null}};
   if(captured)publicSources.set(el,{text:ctx.normalize(a)});
   elements.set(key,el);
  }
  return elements.get(key);
 }
 return {record:(a,b,opts)=>{api.rememberPagePair(a,b,element(a,opts));while(tasks.length)tasks.shift()()},rows:()=>Object.values(JSON.parse(value||'{}')),writes:()=>writes,status:api.vocabularyCaptureStatus};
}
test('words and phrases remain unreviewed with provenance',()=>{
 const f=fixture();f.record('apple','pomme');f.record('Open the book','Ouvrez le livre');
 const [word,phrase]=f.rows();assert.equal(word.kind,'word-candidate');assert.equal(phrase.kind,'contextual-phrase');
 for(const row of [word,phrase]){assert.equal(row.status,'unreviewed-page-translation');assert.equal(row.from,'en');assert.equal(row.to,'fr');assert.equal(row.page,'/synthetic-public-page/');assert.equal(row.sourceType,'public-rendered-text')}
});
test('private, ignored, unmarked, uncaptured and disconnected elements excluded',()=>{
 const f=fixture();
 for(const blocked of ['form','[contenteditable]','[data-private]','[data-learner]','[data-student]','[data-account]','[data-i18n-no-online]','#adminGate','[autocomplete]','dialog',"[role='dialog']",'[data-vnv-no-dictionary]','[data-i18n-ignore]','code','pre'])f.record('apple','pomme',{blocked});
 for(const opts of [{marked:false},{captured:false},{connected:false},{children:[1]}])f.record('apple','pomme',opts);
 assert.equal(f.writes(),0);
});
test('sensitive or invalid pairs excluded',()=>{
 const f=fixture();for(const a of ['a@example.invalid','https://example.invalid','www.example.invalid','ID 123456','a','x'.repeat(4001),'pomme'])f.record(a,'pomme');assert.equal(f.writes(),0);
});
test('identical observations do not churn; capacity preserves existing records',()=>{
 const f=fixture();f.record('apple','pomme');f.record('apple','pomme');assert.equal(f.writes(),1);
 for(let i=0;i<901;i++)f.record('public phrase '+i,'phrase publique '+i);
 assert.equal(f.rows().length,900);assert.ok(f.rows().some(r=>r.source==='apple'));assert.ok(f.status().capacityBlocked>0);
});
test('legacy and session-imported drafts are not persisted',()=>{
 for(const f of [fixture({evidence:'legacy-cache-draft'}),fixture({imported:'pomme'})]){f.record('apple','pomme');assert.equal(f.writes(),0)}
});
test('storage denial, malformed storage and English are safe',()=>{
 for(const f of [fixture({fail:true}),fixture({initial:'not JSON'}),fixture({lang:'en'})]){assert.doesNotThrow(()=>f.record('apple','pomme'));assert.equal(f.writes(),0)}
});
test('capture remains wired to translated text without network writes',()=>{
 assert.match(src,/if\(replacement&&lang!=="en"&&replacement!==phrase\)rememberPagePair\(phrase,replacement,parent\)/);
 assert.doesNotMatch(capture,/fetch\(|XMLHttpRequest|KhaemenesVocabularyGitHubBridge|\.put\(/);
});
