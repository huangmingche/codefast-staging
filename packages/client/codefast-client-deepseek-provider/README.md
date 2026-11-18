# @codefast/client-deepseek-provider

[中文](README.zh.md) · English

This fork of `@deepseek-ai/dsh-client-ui-settings-models` connects the official model editor to the Workers Host. For `deepseek-official/<model>`, the Host reads the owner's key reference, HTTPS endpoint and model catalog. The direct route uses OpenAI-compatible Chat Completions. Cloudflare AI Gateway has a separate, read-only provider card managed by the operator.

The Host binds each saved key to the endpoint's HTTPS origin. Re-enter the key when changing the host or port. Changing only the path keeps the same origin. After upgrading from a version that stored keys without an origin, save the key again for the intended endpoint. The Host leaves old records in storage and skips them until a key is saved.

The retry policy control stays disabled because this Host does not implement per-provider retry settings.
