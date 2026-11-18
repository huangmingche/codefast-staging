# @codefast/client-deepseek-provider

中文 · [English](README.md)

这个包派生自 `@deepseek-ai/dsh-client-ui-settings-models`，将官方模型编辑器接入 Workers Host。选择 `deepseek-official/<model>` 时，Host 会读取当前用户的密钥引用、HTTPS 地址和模型目录。直连请求使用兼容 OpenAI 的 Chat Completions 接口。Cloudflare AI Gateway 使用独立的只读卡片，由部署者管理。

Host 将保存的密钥绑定到目标 HTTPS 地址的源。更换主机或端口时需要重新输入密钥，只改路径时可以继续使用。若从旧版升级，原先未绑定来源的密钥记录会保留，但不会用于请求。请确认目标地址后重新保存密钥。

当前 Host 不支持为每个模型提供商单独配置重试策略，因此重试选项保持禁用。
