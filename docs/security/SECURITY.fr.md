# Politique de sécurité de CodeFast

[简体中文](../../SECURITY.zh.md) · [繁體中文](SECURITY.zh-Hant.md) · [English](../../SECURITY.md) · [日本語](SECURITY.ja.md) · [Español](SECURITY.es.md) · **Français** · [Deutsch](SECURITY.de.md) · [Русский](SECURITY.ru.md) · [Português](SECURITY.pt.md)

## Accès et identifiants

Par défaut, tous les utilisateurs d’un même déploiement partagent un hôte de sessions. Les sessions, les paramètres et les identifiants du fournisseur de modèles ne sont pas isolés par utilisateur. Avant le déploiement, limitez l’accès aux personnes de confiance. N’ajoutez pas à Git le fichier `.dev.vars` ni les données locales de `.wrangler/`.

## Signaler une vulnérabilité en privé

**Ne divulguez aucun détail sur une vulnérabilité dans les tickets, les pull requests ou les discussions accessibles au public.**

1. Ouvrez l’onglet **Security** du dépôt. Si l’option **Report a vulnerability** apparaît, utilisez ce formulaire privé.
2. Sinon, ouvrez un ticket en demandant uniquement « Comment puis-je contacter en privé l’équipe de maintenance de CodeFast au sujet d’un problème de sécurité ? » Attendez qu’un membre de l’équipe confirme un canal privé avant de transmettre les détails.

## Informations à inclure dans le signalement privé

- Le commit, le plugin ou la fonctionnalité de CodeFast en cause et l’environnement de déploiement. Précisez la version de DeepSeek Harness si elle est pertinente.
- Le comportement attendu et le comportement observé, les personnes susceptibles d’être touchées et les conséquences possibles.
- Les étapes minimales pour reproduire le problème avec des données fictives dans un environnement que vous contrôlez. Supprimez les identifiants de connexion, les jetons, les cookies et les données personnelles de tous les éléments fournis.

## Périmètre et versions

Signalez les problèmes qui concernent CodeFast ou son intégration avec DeepSeek Harness. Si vous utilisez une ancienne version, indiquez le commit et précisez si vous avez également observé le problème sur `main`. Vous pouvez faire un signalement sans mettre à jour votre environnement de production.

Si un incident ne concerne qu’un seul produit déployé, contactez son exploitant en privé. Pour les bugs ordinaires, consultez le [guide de contribution](../contributing/CONTRIBUTING.fr.md).
