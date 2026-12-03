import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
const html=readFileSync("index.html","utf8");
const head=html.slice(0,html.indexOf("</head>"));
const body=html.slice(html.indexOf("</head>")+7);
const ids=["vnv-gateway-dual-ticker-stack","vnv-gateway-control-normalization","vnv-gateway-compact-header"];
test("final chrome rules appear once, in original cascade order, before the body",()=>{
 let previous=-1;
 for(const id of ids){const marker='<style id="'+id+'">';const pos=head.indexOf(marker);assert.ok(pos>previous,id);assert.equal(html.split(marker).length-1,1,id);assert.ok(!body.includes(marker));previous=pos;}
 assert.match(head,/body > \.site-header \.header-actions\{grid-column:3;grid-row:1;justify-self:end\}/);
 assert.match(head,/\.site-header \.header-support\{display:none!important\}/);
 assert.match(head,/--header-height:43px!important/);
});
test("native menu and embedded translator have a single owner",()=>{
 assert.equal((html.match(/id="menuButton"/g)||[]).length,1);
 assert.equal((html.match(/id="menuOverlay"/g)||[]).length,1);
 assert.equal((html.match(/<div[^>]*data-vnv-language-slot(?:\s|>)/g)||[]).length,1);
 assert.doesNotMatch(html,/<script[^>]*src="[^"]*(?:vnv-header-autopopulate|vnv-ecosystem-menu)\.js/);
});
test("opt-in trace watches individual controls without running on ordinary visits",()=>{
 const code=head.match(/<script id="vnv-gateway-early-refresh-trace">([\s\S]*?)<\/script>/)[1];
 new vm.Script(code);
 const probe=readFileSync("assets/vnv-gateway-chrome-forensic-probe.js","utf8");new vm.Script(probe);
 for(const id of ["menuButton","vnvEnrichedMenuButton","vnvEcosystemMenuButton","khaeLocalEcosystemToggle"]){assert.ok(code.includes(id));assert.ok(probe.includes(id));}
 const context={URLSearchParams,location:{search:""},window:{},MutationObserver:class{constructor(){throw Error("ordinary visit must not start diagnostics")}}};vm.runInNewContext(code,context);vm.runInNewContext(probe,context);assert.equal(context.window.VNVEarlyRefreshTrace,undefined);
});
