import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
const html=read('index.html');
const parts=JSON.parse(read('ecosystem/master-ecosystem-directory.json')).pageCatalog.parts;
const pages=parts.flatMap(path=>JSON.parse(read(path.slice(1))).pages);
function section(start,end){
  const i=html.indexOf(start),j=html.indexOf(end,i);
  assert.ok(i>=0 && j>i);
  return html.slice(i,j);
}

test('every education result is reachable once, with page jumps and filter resets',()=>{
  const nodes={};
  let focus;
  const $=id=>nodes[id]??={value:'',options:[],addEventListener(type,fn){this[type]=fn},
    replaceChildren(...options){this.options=options},focus(){focus=id},scrollIntoView(){}};
  vm.runInNewContext(section('const ECOSYSTEM_PAGE_LIMIT','const ECOSYSTEM_CATEGORY_LABELS')+
    section('function ecosystemPageSearchText','// Explicit handoff')+
    section('let indexPageNumber','function populateCompleteIndexRepositories')+
    section('$("ecosystemPageSearch")?.addEventListener','function ecosystemCategoryById'),
    {$,ECOSYSTEM_PAGE_CATALOG:pages,ECOSYSTEM_PAGE_CATALOG_READY:true,ECOSYSTEM_CATEGORY_LABELS:{},
      Option:class {constructor(text,value){this.value=value}},escapeHtml:String,escapeAttribute:String,
      registerDirectoryDisplay(){}});
  const category=$('ecosystemPageCategory'), jump=$('indexPage'), next=$('indexNext');
  const links=()=>Array.from($('ecosystemPageResults').innerHTML.matchAll(/href="([^"]+)"/g),m=>m[1]);
  category.value='education';
  category.change({});
  const expected=pages.filter(p=>p.category==='education').map(p=>p.url);
  const count=Math.ceil(expected.length/120);
  assert.equal(jump.options.length,count);
  assert.equal($('indexPrevious').disabled,true);
  const all=[];
  for(let i=1;i<=count;i++){
    assert.equal(jump.value,String(i));
    assert.equal(next.disabled,i===count);
    all.push(...links());
    if(i<count)next.click();
  }
  assert.deepEqual(all.sort(),expected.sort());
  assert.equal(focus,'ecosystemPageStatus');
  jump.change({target:{value:'3'}});
  $('indexPrevious').click();
  assert.equal(jump.value,'2');
  $('ecosystemPageRepo').change({});
  assert.equal(jump.value,'1');
  next.click();
  category.value='diplomacy';
  category.change({});
  assert.equal($('indexPager').hidden,true);
  assert.equal(links().length,pages.filter(p=>p.category==='diplomacy').length);
  $('ecosystemPageSearch').value='no-results-987654321';
  $('ecosystemPageSearch').input({});
  assert.equal(links().length,0);
  assert.equal($('indexJump').hidden,true);
  console.log(expected.length,'education results across',count,'pages');
});
