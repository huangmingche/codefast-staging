import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { createWorkersInventory, discoverClientRoster, discoverWebPlugins } from "../scripts/composition/client-roster.mjs";
import policy from "../scripts/composition/workers-web-plugins.json" with { type: "json" };

const root = fileURLToPath(new URL("../.submodules/deepseek-harness/", import.meta.url));
const hmr = "@deepseek-ai/dsh-client-hmr";
const nativePicker = "@deepseek-ai/dsh-client-ui-directory-picker-native";
const browsePicker = "@deepseek-ai/dsh-client-ui-directory-picker-browse";
const ids = (rows) => rows.map((row) => row.id).sort();

test("discovery covers every tracked upstream Web plugin, including both disabled entries", () => {
  // Independent of the build's directory walker and the Workers policy.
  const files = execFileSync("git", ["ls-files", "-z", "--", "package.json", "*/package.json"], {
    cwd: root,
    encoding: "utf8",
  });
  const upstream = files.split("\0")
    .filter(Boolean)
    .map((file) => JSON.parse(readFileSync(join(root, file), "utf8")))
    .filter((pkg) => pkg.dsh?.client?.platform === "web");
  const plugins = discoverWebPlugins(root);
  assert.equal(plugins.length, 39);
  assert.deepEqual(ids(plugins), upstream.map((pkg) => pkg.name).sort());
  for (const plugin of plugins) {
    assert.ok(statSync(join(root, plugin.source)).isFile(), plugin.id);
  }
});

test("Workers records both exclusions and composes only the 37 reviewed clients", () => {
  const { inventory, clientEntries, bootGraph } = discoverClientRoster(root);
  const enabled = inventory.filter((plugin) => plugin.enabled);
  const disabled = inventory.filter((plugin) => !plugin.enabled);
  assert.equal(enabled.length, 37);
  assert.deepEqual(ids(enabled), [...policy.enabled].sort());
  assert.ok(ids(enabled).includes(browsePicker));
  assert.deepEqual(ids(disabled), [hmr, nativePicker]);
  assert.match(disabled.find((row) => row.id === hmr).reason, /\/plugins\/events/);
  assert.match(disabled.find((row) => row.id === nativePicker).reason, /browse/);
  assert.deepEqual(ids(clientEntries), ids(enabled));
  assert.deepEqual(ids(bootGraph.entries), ids(enabled));
  assert.ok(inventory.every((plugin) => /^(packages|vendor)\//.test(plugin.source)));
});

test("upstream additions, removals, duplicate IDs and same-count replacements require review", () => {
  const plugins = discoverWebPlugins(root);
  const extra = { ...plugins[0], id: "@deepseek-ai/dsh-new-client" };
  const withoutHmr = plugins.filter((row) => row.id !== hmr);
  assert.throws(() => createWorkersInventory([...plugins, extra]), /dsh-new-client/);
  assert.throws(() => createWorkersInventory(withoutHmr), /dsh-client-hmr/);
  assert.throws(() => createWorkersInventory([...plugins, plugins[0]]), /duplicate/);
  assert.throws(() => createWorkersInventory([...withoutHmr, extra]), /dsh-new-client/);
});
