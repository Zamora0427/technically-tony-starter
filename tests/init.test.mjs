import test from "node:test";
import assert from "node:assert/strict";
import { validate } from "../init.mjs";
import { readFileSync } from "node:fs";
const sample = JSON.parse(
  readFileSync(new URL("../examples/project.json", import.meta.url)),
);
test("allowlists metadata", () =>
  assert.deepEqual(validate({ ...sample, token: "discard" }), sample));
test("rejects unsafe project settings", () => {
  for (const patch of [
    { docs: "javascript:alert(1)" },
    { website: "https://user:pass@example.com" },
    { logo: "assets/../private.png" },
    { project: "<script>" },
    { license: "unknown" },
  ])
    assert.throws(() => validate({ ...sample, ...patch }));
});
