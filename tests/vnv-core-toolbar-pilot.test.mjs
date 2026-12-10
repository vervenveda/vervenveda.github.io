import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const css=read('assets/vnv-core-toolbar-pilot.css');
const js=read('assets/vnv-core-toolbar-pilot.js');
test('pilot CSS is scoped; fixed tile and toggle dimensions; no global selectors',()=>{
 assert.match(css,/data-vnv-core-toolbar-pilot="v1"/);
 assert.match(css,/height:44px!important;min-height:44px!important;max-height:44px!important/);
 assert.match(css,/width:72px!important;min-width:72px!important;max-width:72px!important/);
 assert.match(css,/repeat\(2,minmax\(0,1fr\)\)/);
 assert.ok(!/display\s*:\s*none/.test(css));
});
function fixture({enabled=true,narrow=true}={}){
 let callbacks={},windowCallbacks={};
 function control(id,expanded){return {id,expanded,clicks:0,getAttribute(k){return k==='aria-expanded'?String(this.expanded):null},click(){this.clicks++;this.expanded=!this.expanded},closest(){return this}}}
 const left=control('vnvClassToolsToggle',false),right=control('vnvEcosystemDockToggle',true);
 const document={body:{dataset:{vnvCoreToolbarPilot:enabled?'v1':'off'}},getElementById(id){return id===left.id?left:id===right.id?right:null},addEventListener(type,fn,capture){callbacks[type]=fn;assert.equal(capture,true)}};
 const window={matchMedia:()=>({matches:narrow}),addEventListener(type,fn){windowCallbacks[type]=fn}};
 vm.runInNewContext(js,{document,window});
 return {left,right,click(target){callbacks.click({target});target.click()},resize(){windowCallbacks.resize()}};
}
test('narrow pilot switches open toolbar without hiding or replacing controls',()=>{
 const f=fixture();f.click(f.left);assert.equal(f.left.expanded,true);assert.equal(f.right.expanded,false);
 f.click(f.right);assert.equal(f.right.expanded,true);assert.equal(f.left.expanded,false);
 f.left.expanded=true;f.resize();assert.equal(f.right.expanded,false);
});
test('desktop and non-opt-in pages keep existing interaction',()=>{
 for(const opts of [{narrow:false},{enabled:false}]){
  const f=fixture(opts);f.click(f.left);assert.equal(f.right.expanded,true);assert.equal(f.right.clicks,0);
 }
});
