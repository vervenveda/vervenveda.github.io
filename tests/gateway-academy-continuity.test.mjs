import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const read=name=>readFileSync(new URL('../'+name,import.meta.url),'utf8');
const html=read('index.html');
const master=JSON.parse(read('ecosystem/master-ecosystem-directory.json'));
const classify=vm.runInNewContext(html.slice(html.indexOf('const CATALOG_CLASSIFICATION_OVERRIDES'),html.indexOf('function isMentorGateway'))+';classifiedCatalogPage',{URL});
test('reviewed fallback links, registry and older public snapshots agree',()=>{
  const ids=['academy-diploma','academy-homeschool','academy-transcript','higher-career-assess',
    'higher-career-mentor','higher-directory-agi','higher-ged','higher-science','higher-scholar-entry'];
  const fallback=JSON.parse(html.match(/let ECOSYSTEM_DIRECTORY = (.*);/)[1]);
  const destinations=fallback.flatMap(c=>c.groups.flatMap(g=>g.items.map(i=>i.url)));
  const pages=master.pageCatalog.parts.flatMap(path=>JSON.parse(read(path.slice(1))).pages);
  for(const id of ids){
    const e=master.entries.find(x=>x.id===id);
    assert.equal(new URL(e.url).origin,'https://vervenveda.com');
    assert.ok(destinations.includes(e.url),id);
    const page=pages.find(x=>x.path===e.path && x.repo===e.repository.split('/')[1]);
    assert.equal(classify(page).url,e.url,id);
    const old=e.url.replace('vervenveda.com','vervenveda.github.io')+'?lang=fr#help';
    assert.equal(classify({...page,url:old}).url,e.url+'?lang=fr#help');
  }
  const untouched='https://vervenveda.github.io/Khaemenes_Academy.github.io/unreviewed.html';
  assert.equal(classify({url:untouched}).url,untouched);
});
