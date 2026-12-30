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
const gateway=fs.readFileSync(new URL("../index.html",import.meta.url),"utf8");
const ticker=fs.readFileSync(new URL("../assets/vnv-333-ticker.js",import.meta.url),"utf8");
const toolbar=fs.readFileSync(new URL("../assets/vnv-ecosystem-toolbar.js",import.meta.url),"utf8");
const supportSection=gateway.match(/<section\b[^>]*\bid="support"[^>]*>[\s\S]*?<\/section>/)?.[0];
assert.ok(supportSection,"Gateway must retain its support disclosure section");
assert.match(supportSection,/href="https:\/\/cash\.app\/\$jenniferkaypearl"/);
assert.match(supportSection,/>\$jenniferkaypearl<\/p>/);
assert.ok(!gateway.includes("$artist1970pearl"),"Retired Cash App identity must not remain on the gateway");
assert.match(supportSection,/No student or family should have to donate/);
assert.match(js,/href="https:\/\/vervenveda\.com\/#support"/,"Preserve the grown-up support referral");
assert.match(ticker,/\["Support Free Access","https:\/\/vervenveda\.com\/#support","call"\]/);
assert.match(toolbar,/protectStudentResource\(link\("support","Support","https:\/\/vervenveda\.com\/#support"\),"Support"\)/);
for(const [name,source] of [["ticker",ticker],["toolbar",toolbar]]){
  assert.doesNotMatch(source,/buy\.stripe\.com|cash\.app\//i,name+" must lead to the disclosed support page, not a payment provider");
  assert.doesNotThrow(()=>new Function(source),name+" parses");
}
assert.doesNotMatch(supportSection,/buy\.stripe\.com/i);
console.log("PASS KA-01 shared support routes and gateway personal support identity");
