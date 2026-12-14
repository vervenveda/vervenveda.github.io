import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const read=file=>readFileSync(new URL('../'+file,import.meta.url),'utf8');
const html=read('index.html');
const tools=read('assets/vnv-class-tools-toolbar.js');

test('student ticker copies follow learner and fallback without changing adult links',()=>{
 const label='Enrolled Students Enter Here';
 const entry={addEventListener(){},getAttribute:()=>label};
 const events={},links=[];
 const document={getElementById:()=>entry,querySelectorAll:()=>links.filter(x=>x.dataset.studentDoor)};
 const window={addEventListener:(key,fn)=>events[key]=fn,VNVGatewayBootstrap:{
  mountTicker:()=>({querySelectorAll:()=>links})
 }};
 let learner={learnerId:'a',stage:'higher'};
 const localStorage={getItem:key=>JSON.stringify(key.includes('active')?'a':{learners:{a:learner}})};
 const run=script=>vm.runInNewContext(script,{document,window,localStorage});
 run(html.split('<script id="vnv-enrolled-student-direct-profile">')[1].split('</script>')[0]);
 for(const textContent of [label,label,label,'Enrolled Adults Enter Here']){
  links.push({textContent,href:entry.href,dataset:{}});
 }
 const mount=html.indexOf('const ticker=window.VNVGatewayBootstrap?.mountTicker()');
 run(html.slice(html.lastIndexOf('(()=>{',mount),html.indexOf('</script>',mount)));
 learner.stage='high';learner.grade=9;
 events.storage({key:'khaemenes_family_registry_v1'});
 for(const link of links.slice(0,3))assert.match(link.href,/grade-09\/student-profile\/$/);
 learner=null;events.pageshow();
 for(const link of links.slice(0,3))assert.match(link.href,/family\/$/);
 assert.match(links[3].href,/adult\/$/);
});

test('delayed tool responses cannot combine categories or reopen a closed panel',async()=>{
 let release;
 const pending=new Promise(resolve=>release=resolve);
 const links=[],box={replaceChildren(){links.length=0},append:a=>links.push(a.textContent)};
 const pop={hidden:true,querySelector:()=>box};
 const buttons=[0,1].map(i=>({dataset:{vctList:i},addEventListener(k,fn){this.click=fn}}));
 const root={querySelectorAll:s=>s==='.vct-pop'?[pop]:buttons,querySelector:()=>pop};
 const ctx=vm.createContext({root,controller:new AbortController(),panel:{hidden:false},
  tools:[{filter:{category:'Learn'}},{filter:{category:'Study'}}],directory:()=>pending,
  filtered:(_,f)=>[{title:f.category}],document:{createElement:()=>({})}});
 vm.runInContext(tools.slice(tools.indexOf('let panelRevision'),tools.indexOf(' const setOpen=open'))+
  tools.slice(tools.indexOf('root.querySelectorAll("[data-vct-list]")'),tools.indexOf('root.querySelectorAll("[data-vct-action]")')),ctx);
 const a=buttons[0].click(),b=buttons[1].click();
 release([]);await Promise.all([a,b]);assert.deepEqual(links,['Study']);
 const c=buttons[0].click();vm.runInContext('hidePops()',ctx);await c;
 assert.equal(pop.hidden,true);assert.deepEqual(links,[]);
});
