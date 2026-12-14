import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const html=read('index.html');
const {parts,publicPageCount:count}=JSON.parse(read('ecosystem/master-ecosystem-directory.json')).pageCatalog;
const shards=parts.map(path=>JSON.parse(read(path.slice(1))));
function section(a,b){
 const i=html.indexOf(a),j=html.indexOf(b,i);
 assert.ok(i>=0 && j>i);
 return html.slice(i,j);
}
function setup(){
 let saved,writes=0;
 const cache={put:async(key,r)=>{saved=r;writes++},match:async()=>saved?.clone()};
 const ctx=vm.createContext({URL,Response,location:{href:'https://vervenveda.com/'},console:{warn(){}},
  caches:{open:async()=>cache},fetchPublicRegistryJson:async path=>shards[parts.indexOf(path)]});
 vm.runInContext(section('const ALLOWED_HOSTS','const $ = id')+
   section('let ECOSYSTEM_DIRECTORY =','let activeEcosystemCategory')+
   section('function directoryUrlKey','function initialsForDirectory')+
   section('function isMentorGateway','async function loadEcosystemPageCatalog'),ctx);
 return {ctx,cache,writes:()=>writes};
}
test('real public catalog survives one failed part and missing master, then recovers',async()=>{
 const {ctx,writes,cache}=setup();
 const live=await ctx.resolveCatalog(parts,count);
 assert.equal(live.pages.length,count);
 assert.equal(live.notice,'');
 await new Promise(resolve=>setImmediate(resolve));
 assert.equal(writes(),1);
 const stored=await (await cache.match()).json();
 assert.deepEqual(Object.keys(stored).sort(),['count','parts','shards']);
 assert.deepEqual(Object.keys(stored.shards[0].pages[0]).sort(),['category','path','repo','source','title','url']);
 const fetch=ctx.fetchPublicRegistryJson;
 ctx.fetchPublicRegistryJson=async path=>{if(path===parts[1])throw Error('offline');return fetch(path)};
 for(const paths of [parts,[]]){
  const fallback=await ctx.resolveCatalog(paths,count);
  assert.match(fallback.notice,/saved public index/);
  assert.deepEqual(Array.from(fallback.pages,p=>p.url),Array.from(live.pages,p=>p.url));
  assert.equal(ctx.includeMentorGateways(fallback.pages).length,count+5);
 }
 assert.equal(writes(),1);
 ctx.fetchPublicRegistryJson=fetch;
 assert.equal((await ctx.resolveCatalog(parts,count)).notice,'');
});
test('mismatched, duplicate and invalid snapshots cannot replace or bypass validation',async()=>{
 const {ctx,cache,writes}=setup();
 const broken=structuredClone(shards);
 const check=()=>ctx.validateCatalog({parts,count,shards:broken});
 broken[1].generatedAt='invalid';assert.throws(check,/generation/);
 broken[1].generatedAt=broken[0].generatedAt;
 broken[0].pages[0].url=broken[0].pages[1].url;assert.throws(check,/duplicate/);
 broken[0].pages[0].url='https://invalid.example/';assert.throws(check,/invalid/);
 cache.match=async()=>Response.json({parts,count,shards:broken});
 const result=await ctx.resolveCatalog(parts,count+1);
 assert.equal(writes(),0);
 assert.ok(result.limited && result.pages.length>100);
 assert.ok(result.pages.every(p=>ctx.validatedPublicDirectoryUrl(p.url)));
});
test('disabled storage keeps live search usable and first-offline search limited',async()=>{
 const {ctx}=setup();
 ctx.caches=undefined;
 assert.equal((await ctx.resolveCatalog(parts,count)).notice,'');
 const limited=await ctx.resolveCatalog([],null);
 assert.equal(limited.limited,true);
 assert.ok(limited.pages.some(p=>p.title.includes('Eiren')));
 console.log('Built-in searchable destinations',limited.pages.length);
});
