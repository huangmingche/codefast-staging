# Official UI and Workers adaptations

[中文](official-differences.zh.md) · English

The pinned upstream version is `dsh-v0.3.0-rc.4`. The client profile identifies unchanged upstream plugins, local forks and unavailable entries. Each fork records its source in `codefast.forkOf`, and its reuse metadata describes Host requirements and limitations. The sidebar uses the official fallback branding.

The Chinese workbench and login use `<html lang="zh">` from the first HTML response. The active `@codefast/client-locale-label` fork writes the official locale ID on activation and preference changes. It uses the upstream runtime, dictionaries and language control. The Chinese label remains 中文 and the preference is stored as `zh`.

## Changes in 0.3.0-rc.4

The profile covers 79 official Web packages with 72 direct integrations and seven tracked replacements. Upstream removed Rewind and the old Computer Use bundle. Computer Use and its animations remain in the inventory, disabled because Workers lacks native desktop services.

All five official preset declarations remain readable. Chat now declares optional working-directory context and a native tool registry for web search and fetch. Workers runs only `codefast-think` and does not load the native Chat tools. Both timed-question streams close without events. Attempts to answer or pause a deadline return an unavailable error.

The sidebar opens the official plugin manager. The Host exposes the runtime inventory read-only and rejects bundle queries with `plugin-manager/unsupported`. This deployment cannot install plugins or rebuild a running client. Session read marks last for the current client mount. Connector sign-in, action card operations and Team Mode require Host services that are unavailable here. See [model credentials](../packages/client/codefast-client-deepseek-provider/README.md).

To review package changes with both tags available in the submodule, run `node scripts/dsh-source/compare-packages.mjs dsh-v0.3.0-alpha.1 dsh-v0.3.0-rc.4`.

[Client composition](../apps/web/composition.profile.json) · [Runtime boundaries](runtime-parity.md)
