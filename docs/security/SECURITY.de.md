# Sicherheitsrichtlinie für CodeFast

[简体中文](../../SECURITY.zh.md) · [繁體中文](SECURITY.zh-Hant.md) · [English](../../SECURITY.md) · [日本語](SECURITY.ja.md) · [Español](SECURITY.es.md) · [Français](SECURITY.fr.md) · **Deutsch** · [Русский](SECURITY.ru.md) · [Português](SECURITY.pt.md)

## Zugriff und Zugangsdaten

Standardmäßig nutzen alle Personen in derselben Bereitstellung denselben Sitzungshost. Sitzungen, Einstellungen und Zugangsdaten für Modellanbieter sind nicht nach Benutzern getrennt. Beschränke den Zugriff vor der Bereitstellung auf vertrauenswürdige Personen. Nimm weder `.dev.vars` noch lokale Daten aus `.wrangler/` in Git auf.

## Eine Sicherheitslücke vertraulich melden

**Veröffentliche keine Details zu Sicherheitslücken in öffentlichen Issues, Pull Requests oder Diskussionen.**

1. Öffne im Repository den Reiter **Security**. Falls **Report a vulnerability** angezeigt wird, nutze dieses vertrauliche Meldeformular.
2. Öffne andernfalls ein Issue und frage nur, wie du das CodeFast-Team wegen eines Sicherheitsproblems vertraulich erreichen kannst. Sende Details erst, wenn ein Mitglied des Teams einen vertraulichen Kontaktweg bestätigt hat.

## Angaben für die vertrauliche Meldung

- Der betroffene CodeFast-Commit, das betroffene Plugin oder die betroffene Funktion sowie die Umgebung, in der CodeFast läuft. Gib gegebenenfalls die Version von DeepSeek Harness an.
- Das erwartete und das beobachtete Verhalten, wer betroffen sein könnte und welche Auswirkungen möglich sind.
- Die minimalen Schritte, um das Problem mit synthetischen Daten in einer von dir kontrollierten Umgebung zu reproduzieren. Entferne Zugangsdaten, Tokens, Cookies und personenbezogene Daten aus allen Belegen.

## Geltungsbereich und Versionen

Melde Probleme mit CodeFast selbst oder mit der Integration von DeepSeek Harness. Wenn du eine ältere Version verwendest, nenne den Commit und gib an, ob du das Problem auch auf `main` beobachtet hast. Du kannst eine Meldung einreichen, ohne deine Produktionsumgebung zu aktualisieren.

Betrifft ein Vorfall nur ein einzelnes bereitgestelltes Produkt, wende dich vertraulich an dessen Betreiber. Bei gewöhnlichen Fehlern hilft der [Leitfaden für Beiträge](../contributing/CONTRIBUTING.de.md).
