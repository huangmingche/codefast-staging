# Contributing to CodeFast

[简体中文](CONTRIBUTING.zh.md) · [繁體中文](docs/contributing/CONTRIBUTING.zh-Hant.md) · **English** · [日本語](docs/contributing/CONTRIBUTING.ja.md) · [Español](docs/contributing/CONTRIBUTING.es.md) · [Français](docs/contributing/CONTRIBUTING.fr.md) · [Deutsch](docs/contributing/CONTRIBUTING.de.md) · [Русский](docs/contributing/CONTRIBUTING.ru.md) · [Português](docs/contributing/CONTRIBUTING.pt.md)

For a suspected vulnerability, follow the [security policy](SECURITY.md) before sharing any details publicly.

## Report a bug or propose a change

Search the repository’s **Issues** tab first. For a bug, include the CodeFast commit, your environment, the smallest example that shows the problem, and what you expected to happen. For a feature, describe the user need and how someone could tell the change works.

## Check your changes

Use the Node.js and pnpm versions in [package.json](package.json). Run these commands from the repository root.

```sh
git submodule update --init --recursive
pnpm install --frozen-lockfile
pnpm audit
pnpm check
pnpm --dir apps/web build
```

Keep upstream submodules unchanged. Make platform-specific changes in the CodeFast plugins.

## Open a pull request

- Keep the change focused. Explain why it helps, link the relevant issue if one exists, and state what you tested and what you could not test.
- For UI changes, include before-and-after screenshots with sample data. Remove credentials, personal data and local configuration.
- When editing a translated document, update the matching editions and check the language links in the rendered pages.
- Submit only work you have the right to contribute. Review the [MIT License](LICENSE) and preserve third-party notices.
