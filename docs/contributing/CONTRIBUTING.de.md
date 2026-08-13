# Zu CodeFast beitragen

[简体中文](../../CONTRIBUTING.zh.md) · [繁體中文](CONTRIBUTING.zh-Hant.md) · [English](../../CONTRIBUTING.md) · [日本語](CONTRIBUTING.ja.md) · [Español](CONTRIBUTING.es.md) · [Français](CONTRIBUTING.fr.md) · **Deutsch** · [Русский](CONTRIBUTING.ru.md) · [Português](CONTRIBUTING.pt.md)

Wenn du eine Sicherheitslücke vermutest, lies zuerst die [Sicherheitsrichtlinie](../security/SECURITY.de.md), bevor du Details öffentlich teilst.

## Einen Fehler melden oder eine Änderung vorschlagen

Suche zuerst im Repository unter **Issues** nach vorhandenen Meldungen. Gib bei einem Fehler den CodeFast-Commit und deine Umgebung an. Zeige anhand eines minimalen Beispiels, wie sich das Problem reproduzieren lässt, und beschreibe das erwartete Verhalten. Erkläre bei einem Funktionsvorschlag, was die Nutzer brauchen und wie sich prüfen lässt, ob die Änderung diesen Bedarf erfüllt.

## Änderungen prüfen

Verwende die in [package.json](../../package.json) angegebenen Versionen von Node.js und pnpm. Führe diese Befehle im Stammverzeichnis des Repositorys aus.

```sh
git submodule update --init --recursive
pnpm install --frozen-lockfile
pnpm audit
pnpm check
pnpm --dir apps/web build
```

Lass die Upstream-Submodule unverändert. Implementiere plattformspezifische Anpassungen in den CodeFast-Plugins.

## Einen Pull Request öffnen

- Beschränke dich auf eine gezielte Änderung. Erkläre ihren Nutzen, verlinke das zugehörige Issue, falls vorhanden, und beschreibe, was du getestet hast und was du nicht testen konntest.
- Füge bei Änderungen an der Benutzeroberfläche Screenshots mit Beispieldaten vor und nach der Änderung hinzu. Entferne Zugangsdaten, personenbezogene Daten und lokale Einstellungen.
- Wenn du ein übersetztes Dokument bearbeitest, aktualisiere die anderen Sprachfassungen und prüfe die Links zum Sprachwechsel in der gerenderten Ansicht.
- Reiche nur Beiträge ein, zu denen du berechtigt bist. Lies die [MIT-Lizenz](../../LICENSE) und behalte die Hinweise von Drittanbietern bei.
