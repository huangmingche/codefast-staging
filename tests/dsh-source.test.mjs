import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

test("dsh:verify rejects a clean Paper checkout at the wrong commit", (t) => {
  const root = fileURLToPath(new URL("../", import.meta.url));
  const fixture = mkdtempSync(join(tmpdir(), "codefast-verify-"));
  t.after(() => rmSync(fixture, { recursive: true, force: true }));
  const script = "scripts/dsh-source/verify.mjs";
  mkdirSync(join(fixture, "scripts/dsh-source"), { recursive: true });
  for (const file of [script, "dsh-source.lock.json"]) {
    copyFileSync(join(root, file), join(fixture, file));
  }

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
  const wrong = git("rev-parse", `:${harness}`);
  const actual = git("rev-parse", `:${paper}`);
  pin(paper, wrong);
  assert.throws(verify, (error) =>
    error.stderr.toString().includes(`${paper}: expected commit ${wrong}, found ${actual}`),
  );
});
