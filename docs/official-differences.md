# Official UI and Workers adaptations

[中文](official-differences.zh.md) · English

The pinned upstream version is `dsh-v0.2.2-rc.5`. The client profile identifies unchanged upstream plugins, local forks and unavailable entries. Each fork records its source in `codefast.forkOf`, and its reuse metadata describes Host requirements and limitations. The sidebar uses the official fallback branding.

The Chinese workbench and login use `<html lang="zh">` from the first HTML response. The active `@codefast/client-locale-label` fork writes the official locale ID on activation and preference changes. It uses the upstream runtime, dictionaries and language control. The Chinese label remains 中文 and the preference is stored as `zh`.

## Changes in rc.5

Of the 64 official Web packages, the profile mounts 57 directly and uses tracked forks for seven. The official account notifications plugin receives account changes. Local accounts have no DeepSeek Platform inbox, so notification queries return no content. The official Agent Team plugin is active. The model menu disables Team Mode with a localized explanation when the Host has no team service. DeepSeek Chat import remains disabled.

Workspace search is scoped to the owner's file index. Session history loads in pages and live updates resume from the last journal cursor. For changes to model credentials, see the [model editor](../packages/client/codefast-client-deepseek-provider/README.md).

To review package changes with both tags available in the submodule, run `node scripts/dsh-source/compare-packages.mjs dsh-v0.2.2-rc.1 dsh-v0.2.2-rc.5`.

[Client composition](../apps/web/composition.profile.json) · [Runtime boundaries](runtime-parity.md)
