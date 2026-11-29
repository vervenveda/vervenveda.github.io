/* Khaemenes Mathematics Engine · Universal Bootstrap v1.1.0
   Canonical ownership guard and context contract.
   Rendering adapters may extend this object; no duplicate engine may mount. */
(()=>{"use strict";
if(window.KhaemenesMathEngine)return;

const VERSION="1.1.0";
const ROOT_SELECTOR='[data-khaemenes-math-engine],#khaemenesMathWorkspace';

function normalizeContext(input={}){
  return Object.freeze({
    version:VERSION,
    level:String(input.level||"unspecified"),
    courseId:String(input.courseId||""),
    unitId:String(input.unitId||""),
    lessonId:String(input.lessonId||""),
    evidenceMode:String(input.evidenceMode||"procedural"),
    assessmentMode:!!input.assessmentMode,
    closedBook:!!input.closedBook,
    tools:Array.isArray(input.tools)?Object.freeze([...input.tools]):Object.freeze([]),
    resources:Array.isArray(input.resources)?Object.freeze([...input.resources]):Object.freeze([]),
    masteryAuthority:String(input.masteryAuthority||"course-runtime")
  });
}

function findRoot(){
  return document.querySelector(ROOT_SELECTOR);
}

// Navigation-only companion: retain existing lesson and assessment tool owners.
let landingToolsPromise=null;
function ensureLandingTools(context){
 const path=location.pathname;
 if(context.assessmentMode||context.closedBook||context.unitId||context.lessonId||
 !/\/courses\/mathematics\/(pre-algebra|algebra-1|geometry|algebra-2)\/(?:index\.html)?$/i.test(path))return;
 if(document.getElementById("vnvClassToolsToolbar")||landingToolsPromise||[...document.scripts].some(s=>s.src.includes("vnv-class-tools-toolbar.js")))return;
 const load=(src,fragment)=>new Promise((resolve,reject)=>{
  const existing=[...document.scripts].find(s=>s.src.includes(fragment));
  if(existing){reject(Error("Existing toolbar owner will finish mounting"));return;}
  const s=document.createElement("script");s.src=src;s.async=false;
  s.onload=resolve;s.onerror=()=>reject(Error("Unable to load "+fragment));document.head.append(s);
 });
 landingToolsPromise=(async()=>{
  if(!window.KhaemenesClassToolsConfigV1)await load("https://vervenveda.com/Khaemenes_High.github.io/courses/mathematics/assets/math-landing-class-tools-v1.js?v=20261129-canonical-entrance","math-landing-class-tools-v1.js");
  if(!window.KhaemenesClassToolsConfigV1)throw Error("Mathematics landing tools configuration unavailable");
  if(window.VNVClassToolsToolbar){if(!window.VNVClassToolsToolbar.isMounted())await window.VNVClassToolsToolbar.mount();}
  else await load("https://vervenveda.com/assets/vnv-class-tools-toolbar.js?v=1.6.1","vnv-class-tools-toolbar.js");
 })().catch(error=>console.warn("Optional Mathematics landing tools:",error.message));
}
function mount(input={}){
  const root=findRoot();
  if(!root)return {ok:false,reason:"missing-root"};
  if(root.dataset.engineOwner && root.dataset.engineOwner!=="canonical"){
    return {ok:false,reason:"foreign-owner",owner:root.dataset.engineOwner};
  }
  root.dataset.khaemenesMathEngine=VERSION;
  root.dataset.engineOwner="canonical";
  root.classList.add("khaemenes-math-engine");
  document.documentElement.dataset.khaemenesMathEngineActive=VERSION;

  const context=normalizeContext(input);
  window.KhaemenesMathContext=context;
  root.dispatchEvent(new CustomEvent("khaemenes:math-engine-mounted",{bubbles:true,detail:context}));
  ensureLandingTools(context);
  return {ok:true,root,context};
}

function audit(){
  const root=findRoot();
  return Object.freeze({
    version:VERSION,
    roots:document.querySelectorAll(ROOT_SELECTOR).length,
    owner:root?.dataset.engineOwner||null,
    classTools:document.querySelectorAll("#vnvClassToolsToolbar").length,
    ecosystemToolbar:document.querySelectorAll("#vnvEcosystemUtilityDock").length,
    ticker333:document.querySelectorAll("#networkTicker,#vnv333NetworkTicker").length,
    autoTicker:document.querySelectorAll("#vnvTickerAutoPopulate").length,
    canonicalHeader:document.querySelectorAll("#vnvHeaderAutoPopulate,body > .site-header").length,
    profileToolbars:document.querySelectorAll(".student-profile-toolbar,.profile-toolbar,[data-student-profile-toolbar],[data-profile-toolbar]").length
  });
}

window.KhaemenesMathEngine=Object.freeze({version:VERSION,mount,audit,normalizeContext});
})();
