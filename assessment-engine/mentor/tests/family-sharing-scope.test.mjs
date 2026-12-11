import test from "node:test";
import assert from "node:assert/strict";
import { FamilyMentorBridge } from "../family/family-mentor-bridge.js";

const fixture = {
  learner: { learnerId: "synthetic-a", nickname: "A", stage: "middle" },
  completed: { lesson: 3 }, domainCounts: { math: 2 },
  feedback: { lesson: "completed" }, recentResources: ["synthetic-resource"],
  privateConversation: "synthetic private text"
};

test("explicit empty scope returns no learner summary fields", () => {
  const result = new FamilyMentorBridge({approvedSharedFields: []}).buildChildSummary(fixture);
  assert.deepEqual(Object.keys(result).sort(), ["excludedByDesign", "generatedAt", "interpretiveLimits", "sharingScope"].sort());
  assert.deepEqual(result.sharingScope, []);
});

test("each known sharing scope exposes only its mapped summary fields", () => {
  const groups = {
    "learning-summary": ["learnerId", "nickname", "stage", "mostExploredDomains"],
    "completed-activities": ["totalCompleted"],
    "resource-history": ["recentResources"],
    "structured-feedback": ["feedbackCounts"],
    "learner-preferences": []
  };
  const metadata = ["excludedByDesign", "generatedAt", "interpretiveLimits", "sharingScope"];
  for (const [group, fields] of Object.entries(groups)) {
    const result = new FamilyMentorBridge({approvedSharedFields:[group]}).buildChildSummary(fixture);
    assert.deepEqual(Object.keys(result).sort(), [...metadata, ...fields].sort());
  }
});

test("unknown and malformed explicit permissions fail closed", () => {
  for (const scope of [null, "learning-summary", ["unknown", "__proto__"]]) {
    const result = new FamilyMentorBridge({approvedSharedFields:scope}).buildChildSummary(fixture);
    assert.deepEqual(result.sharingScope, []);
    assert.equal(Object.hasOwn(result,"learnerId"),false);
  }
});

test("default scope preserves established summary and excludes unlisted input fields", () => {
  const result = new FamilyMentorBridge().buildChildSummary(fixture);
  assert.equal(result.learnerId,"synthetic-a");
  assert.equal(result.totalCompleted,3);
  assert.equal(Object.hasOwn(result,"privateConversation"),false);
});
