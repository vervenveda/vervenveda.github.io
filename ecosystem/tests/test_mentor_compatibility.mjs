import test from "node:test";
import assert from "node:assert/strict";
import { ChildMentor } from "../../family/child-mentor.js";
import { ParentMentor } from "../../family/parent-mentor.js";
import { FamilyMentorBridge } from "../../family/family-mentor-bridge.js";
import { buildParentProgressView } from "../../family/parent-progress-view.js";
import { ResourceResolver } from "../../registry/resource-resolver.js";
import * as child from "../../assessment-engine/mentor/family/child-mentor.js";
import * as parent from "../../assessment-engine/mentor/family/parent-mentor.js";
import * as bridge from "../../assessment-engine/mentor/family/family-mentor-bridge.js";
import * as view from "../../assessment-engine/mentor/family/parent-progress-view.js";
import * as resolver from "../../assessment-engine/mentor/registry/resource-resolver.js";

test("compatibility routes export canonical implementations", () => {
  assert.equal(ChildMentor, child.ChildMentor);
  assert.equal(ParentMentor, parent.ParentMentor);
  assert.equal(FamilyMentorBridge, bridge.FamilyMentorBridge);
  assert.equal(buildParentProgressView, view.buildParentProgressView);
  assert.equal(ResourceResolver, resolver.ResourceResolver);
});

test("synthetic summaries use the supplied learner context independently", () => {
  const b = new FamilyMentorBridge();
  const first = b.buildChildSummary({learner:{learnerId:"a",nickname:"A"},completed:{x:2}});
  const second = b.buildChildSummary({learner:{learnerId:"b",nickname:"B"},completed:{y:1}});
  assert.equal(first.learnerId,"a");
  assert.equal(second.learnerId,"b");
  assert.equal(buildParentProgressView(first).completedAdventures,2);
  assert.equal(buildParentProgressView(second).completedAdventures,1);
});
