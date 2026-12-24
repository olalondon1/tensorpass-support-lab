import { parseHTML } from "linkedom";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { cases, triage, report } from "./triage.mjs";
const html=readFileSync(new URL("./index.html",import.meta.url),"utf8");
const {document,window}=parseHTML(html);
const code=html.match(/<script type="module">([\s\S]*?)<\/script>/)[1].replace('import {cases, triage, report} from "./triage.mjs";',"");
new Function("document","cases","triage","report","navigator",code)(document,cases,triage,report,{clipboard:{writeText:async()=>{}}});
const buttons=[...document.querySelectorAll("#scenarios button")];
assert.equal(buttons.length,5);
for(const button of buttons){
 button.dispatchEvent(new window.Event("click"));
 assert.equal(button.getAttribute("aria-pressed"),"true");
 assert.ok(document.querySelectorAll("#steps li").length>=4);
 assert.match(document.getElementById("report").textContent,/Privacy:/);
}
assert.equal(document.querySelectorAll("script[src]").length,0);
assert.equal(document.getElementById("widget-status").textContent,"Not connected. No SDK has been loaded.");
console.log("PASS: simulated DOM entry point, five scenarios, templates, no pre-opt-in SDK load");
