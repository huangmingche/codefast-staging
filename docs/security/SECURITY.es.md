# Política de seguridad de CodeFast

[简体中文](../../SECURITY.zh.md) · [繁體中文](SECURITY.zh-Hant.md) · [English](../../SECURITY.md) · [日本語](SECURITY.ja.md) · **Español** · [Français](SECURITY.fr.md) · [Deutsch](SECURITY.de.md) · [Русский](SECURITY.ru.md) · [Português](SECURITY.pt.md)

## Acceso y credenciales

De forma predeterminada, quienes acceden al mismo despliegue comparten un servidor de sesiones. Las sesiones, la configuración y las credenciales del proveedor de modelos no se aíslan por usuario. Limita el acceso a usuarios de confianza antes del despliegue. No incluyas en Git el archivo `.dev.vars` ni los datos locales de `.wrangler/`.

## Informar de una vulnerabilidad en privado

**No publiques detalles de vulnerabilidades en incidencias, solicitudes de incorporación de cambios ni debates públicos.**

1. Abre la pestaña **Security** del repositorio. Si aparece **Report a vulnerability**, usa ese formulario privado.
2. Si no aparece, abre una incidencia y pregunta únicamente cómo contactar en privado con el equipo de mantenimiento de CodeFast para tratar un asunto de seguridad. Espera a que alguien del equipo confirme un canal privado antes de enviar detalles.

## Qué incluir en el informe privado

- El commit, complemento o función de CodeFast que se ve afectado y el entorno de despliegue. Incluye la versión de DeepSeek Harness si es pertinente.
- El comportamiento esperado y el observado, a quién podría afectar el problema y qué consecuencias tendría.
- Los pasos mínimos para reproducir el problema con datos ficticios en un entorno bajo tu control. Elimina las credenciales, los tokens, las cookies y los datos personales de todas las pruebas que adjuntes.

## Alcance y versiones

Informa de los problemas de CodeFast o de su integración con DeepSeek Harness. Si usas una versión anterior, indica el commit y si también has observado el problema en `main`. Puedes enviar el informe sin actualizar el entorno de producción.

Si el incidente solo afecta a un producto desplegado, contacta en privado con quien lo opera. Para errores comunes, consulta la [guía de contribución](../contributing/CONTRIBUTING.es.md).
