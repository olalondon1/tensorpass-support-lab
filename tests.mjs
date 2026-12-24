import test from "node:test";
import assert from "node:assert/strict";
import {cases, triage, report} from "./triage.mjs";
test("all five scenarios have ordered steps and escalation guidance",()=> {
 assert.equal(Object.keys(cases).length,5);
 for (const id of Object.keys(cases)) {
   const result=triage(id);
   assert.ok(result.steps.length>=4);
   assert.ok(result.escalate.length>10);
   assert.ok(report(id).includes(result.label));
 }
});
test("unknown scenarios fail clearly",()=>assert.throws(()=>triage("unknown")));
test("report omits any supplied free text",()=>assert.ok(!report("privacy","secret-token").includes("secret-token")));
test("MCP checklist keeps browser security enabled",()=>assert.match(triage("mcp").steps.join(" "),/Do not disable browser security/));
test("quota distinguishes guest and weekly limits",()=>assert.match(triage("quota").steps.join(" "),/three guest answers.*five weekly/));
