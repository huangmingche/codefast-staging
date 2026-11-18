# 官方实现与 Workers 适配

中文 · [English](official-differences.md)

固定的官方版本是 `dsh-v0.2.2-rc.5`。客户端 profile 声明哪些官方插件原样挂载、哪些通过自有包派生、哪些入口在 Workers 不可用。每个派生包的 `codefast.forkOf` 记录来源，`codefast.reuse` 说明 Host 接口和限制。侧栏使用官方品牌槽位的默认实现。

中文工作台和登录页从首个 HTML 响应起使用 `<html lang="zh">`。已启用的 `@codefast/client-locale-label` 派生插件在激活及偏好切换时写入官方语言 ID，直接使用上游语言运行时、词典和语言控件。中文选项仍显示“中文”，设置偏好仍为 `zh`。

## rc.5 的变化

在 64 个官方 Web 包中，客户端直接挂载 57 个，另外 7 个使用已登记的派生实现。官方账号通知插件接收账号变更事件。本地账号没有 DeepSeek 平台收件箱，通知查询返回空结果。官方智能体团队插件已挂载。当 Host 不提供团队服务时，模型菜单中的团队模式保持禁用，并显示本地化说明。DeepSeek Chat 导入功能仍未启用。

工作区搜索仅查询当前用户的文件索引。会话历史分页加载，实时更新从上次收到的日志游标继续。密钥升级说明见[模型编辑器](../packages/client/codefast-client-deepseek-provider/README.zh.md)。

子模块中已有两个版本的标签时，可运行 `node scripts/dsh-source/compare-packages.mjs dsh-v0.2.2-rc.1 dsh-v0.2.2-rc.5` 查看包清单的变化。

[客户端组合](../apps/web/composition.profile.json) · [运行时边界](runtime-parity.zh.md)
