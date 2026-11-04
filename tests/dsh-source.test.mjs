import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

test("dsh:verify rejects a mismatched gitlink for either clean submodule", (t) => {
  const root = fileURLToPath(new URL("../", import.meta.url));
  const fixture = mkdtempSync(join(tmpdir(), "codefast-verify-"));
  t.after(() => rmSync(fixture, { recursive: true, force: true }));
  const script = "scripts/dsh-source/verify.mjs";
  mkdirSync(join(fixture, "scripts/dsh-source"), { recursive: true });
  for (const file of [script, "dsh-source.lock.json"]) {
    copyFileSync(join(root, file), join(fixture, file));
  }

  mkdirSync(join(fixture, "scripts/conformance"), { recursive: true });
  copyFileSync(join(root, "scripts/conformance/lib.mjs"), join(fixture, "scripts/conformance/lib.mjs"));

  // Vary only the fixture's gitlink. Never switch the developer's submodules.
  const git = (...args) => execFileSync("git", args, { cwd: fixture, encoding: "utf8" }).trim();
  const verify = () => execFileSync(process.execPath, [script], { cwd: fixture, stdio: "pipe" });
  const harness = ".submodules/deepseek-harness";
  const paper = ".submodules/deepseek-harness-paper";
  const pin = (path, sha) => git("update-index", "--add", "--cacheinfo", `160000,${sha},${path}`);
  git("init", "--quiet");
  mkdirSync(join(fixture, ".submodules"));
  for (const path of [harness, paper]) {
    pin(path, git("-C", join(root, path), "rev-parse", "HEAD"));
    symlinkSync(join(root, path), join(fixture, path), "junction");
  }
  verify();
  for (const [path, other] of [[paper, harness], [harness, paper]]) {
    const expected = git("rev-parse", `:${other}`);
    const actual = git("rev-parse", `:${path}`);
    pin(path, expected);
    assert.throws(verify, (error) =>
      error.stderr.toString().includes(`${path}: expected commit ${expected}, found ${actual}`),
    );
    pin(path, actual);
  }
});
