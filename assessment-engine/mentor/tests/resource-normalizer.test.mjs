import test from "node:test";
import assert from "node:assert/strict";
import { normalizeMentorResource } from "../discovery/resource-normalizer.js";

test("policy metadata survives normalization", () => {
  const normalized = normalizeMentorResource({
    id: "news",
    title: "Current News",
    url: "https://example.invalid/news",
    mentorEligible: true,
    requiresFreshnessCheck: true,
    dynamicContent: true,
    requiresPreferenceMatch: ["faith"],
    requiresAccountAwareness: true,
    sensitiveTopics: ["election"],
    externalInformation: true,
    policyTags: ["current-info"]
  }, {
    owner: "vervenveda",
    name: "sample",
    fullName: "vervenveda/sample",
    classification: "research-information"
  }, {
    sourceId: "sample.source",
    mentorSearchable: true,
    classification: "research-information",
    audiences: ["high"]
  });

  assert.equal(normalized.requiresFreshnessCheck, true);
  assert.equal(normalized.dynamicContent, true);
  assert.deepEqual(normalized.requiresPreferenceMatch, ["faith"]);
  assert.equal(normalized.requiresAccountAwareness, true);
  assert.deepEqual(normalized.sensitiveTopics, ["election"]);
  assert.equal(normalized.externalInformation, true);
  assert.equal(normalized.policy.requiresFreshnessCheck, true);
});

test("learning, authority, learner-boundary, and high-stakes metadata survive normalization", () => {
  const normalized = normalizeMentorResource({
    id: "firmament-home",
    title: "Firmament",
    url: "https://vervenveda.com/firmament.github.io/",
    mentorEligible: true,
    resourceType: "hub",
    learningValue: "supplemental",
    curricularWeight: "supplemental",
    learningObjectives: ["organize evidence", "review sources"],
    subjects: ["civics", "law"],
    highStakesDomain: "legal",
    requiresLinkedLearner: true,
    requiredStage: "high",
    policyTags: ["source-owned"]
  }, {
    owner: "vervenveda",
    name: "firmament.github.io",
    fullName: "vervenveda/firmament.github.io",
    classification: "research-information"
  }, {
    version: 1,
    sourceId: "verve.firmament",
    mentorSearchable: true,
    classification: "research-information",
    inventoryAuthority: "provisional-root-anchor",
    audiences: ["high", "adult"],
    roles: ["student", "educator"]
  });

  assert.equal(normalized.resourceType, "hub");
  assert.equal(normalized.learningValue, "supplemental");
  assert.equal(normalized.curricularWeight, "supplemental");
  assert.deepEqual(normalized.learningObjectives, ["organize evidence", "review sources"]);
  assert.deepEqual(normalized.subjects, ["civics", "law"]);
  assert.equal(normalized.highStakesDomain, "legal");
  assert.equal(normalized.inventoryAuthority, "provisional-root-anchor");
  assert.equal(normalized.requiresLinkedLearner, true);
  assert.equal(normalized.requiredStage, "high");
  assert.equal(normalized.policy.highStakesDomain, "legal");
  assert.equal(normalized.policy.requiresLinkedLearner, true);
  assert.equal(normalized.policy.requiredStage, "high");
  assert.equal(normalized.recommendable, true);
});

const baseRepo={owner:"vervenveda",name:"fixture",fullName:"vervenveda/fixture",classification:"educational"};
const baseManifest={sourceId:"fixture",classification:"educational",mentorSearchable:true};
const baseResource={id:"reference",url:"https://example.invalid/reference",mentorEligible:true};
test("restricted repository boundaries cannot be overridden",()=>{
 for(const classification of ["admin-only","restricted","archived"]){
  const r=normalizeMentorResource({...baseResource,classification:"educational"},{...baseRepo,classification},baseManifest);
  assert.equal(r.classification,classification);
  assert.equal(r.recommendable,false);
 }
});
test("campaign classification survives ordinary resource labels",()=>{
 const r=normalizeMentorResource({...baseResource,classification:"educational"},{...baseRepo,classification:"campaign"},baseManifest);
 assert.equal(r.classification,"campaign");
 assert.equal(r.explicitAdultOptIn,false);
});
test("restricted manifest cannot be overridden by resource classification",()=>{
 const r=normalizeMentorResource({...baseResource,classification:"educational"},baseRepo,{...baseManifest,classification:"restricted"});
 assert.equal(r.recommendable,false);
});
test("unsafe URLs and unknown classifications are withheld",()=>{
 for(const url of ["http://example.invalid","javascript:alert(1)","https://user@example.invalid/","https://example.invalid:8443/","not a url"]){
  assert.equal(normalizeMentorResource({...baseResource,url},baseRepo,baseManifest).recommendable,false);
 }
 assert.equal(normalizeMentorResource({...baseResource,classification:"unknown-type"},baseRepo,baseManifest).recommendable,false);
});
test("archived and disabled sources cannot be recommended",()=>{
 for(const flag of ["archived","disabled"])
  assert.equal(normalizeMentorResource(baseResource,{...baseRepo,[flag]:true},baseManifest).recommendable,false);
});
test("discoverable resources never self-authorize training",()=>{
 const r=normalizeMentorResource({...baseResource,trainingEligible:true},baseRepo,{...baseManifest,trainingEligible:true});
 assert.equal(r.recommendable,true);
 assert.equal(r.trainingEligible,false);
});
