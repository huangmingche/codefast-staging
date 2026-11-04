# CodeFast development

CodeFast is an open-source boilerplate built on DeepSeek Harness. CodeFast contributions are licensed under [MIT](LICENSE). Retain the original licenses and copyright notices of all upstream code.

- Runtime and deployment: use Cloudflare Workers and Cloudflare Think, supported by Workers-native Cloudflare services for persistence, storage and other infrastructure. The application must remain fully deployable on Cloudflare Workers. Never introduce Cloudflare Containers or equivalent container/VM-backed application runtimes, including as a fallback for upstream dsh capabilities.
- Cost is an architectural constraint: minimize recurring infrastructure and operating costs. Prefer usage-based, on-demand Workers-native services; avoid always-on compute and unnecessary infrastructure. Consider request, storage, background-task and AI inference costs when adding capabilities.

CodeFast is the deployable application base for products built on DeepSeek Harness: the upstream DeepSeek Harness is vendored under `.submodules/deepseek-harness` at a pinned release, while our own apps and packages live in `apps/` and `packages/`. Upstream is a dependency: do not edit its checkout, and pin it to official release tags rather than master heads; product changes belong to our own apps and packages.

CodeFast follows upstream's Everything is a Plugin principle: all functionality of our own apps is delivered by composing and managing official dsh plugins and our own dsh plugins. Apps are entry points, not feature containers. New capabilities ship as plugins with their composition entries, never as code added to an app.

UI/UX parity: CodeFast must reproduce the official DeepSeek Harness Web UI and UX at 100% fidelity: layout, sidebars, right sidebar, conversation and trajectory views, composer, model/effort and permission controls, settings, panels, states, empty/error/loading states, localization, and interaction behavior. The official dsh UI, its plugins, and its slots are the source of truth; do not invent, simplify, hide, or substitute custom UI where official UI exists.

- When an official UI capability cannot be mounted or implemented in this Workers-native deployment, it must remain visible and be shown greyed out / disabled with a localized explanation. Never hide an unavailable official control, never remove its entry, and never fake its behavior.
- Seams and forks may adapt Host services and data only; they must preserve the official visual and interaction contract. A custom fallback is allowed only when the official implementation cannot be used and no official component can be forked, and it must be documented in `codefast.reuse`/`codefast.forkOf`.
- Every UI/UX deviation from the official dsh is a tracked gap. Record it in composition metadata or package reuse metadata, surface it as a disabled state when possible, and keep it visible for review. Explicit user approval is required to keep any intentional visual or behavioral deviation.
- Acceptance must compare the rendered UI and interaction surface against the official dsh, not only check that our own components render.

Official reuse protocol: every capability starts here, before the plugin selection order below.

- Official dsh source exists only in `.submodules/deepseek-harness` at the pinned release, read directly from that initialized submodule. Never edit it, and never copy official code from another checkout, npm, or the web.
- Find the official package first. Prefer mounting the official plugin unchanged: add its package entry to the composition and provide the Host services it declares through a seam plugin.
- A seam is our own minimal adapter that provides services an official plugin declares through `inject` (or fills a slot/config contract). A seam is not official source, not a fork, and must contain no product behavior; mark and document it as a compatibility seam.
- Reuse only surfaces declared by the official package's `exports` map. Prefer stable entrypoints (`.`, `/client`, `/remote`, locale JSON); use `./src/*` only when the stable entries do not export the needed component or type, and record it for pin-upgrade review. Never import a file the package does not export.
- If an official plugin cannot be mounted and its exported components are insufficient, fork the official package at the pinned commit. Record `codefast.forkOf` with the upstream package, source path, commit and license; adapt only the Host seam; never paste unmarked official fragments into a custom package.
- Implement our own plugin only when no official package exists and no official exported implementation can be forked. Record the official candidates considered and why mounting and forking both failed in `codefast.reuse`.
- Every client/worker/agent package records its reuse decision in package metadata. Acceptance verifies `origin` and active fibers; `pnpm check:reuse` verifies official exports; re-audit forks and `./src/*` uses whenever the upstream pin changes.

Plugin selection priority (within the protocol above): first try to reuse the official dsh plugin directly; if it cannot be used as-is but its source can be forked, fork the official dsh plugin and adapt it; only when neither is possible, implement our own plugin. Never start with a custom implementation before exhausting the official plugin and its fork path.

Write owned documentation and code comments in English. Keep the English and Simplified Chinese editions of README, CONTRIBUTING and SECURITY at the root. Keep their seven other translations under `docs/readme/`, `docs/contributing/` and `docs/security/` respectively. Keep all nine language links in sync with Simplified and Traditional Chinese first, separated by `·`. Pair other English documents with their `.zh.md` editions in the same directory. Preserve upstream sources, third-party notices, API names and localized UI strings in their original languages.

Run `pnpm dsh:init` to initialize both submodules and fetch the locked release tag. `pnpm dsh:verify` checks both Git index entries and both working trees. It also compares the Harness tag, commit and tree with `dsh-source.lock.json`.

Define plugin membership in `packs/<id>/pack.json`. Keep `apps/web/composition.profile.json` and the package metadata in sync as independent inputs to `pnpm check:packs`.
- `packages/client/*` are client plugin packages (`dsh.client` + `codefast.client` metadata, `/client` entry, `Config` schema). Vite exposes the generated client roster through `virtual:dsh-composition`.
- `packages/cloudflare-worker/*` are Cloudflare Worker plugin packages named `@codefast/cloudflare-worker-*`; `scripts/composition/generate-worker-composition.mjs` generates the Worker roster from `codefast.worker` metadata into a gitignored file, and the Worker entry only boots it and dispatches every request through it.
- `packages/boot/plugin-loader-static` is the shared literal-plugin loader (`entries` / `modules` / inventory) used by both halves.
- Agent capabilities are Cloudflare Think plugins under `packages/cloudflare-think/codefast-cloudflare-think-*` (`@codefast/cloudflare-think-*`); `scripts/composition/generate-agent-composition.mjs` generates their roster from `codefast.agent` metadata into a gitignored file, and `apps/web/src/agent/index.ts` only boots it.
The app is an entry point plus composition rows; capability changes belong in a plugin package, never in the app entry.

The generated client roster includes every official package that declares `dsh.client`, with non-active official rows marked
`disabled: true`. Disabled roster rows are inventory, not evaluated code: they must not carry a bundled module resolver unless
the plugin is actually adapted and enabled. A fork records `codefast.forkOf` and `codefast.client.replaces`; the replaced
official original stays present and disabled.

Naming: Cloudflare-specific plugins carry the `cloudflare-` package prefix (`@codefast/cloudflare-worker-*`, `@codefast/cloudflare-think-*`) and `cloudflare:worker:*` / `cloudflare:think:*` composition ids. Client plugins stay platform-neutral (`@codefast/client-*`) and use `client:*` composition ids; `apps/web` is the generic web application entry reserved for product-specific web apps.

`pnpm check:boundaries` enforces the runtime-plane contract: client packages cannot import Worker/Think/Node/Workers modules, Worker and Think packages cannot import browser/React/client packages, and package composition-id prefixes must match their plane.
