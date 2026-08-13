# CodeFast への貢献

[简体中文](../../CONTRIBUTING.zh.md) · [繁體中文](CONTRIBUTING.zh-Hant.md) · [English](../../CONTRIBUTING.md) · **日本語** · [Español](CONTRIBUTING.es.md) · [Français](CONTRIBUTING.fr.md) · [Deutsch](CONTRIBUTING.de.md) · [Русский](CONTRIBUTING.ru.md) · [Português](CONTRIBUTING.pt.md)

脆弱性の疑いがある場合は、詳細を公開する前に[セキュリティポリシー](../security/SECURITY.ja.md)をお読みください。

## バグの報告と変更の提案

まずリポジトリの **Issues** タブで既存の報告を検索してください。バグを報告する際は、CodeFast のコミット、実行環境、問題を再現できる最小限の例、期待した動作を記載してください。機能を提案する際は、ユーザーが必要としていることと、変更がそのニーズを満たしたかどうかを確認する方法を説明してください。

## 変更を検証する

[package.json](../../package.json) で指定したバージョンの Node.js と pnpm を使い、リポジトリのルートで次のコマンドを実行します。

```sh
git submodule update --init --recursive
pnpm install --frozen-lockfile
pnpm audit
pnpm check
pnpm --dir apps/web build
```

上流のサブモジュールは変更せず、プラットフォーム固有の処理は CodeFast のプラグインに実装してください。

## プルリクエストの作成

- 変更の目的を一つに絞り、どのように役立つかを説明してください。関連する Issue があればリンクを添え、テストした項目とテストできなかった項目を明記してください。
- UI を変更した場合は、サンプルデータを使って変更前後のスクリーンショットを添付してください。認証情報、個人情報、ローカル設定は削除してください。
- 複数の言語で提供されている文書を編集した場合は、他の言語版も更新し、レンダリングされたページで言語切り替えリンクを確認してください。
- 提供する権利のある成果物のみを提出してください。[MIT ライセンス](../../LICENSE)を確認し、第三者の権利に関する表記を残してください。
