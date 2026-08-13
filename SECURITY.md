# CodeFast security policy

[简体中文](SECURITY.zh.md) · [繁體中文](docs/security/SECURITY.zh-Hant.md) · **English** · [日本語](docs/security/SECURITY.ja.md) · [Español](docs/security/SECURITY.es.md) · [Français](docs/security/SECURITY.fr.md) · [Deutsch](docs/security/SECURITY.de.md) · [Русский](docs/security/SECURITY.ru.md) · [Português](docs/security/SECURITY.pt.md)

## Access and credentials

By default, everyone who can reach the same deployment shares a session host. Sessions, settings, and provider credentials are not isolated by user. Restrict access to trusted users before deploying. Keep `.dev.vars` and local state in `.wrangler/` out of Git.

## Report a vulnerability privately

**Keep vulnerability details out of public issues, pull requests and discussions.**

1. Open the repository’s **Security** tab. If you see **Report a vulnerability**, use that private form.
2. Otherwise, open an issue asking only “How can I contact the CodeFast maintainers privately about a security concern?” Wait for a maintainer to confirm a private channel before sending details.

## What to include in the private report

- The affected CodeFast commit, plugin or feature, and the deployment environment. Include the DeepSeek Harness version if relevant.
- The expected and observed behavior, who could be affected, and the impact.
- Minimal steps to reproduce the issue with synthetic data in an environment you control. Redact credentials, tokens, cookies and personal data from all evidence.

## Scope and versions

Report problems in CodeFast or its integration with DeepSeek Harness. If you use an older revision, include its commit and whether you have also observed the issue on `main`. You can report an issue without upgrading a live deployment.

For an incident confined to one deployed product, contact its operator privately. For ordinary bugs, see [Contributing](CONTRIBUTING.md).
