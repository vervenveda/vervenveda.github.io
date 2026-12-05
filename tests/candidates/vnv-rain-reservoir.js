// RAIN isolated reservoir. No automatic provider rights or publication authority.
(()=>{
"use strict";
if(window.VNVRainReservoir)return;
const DB="vnv-rain-reservoir-v1",STORE="pairs",MAX_VARIANTS=8;
const LANGS=new Set(["es","fr","ar","zh","de","ru","pt","hi","ja","ko","it","bn"]);
const PROVIDERS=new Set(["browser-translator","mymemory"]);
const norm=s=>String(s).replace(/\s+/g," ").trim();
const safe=s=>typeof s==="string"&&s===norm(s)&&s.length>=2&&s.length<=4000&&/[\p{L}]/u.test(s)&&!/(?:https?:\/\/|www\.|@|\b\d{5,}\b|[\u0000-\u001f\u007f<>])/i.test(s);
const stats={saved:0,duplicates:0,conflicts:0,withheld:0,storageFailures:0};
let dbPromise=null;
function open(){
 if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{
  const req=indexedDB.open(DB,1);
  req.onupgradeneeded=()=>{const store=req.result.createObjectStore(STORE,{keyPath:"key"});store.createIndex("language","to");store.createIndex("conflict","conflictCode");};
  req.onsuccess=()=>{req.result.onversionchange=()=>{req.result.close();dbPromise=null};resolve(req.result)};
  req.onerror=()=>reject(req.error);req.onblocked=()=>reject(Error("Reservoir blocked"));
 }).catch(e=>{dbPromise=null;throw e});
 return dbPromise;
}
function category(s){if(/^[\p{L}\p{M}’'-]+$/u.test(s))return "word";if((s.match(/[.!?。！？](?=\s|$)/g)||[]).length>1)return "paragraph";return /[.!?。！？]$/.test(s)?"sentence":"phrase"}
function permitted(provider,policy){
 // A deployment owner must explicitly supply reviewed permission, not infer it from API access.
 const grant=policy?.[provider];
 return grant?.allowLocalReuse===true&&typeof grant.reference==="string"&&grant.reference.trim().length>=8&&grant.reference.length<=300;
}
function valid(row,policy){return row?.from==="en"&&LANGS.has(row.to)&&PROVIDERS.has(row.provider)&&safe(row.source)&&safe(row.translation)&&row.source!==row.translation&&row.authorized===true&&row.sourceType==="audited-static-public-text"&&permitted(row.provider,policy)}
async function conserve(row,policy,stillAuthorized){
 if(!valid(row,policy)||typeof stillAuthorized!=="function"||!stillAuthorized()){stats.withheld++;return {ok:false,reason:"authorization"}}
 try{
  const db=await open();
  return await new Promise((resolve,reject)=>{
   const tx=db.transaction(STORE,"readwrite"),store=tx.objectStore(STORE),key=JSON.stringify([row.to,row.source]),req=store.get(key);
   let outcome={ok:false,reason:"authorization"};
   req.onsuccess=()=>{
    if(!stillAuthorized())return;
    const old=req.result,now=new Date().toISOString();
    const evidence={provider:row.provider,permissionReference:policy[row.provider].reference,release:String(row.release||"").slice(0,100),savedAt:now};
    if(!old){store.put({key,from:"en",to:row.to,source:row.source,category:category(row.source),status:"unreviewed",publicationApproved:false,conflictCode:0,variants:[{translation:row.translation,evidence:[evidence],occurrences:1}],createdAt:now});outcome={ok:true,kind:"saved"};return}
    if(old.status!=="unreviewed"||old.source!==row.source||old.to!==row.to||!Array.isArray(old.variants)){outcome={ok:false,reason:"invalid-existing"};return}
    const variant=old.variants.find(v=>v.translation===row.translation);
    if(variant){variant.occurrences=(Number.isSafeInteger(variant.occurrences)?variant.occurrences:0)+1;if(!variant.evidence.some(e=>e.provider===evidence.provider&&e.permissionReference===evidence.permissionReference)&&variant.evidence.length<8)variant.evidence.push(evidence);outcome={ok:true,kind:"duplicates"}}
    else if(old.variants.length<MAX_VARIANTS){old.variants.push({translation:row.translation,evidence:[evidence],occurrences:1});old.conflictCode=1;outcome={ok:true,kind:"conflicts"}}
    else{outcome={ok:false,reason:"variant-capacity"};return}
    old.lastSeenAt=now;store.put(old);
   };
   tx.oncomplete=()=>{if(outcome.ok)stats[outcome.kind]++;else stats.withheld++;resolve(outcome)};
   tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||Error("aborted"));
  });
 }catch{stats.storageFailures++;return {ok:false,reason:"storage"}}
}
async function status(){
 try{const db=await open();return await new Promise((resolve,reject)=>{const tx=db.transaction(STORE,"readonly"),store=tx.objectStore(STORE),count=store.count(),conflicts=store.index("conflict").count(1);tx.oncomplete=()=>resolve({...stats,records:count.result,conflictedRecords:conflicts.result,publicationApproved:false});tx.onerror=()=>reject(tx.error)})}
 catch{return {...stats,records:null,conflictedRecords:null,publicationApproved:false}}
}
// No runtime lookup or export authority in this increment.
window.VNVRainReservoir=Object.freeze({conserve,status});
})();
