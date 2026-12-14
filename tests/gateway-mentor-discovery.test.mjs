import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const html=read('index.html');
const master=JSON.parse(read('ecosystem/master-ecosystem-directory.json'));
const mentors=['zelle','archaemenes','eiren','hope','aurora'].map(id=>
  master.entries.find(entry=>entry.id==='mentor-'+id));
function part(start,end){
  const i=html.indexOf(start),j=html.indexOf(end,i);
  assert.ok(i>=0 && j>i);
  return html.slice(i,j);
}

test('approved mentor gateways appear once in folder, complete index and menu search',async()=>{
  const ctx=vm.createContext({URL,location:{href:'https://vervenveda.com/'},$:()=>null,
    console:{info(){},warn(...args){assert.fail(args.join(' '))}},
    fetchPublicRegistryJson:async path=>JSON.parse(read(path.slice(1)))});
  const run=code=>vm.runInContext(code,ctx);
  run(part('let SITES =','const $ = id')+
      part('function searchableText','function validateSiteRegistry')+
      part('let ECOSYSTEM_DIRECTORY =','async function fetchPublicRegistryJson')+
      part('async function loadCanonicalNavigation','function registerDirectoryDisplay')+
      part('const CATALOG_CLASSIFICATION_OVERRIDES','async function loadEcosystemPageCatalog')+
      part('function branchDirectoryItems','function registerPublicMenu')+
      'function search(term){'+part('const matches = SITES.filter','if(!matches.length && !pageMatches.length)')+
      'return [...matches,...pageMatches]}');
  const folder=()=>run('branchDirectoryItems({special:"mentors"}).flatMap(section=>section.items)');
  const once=(items,e)=>assert.equal(items.filter(item=>item.url===e.url).length,1,e.id);
  for(const e of mentors) once(folder(),e);
  await run('loadCanonicalNavigation()');
  const items=folder();
  assert.ok(!items.some(i=>i.registryId?.startsWith('country-')));
  for(const e of mentors) once(items,e);
  const pages=master.pageCatalog.parts.flatMap(path=>JSON.parse(read(path.slice(1))).pages);
  ctx.pages=pages;
  run('ECOSYSTEM_PAGE_CATALOG=includeMentorGateways(pages.map(classifiedCatalogPage).filter(Boolean));ECOSYSTEM_PAGE_CATALOG_READY=true');
  const catalog=run('includeMentorGateways(ECOSYSTEM_PAGE_CATALOG)');
  for(const e of mentors){
    once(catalog,e);
    once(ctx.search(e.id.slice(7)),e);
    assert.equal(catalog.find(p=>p.url===e.url).repo,e.repository);
  }
  console.log('Searchable pages',catalog.length);
});
