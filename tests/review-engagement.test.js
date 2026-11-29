import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { readFile } from "node:fs/promises";

const source = await readFile(new URL("../review-engagement.js", import.meta.url), "utf8");

test("prepares after eight deliberate joke changes and launches only after sixteen", async () => {
  let listener;
  let prepared = 0;
  let launched = 0;
  const context = {
    window: {
      JestBoxNativeReview: {
        prepare: async () => { prepared += 1; return { ready: true }; },
        launch: async () => { launched += 1; }
      }
    },
    document: {
      getElementById: id => id === "another-button" ? { addEventListener: (_event, callback) => { listener = callback; } } : null
    },
    Promise
  };
  vm.runInNewContext(source, context);
  for (let i = 0; i < 7; i += 1) listener();
  await Promise.resolve();
  assert.equal(prepared, 0);
  assert.equal(launched, 0);
  listener();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(prepared, 1);
  assert.equal(launched, 0);
  for (let i = 0; i < 8; i += 1) listener();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(launched, 1);
  for (let i = 0; i < 5; i += 1) listener();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(prepared, 1);
  assert.equal(launched, 1);
});

test("does nothing when the native review bridge is unavailable", () => {
  let listenerAttached = false;
  const context = {
    window: {},
    document: {
      getElementById: () => ({ addEventListener: () => { listenerAttached = true; } })
    }
  };
  vm.runInNewContext(source, context);
  assert.equal(listenerAttached, false);
});
