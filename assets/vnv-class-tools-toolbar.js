/* Verve N Veda · Universal Class Tools Toolbar v1.6.4
   Canonical lower-left learning-tools companion to vnv-ecosystem-toolbar.js.
   Idempotent. Directory-backed. Navigation only; no grading/mastery mutations. */
(()=>{
"use strict";
const API_KEY="VNVClassToolsToolbar";
const LEGACY_API_KEY="KhaemenesClassToolsToolbarV1";
const CONFIG_KEY="KhaemenesClassToolsConfigV1";
const ROOT_ID="vnvClassToolsToolbar";
const STYLE_ID="vnvClassToolsToolbarStyles";
const DIRECTORY_URLS=Object.freeze([
 "https://vervenveda.com/ecosystem/master-ecosystem-directory.json",
 "https://khaemenesacademy.github.io/vervenveda.github.io/ecosystem/master-ecosystem-directory.json"
]);
const MATHEMATICS_ARCHIVE_URLS=Object.freeze([
 "https://khaemenesacademy.github.io/vervenveda.github.io/ecosystem/learning-tools/mathematics.json",
 "https://vervenveda.com/ecosystem/learning-tools/mathematics.json"
]);

const HIGH_DEFAULT=Object.freeze({
 id:"high-school",
 match:()=>/\/grades\/grade-(09|10|11|12)\/student-profile\/(?:index\.html)?$/i.test(location.pathname)||/\/courses\/mathematics\/(?:pre-algebra|algebra-1|geometry|algebra-2)\/units\/unit-\d{1,2}\//i.test(location.pathname),
 toggleLabel:"Tools",
 ariaLabel:"Class tools",
 tools:[
  {type:"lesson-games",label:"Games",sub:"Lesson practice",fallbackHref:"games/"},
  {type:"materials",label:"Materials",sub:"Videos & printables"},
  {type:"notes",label:"Notes",sub:"Study workspace"},
  {type:"link",label:"Parent",sub:"Family support",href:"https://vervenveda.com/Khaemenes_Academy.github.io/family/"},
  {type:"ecosystem-link",label:"Search",sub:"Search ecosystem",ecosystemId:"plera",fallbackHref:"https://vervenveda.com/PLERASearch.github.io/"},
  {type:"help",label:"Instructions",sub:"How to use tools"}
 ],
 materials:{
  title:"Learning Materials",
  intro:"Open your current lesson first so its games, approved videos, printables and class-specific tools stay matched to what you are learning.",
  links:[
   {label:"Open Daily Lessons",href:"daily-lessons/"},
   {label:"Scientific Calculator",ecosystemId:"pro-calculator",fallbackHref:"https://vervenveda.github.io/proresource_hub.github.io/Protools/Khaemenes_Scientific_Calculator/"}
  ]
 },
 help:{
  title:"How Class Tools Work",
  paragraphs:[
   "<strong>Lessons stay primary.</strong> Games and videos reinforce classwork; they do not replace written work or mastery checks.",
   "<strong>Printables stay connected.</strong> Open the current lesson to use the worksheet or evidence page that belongs with it.",
   "<strong>Assessment rules still apply.</strong> Use calculators and other tools only when that assessment allows them."
  ]
 }
});

let directoryPromise=null;
let mathematicsArchivePromise=null;
let controller=null;

const esc=value=>String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const cfg=()=>window[CONFIG_KEY]&&typeof window[CONFIG_KEY]==="object"?window[CONFIG_KEY]:HIGH_DEFAULT;
const routeAllowed=c=>{
 if(c.match instanceof RegExp)return c.match.test(location.pathname);
 if(typeof c.match==="function")return !!c.match(location);
 if(Array.isArray(c.paths))return c.paths.some(p=>location.pathname.includes(String(p)));
 return c===HIGH_DEFAULT?HIGH_DEFAULT.match.test(location.pathname):true;
};
const activeEntry=e=>e&&e.directoryVisible===true&&e.access==="free-public"&&e.status==="active"&&typeof e.url==="string";

// Public reads only: bound each origin, including response body retrieval.
const PUBLIC_READ_TIMEOUT_MS=4000;
const FAILED_READ_RETRY_MS=30000;
let directoryRetryAt=0;
let mathematicsArchiveRetryAt=0;
async function fetchPublicToolJson(url,timeoutMs=PUBLIC_READ_TIMEOUT_MS){
 const request=new AbortController();
 const timer=setTimeout(()=>request.abort(),timeoutMs);
 try{
  const r=await fetch(url,{cache:"no-store",credentials:"omit",signal:request.signal});
  if(!r.ok)throw Error("HTTP "+r.status);
  return await r.json();
 }finally{clearTimeout(timer)}
}
async function directory(){
 if(directoryPromise&&(!directoryRetryAt||Date.now()<directoryRetryAt))return directoryPromise;
 directoryRetryAt=0;
 directoryPromise=(async()=>{
  for(const url of DIRECTORY_URLS){
   try{
    const data=await fetchPublicToolJson(url);
    if(Array.isArray(data?.entries))return data.entries.filter(activeEntry);
   }catch{}
  }
  directoryRetryAt=Date.now()+FAILED_READ_RETRY_MS;
  console.warn("VNV Class Tools directory unavailable; local fallbacks remain active.");
  return [];
 })();
 return directoryPromise;
}
async function mathematicsArchive(){
 if(mathematicsArchivePromise&&(!mathematicsArchiveRetryAt||Date.now()<mathematicsArchiveRetryAt))return mathematicsArchivePromise;
 mathematicsArchiveRetryAt=0;
 mathematicsArchivePromise=(async()=>{
  for(const url of MATHEMATICS_ARCHIVE_URLS){
   try{
    const data=await fetchPublicToolJson(url);
    if(Array.isArray(data?.games))return data;
   }catch{}
  }
  mathematicsArchiveRetryAt=Date.now()+FAILED_READ_RETRY_MS;
  console.warn("VNV mathematics learning-tools archive unavailable; normal fallbacks remain active.");
  return {games:[],shared_tools:[]};
 })();
 return mathematicsArchivePromise;
}
function mathematicsLessonContext(){
 const path=location.pathname;
 const courseMatch=path.match(/\/courses\/mathematics\/(pre-algebra|algebra-1|geometry|algebra-2)\//i);
 if(!courseMatch)return null;
 const unit=(window.PAGE_REF?.unit)||(path.match(/\/unit-(\d{1,2})\//i)||[])[1];
 let lesson=(window.PAGE_REF?.lesson)||document.body?.dataset?.lesson||null;
 if(!lesson){
  const after=path.split(/\/lessons\//i)[1]||"";
  lesson=(after.match(/(?:lesson-)?(\d{1,2})(?:[-/.]|$)/i)||[])[1]||null;
 }
 if(!unit||!lesson)return null;
 return {course:courseMatch[1].toLowerCase(),unit:String(unit).padStart(2,"0"),lesson:String(lesson).padStart(2,"0")};
}
async function matchingLessonGames(){
 const context=mathematicsLessonContext();
 if(!context)return {context:null,links:[]};
 const archive=await mathematicsArchive(),links=[];
 for(const game of archive.games||[]){
  const placement=(game.placements||[]).find(p=>String(p.course).toLowerCase()===context.course&&String(p.unit).padStart(2,"0")===context.unit&&String(p.lesson).padStart(2,"0")===context.lesson);
  if(!placement||!game.url)continue;
  const url=new URL(game.url,location.href);
  const query=new URLSearchParams(String(placement.query||"").replace(/^\?/,""));
  query.forEach((value,key)=>url.searchParams.set(key,value));
  if(!url.searchParams.has("course"))url.searchParams.set("course",context.course.replace(/-/g,""));
  if(!url.searchParams.has("unit"))url.searchParams.set("unit",context.unit);
  if(!url.searchParams.has("lesson"))url.searchParams.set("lesson",context.lesson);
  if(placement.mode&&!url.searchParams.has("mode"))url.searchParams.set("mode",placement.mode);
  links.push({label:game.title||game.id,href:url.href,mode:placement.mode||""});
 }
 return {context,links};
}
async function matchingLessonResources(){
 const context=mathematicsLessonContext();
 if(!context)return {context:null,tools:[],materials:[]};
 const archive=await mathematicsArchive();
 const matches=(records,urlField)=>((records||[]).map(record=>{
  const placement=(record.placements||[]).find(p=>String(p.course).toLowerCase()===context.course&&String(p.unit).padStart(2,"0")===context.unit&&String(p.lesson).padStart(2,"0")===context.lesson);
  if(!placement)return null;
  const href=record[urlField]||record.url||"";
  return {id:record.id,title:record.title||record.id,type:record.type||"",status:record.status||"",href,placement};
 }).filter(Boolean));
 return {context,tools:matches(archive.tools,"url").filter(x=>x.href),materials:matches(archive.materials,"public_url")};
}
async function resolveEcosystemId(id,fallback=""){
 const entries=await directory();
 const hit=entries.find(e=>e.id===id);
 return hit?.url||fallback||"";
}
function filtered(entries,filter={}){
 const types=new Set((filter.types||[]).map(String));
 const ids=new Set((filter.ids||[]).map(String));
 return entries.filter(e=>{
  if(filter.category&&e.category!==filter.category)return false;
  if(filter.repository&&e.repository!==filter.repository)return false;
  if(types.size&&!types.has(e.type))return false;
  if(ids.size&&!ids.has(e.id))return false;
  if(filter.titleIncludes&&!String(e.title).toLowerCase().includes(String(filter.titleIncludes).toLowerCase()))return false;
  return true;
 }).slice(0,Number(filter.limit)||12);
}
function removeDuplicates(){
 [...document.querySelectorAll("#"+ROOT_ID)].slice(1).forEach(n=>n.remove());
 [...document.querySelectorAll("#"+STYLE_ID)].slice(1).forEach(n=>n.remove());
}
function isMounted(){return !!document.getElementById(ROOT_ID)}
function installStyle(){
 if(document.getElementById(STYLE_ID))return;
 const s=document.createElement("style");s.id=STYLE_ID;s.textContent=[
  '#vnvClassToolsToolbar{position:fixed;left:max(12px,env(safe-area-inset-left));bottom:max(12px,env(safe-area-inset-bottom));z-index:2147482400;width:min(240px,calc(100vw - 24px));font:400 16px/1.4 "Brandon Grotesque","Avenir Next",Arial,sans-serif}',
  '#vnvClassToolsToggle{min-height:44px;padding:4px 12px;border:1px solid #202724;border-radius:7px;background:#202724;color:#fffdf3;font:400 16px/1.2 "Nunito","Brandon Grotesque","Avenir Next",Arial,sans-serif;box-shadow:none;cursor:pointer}',
  '#vnvClassToolsPanel{margin-top:6px;padding:7px;border:1px solid #202724;border-radius:7px;background:rgba(255,253,243,.98);box-shadow:none;backdrop-filter:blur(10px)}',
  '#vnvClassToolsPanel[hidden],#vnvClassToolsPanel [hidden]{display:none!important}',
  '#vnvClassToolsPanel .vct-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px}',
  '#vnvClassToolsPanel .vct-tool{box-sizing:border-box;display:flex;min-width:0;min-height:44px;padding:4px;flex-direction:column;align-items:center;justify-content:center;gap:0;border:1px solid #202724;border-radius:7px;background:#fffdf3;color:#202724;text-align:center;text-decoration:none;cursor:pointer;font:400 16px/1.2 "Nunito","Brandon Grotesque","Avenir Next",Arial,sans-serif}',
  '#vnvClassToolsPanel .vct-tool strong{font:400 16px/1.2 "Nunito","Brandon Grotesque","Avenir Next",Arial,sans-serif;color:#202724}',
  '#vnvClassToolsPanel .vct-tool span{display:none!important}',
  '#vnvClassToolsPanel .vct-pop{margin-top:7px;padding:12px;border:1px solid #b48b45;border-radius:7px;background:#fffaf0;color:#243038;max-height:42vh;overflow:auto}',
  '#vnvClassToolsPanel .vct-pop h2{margin:0 0 7px;font:400 20px/1.3 Cinzel,Georgia,serif}',
  '#vnvClassToolsPanel .vct-pop p{margin:7px 0;font-size:16px;line-height:1.5}',
  '#vnvClassToolsPanel .vct-links{display:grid;gap:6px;margin-top:9px}',
  '#vnvClassToolsPanel .vct-links a{display:block;min-height:44px;box-sizing:border-box;padding:10px;border:1px solid #b48b45;border-radius:7px;background:#243038;color:#fff8e9;text-align:center;text-decoration:none;font-size:16px}',
  '#vnvClassToolsToolbar :is(button,a):focus-visible{outline:3px solid #e0bf83;outline-offset:3px}',
  '#vnvClassToolsToggle,#vnvClassToolsPanel .vct-grid>:is(button,a){white-space:nowrap!important;overflow:hidden;text-overflow:ellipsis}',
  '#vnvClassToolsToolbar:is([data-vnv-class-tools-config="high-school-math-landing"],[data-vnv-class-tools-config="higher-learning-math-landing"],[data-vnv-class-tools-config="high-school-english-landing"],[data-vnv-class-tools-config="high-school-social-studies-landing"],[data-vnv-class-tools-config="high-school-science-landing"],[data-vnv-class-tools-config="life-skills-landing"],[data-vnv-class-tools-config="high-school-psychology-landing"]){width:min(240px,calc(100vw - 24px))!important}',
  '#vnvClassToolsToolbar:is([data-vnv-class-tools-config="high-school-math-landing"],[data-vnv-class-tools-config="higher-learning-math-landing"],[data-vnv-class-tools-config="high-school-english-landing"],[data-vnv-class-tools-config="high-school-social-studies-landing"],[data-vnv-class-tools-config="high-school-science-landing"],[data-vnv-class-tools-config="life-skills-landing"],[data-vnv-class-tools-config="high-school-psychology-landing"]) #vnvClassToolsToggle{box-sizing:border-box!important;width:72px!important;min-width:72px!important;height:44px!important;min-height:44px!important;padding:4px!important}',
  '#vnvClassToolsToolbar:is([data-vnv-class-tools-config="high-school-math-landing"],[data-vnv-class-tools-config="higher-learning-math-landing"],[data-vnv-class-tools-config="high-school-english-landing"],[data-vnv-class-tools-config="high-school-social-studies-landing"],[data-vnv-class-tools-config="high-school-science-landing"],[data-vnv-class-tools-config="life-skills-landing"],[data-vnv-class-tools-config="high-school-psychology-landing"]) #vnvClassToolsPanel{padding:7px!important;border:1px solid rgba(180,139,69,.48)!important;background:rgba(255,253,248,.97)!important}',
  '#vnvClassToolsToolbar:is([data-vnv-class-tools-config="high-school-math-landing"],[data-vnv-class-tools-config="higher-learning-math-landing"],[data-vnv-class-tools-config="high-school-english-landing"],[data-vnv-class-tools-config="high-school-social-studies-landing"],[data-vnv-class-tools-config="high-school-science-landing"],[data-vnv-class-tools-config="life-skills-landing"],[data-vnv-class-tools-config="high-school-psychology-landing"]) .vct-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:5px!important}',
  '#vnvClassToolsToolbar:is([data-vnv-class-tools-config="high-school-math-landing"],[data-vnv-class-tools-config="higher-learning-math-landing"],[data-vnv-class-tools-config="high-school-english-landing"],[data-vnv-class-tools-config="high-school-social-studies-landing"],[data-vnv-class-tools-config="high-school-science-landing"],[data-vnv-class-tools-config="life-skills-landing"],[data-vnv-class-tools-config="high-school-psychology-landing"]) .vct-grid .vct-tool{min-height:44px!important;padding:4px!important;border:1px solid rgba(23,57,47,.35)!important;background:#f5f8f6!important;color:#17392f!important;font:400 16px/1.2 "Nunito","Brandon Grotesque","Avenir Next",Arial,sans-serif!important}',
  '#vnvClassToolsToolbar:is([data-vnv-class-tools-config="high-school-math-landing"],[data-vnv-class-tools-config="higher-learning-math-landing"],[data-vnv-class-tools-config="high-school-english-landing"],[data-vnv-class-tools-config="high-school-social-studies-landing"],[data-vnv-class-tools-config="high-school-science-landing"],[data-vnv-class-tools-config="life-skills-landing"],[data-vnv-class-tools-config="high-school-psychology-landing"]) .vct-grid .vct-tool strong{font:400 16px/1.2 "Nunito","Brandon Grotesque","Avenir Next",Arial,sans-serif!important;color:#17392f!important}',
  '#vnvClassToolsToolbar:is([data-vnv-class-tools-config="high-school-math-landing"],[data-vnv-class-tools-config="higher-learning-math-landing"],[data-vnv-class-tools-config="high-school-english-landing"],[data-vnv-class-tools-config="high-school-social-studies-landing"],[data-vnv-class-tools-config="high-school-science-landing"],[data-vnv-class-tools-config="life-skills-landing"],[data-vnv-class-tools-config="high-school-psychology-landing"]) [data-vct-translator-panel] [data-vnv-language-mount]{display:block!important}',
  '#vnvClassToolsToolbar:is([data-vnv-class-tools-config="high-school-math-landing"],[data-vnv-class-tools-config="higher-learning-math-landing"],[data-vnv-class-tools-config="high-school-english-landing"],[data-vnv-class-tools-config="high-school-social-studies-landing"],[data-vnv-class-tools-config="high-school-science-landing"],[data-vnv-class-tools-config="life-skills-landing"],[data-vnv-class-tools-config="high-school-psychology-landing"]) [data-vct-translator-panel] #vnv-language-switch{width:100%!important;margin:0!important;box-sizing:border-box!important}',
  '@media(max-width:700px){#vnvClassToolsToolbar{left:max(12px,env(safe-area-inset-left));right:auto;bottom:max(12px,env(safe-area-inset-bottom));width:min(240px,calc(100vw - 24px))}#vnvClassToolsPanel{max-height:min(58dvh,420px);overflow-y:auto;overscroll-behavior:contain}#vnvClassToolsPanel .vct-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}',
  /* Elementary preset alone inherits the gateway ecosystem-directory charcoal / parchment skin.
     Preserve the 240px canonical dock and the right-side toolbar's compact 44px tile geometry. */
  '#vnvClassToolsToolbar[data-vnv-class-tools-config="elementary"]{width:min(240px,calc(100vw - 24px))!important;left:max(12px,env(safe-area-inset-left))!important;right:auto!important;bottom:max(12px,env(safe-area-inset-bottom))!important}',
  '#vnvClassToolsToolbar[data-vnv-class-tools-config="elementary"] #vnvClassToolsPanel{padding:7px!important;border:1px solid rgba(180,139,69,.48)!important;border-radius:7px!important;background:rgba(255,253,248,.97)!important}',
  '#vnvClassToolsToolbar[data-vnv-class-tools-config="elementary"] .vct-grid{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:5px!important}',
  '#vnvClassToolsToolbar[data-vnv-class-tools-config="elementary"] .vct-grid .vct-tool{min-height:44px!important;padding:4px!important;gap:0!important;border:1px solid #171a19!important;border-radius:7px!important;background:linear-gradient(180deg,#343837,#272b2a)!important;color:#f4f0e7!important;font:400 16px/1.2 "Brandon Grotesque","Avenir Next",Arial,sans-serif!important;white-space:nowrap!important}',
  '#vnvClassToolsToolbar[data-vnv-class-tools-config="elementary"] .vct-grid .vct-tool strong{font:400 16px/1.2 "Brandon Grotesque","Avenir Next",Arial,sans-serif!important;color:#f4f0e7!important;white-space:nowrap!important}',
  '#vnvClassToolsToolbar[data-vnv-class-tools-config="elementary"] .vct-grid .vct-tool span{display:none!important}',
  '#vnvClassToolsToolbar[data-vnv-class-tools-config="elementary"] .vct-grid .vct-tool:hover,#vnvClassToolsToolbar[data-vnv-class-tools-config="elementary"] .vct-grid .vct-tool:focus-visible{background:linear-gradient(180deg,#3d4240,#2b302e)!important;color:#fff!important;transform:translateY(-1px)}',
  'html:root body #vnvClassToolsToolbar{position:fixed!important;inset:auto auto max(12px,env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left))!important;margin:0!important;padding:0!important;box-sizing:border-box!important;text-align:left!important;display:flex!important;flex-direction:column-reverse!important;align-items:flex-start!important;gap:6px!important}',
  'html:root body #vnvClassToolsToolbar #vnvClassToolsToggle{box-sizing:border-box!important;display:grid!important;place-items:center!important;align-self:flex-start!important;float:none!important;margin:0!important;width:72px!important;min-width:72px!important;max-width:72px!important;height:44px!important;min-height:44px!important;max-height:44px!important;padding:4px!important;border:1px solid #b48b45!important;border-radius:7px!important;background:#202724!important;color:#fffdf3!important;font:400 16px/1.2 Nunito,Arial,sans-serif!important}',
  'html:root body #vnvClassToolsToolbar #vnvClassToolsPanel{box-sizing:border-box!important;width:100%!important;margin:0!important}',
  '@media(max-width:380px){html:root body #vnvClassToolsToolbar{left:8px!important;bottom:8px!important}}',
  'html:root body #vnvClassToolsToolbar #vnvClassToolsPanel{padding:7px!important;border:1px solid rgba(180,139,69,.48)!important;border-radius:7px!important;background:rgba(255,253,248,.97)!important;max-height:min(60dvh,420px);overflow:auto;overscroll-behavior:contain}',
  'html:root body #vnvClassToolsToolbar #vnvClassToolsPanel .vct-grid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:5px!important;margin:0!important}',
  'html:root body #vnvClassToolsToolbar #vnvClassToolsPanel .vct-grid[data-vct-columns="2"]{grid-template-columns:repeat(2,minmax(0,1fr))!important;width:calc((100% - 5px)*2/3)!important}',
  'html:root body #vnvClassToolsToolbar #vnvClassToolsPanel .vct-grid+.vct-grid{margin-top:5px!important}',
  'html:root body #vnvClassToolsToolbar #vnvClassToolsPanel .vct-grid .vct-tool{box-sizing:border-box!important;display:flex!important;align-items:center!important;justify-content:center!important;width:100%!important;min-width:0!important;height:44px!important;min-height:44px!important;max-height:44px!important;padding:4px!important;white-space:nowrap!important;overflow:hidden!important;text-align:center!important;border-radius:7px!important;letter-spacing:0!important}',
  'html:root body #vnvClassToolsToolbar #vnvClassToolsPanel .vct-grid .vct-tool strong{display:block!important;max-width:100%!important;min-width:0!important;overflow:hidden!important;text-overflow:ellipsis!important;font:400 16px/1.2 Nunito,Arial,sans-serif!important;letter-spacing:0!important}',
  '@media print{html:root body #vnvClassToolsToolbar{display:none!important}}'
 ].join("");
 (document.head||document.documentElement).append(s);
}
async function materialLinks(c){
 const out=[];
 for(const item of c.materials?.links||[]){
  const href=item.ecosystemId?await resolveEcosystemId(item.ecosystemId,item.fallbackHref):item.href;
  if(href)out.push({label:item.label||"Open",href});
 }
 return out;
}
function appendResourceLink(box,label,href){
 const a=document.createElement("a");a.href=href;a.textContent=label;box.append(a);return a;
}
async function renderLessonMaterials(root,c,mats){
 const panel=root.querySelector("[data-vct-materials-panel]"),box=panel?.querySelector(".vct-links");
 if(!panel||!box)return;
 const matched=await matchingLessonResources();
 box.replaceChildren();
 if(!matched.context){
  mats.forEach(x=>appendResourceLink(box,x.label,x.href));
  return;
 }
 panel.querySelector("p").textContent="Unit "+Number(matched.context.unit)+" · Lesson "+Number(matched.context.lesson)+" · matched tools and materials";
 for(const item of matched.tools)appendResourceLink(box,"Tool · "+item.title,item.href);
 const ready=matched.materials.filter(x=>x.href);
 for(const item of ready){
  let href=item.href;
  try{
   const url=new URL(href,location.href);
   url.searchParams.set("course",matched.context.course);
   url.searchParams.set("unit",matched.context.unit);
   url.searchParams.set("lesson",matched.context.lesson);
   if(item.placement?.lesson_title)url.searchParams.set("title",item.placement.lesson_title);
   href=url.href;
  }catch{}
  appendResourceLink(box,"Material · "+item.title,href);
 }
 const pending=matched.materials.filter(x=>!x.href);
 if(pending.length){
  const note=document.createElement("p");
  note.textContent="Matched Academy materials: "+pending.map(x=>x.title).join(" · ")+". These are indexed and will open here after the public template viewer is attached.";
  box.append(note);
 }
 if(!matched.tools.length&&!matched.materials.length){
  const note=document.createElement("p");note.textContent="No additional ProReSources companion is registered for this lesson.";box.append(note);
 }
}
function compactLabel(t){
 const raw=String(t.shortLabel||t.label||"Tool").trim();
 const dictionary={languages:"Lang",linguistics:"Ling",electives:"Elect",learning:"Learn",research:"Study",creative:"Create",calculator:"Calc",instructions:"Guide",materials:"Study",translate:"Lang",translator:"Lang",vocabulary:"Vocab",assessment:"Quiz",assessments:"Quiz",resources:"Tools",portfolio:"Work",schedule:"Plan",directory:"Index",profile:"Profile",student:"Student",teacher:"Teach",enrollment:"Enroll",settings:"Setup",games:"Games",offline:"Offline",support:"Support",updates:"Updates",parent:"Parent"};
 const words=raw.match(/[\p{L}\p{N}]+/gu)||[];
 const word=words[0]||"Tool";
 return dictionary[raw.toLowerCase()]||dictionary[word.toLowerCase()]||(Array.from(word).length<=7?word:"Tool");
}
function gridHTML(tools){
 const groups=[];
 // Use three columns for complete six-tool sets, two for even remainders.
 for(let i=0;i<tools.length;i+=6){const part=tools.slice(i,i+6);groups.push('<div class="vct-grid" data-vct-columns="'+(part.length===6?3:2)+'">'+part.map((t,j)=>toolHTML(t,i+j)).join("")+'</div>');}
 return groups.join("");
}
async function resolvedTools(c){
 const out=[];
 for(const tool of (c.tools||[])){
  const copy={...tool};
  if(copy.type==="ecosystem-link"){
   copy.href=await resolveEcosystemId(copy.ecosystemId,copy.fallbackHref);
   copy.type="link";
  }
  out.push(copy);
 }
 // Six tiles per full grid. A final partial grid uses two columns; an odd
 // count receives one functional Help tile, never an empty or duplicate tile.
 if(out.length%2)out.push({type:"grid-help",label:"Guide",sub:"View the complete tool names and instructions"});
 return out;
}
function toolHTML(t,i){
 const full=String(t.label||"Tool"), short=compactLabel(t);
 const attrs=' aria-label="'+esc(full+(t.sub?" — "+t.sub:""))+'" title="'+esc(full)+'"';
 const body='<strong>'+esc(short)+'</strong><span>'+esc(t.sub||"")+'</span>';
 if(t.type==="grid-help")return '<button class="vct-tool"'+attrs+' type="button" data-vct-grid-help>'+body+'</button>';
 if(t.type==="link")return '<a class="vct-tool"'+attrs+' href="'+esc(t.href||"#")+'">'+body+'</a>';
 if(t.type==="lesson-games")return '<button class="vct-tool"'+attrs+' type="button" data-vct-lesson-games="'+i+'">'+body+'</button>';
 if(t.type==="materials")return '<button class="vct-tool"'+attrs+' type="button" data-vct-materials>'+body+'</button>';
 if(t.type==="notes")return '<button class="vct-tool"'+attrs+' type="button" data-vct-notes>'+body+'</button>';
 if(t.type==="help")return '<button class="vct-tool"'+attrs+' type="button" data-vct-help>'+body+'</button>';
 if(t.type==="translator")return '<button class="vct-tool"'+attrs+' type="button" data-vct-translator>'+body+'</button>';
 if(t.type==="ecosystem-list")return '<button class="vct-tool"'+attrs+' type="button" data-vct-list="'+i+'">'+body+'</button>';
 return '<button class="vct-tool"'+attrs+' type="button" data-vct-action="'+esc(t.action||"")+'">'+body+'</button>';
}
function pop(title,intro,attrs=""){
 return '<div class="vct-pop" '+attrs+' hidden><h2>'+esc(title)+'</h2><p>'+esc(intro||"")+'</p><div class="vct-links"></div></div>';
}
async function mount(){
 const c=cfg();if(!routeAllowed(c)||!document.body)return false;
 removeDuplicates();
 if(isMounted()){document.documentElement.dataset.vnvClassTools="mounted";return true;}
 if(controller)controller.abort();controller=new AbortController();
 installStyle();
 const tools=await resolvedTools(c);
 const mats=await materialLinks(c);
 const root=document.createElement("aside");root.id=ROOT_ID;root.dataset.vnvClassToolsConfig=String(c.id||"custom");root.setAttribute("aria-label",c.ariaLabel||"Class tools");
 root.innerHTML='<button id="vnvClassToolsToggle" type="button" aria-expanded="false" aria-controls="vnvClassToolsPanel">'+esc(c.toggleLabel||"Tools")+'</button>'+
  '<section id="vnvClassToolsPanel" hidden aria-label="'+esc(c.ariaLabel||"Class tools")+' menu">'+
   gridHTML(tools)+
   '<div class="vct-pop" data-vct-grid-help-panel hidden><h2>Tool Guide</h2><p>These shortcuts are specific to this page.</p><ul>'+tools.filter(t=>t.type!=="grid-help").map(t=>'<li>'+esc(compactLabel(t))+' — '+esc(t.label||"Tool")+(t.sub?' · '+esc(t.sub):'')+'</li>').join("")+'</ul></div>'+
   pop("Lesson Games","Games matched to the mathematics lesson you are currently studying.",'data-vct-lesson-games-panel')+
   pop(c.materials?.title||"Learning Materials",c.materials?.intro||"Open the materials that match your class.",'data-vct-materials-panel')+
   '<div class="vct-pop" data-vct-help-panel hidden><h2>'+esc(c.help?.title||"How Class Tools Work")+'</h2>'+(c.help?.paragraphs||[]).map(p=>'<p>'+String(p)+'</p>').join("")+'</div>'+
   pop("Ecosystem Tools","Approved public tools from the Verve N Veda ecosystem directory.",'data-vct-directory-panel')+
   '<div class="vct-pop" data-vct-translator-panel hidden><h2>Language & Translator</h2><p>Use the canonical Verve N Veda language controls for this page.</p><div data-vnv-language-mount></div></div>'+
  '</section>';
 document.body.append(root);
 const toggle=root.querySelector("#vnvClassToolsToggle"),panel=root.querySelector("#vnvClassToolsPanel");
 await renderLessonMaterials(root,c,mats);
 let panelRevision=0;
 const hidePops=()=>{
  panelRevision++;
  root.querySelectorAll(".vct-pop").forEach(p=>p.hidden=true);
 };
 const setOpen=open=>{panel.hidden=!open;toggle.setAttribute("aria-expanded",open?"true":"false");if(!open)hidePops()};
 toggle.addEventListener("click",()=>setOpen(panel.hidden),{signal:controller.signal});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!panel.hidden){setOpen(false);toggle.focus()}},{signal:controller.signal});
 root.querySelectorAll("[data-vct-lesson-games]").forEach(btn=>btn.addEventListener("click",async()=>{
  const t=tools[Number(btn.dataset.vctLessonGames)],match=await matchingLessonGames();
  if(!match.context){
   if(t?.fallbackHref)location.href=new URL(t.fallbackHref,location.href).href;
   return;
  }
  const p=root.querySelector("[data-vct-lesson-games-panel]"),box=p.querySelector(".vct-links");
  hidePops();box.replaceChildren();
  for(const item of match.links){
   const a=document.createElement("a");a.href=item.href;a.textContent=item.label;box.append(a);
  }
  if(!match.links.length){
   const note=document.createElement("p");note.textContent="No canonical game is registered for this lesson yet.";box.append(note);
  }
  p.querySelector("p").textContent="Unit "+Number(match.context.unit)+" · Lesson "+Number(match.context.lesson)+" · matched practice";
  p.hidden=false;
 },{signal:controller.signal}));
 root.querySelector("[data-vct-grid-help]")?.addEventListener("click",()=>{const p=root.querySelector("[data-vct-grid-help-panel]");const open=p.hidden;hidePops();p.hidden=!open},{signal:controller.signal});
 root.querySelector("[data-vct-materials]")?.addEventListener("click",()=>{const p=root.querySelector("[data-vct-materials-panel]");const open=p.hidden;hidePops();p.hidden=!open},{signal:controller.signal});
 root.querySelector("[data-vct-help]")?.addEventListener("click",()=>{const p=root.querySelector("[data-vct-help-panel]");const open=p.hidden;hidePops();p.hidden=!open},{signal:controller.signal});
 root.querySelector("[data-vct-translator]")?.addEventListener("click",()=>{
  const p=root.querySelector("[data-vct-translator-panel]"),mount=p?.querySelector("[data-vnv-language-mount]");if(!p||!mount)return;
  const open=p.hidden;hidePops();p.hidden=!open;
  if(open){
   const lang=document.getElementById("vnv-language-switch");
   if(lang&&lang.parentNode!==mount)mount.append(lang);
  }
 },{signal:controller.signal});
 root.querySelector("[data-vct-notes]")?.addEventListener("click",()=>{
  if(typeof c.openNotes==="function"){c.openNotes({root,setOpen});return}
  const trigger=document.querySelector('[data-profile-dialog-for="my-profile-extras"],[data-profile-dialog-for="study-studio"],button[aria-controls*="study" i],a[href*="study" i]');
  if(trigger){setOpen(false);trigger.click();return}
  const target=document.querySelector("#my-profile-extras,#studyStudio,[data-study-studio]");
  if(target){setOpen(false);target.scrollIntoView({behavior:"smooth",block:"start"});return}
  if(c.notesHref)location.href=new URL(c.notesHref,location.href).href;
 },{signal:controller.signal});
 root.querySelectorAll("[data-vct-list]").forEach(btn=>btn.addEventListener("click",async()=>{
  const t=tools[Number(btn.dataset.vctList)],p=root.querySelector("[data-vct-directory-panel]"),box=p.querySelector(".vct-links");
  hidePops();box.replaceChildren();
  const revision=panelRevision, signal=controller.signal;
  const entries=filtered(await directory(),t.filter||{});
  if(revision!==panelRevision || panel.hidden || signal.aborted) return;
  entries.forEach(e=>{const a=document.createElement("a");a.href=e.url;a.textContent=e.title;box.append(a)});
  if(!entries.length){const note=document.createElement("p");note.textContent="No approved directory tools match this view.";box.append(note)}
  p.hidden=false;
 },{signal:controller.signal}));
 root.querySelectorAll("[data-vct-action]").forEach(btn=>btn.addEventListener("click",()=>{
  const fn=c.actions?.[btn.dataset.vctAction];if(typeof fn==="function")fn({root,setOpen,button:btn});
 },{signal:controller.signal}));
 document.documentElement.dataset.vnvClassTools="mounted";
 document.documentElement.dataset.vnvClassToolsConfig=String(c.id||"custom");
 return true;
}
function unmount(){if(controller)controller.abort();document.getElementById(ROOT_ID)?.remove();document.documentElement.dataset.vnvClassTools="unmounted";}
const api=Object.freeze({version:"1.6.4",mount,unmount,isMounted,directory,mathematicsArchive,matchingLessonGames,matchingLessonResources});
window[API_KEY]=api;window[LEGACY_API_KEY]=api;
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",()=>void mount(),{once:true});
else void mount();
})();