import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

test("both matrix configurations resolve the same canonical registry files", () => {
  const root = new URL("../../", import.meta.url);
  const names = ["ecosystem-repositories.json","ecosystem-resources.json","curriculum-objective-taxonomy.json","resource-objective-overrides.json","curriculum-lesson-anchors.json","stage-subject-objectives.json","curriculum-context-examples.json","resource-manifest-gaps.json"];
  for (const route of ["matrix/", "assessment-engine/mentor/matrix/"]) {
    const page = new URL(route, root);
    const config = JSON.parse(readFileSync(new URL("matrix-config.json", page),"utf8"));
    for (const name of names) {
      const resolved = new URL(config.registryBase + name,page);
      assert.equal(resolved.href,new URL("assessment-engine/mentor/registry/"+name,root).href);
      JSON.parse(readFileSync(fileURLToPath(resolved),"utf8"));
    }
  }
});
