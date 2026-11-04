#!/usr/bin/env node
/** Initialize both pins and fetch the release tag if a shallow checkout omitted it. */
import { execFileSync, spawnSync } from "node:child_process";
import { join } from "node:path";
import { repoRoot, printResult, readJson } from "../conformance/lib.mjs";
import { verifySource } from "./verify.mjs";

const options = { cwd: repoRoot, stdio: "inherit" };
execFileSync("git", ["submodule", "update", "--init", "--recursive"], options);
const { tag } = readJson(join(repoRoot, "dsh-source.lock.json"));
const source = ["-C", ".submodules/deepseek-harness"];
if (!/^dsh-v[\d.]+(?:-[\w.-]+)?$/.test(tag)) throw new Error("Invalid release tag");
if (spawnSync("git", [...source, "show-ref", "--verify", "--quiet", "refs/tags/" + tag], options).status !== 0) {
  execFileSync("git", [...source, "fetch", "--no-tags", "origin", "tag", tag], options);
}
printResult("dsh-source", verifySource(repoRoot));
