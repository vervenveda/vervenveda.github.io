import test from "node:test";
import assert from "node:assert/strict";
import { FamilyMentorBridge } from "../family/family-mentor-bridge.js";

const registry = { all: () => [
  { id: "math-1", recommendable: true, domains: ["math"] },
  { id: "restricted", recommendable: false, domains: ["restricted"] }
] };
test("nested resource records become known public identifiers only", () => {
  const bridge = new FamilyMentorBridge({registry});
  const source = {id:"math-1", privateConversation:"secret", url:"https://example.invalid/?private=yes"};
  const summary = bridge.buildChildSummary({recentResources:[source,"restricted","unknown",{id:"math-1",note:"secret"}]});
  assert.deepEqual(summary.recentResources,["math-1","math-1"]);
  assert.equal(JSON.stringify(summary).includes("secret"),false);
  assert.deepEqual(new FamilyMentorBridge().buildChildSummary({recentResources:["math-1"]}).recentResources,[]);
});
test("feedback and domain keys cannot carry arbitrary text", () => {
  const summary = new FamilyMentorBridge({registry}).buildChildSummary({
    domainCounts:{math:3,"private sentence":9},
    feedback:{a:{label:"completed",note:"secret"},b:"private sentence",c:"__proto__",d:{label:{text:"secret"}}}
  });
  assert.deepEqual(summary.mostExploredDomains,[{domain:"math",count:3}]);
  assert.deepEqual(summary.feedbackCounts,{completed:1});
});
test("malformed nested data is reduced without coercion", () => {
  const summary = new FamilyMentorBridge({registry}).buildChildSummary({
    learner:{learnerId:{private:"secret"},nickname:{private:"secret"},stage:"unknown"},
    completed:{a:3,b:{count:2},c:Infinity,d:"100"},recentResources:{private:"secret"}
  });
  assert.equal(summary.learnerId,"");
  assert.equal(summary.nickname,"");
  assert.equal(summary.stage,"");
  assert.equal(summary.totalCompleted,5);
  assert.deepEqual(summary.recentResources,[]);
});
test("explicit empty scope still excludes learner data", () => {
  const summary = new FamilyMentorBridge({registry,approvedSharedFields:[]}).buildChildSummary({recentResources:["math-1"],learner:{learnerId:"a"}});
  assert.equal(Object.hasOwn(summary,"recentResources"),false);
  assert.equal(Object.hasOwn(summary,"learnerId"),false);
});
