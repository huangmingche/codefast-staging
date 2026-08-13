/** Check each checkout against its gitlink and Harness against dsh-source.lock.json. */
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const lock = JSON.parse(readFileSync(join(repoRoot, "dsh-source.lock.json"), "utf8"));
const dshDir = join(repoRoot, lock.referencePath);
const paperPath = ".submodules/deepseek-harness-paper";

function git(cwd, args) {
  return execFileSync("git", ["-C", cwd, ...args], { encoding: "utf8" }).trim();
}

function verifySubmodule(path) {
  const dir = join(repoRoot, path);
  // Check the index so a deliberately staged submodule upgrade can be tested before commit.
  const [mode, expected, stage] = git(repoRoot, ["ls-files", "--stage", "--", path]).split(/\s+/);
  if (mode !== "160000" || stage !== "0") {
    throw new Error(`dsh-source: ${path}: missing or unmerged gitlink`);
  }
  if (!existsSync(join(dir, ".git"))) {
    throw new Error(`dsh-source: ${path}: run git submodule update --init --recursive`);
  }
  const actual = git(dir, ["rev-parse", "HEAD"]);
  if (actual !== expected) {
    throw new Error(`dsh-source: ${path}: expected commit ${expected}, found ${actual}`);
  }
  const status = git(dir, ["status", "--porcelain"]);
  if (status !== "") {
    throw new Error(`dsh-source: ${path} is dirty:\n${status}`);
  }
  return actual;
}

const commit = verifySubmodule(lock.referencePath);
const paperCommit = verifySubmodule(paperPath);
const tree = git(dshDir, ["rev-parse", "HEAD^{tree}"]);

if (commit !== lock.commit) {
  throw new Error(`dsh-source: expected commit ${lock.commit}, found ${commit}`);
}
if (tree !== lock.tree) {
  throw new Error(`dsh-source: expected tree ${lock.tree}, found ${tree}`);
}

const rootPkg = JSON.parse(readFileSync(join(dshDir, "package.json"), "utf8"));
if (rootPkg.version !== lock.version) {
  throw new Error(`dsh-source: expected upstream version ${lock.version}, found ${rootPkg.version}`);
}

console.log(`dsh-source: ${lock.referencePath} matches dsh-${lock.version} (${commit.slice(0, 8)}, clean)`);
console.log(`dsh-source: ${paperPath} matches gitlink (${paperCommit.slice(0, 8)}, clean)`);
