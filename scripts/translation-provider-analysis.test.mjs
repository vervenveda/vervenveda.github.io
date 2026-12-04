import assert from 'node:assert/strict';
import {reconcile,syntheticReports} from './translation-provider-analysis.mjs';
const reports=syntheticReports(),result=reconcile(reports);
assert.equal(result.cases,18);assert.equal(result.matchedDeliveredCases,17);assert.equal(result.productionRenderedCoverage,null);
assert.equal(result.groups[1].counts.unavailable,1);assert.equal(result.groups[1].attempted,17);assert.equal(result.groups[2].medianAttemptMs,null);
assert.equal(result.groups[0].meanQualityPercent,null);
for(const mutate of [r=>r[0].corpusSha256='bad',r=>r[0].rows.pop(),r=>r[0].rows[0].source='wrong',r=>r[0].rows[0].elapsedMs=-1,r=>r[1].provider=r[0].provider,r=>r[0].rows[0].translation=null]){const copy=structuredClone(reports);mutate(copy);assert.throws(()=>reconcile(copy))}
const review={schema:'vnv-provider-review-v1',corpusSha256:reports[0].corpusSha256,language:'fr',rows:reports.map(r=>({provider:r.provider,id:r.rows[1].id,translation:r.rows[1].translation,scores:{meaning:2,terminology:2,grammar:1,completeness:2}}))};
const scored=reconcile(reports,review);assert.equal(scored.commonReviewedCases,1);assert.equal(scored.groups[0].commonReviewedQualityPercent,87.5);
review.rows[0].translation='different';assert.throws(()=>reconcile(reports,review));
console.log('SYNTHETIC_PROVIDER_ANALYSIS=PASS; no live translations measured');
