# Política de segurança do CodeFast

[简体中文](../../SECURITY.zh.md) · [繁體中文](SECURITY.zh-Hant.md) · [English](../../SECURITY.md) · [日本語](SECURITY.ja.md) · [Español](SECURITY.es.md) · [Français](SECURITY.fr.md) · [Deutsch](SECURITY.de.md) · [Русский](SECURITY.ru.md) · **Português**

## Acesso e credenciais

Por padrão, todos os usuários de uma mesma implantação compartilham um host de sessões. As sessões, configurações e credenciais do provedor de modelos não são isoladas por usuário. Antes da implantação, restrinja o acesso a pessoas de confiança. Não adicione ao Git o arquivo `.dev.vars` nem os dados locais de `.wrangler/`.

## Relatar uma vulnerabilidade em particular

**Não divulgue detalhes de vulnerabilidades em issues, pull requests ou discussões públicas.**

1. Abra a aba **Security** do repositório. Se a opção **Report a vulnerability** estiver disponível, use esse formulário privado.
2. Caso contrário, abra uma issue e pergunte apenas “Como posso entrar em contato em particular com a equipe de manutenção do CodeFast para tratar de um problema de segurança?” Aguarde a confirmação de um canal privado pela equipe antes de enviar detalhes.

## O que incluir no relato privado

- O commit, plugin ou recurso do CodeFast afetado e o ambiente de implantação. Inclua a versão do DeepSeek Harness se for relevante.
- O comportamento esperado e o observado, quem pode ser afetado e qual é o possível impacto.
- Os passos mínimos para reproduzir o problema com dados fictícios em um ambiente sob seu controle. Remova credenciais, tokens, cookies e dados pessoais de todas as evidências.

## Escopo e versões

Relate problemas no CodeFast ou na integração com o DeepSeek Harness. Se estiver usando uma versão anterior, informe o commit e diga se também observou o problema na branch `main`. Você pode enviar o relato sem atualizar o ambiente de produção.

Se o incidente afetar apenas um produto implantado, entre em contato em particular com a equipe responsável pela operação desse produto. Para erros comuns, consulte o [guia de contribuição](../contributing/CONTRIBUTING.pt.md).
