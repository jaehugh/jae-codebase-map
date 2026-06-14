import test from "node:test";import assert from "node:assert/strict";import{parseRepo,summarizeTree,routeRequest}from"../src/index.js";
test("parses GitHub repositories",()=>assert.deepEqual(parseRepo("https://github.com/openai/openai"),{owner:"openai",repo:"openai"}));
test("summarizes file tree",()=>{const r=summarizeTree("x/y",[{type:"blob",path:"src/index.ts"},{type:"blob",path:"test/app.test.js"}]);assert.equal(r.fileCount,2);assert.equal(r.languages[0].name,"TypeScript")});
test("health route",async()=>assert.equal((await routeRequest(new Request("https://x/health"))).status,200));
