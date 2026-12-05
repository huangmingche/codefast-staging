# Official UI and Workers adaptations

[中文](official-differences.zh.md) · English

The pinned upstream version is `dsh-v0.2.3-alpha.4`. The client profile identifies unchanged upstream plugins, local forks and unavailable entries. Each fork records its source in `codefast.forkOf`, and its reuse metadata describes Host requirements and limitations. The sidebar uses the official fallback branding.

The Chinese workbench and login use `<html lang="zh">` from the first HTML response. The active `@codefast/client-locale-label` fork writes the official locale ID on activation and preference changes. It uses the upstream runtime, dictionaries and language control. The Chinese label remains 中文 and the preference is stored as `zh`.

## Changes in alpha.4

The profile covers 78 official Web packages, with 71 direct integrations and seven tracked replacements. The client uses React 19, the upstream UI primitives and the new session panel. The browser batches composer notifications on animation frames using the upstream store. Submit and revision checks still read the current draft synchronously.

Settings opens the official plugin manager. Runtime inventory stays read-only and the optional bundle catalog is empty. This deployment cannot install plugins or rebuild a running client. Session read marks last for the current client mount. Connector sign-in, action card operations and Team Mode require Host services that are unavailable here. See [model credentials](../packages/client/codefast-client-deepseek-provider/README.md).

To review package changes with both tags available in the submodule, run `node scripts/dsh-source/compare-packages.mjs dsh-v0.2.2-rc.5 dsh-v0.2.3-alpha.4`.

[Client composition](../apps/web/composition.profile.json) · [Runtime boundaries](runtime-parity.md)
