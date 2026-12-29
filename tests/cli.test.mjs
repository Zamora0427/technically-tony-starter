import test from "node:test";
import assert from "node:assert/strict";
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const guide = readFileSync(join(root, existsSync(join(root, "STARTER.md")) ? "STARTER.md" : "README.md"));
function template(t) {
  const cwd = mkdtempSync(join(tmpdir(), "starter-cli-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  for (const file of ["init.mjs", "demo.mjs", "src", "examples", "assets", "LICENSE", "SECURITY.md"]) {
    cpSync(join(root, file), join(cwd, file), { recursive: true });
  }
  const put = (file, data) => writeFileSync(join(cwd, file), data);
  put("README.md", guide);
  const read = file => readFileSync(join(cwd, file));
  const run = (...args) => spawnSync(process.execPath, args, { cwd, encoding: "utf8", timeout: 10000 });
  const init = () => run("init.mjs", "examples/project.json");
  return { cwd, put, read, run, init };
}

test("CLI preserves the distributed guide, initializes once and leaves the demo runnable", t => {
  const { read, run, init } = template(t);
  const first = init();
  assert.equal(first.status, 0, first.stderr);
  assert.deepEqual(read("STARTER.md"), guide);
  const sample = JSON.parse(read("examples/project.json"));
  assert.deepEqual(JSON.parse(read("project.json")), sample);
  const generated = read("README.md").toString();
  for (const value of Object.values(sample)) assert.ok(generated.includes(value), value);
  assert.ok(generated.includes("# " + sample.project + "\n"));
  assert.ok(generated.includes("[Run the starter demo](STARTER.md)"));
  const files = ["README.md", "project.json", "STARTER.md"];
  const before = files.map(read);
  const repeat = init();
  assert.notEqual(repeat.status, 0);
  assert.match(repeat.stderr, /fresh template root/);
  assert.deepEqual(files.map(read), before);
  const demo = run("demo.mjs");
  assert.equal(demo.status, 0, demo.stderr);
  assert.match(demo.stdout, /source: 'newsletter', campaign: 'spring'/);
});

test("CLI refuses edited guides and partial initialization before writing anything", t => {
  for (const file of ["README.md", "project.json", "STARTER.md"]) {
    const { cwd, put, read, init } = template(t);
    put(file, file === "README.md" ? guide + "\nLocal notes\n" : "keep me");
    const snapshot = () => ["README.md", "project.json", "STARTER.md"].map(
      name => existsSync(join(cwd, name)) ? read(name) : null
    );
    const before = snapshot();
    const result = init();
    assert.notEqual(result.status, 0);
    assert.match(result.stderr, /fresh template root/);
    assert.deepEqual(snapshot(), before);
  }
});

test("CLI accepts a Windows checkout and preserves its exact line endings", t => {
  const { put, read, init } = template(t);
  const windows = guide.toString().replace(/\r?\n/g, "\r\n");
  put("README.md", windows);
  assert.equal(init().status, 0);
  assert.equal(read("STARTER.md").toString(), windows);
});
