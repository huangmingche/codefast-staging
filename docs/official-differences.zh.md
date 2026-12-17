# 官方实现与 Workers 适配

中文 · [English](official-differences.md)

固定的官方版本是 `dsh-v0.3.0-rc.4`。客户端 profile 声明哪些官方插件原样挂载、哪些通过自有包派生、哪些入口在 Workers 不可用。每个派生包的 `codefast.forkOf` 记录来源，`codefast.reuse` 说明 Host 接口和限制。侧栏使用官方品牌槽位的默认实现。

中文工作台和登录页从首个 HTML 响应起使用 `<html lang="zh">`。已启用的 `@codefast/client-locale-label` 派生插件在激活及偏好切换时写入官方语言 ID，直接使用上游语言运行时、词典和语言控件。中文选项仍显示“中文”，设置偏好仍为 `zh`。

## 0.3.0-rc.4 的变化

客户端覆盖 79 个官方 Web 包，其中 72 个直接复用，7 个使用已登记的派生实现。上游移除了 Rewind 和旧的电脑操作插件包。清单保留电脑操作及其动画的声明，Workers 缺少原生桌面服务，两者均不启用。

五份官方预设声明均可查看。Chat 新增可选工作目录上下文和用于网页搜索及抓取的原生工具注册表。Workers 仅运行 `codefast-think`，不会加载 Chat 的原生工具。官方计时提问的两个订阅流会直接结束，答复和暂停倒计时操作均返回不可用。

从侧栏可打开官方插件管理器。Host 只读提供运行时清单，查询可选安装包时返回 `plugin-manager/unsupported`。当前部署不支持动态安装插件或热重建客户端。已读标记仅在当前客户端挂载期间有效。连接器登录、操作卡片和团队模式所需的 Host 服务尚未提供。另见[模型凭据](../packages/client/codefast-client-deepseek-provider/README.zh.md)。

子模块中已有两个版本的标签时，可运行 `node scripts/dsh-source/compare-packages.mjs dsh-v0.3.0-alpha.1 dsh-v0.3.0-rc.4` 查看包清单的变化。

[客户端组合](../apps/web/composition.profile.json) · [运行时边界](runtime-parity.zh.md)
