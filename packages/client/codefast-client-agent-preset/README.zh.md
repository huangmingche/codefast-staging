# @codefast/client-agent-preset

中文 · [English](README.md)

完整、标记的官方 `@deepseek-ai/dsh-client-ui-agent-preset` fork（pinned `dsh-v0.3.0-alpha.1`，commit `741a7ae1a55f760398cf93ae3fd9dbd97cb07e90`，MIT）。

- 保留官方全部 controllers/components：真实 `load()`、introduce 动画、refusal Toast/dismissRefusal、main=false 处理、Coding Tools 菜单 effect、官方 guides、官方 CSS 与 locale；
- 八种语言的指南和预设说明统一使用小写简称 `dsh`。
- Host 可用性适配包括以下改动。
  - 新增独立的 `unavailable` 行状态表达平台限制，绝不复用官方 `broken` 错误状态；
  - `presetOptions` 保留不可用的选项。关闭编程工具时，输入框菜单隐藏 PTC 和 Minimal，保留四行。
  - 共用的 `PresetPicker` 菜单项按 `unavailable`/`broken` 设为 disabled，description 展示本地化缺口，`onSelect` 防绕过；
  - `seat-store.select` 对 unavailable/broken id 返回 refused；
  - `AgentPresetSection` 将平台不可用卡片渲染为中性灰 + 本地化徽标/原因，不使用 `role=alert`；真实加载失败仍保留官方红色 broken 卡片；
  - 五份官方声明与指南均可读。Cloudflare Think 没有官方声明，查看按钮禁用。
  - Cordis unavailable/broken 时 Creator 入口保持可见但禁用；
  - Add-plugin 菜单的 Creator 入口使用同一 guard。
- 官方原 row 在 composition 中保留为 disabled inventory；本 fork 以 `replaces` 激活，真实 origin 为 custom。
- 声明只读来源是 pinned `@deepseek-ai/dsh-web-app/presets/*.patch.yml`，构建检查生成并校验。

验证：`node apps/web/tests/parity/run-host-capabilities.mjs`、`node apps/web/tests/parity/run-settings-navigation.mjs` 与本地完整 UI acceptance。
