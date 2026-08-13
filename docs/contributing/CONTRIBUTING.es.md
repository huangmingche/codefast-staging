# Cómo contribuir a CodeFast

[简体中文](../../CONTRIBUTING.zh.md) · [繁體中文](CONTRIBUTING.zh-Hant.md) · [English](../../CONTRIBUTING.md) · [日本語](CONTRIBUTING.ja.md) · **Español** · [Français](CONTRIBUTING.fr.md) · [Deutsch](CONTRIBUTING.de.md) · [Русский](CONTRIBUTING.ru.md) · [Português](CONTRIBUTING.pt.md)

Si sospechas que has encontrado una vulnerabilidad, consulta la [política de seguridad](../security/SECURITY.es.md) antes de compartir detalles en público.

## Informar de un error o proponer un cambio

Busca primero en la pestaña **Issues** del repositorio. Para informar de un error, indica el commit de CodeFast, tu entorno, un ejemplo mínimo que reproduzca el problema y el resultado que esperabas. Si propones una función, explica qué necesidad del usuario cubre y cómo comprobar que el cambio la satisface.

## Verificar los cambios

Usa las versiones de Node.js y pnpm indicadas en [package.json](../../package.json). Ejecuta estos comandos desde la raíz del repositorio.

```sh
git submodule update --init --recursive
pnpm install --frozen-lockfile
pnpm audit
pnpm check
pnpm --dir apps/web build
```

Mantén intactos los submódulos originales. Implementa las adaptaciones de la plataforma en los plugins de CodeFast.

## Abrir una solicitud de incorporación de cambios

- Centra la solicitud en un solo cambio. Explica su utilidad, enlaza la incidencia correspondiente si existe e indica qué pudiste probar y qué quedó sin probar.
- Si modificas la interfaz, adjunta capturas del antes y el después con datos de ejemplo. Elimina las credenciales, los datos personales y la configuración local.
- Si editas un documento traducido, actualiza las versiones en los demás idiomas y comprueba los enlaces de idioma en las páginas renderizadas.
- Aporta solo material que tengas derecho a compartir. Revisa la [licencia MIT](../../LICENSE) y conserva los avisos de terceros.
