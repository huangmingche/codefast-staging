# Como contribuir com o CodeFast

[简体中文](../../CONTRIBUTING.zh.md) · [繁體中文](CONTRIBUTING.zh-Hant.md) · [English](../../CONTRIBUTING.md) · [日本語](CONTRIBUTING.ja.md) · [Español](CONTRIBUTING.es.md) · [Français](CONTRIBUTING.fr.md) · [Deutsch](CONTRIBUTING.de.md) · [Русский](CONTRIBUTING.ru.md) · **Português**

Se você suspeitar de uma vulnerabilidade, consulte a [política de segurança](../security/SECURITY.pt.md) antes de divulgar detalhes publicamente.

## Relatar um erro ou propor uma alteração

Pesquise primeiro na aba **Issues** do repositório. Ao relatar um erro, informe o commit do CodeFast, descreva seu ambiente e inclua um exemplo mínimo que reproduza o problema e o resultado esperado. Ao propor uma funcionalidade, explique qual é a necessidade do usuário e como verificar se a alteração a atende.

## Verifique suas alterações

Use as versões do Node.js e do pnpm indicadas em [package.json](../../package.json). Execute estes comandos na raiz do repositório.

```sh
git submodule update --init --recursive
pnpm install --frozen-lockfile
pnpm audit
pnpm check
pnpm --dir apps/web build
```

Mantenha os submódulos originais intactos. Implemente as adaptações da plataforma nos plugins do CodeFast.

## Abrir um pull request

- Concentre o pull request em uma única alteração. Explique por que ela é útil, inclua o link da issue relacionada, se houver, e informe o que você testou e o que não conseguiu testar.
- Se a interface mudou, inclua capturas de tela de antes e depois da alteração com dados de exemplo. Remova credenciais, dados pessoais e configurações locais.
- Ao editar um documento traduzido, atualize as versões nos outros idiomas e confira os links de idioma nas páginas renderizadas.
- Envie apenas materiais que você tenha o direito de compartilhar com o projeto. Leia a [licença MIT](../../LICENSE) e preserve os avisos de terceiros.
