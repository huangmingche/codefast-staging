import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import policy from "./workers-web-plugins.json" with { type: "json" };

const CLIENT_ENTRY_CANDIDATES = [
  "src/client/index.ts",
  "src/client/index.tsx",
  "src/client.ts",
  "src/client.tsx",
  "src/index.ts",
  "src/index.tsx",
];

function walkPackageManifests(dir, out = []) {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name === "node_modules" || ent.name === ".git" || ent.name === "lib" || ent.name === "dist") continue;
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      walkPackageManifests(full, out);
    } else if (ent.name === "package.json") {
      out.push(full);
    }
  }
  return out;
}

function resolveClientSourceEntry(pkgDir) {
  for (const rel of CLIENT_ENTRY_CANDIDATES) {
    const candidate = path.join(pkgDir, rel);
    if (fs.statSync(candidate, { throwIfNoEntry: false })?.isFile()) return candidate;
  }
  throw new Error(`client-roster: cannot locate client source entry under ${pkgDir}`);
}

export function discoverWebPlugins(sourceRoot) {
  const manifests = [
    ...walkPackageManifests(path.join(sourceRoot, "packages")),
    ...walkPackageManifests(path.join(sourceRoot, "vendor")),
  ];

  const plugins = [];
  for (const manifestPath of manifests) {
    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
    const client = manifest?.dsh?.client;
    if (!client || client.platform !== "web") continue;
    if (typeof manifest.name !== "string" || !manifest.name.trim()) {
      throw new Error(`client-roster: missing Web plugin name in ${manifestPath}`);
    }
    const inject = client.inject ?? [];
    if (!Array.isArray(inject) || inject.some((id) => typeof id !== "string")) {
      throw new Error(`client-roster: invalid dsh.client.inject in ${manifestPath}`);
    }
    const sourcePath = resolveClientSourceEntry(path.dirname(manifestPath));
    plugins.push({
      id: manifest.name,
      version: manifest.version,
      source: path.relative(sourceRoot, sourcePath).split(path.sep).join("/"),
      inject,
      immediately: client.immediately === true,
    });
  }
  return plugins.sort((a, b) => a.id.localeCompare(b.id));
}

function uniqueIds(ids) {
  const seen = new Set();
  for (const id of ids) {
    if (seen.has(id)) throw new Error(`client-roster: duplicate Web plugin ${id}`);
    seen.add(id);
  }
  return seen;
}

export function createWorkersInventory(plugins) {
  // Compare identities before selection so a rename cannot silently change the runtime.
  const discovered = uniqueIds(plugins.map((plugin) => plugin.id));
  const reviewed = uniqueIds([...policy.enabled, ...Object.keys(policy.excluded)]);
  const added = [...discovered.difference(reviewed)];
  const missing = [...reviewed.difference(discovered)];
  if (added.length || missing.length) {
    throw new Error(
      `client-roster: review workers-web-plugins.json (new: ${added.join(", ") || "none"}, missing: ${missing.join(", ") || "none"})`,
    );
  }
  return plugins.map((plugin) => {
    if (!Object.hasOwn(policy.excluded, plugin.id)) return { ...plugin, enabled: true };
    const reason = policy.excluded[plugin.id];
    if (typeof reason !== "string" || !reason.trim()) {
      throw new Error(`client-roster: missing exclusion reason for ${plugin.id}`);
    }
    return { ...plugin, enabled: false, reason };
  });
}

export function discoverClientRoster(sourceRoot) {
  const inventory = createWorkersInventory(discoverWebPlugins(sourceRoot));
  const rows = inventory
    .filter((plugin) => plugin.enabled)
    .map(({ id, version, source, inject, immediately }) => {
      const rev = createHash("sha256")
        .update(`${id}@${version}:${inject.join(",")}:${immediately}`)
        .digest("hex")
        .slice(0, 12);
      return {
        id,
        version,
        sourcePath: path.join(sourceRoot, source),
        rev,
        url: `/plugins/${id}/client.js?rev=${rev}`,
        inject,
        immediately,
      };
    });

  const graphRev = createHash("sha256")
    .update(rows.map((r) => `${r.id}:${r.rev}`).join("|"))
    .digest("hex")
    .slice(0, 16);

  const bootGraph = {
    rev: graphRev,
    entries: rows.map((row) => ({
      id: row.id,
      url: row.url,
      rev: row.rev,
      ...(row.inject.length > 0 ? { inject: row.inject } : {}),
      ...(row.immediately ? { immediately: true } : {}),
    })),
  };

  return {
    inventory,
    bootGraph,
    clientEntries: rows,
  };
}
