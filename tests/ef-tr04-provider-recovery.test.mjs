import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
const source=readFileSync(new URL("../assets/vnv-language.js",import.meta.url),"utf8");
const html=readFileSync(new URL("../index.html",import.meta.url),"utf8");
const start=source.indexOf("  let done=0,failed=0,machine=null");
const end=source.indexOf("  translateTree(document.body);translatePageTitle();updateCoverage();",start);
assert.ok(start>=0&&end>start);
const code=source.slice(start,end);
async function fixture({consent="yes",offline=false,interactive=false,remoteValue="Bonjour",browserValue="Salut",approve=true,changed=false,known=false}={}){
 const calls=[],saved=[],node={nodeValue:"Hello"},el={};
 const ctx={target:"fr",lang:"fr",generation:1,translationGeneration:1,translationStop:false,OFFLINE_ONLY:offline,options:{interactive},remaining:["Hello"],originals:new Map([["Hello",[{el,node,key:"text"}]]]),normalize:s=>String(s).trim(),sensitiveCandidate:()=>false,eligibleTextDisplay:()=>true,eligibleDisplaySource:()=>true,translate:()=>known?"Bonjour":null,getConsent:()=>consent,requestOnlineConsent:()=>{calls.push("consent");consent=approve?"yes":"no";return approve},localTranslator:async()=>{calls.push("browser-init");return {translate:async()=>{calls.push("browser");return browserValue},destroy(){}}},onlineTranslate:async(t,l,guard)=>{assert.equal(guard(),true);calls.push("remote");if(changed)node.nodeValue="changed";return remoteValue},providerMetrics:{browserAttempts:0,myMemorySuccess:0,browserSuccess:0,failedPhrases:0},cacheTranslation:(...args)=>saved.push(args),translateTree(){},updateProgress(){},document:{body:{}},setTimeout:fn=>fn()};
 await vm.runInNewContext("(async()=>{"+code+"})()",ctx);
 return {calls,saved};
}
test("sovereign match sends no provider requests",async()=>{assert.deepEqual((await fixture({known:true})).calls,[])});
test("consented MyMemory precedes optional browser",async()=>{const f=await fixture();assert.deepEqual(f.calls,["remote"]);assert.equal(f.saved[0][3],"mymemory")});
test("remote failure recovers via browser",async()=>{const f=await fixture({remoteValue:null});assert.deepEqual(f.calls,["remote","browser-init","browser"]);assert.equal(f.saved[0][3],"browser-translator")});
test("offline-only never invokes remote or consent",async()=>{const f=await fixture({offline:true,interactive:true,browserValue:null});assert.deepEqual(f.calls,["browser-init","browser"]);assert.equal(f.saved.length,0)});
test("interactive browser failure can obtain explicit consent",async()=>{const f=await fixture({consent:null,interactive:true,browserValue:null});assert.deepEqual(f.calls,["browser-init","browser","consent","remote"]);assert.equal(f.saved[0][3],"mymemory")});
test("background failure never prompts or sends without consent",async()=>{const f=await fixture({consent:null,browserValue:null});assert.deepEqual(f.calls,["browser-init","browser"]);assert.equal(f.saved.length,0)});
test("changed source is not retained or sent to fallback",async()=>{const f=await fixture({changed:true,remoteValue:null});assert.deepEqual(f.calls,["remote"]);assert.equal(f.saved.length,0)});
test("gateway enrollment links explicitly marked, admin excluded",()=>{assert.match(html,/<a[^>]*data-i18n-public[^>]*>Enrolled Students Enter Here<\/a>/);assert.doesNotMatch(html,/<button[^>]*id="adminEntry"[^>]*data-i18n-public/);assert.ok(html.includes("20261203-universal-rc11"))});
