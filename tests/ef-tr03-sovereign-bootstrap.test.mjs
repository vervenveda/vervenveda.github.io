import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
const source=readFileSync(new URL("../assets/vnv-language.js",import.meta.url),"utf8");
const index=readFileSync(new URL("../index.html",import.meta.url),"utf8");
const code=source.slice(source.indexOf("let sovereignActivation=null;"),source.indexOf("function init(){"));
function fixture({offline=false,report,fail=false,noLoader=false}={}){
 let calls=0,refresh=0;
 const window=noLoader?{}:{KhaemenesTranslatorLoader:{async ensure(options){calls++;assert.equal(options.full,true);assert.equal(options.upgradeLegacyCore,true);if(fail)throw Error("unavailable");return report||{mode:"complete",canonicalCore:true,version:"1.1.2",records:Array.from({length:7},(_,i)=>({key:String(i),state:"loaded"}))}}}};
 const document={documentElement:{dataset:{}},body:{}};
 const ctx=vm.createContext({window,document,OFFLINE_ONLY:offline,translateTree(){refresh++},translatePageTitle(){},updateCoverage(){}});
 vm.runInContext(code,ctx);
 return {run:()=>vm.runInContext("activateSovereignResources()",ctx),status:()=>vm.runInContext("sovereignResourceStatus.state",ctx),document,calls:()=>calls,refresh:()=>refresh};
}
test("full mode is requested once and refreshes current page",async()=>{const f=fixture();await Promise.all([f.run(),f.run()]);assert.equal(f.calls(),1);assert.equal(f.refresh(),1);assert.equal(f.status(),"complete");assert.equal(f.document.documentElement.dataset.vnvTranslatorAuthority,"linguistics")});
test("incomplete resource report cannot claim full authority",async()=>{const f=fixture({report:{mode:"complete",canonicalCore:true,records:[{key:"dictionary",state:"unavailable"}]}});await f.run();assert.equal(f.status(),"partial");assert.equal(f.document.documentElement.dataset.vnvTranslatorAuthority,undefined)});
test("loader rejection preserves fallback",async()=>{const f=fixture({fail:true});await f.run();assert.equal(f.status(),"local-fallback")});
test("offline-only without loader performs no injection",async()=>{const f=fixture({offline:true,noLoader:true});await f.run();assert.equal(f.status(),"offline-local-fallback")});
test("gateway uses one activation owner and pinned release",()=>{assert.ok(index.includes("khaemenes-translator-loader.js?v=1.1.2"));assert.ok(index.includes("vnv-language.js?v=20261203-universal-rc11"));assert.ok(!index.includes('id="vnv-linguistics-canonical-resource-handoff"'))});
test("provider entry points await sovereign activation and coverage separates eligibility",()=>{assert.match(source,/async function completeMissingTranslations\(options=\{\}\)\{\s*const requestedLanguage=lang;\s*await activateSovereignResources\(\)/);assert.match(source,/async function completeWithInstalledModel\(selected,interactive=false\)\{\s*await activateSovereignResources\(\)/);assert.ok(source.includes("eligibleUntranslatedOccurrences,ineligibleUntranslated"));assert.ok(source.includes("PAGE_PRIVATE_SELECTOR"));});
