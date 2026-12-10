import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
const root=new URL('../',import.meta.url);
const read=p=>readFileSync(new URL(p,root),'utf8');
const c=JSON.parse(read('contracts/VNV_UNIVERSAL_PAGE_CONTRACT_V1.json'));
test('CORE01A: one canonical owner for each shared component; no duplicate header/menu',()=>{
 assert.equal(c.schema,'vnv-universal-page-contract-v1');
 for(const path of Object.values(c.owners)) assert.ok(existsSync(new URL(path,root)),path);
 assert.equal(c.owners.header,c.owners.menu);
 assert.equal(c.componentRules.headerInstances,1);
 assert.equal(c.componentRules.menuInstances,1);
 assert.equal(c.componentRules.autoTickerInstances,1);
 assert.equal(c.componentRules.leftToolbarInstances,1);
 assert.equal(c.componentRules.rightToolbarInstances,1);
 assert.equal(c.componentRules.duplicatesAllowed,false);
 assert.equal(c.componentRules.menuPrincipalFolders,12);
 assert.deepEqual(c.componentRules.tickerOrder,['333','auto']);
 assert.equal(c.componentRules.overlay.aboveBothTickers,true);
 assert.equal(c.componentRules.overlay.immediate,true);
 assert.ok(c.componentRules.overlay.verifiedGatewayOpenZIndex>c.componentRules.overlay.verifiedAutoTickerZIndex);
 assert.deepEqual(c.componentRules.overlay.transitionProperties,['opacity','visibility']);
});
test('CORE01B: children-only omission, explicit page-level profile, universal header retained',()=>{
 const s=c.profiles.standard,k=c.profiles.children;
 assert.equal(s.ticker333,true);assert.equal(k.ticker333,false);
 assert.equal(s.embeddedTranslator,true);assert.equal(k.embeddedTranslator,false);
 for(const p of [s,k]){
  assert.equal(p.universalHeader,true);assert.equal(p.autoTicker,true);assert.equal(p.branchedMenu,true);
  assert.equal(p.rightToolbar,'ecosystem-six-controls');
  assert.equal(p.hero.eyebrowPx,33);assert.equal(p.hero.descriptorPx,24);
 }
 assert.deepEqual(k.gradeBands,['PreK','K','1','2','3']);
 assert.equal(s.hero.titlePx,66);assert.equal(k.hero.titlePx,77);
 assert.equal(k.imageIconPx,66);assert.equal(k.adjacentIdenticalColors,false);assert.equal(k.visibleButtonText,true);
 assert.match(c.scope.classification,/page-level/);
 assert.match(c.scope.unclassified,/do not automatically mutate/);
 assert.match(c.scope.protectedAssessment,/closed-book/);
});
test('CORE01: reading, symmetry and landing-page contracts are explicit',()=>{
 const r=c.reading,d=c.design,a=c.academyLanding;
 assert.equal(r.defaultPx,18);assert.equal(r.minimumPx,16);
 assert.deepEqual(r.lineHeight,{min:1.65,max:1.75});
 assert.deepEqual(r.fontWeight,{min:400,max:444});
 assert.deepEqual(r.lineLengthCharacters,{min:60,max:75,approximate:true});
 assert.equal(r.sectionTitleFont,'Cinzel');
 assert.deepEqual(r.instructionalFonts,['Brandon Grotesque','Nunito']);
 assert.equal(r.paragraphAlignment,'left');assert.equal(r.sectionTitleAlignment,'center');
 assert.equal(r.footerExceptionPx,14);assert.equal(c.profiles.standard.footer.fontPx,14);
 assert.equal(d.radiusPx,7);assert.equal(d.allButtonsSymmetrical,true);assert.equal(d.cardGridEven,true);assert.equal(d.cardGridSymmetrical,true);
 assert.equal(d.sixControlGrid.controls,6);
 assert.match(c.componentRules.toolbarButtonDimensions,/equal computed width and height/);
 assert.deepEqual(a.accessButtons,['Learner Profile','Parent Profile','Enrollment']);
 assert.equal(a.aboutSections,1);assert.deepEqual(a.courseFeatures,{count:4,rows:2,columns:2,popups:true,verifiedLinks:true});
 assert.equal(c.runtimeCertification,'not-performed');
});
