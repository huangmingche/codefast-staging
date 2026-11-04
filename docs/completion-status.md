# Release verification

[中文](completion-status.zh.md) · English

Run `pnpm dsh:init` from the repository root to check out the pinned submodules. Use the Node.js and pnpm versions in [package.json](../package.json), then run `pnpm install --frozen-lockfile`, `pnpm audit` and `pnpm verify:release`.

The release check builds the Worker and tests it locally with isolated D1, R2 and Durable Objects. It compares the English and Chinese UI with the pinned official components and checks PDF and Excel previews. See [Web acceptance](../apps/web/README.md) for evidence paths and the separate checks that require a deployed Worker and private credentials.

[Source lock](../dsh-source.lock.json) · [Client profile](../apps/web/composition.profile.json) · [Runtime boundaries](runtime-parity.md)
