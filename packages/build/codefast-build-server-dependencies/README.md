# Server SDK dependency environment

[中文](README.zh.md) · English

Build, type resolution and tests only: this package contributes no runtime feature or composition row. This package and `apps/web` are the two members of the repository-root workspace and share its `pnpm-lock.yaml`. Run `pnpm install --frozen-lockfile` at the repository root; the application has no nested workspace or lockfile. Both members stay inside the repository root so Cloudflare config discovery always has an ancestor boundary.

The browser uses React and ReactDOM 19.3.1 with the matching upstream React 19 types. Cloudflare Think and Agents resolve their optional React peers separately. Their React entrypoints stay outside the browser bundle. The workspace enforces strict peer checks.

`./resolution` exposes only SDK directories and a resolver for builds and Node tests. Existing Worker / Think plugins continue to provide application capabilities. SDK or upstream-pin upgrades must recheck peers, actual composer input, separate type projects and production builds.
