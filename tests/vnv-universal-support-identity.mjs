import assert from "node:assert/strict";
import fs from "node:fs";

const js=fs.readFileSync(new URL("../assets/vnv-support.js",import.meta.url),"utf8");
assert.match(js,/const PERSONAL_GIFT_URL = "https:\/\/cash\.app\/\$jenniferkaypearl"/);
assert.match(js,/Official Cash App: \$jenniferkaypearl/);
assert.match(js,/I have no other Cash App accounts or donation links/);
assert.match(js,/should be considered fraudulent/);
assert.match(js,/I will never charge an access fee for our online resources unless a particular paid offering is clearly specified in advance/);
assert.match(js,/Personal gifts are for Jennifer Pearl and her family/);
assert.match(js,/separate from Bazaar Art LLC business payments, political campaign contributions, and tax-deductible charitable donations/);
assert.ok(!js.includes("$artist1970pearl"),"Previous handle must not remain on canonical support card");
assert.match(js,/const SUPPORT_ID = "vnv-global-support"/);
assert.match(js,/const childFacing =/,"Preserve age-appropriate copy");
assert.match(js,/const instructionalSurface =/,"Preserve instructional-page behavior");
assert.match(js,/if \(document\.getElementById\(SUPPORT_ID\)/,"Preserve idempotence");
assert.doesNotThrow(()=>new Function(js),"Universal support script parses");
console.log("PASS universal support creator identity, free access, disclosures and canonical component");
