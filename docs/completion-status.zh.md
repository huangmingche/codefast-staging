# 发布验证

中文 · [English](completion-status.md)

在仓库根目录运行 `pnpm dsh:init`，检出锁定版本的两个子模块。使用 [package.json](../package.json) 指定的 Node.js 和 pnpm 版本，依次运行 `pnpm install --frozen-lockfile`、`pnpm audit` 和 `pnpm verify:release`。

发布检查会构建 Worker，在隔离的本地 D1、R2 和 Durable Objects 环境中运行测试，对照锁定版本的官方组件核验中英文界面，并检查 PDF 和 Excel 预览。[Web 验收说明](../apps/web/README.zh.md)列出了验收结果的保存位置，以及需要单独部署 Worker 并提供私有凭据的检查项。

[源码锁定文件](../dsh-source.lock.json) · [客户端 profile](../apps/web/composition.profile.json) · [运行时边界](runtime-parity.zh.md)
