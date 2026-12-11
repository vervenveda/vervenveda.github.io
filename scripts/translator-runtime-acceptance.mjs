#!/usr/bin/env node
// TR-FA01A.2: isolated browser regression; never contact translation providers.
import http from 'node:http';
import fs from 'node:fs';
import {spawn,spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const source=fs.readFileSync(new URL('../assets/vnv-language.js',import.meta.url),'utf8');
const home=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const release=source.match(/const RELEASE="([^"]+)"/)?.[1];
if(!release||!home.includes('assets/vnv-language.js?v='+release))throw Error('release/reference mismatch');
// Select exact static main-page paragraphs; never harvest dialog or dynamic text.
const main=home.slice(home.indexOf('<main id="main">'),home.indexOf('</main>'));
const staticParagraphs=[...main.matchAll(/<p\b([^>]*)>([^<]+)<\/p>/gi)].filter(m=>/\bdata-i18n-display\b/.test(m[1])&&/\b(?:section-intro|support-separation)\b/.test(m[1]));
if(staticParagraphs.length!==3||!staticParagraphs.some(m=>m[1].includes('support-separation')))throw Error('Static homepage paragraph contract');
const paragraphMarkup=staticParagraphs.map((m,i)=>'<p id="home-paragraph-'+i+'" data-i18n-display>'+m[2]+'</p>').join('');
const curatedSource='The ecosystem is arranged into four balanced families so visitors can find the right doorway without being overwhelmed.';
const curatedFrench="L'écosystème est organisé en quatre ensembles équilibrés afin que les visiteurs trouvent facilement leur entrée, sans être submergés.";
if(!staticParagraphs.some(m=>m[2].replace(/\s+/g,' ').trim()===curatedSource)||!source.includes(JSON.stringify(curatedFrench)))throw Error('Curated public copy contract');
const chrome=['google-chrome','chromium','chromium-browser'].find(x=>spawnSync('which',[x]).status===0);
if(!chrome)throw Error('Chrome required');
const fixture=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self' 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'none'"></head><body>
<header><div data-vnv-language-slot data-i18n-ignore></div></header>
<p id="display" data-i18n-display>Fixture public phrase</p>
<p id="formatted" data-i18n-formatted>Fixture introductory text <a href="/unchanged">Fixture link text</a> <strong>Fixture strong text</strong></p>
<p id="unknown" data-i18n-display>Fixture untranslated text</p>
${paragraphMarkup}
<p id="private" data-private data-i18n-display>Fixture private phrase</p>
<p id="unmarked">Fixture public phrase</p>
<script>
window.VNV_TRANSLATION_OFFLINE_ONLY=true;
Object.defineProperty(window,'Translator',{value:undefined,configurable:true});
let calls=0;window.fetch=()=>{calls++;return Promise.reject(Error('network blocked'))};
const homeSources=[...document.querySelectorAll('[id^="home-paragraph-"]')].map(p=>p.textContent.replace(/\\s+/g,' ').trim());
const expectedHome=homeSources.map((s,i)=>s===${JSON.stringify(curatedSource)}?${JSON.stringify(curatedFrench)}:'Contrôle synthétique de paragraphe '+(i+1));
const pairs={...Object.fromEntries(homeSources.map((s,i)=>[s,'Contrôle synthétique de paragraphe '+(i+1)])),'Fixture public phrase':'Phrase publique fictive','Fixture introductory text':'Introduction fictive','Fixture link text':'Lien fictif','Fixture strong text':'Texte fort fictif','Fixture private phrase':'Phrase privée fictive'};
localStorage.setItem('vnv_translated_phrases_v2',JSON.stringify(Object.fromEntries(Object.entries(pairs).map(([k,v])=>['fr|'+k,v]))));
</script><script src="/engine.js" defer></script><script>
window.addEventListener('load',async()=>{
const results={},api=window.VNVLanguage,el=id=>document.getElementById(id);
try{
const formatted=el('formatted'),link=formatted.querySelector('a'),strong=formatted.querySelector('strong'),node=formatted.firstChild,original=formatted.innerHTML;
const legacy=localStorage.getItem('vnv_translated_phrases_v2');
const codes=['en','es','fr','ar','zh','de','ru','pt','hi','ja','ko','it','bn'];
results.coverageAnnotations=codes.every(code=>{
 api.setLanguage(code);
 const statuses=[...document.querySelectorAll('[data-vnv-coverage]')];
 return statuses.length>0&&statuses.every(status=>status.lang==='en'&&status.dir==='ltr');
});
results.languages=JSON.stringify(api.availableLanguages())===JSON.stringify(codes)&&codes.every(code=>{api.setLanguage(code);return api.getLanguage()===code&&document.documentElement.lang===code&&document.documentElement.dir===(code==='ar'?'rtl':'ltr')});
api.setLanguage('en');api.setLanguage('fr');
results.display=el('display').textContent===pairs['Fixture public phrase'];
results.formatted=link.textContent===pairs['Fixture link text']&&strong.textContent===pairs['Fixture strong text']&&node.nodeValue.trim()===pairs['Fixture introductory text'];
results.identity=formatted.firstChild===node&&formatted.querySelector('a')===link&&formatted.querySelector('strong')===strong&&link.getAttribute('href')==='/unchanged';
results.private=el('private').textContent==='Fixture private phrase';
results.unmarked=el('unmarked').textContent==='Fixture public phrase';
results.unknown=el('unknown').textContent==='Fixture untranslated text';
const occurrences=[el('display').textContent===pairs['Fixture public phrase'],node.nodeValue.trim()===pairs['Fixture introductory text'],link.textContent===pairs['Fixture link text'],strong.textContent===pairs['Fixture strong text'],el('unknown').textContent!=='Fixture untranslated text'];
document.body.dataset.fixtureRendered=occurrences.filter(Boolean).length+'/'+occurrences.length;
results.rendered=occurrences.filter(Boolean).length===4;
const homeParagraphs=[...document.querySelectorAll('[id^="home-paragraph-"]')];
results.homeParagraphRendering=homeParagraphs.length===3&&homeParagraphs.every((p,i)=>p.textContent.trim()===expectedHome[i]);
document.body.dataset.homeParagraphRendered=homeParagraphs.filter((p,i)=>p.textContent.trim()===expectedHome[i]).length+'/'+homeParagraphs.length;
const inventory=api.legacyRecoveryInventory();
results.recoveryInventory=inventory.distinctPairs===6&&inventory.occurrences===6&&inventory.renderedDistinctPairs===6&&inventory.renderedOccurrences===6&&inventory.publicVocabularyMarkedPairs===0&&inventory.categories.phrase>=4;
results.aggregateOnly=!JSON.stringify(inventory).includes('Fixture')&&inventory.reviewStatus==='unreviewed-unknown-provenance';
const repeat=document.createElement('p');repeat.setAttribute('data-i18n-display','');repeat.textContent='Fixture public phrase';document.body.append(repeat);
api.refresh();
results.lateMarkerExcluded=api.legacyRecoveryInventory().distinctPairs===6&&api.legacyRecoveryInventory().occurrences===6;
repeat.remove();
results.registryHostBoundary=api.registerRegistryDisplay('categories',el('display'),'Fixture public phrase')===false;
api.setLanguage('ar');api.setLanguage('fr');api.setLanguage('en');
results.homeParagraphRestore=homeParagraphs.every((p,i)=>p.textContent.replace(/\\s+/g,' ').trim()===homeSources[i]);
results.restore=formatted.innerHTML===original&&el('display').textContent==='Fixture public phrase'&&el('private').textContent==='Fixture private phrase';
await Promise.resolve();
results.legacyUnchanged=legacy===localStorage.getItem('vnv_translated_phrases_v2');
results.noRetention=Object.keys(JSON.parse(localStorage.getItem('vnv_page_dictionary_candidates_v1')||'{}')).length===0;
results.noNetwork=calls===0;
}catch(e){results.exception=false;document.body.dataset.error=String(e)}
document.body.dataset.details=JSON.stringify(results);
document.body.dataset.acceptance=Object.values(results).every(Boolean)?'PASS':'FAIL';
});
</script></body></html>`;
const server=http.createServer((req,res)=>{if(req.url==='/engine.js'){res.setHeader('Content-Type','text/javascript');res.end(source)}else if(req.url==='/'){res.setHeader('Content-Type','text/html');res.end(fixture)}else{res.statusCode=404;res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
try{
const result=await new Promise((resolve,reject)=>{let out='',err='';const child=spawn(chrome,['--headless=new','--no-sandbox','--disable-dev-shm-usage','--disable-background-networking','--virtual-time-budget=5000','--dump-dom','http://127.0.0.1:'+server.address().port+'/']);const timer=setTimeout(()=>child.kill('SIGKILL'),25000);child.stdout.on('data',x=>out+=x);child.stderr.on('data',x=>err+=x);child.on('error',e=>{clearTimeout(timer);reject(e)});child.on('close',status=>{clearTimeout(timer);resolve({status,out,err})})});
console.log('release',release,'home paragraphs rendered',result.out.match(/data-home-paragraph-rendered="([^"]+)"/)?.[1],'fixture rendered',result.out.match(/data-fixture-rendered="([^"]+)"/)?.[1],result.out.match(/data-details="([^"]+)"/)?.[1]);
if(result.status!==0||!result.out.includes('data-acceptance="PASS"')){console.error(result.out.slice(-3500),result.err.slice(-1000));process.exitCode=1}
}finally{server.close()}
