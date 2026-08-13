# 参与 CodeFast 开发

**简体中文** · [繁體中文](docs/contributing/CONTRIBUTING.zh-Hant.md) · [English](CONTRIBUTING.md) · [日本語](docs/contributing/CONTRIBUTING.ja.md) · [Español](docs/contributing/CONTRIBUTING.es.md) · [Français](docs/contributing/CONTRIBUTING.fr.md) · [Deutsch](docs/contributing/CONTRIBUTING.de.md) · [Русский](docs/contributing/CONTRIBUTING.ru.md) · [Português](docs/contributing/CONTRIBUTING.pt.md)

如果你怀疑发现了安全漏洞，请先阅读[安全政策](SECURITY.zh.md)，不要公开披露细节。

## 报告问题或提出改进建议

请先在本仓库的 **Issues** 中搜索已有议题。报告问题时，请提供 CodeFast 提交号、运行环境、最小复现示例和预期结果。提出功能建议时，请说明用户的需求以及如何验证改进是否有效。

## 验证改动

使用 [package.json](package.json) 指定的 Node.js 和 pnpm 版本，在仓库根目录执行以下命令。

```sh
git submodule update --init --recursive
pnpm install --frozen-lockfile
pnpm audit
pnpm check
pnpm --dir apps/web build
```

保持上游子模块不变。平台适配代码放在 CodeFast 插件中。

## 提交拉取请求

- 每次聚焦一项改动。说明改动的用途，关联已有议题，并写明已完成和未能完成的测试。
- 界面改动请附上使用示例数据的前后对比截图。移除凭据、个人数据和本地配置。
- 修改有译本的文档时，请同步更新各语言版本，并在渲染后的页面上检查语言切换链接。
- 仅提交你有权贡献的内容。请阅读[MIT 许可证](LICENSE)，保留第三方声明。
