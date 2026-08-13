# CodeFast 安全政策

[简体中文](../../SECURITY.zh.md) · **繁體中文** · [English](../../SECURITY.md) · [日本語](SECURITY.ja.md) · [Español](SECURITY.es.md) · [Français](SECURITY.fr.md) · [Deutsch](SECURITY.de.md) · [Русский](SECURITY.ru.md) · [Português](SECURITY.pt.md)

## 存取權限與憑證

同一部署的使用者預設共用一部工作階段主機。工作階段、設定和模型供應商憑證並未依使用者隔離。部署前，請限制存取權限，僅允許信任的使用者存取。請勿將 `.dev.vars` 或 `.wrangler/` 中的本機狀態提交至 Git。

## 私下回報漏洞

**請勿在公開議題、合併請求或討論中揭露漏洞細節。**

1. 開啟本儲存庫的 **Security** 分頁。如果看到 **Report a vulnerability**，請使用該私密表單。
2. 如果沒有這個按鈕，請建立議題，只詢問「如何私下聯絡 CodeFast 維護者回報安全問題？」等維護者確認私密管道後，再傳送詳細資訊。

## 私密報告應包含的內容

- 受影響的 CodeFast 提交雜湊值、外掛或功能，以及部署環境。若與 DeepSeek Harness 有關，請附上其版本。
- 預期行為、實際行為、可能受影響的使用者及具體影響。
- 在你控制的環境中使用模擬資料重現問題所需的最少步驟。請從所有附件中移除憑證、權杖、Cookie 和個人資料。

## 適用範圍與版本

請回報 CodeFast 本身或與 DeepSeek Harness 整合時出現的安全問題。若使用舊版，請提供對應的提交雜湊值，並說明是否也在 `main` 上觀察到相同問題。回報前無須升級正式環境。

若事件僅涉及某個已部署的產品，請私下聯絡該產品的營運方。一般問題請參閱[貢獻指南](../contributing/CONTRIBUTING.zh-Hant.md)。
