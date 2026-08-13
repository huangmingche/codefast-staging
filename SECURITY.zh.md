# CodeFast 安全政策

**简体中文** · [繁體中文](docs/security/SECURITY.zh-Hant.md) · [English](SECURITY.md) · [日本語](docs/security/SECURITY.ja.md) · [Español](docs/security/SECURITY.es.md) · [Français](docs/security/SECURITY.fr.md) · [Deutsch](docs/security/SECURITY.de.md) · [Русский](docs/security/SECURITY.ru.md) · [Português](docs/security/SECURITY.pt.md)

## 访问权限与凭据

同一部署的访问者默认共用一个会话主机。会话、设置和模型提供商凭据没有按用户隔离。部署前请将访问权限限制在可信用户范围内。请勿将 `.dev.vars` 或 `.wrangler/` 中的本地状态提交到 Git。

## 私下报告漏洞

**请勿在公开议题、拉取请求或讨论中披露漏洞细节。**

1. 打开本仓库的 **Security** 选项卡。如果能看到 **Report a vulnerability**，请使用该私密表单。
2. 如果没有这个按钮，请新建议题，只询问「如何私下联系 CodeFast 维护者报告安全问题？」等待维护者确认私密渠道后，再发送详细信息。

## 私密报告应包含的内容

- 受影响的 CodeFast 提交号、插件或功能，以及部署环境。如与 DeepSeek Harness 有关，请附上其版本。
- 预期行为、实际行为、可能受影响的用户和具体影响。
- 在你控制的环境中使用模拟数据复现问题所需的最少步骤。请从所有附件中移除凭据、令牌、Cookie 和个人数据。

## 适用范围与版本

请报告 CodeFast 本身或其与 DeepSeek Harness 集成时出现的安全问题。如果使用旧版本，请提供对应的提交号，并说明是否也在 `main` 上观察到相同问题。报告问题前无需升级线上环境。

如果事件只涉及某个已部署的产品，请私下联系该产品的运营方。普通问题请参阅[贡献指南](CONTRIBUTING.zh.md)。
