import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const read = path => readFileSync(new URL('../'+path,import.meta.url),'utf8');
const html = read('index.html');
const master = JSON.parse(read('ecosystem/master-ecosystem-directory.json'));
const active = master.entries.filter(e=>e.directoryVisible && e.access==='free-public' && e.status==='active' && e.category!=='gateway');
function section(start,end){
  const i=html.indexOf(start), j=html.indexOf(end,i);
  assert.ok(i>=0 && j>i);
  return html.slice(i,j);
}

test('filters match all public categories and select every diplomacy page',()=>{
  const options=new Map();
  const filter={add(o){assert.ok(!options.has(o.value));options.set(o.value,o.text)}};
  const pages=master.pageCatalog.parts.flatMap(path=>JSON.parse(read(path.slice(1))).pages);
  const ctx={Option:class {constructor(text,value){Object.assign(this,{text,value})}},
    $:id=>id==='ecosystemPageCategory'?filter:null,ECOSYSTEM_PAGE_CATALOG:pages};
  vm.runInNewContext(section('const ECOSYSTEM_CATEGORY_LABELS','const NAV_GROUP_BY_CATEGORY')+
    section('function ecosystemPageSearchText','// Explicit handoff'),ctx);
  assert.deepEqual(new Set(options.keys()),new Set(active.map(e=>e.category)));
  assert.equal(options.get('diplomacy'),'World & Diplomacy');
  filter.value='diplomacy';
  const expected=pages.filter(p=>p.category==='diplomacy');
  assert.ok(expected.length);
  assert.deepEqual(ctx.completeIndexMatches().filtered,expected);
});

test('peer gateways share a panel, with Escape returning focus to the opener',()=>{
  const events={},nodes={};
  let focused;
  const $=id=>nodes[id]??={focus(){focused=id},addEventListener(type,handler){events[id+type]=handler},
    contains(){return true},getBoundingClientRect(){return {top:200,bottom:400}}};
  const peers=active.filter(e=>e.category==='diplomacy');
  const ctx={$,ECOSYSTEM_DIRECTORY:[{id:'diplomacy',label:'World & Diplomacy',groups:[{title:'Gateways',items:peers}]},{id:'education',label:'Education'}],
    activeEcosystemCategory:null,escapeAttribute:String,escapeHtml:String,registerDirectoryDisplay(){},
    document:{querySelectorAll:()=>[],addEventListener(type,fn){events[type]=fn}},
    window:{innerHeight:800},requestAnimationFrame:fn=>fn(),getComputedStyle:()=>({getPropertyValue:()=>''})};
  vm.runInNewContext(section('function ecosystemCategoryById','document.querySelectorAll("[data-group-browse]")')+'renderEcosystemDirectory()',ctx);
  const grid=$('ecosystemCategoryGrid').innerHTML;
  assert.match(grid,/href="#ecosystemDirectoryPanel"\s+data-open-panel/);
  assert.match(grid,/href="https:\/\/vervenveda.com\/KhaemenesAcademy_Home.github.io\/"/);
  const link={closest:()=>({dataset:{categoryShell:'diplomacy'}}),hasAttribute:()=>true,focus(){focused='opener'}};
  const click=()=>events.ecosystemCategoryGridclick({target:{closest:()=>link},preventDefault(){}});
  click();click();
  assert.equal(focused,'ecosystemPanelHeading');
  assert.equal($('ecosystemDirectoryPanel').hidden,false);
  for(const peer of peers)assert.ok($('ecosystemPanelGrid').innerHTML.includes(peer.url));
  nodes.menuOverlay=nodes.adminGate={classList:{contains:()=>false}};
  events.keydown({key:'Escape'});
  assert.equal($('ecosystemDirectoryPanel').hidden,true);
  assert.equal(focused,'opener');
});
