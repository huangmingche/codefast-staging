# 能力分组

中文 · [English](README.md)

本版本从 `packs/<id>/pack.json` 生成客户端、Worker 与 Think 的实际清单。包元数据说明如何装载成员，分组选择成员。

- `planes.client` 接受包名或完整条目。包名从 codefast.client 提取元数据；禁用的官方清单成员等没有独立包的条目可直接声明。
- `planes.worker` 和 `planes.think` 填写包名，从 codefast.worker 和 codefast.agent 获取模块、ID、顺序和导出。
- 只声明有成员的运行面。`requires` 指定必需分组，未知目标、循环及自引用均会失败。
- 现有分组均使用 `toggleable: "none"`，在构建时确定插件组合。
- 先按 order、再按组合 ID 排序。目录顺序不影响产物。reuse 记录 mode、official 和原因；派生包另须声明 codefast.forkOf。

新增时按 `scripts/composition/pack.schema.json` 创建 manifest，运行 `pnpm check:packs` 与 `pnpm check`。生成的清单由 Git 忽略，禁止手改。`packs/` 缺失、空分组、空运行面、重复分组或成员、元数据缺失和无效依赖都会阻断生成。
