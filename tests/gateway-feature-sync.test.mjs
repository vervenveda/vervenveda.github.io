import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
const code=html.slice(html.indexOf('let featuredIndex ='),html.indexOf('$("destinationCount").textContent'));
function fixture(){
  const nodes={},calls=[],timers=new Map();
  let observer,lang='es',seq=0;
  const $=id=>nodes[id]??={classList:{toggle(){},add(){},remove(){},contains(){return true}},
    setAttribute(k,v){this[k]=v},removeAttribute(){},focus(){},querySelector:$,
    contains(){return false},matches(){return false},addEventListener(k,v){this[k]=v}};
  const pool=['One','Two'].map(title=>({title,desc:title+' description',category:'Education',subgroup:'Apps',url:'https://example.org/'+title}));
  const motion=$('motion'),document=$('document');
  motion.matches=false;
  document.documentElement={lang:'en'};document.body=$('body');
  const window={matchMedia:()=>motion,clearInterval(){},setInterval:()=>1,
    setTimeout(fn){timers.set(++seq,fn);return seq},clearTimeout:id=>timers.delete(id),
    VNVLanguage:{getLanguage:()=>lang,registerRegistryDisplay(kind,node,source){calls.push([kind,source]);node.textContent=lang+' '+source},finishRegistryDisplay(){}}};
  const ctx=vm.createContext({window,document,$,FEATURE_POOL:pool,FEATURE_MEDIA:{},escapeHtml:String,
    queueMicrotask,requestAnimationFrame:f=>f(),isKnownNonEmbeddable:()=>false,HTMLElement:class {},
    MutationObserver:class {constructor(fn){observer=fn}observe(){}disconnect(){observer=null}}});
  const run=s=>vm.runInContext(s,ctx);
  run(code+';initFeaturedShowcase()');
  return {$,run,calls,motion,document,timers,update:()=>observer(),language(code){lang=code;document['vnv:language-change']()}};
}
test('pause cancels pending animation and preview mirrors late display translations only',()=>{
  const {$,run,calls,timers,update,language}=fixture();
  assert.equal(calls.length,6);
  const link=$('featureOpenButton').href;
  run('advanceFeature()');
  assert.equal(timers.size,1);
  $('featurePauseButton').click();
  assert.equal(timers.size,0);
  assert.equal($('featurePauseButton').textContent,'Reproducir');
  $('featurePreviewButton').click();
  assert.equal($('viewerFullLink').href,link);
  assert.equal($('viewerTitle').textContent,$('featureTitle').textContent);
  $('featureDescription').textContent='Nouvelle description';
  language('fr');update();
  assert.equal($('viewerDescription').textContent,'Nouvelle description');
  assert.equal($('featurePauseButton').textContent,'Lire');
  assert.equal(calls.length,6);
  run('startFeatureTimer()');
  assert.equal(run('featureTimer'),0);
});
test('reduced motion allows manual rotation with fresh registration and destination',()=>{
  const {$,run,calls,motion,language}=fixture();
  const old=run('currentFeature');
  motion.matches=true;motion.change();language('ar');
  assert.equal($('featurePauseButton').textContent,'التالي');
  $('featurePauseButton').click();
  assert.equal(run('featureTimer'),0);
  assert.notEqual($('featureOpenButton').href,old.url);
  assert.equal(calls.length,12);
  assert.equal($('featureTitle').textContent,'ar '+run('currentFeature.title'));
  run('registerFeatureTranslation(FEATURE_POOL.find(x=>x!==currentFeature),null)');
  assert.equal(calls.length,12);
});
