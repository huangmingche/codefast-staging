# Contribuer à CodeFast

[简体中文](../../CONTRIBUTING.zh.md) · [繁體中文](CONTRIBUTING.zh-Hant.md) · [English](../../CONTRIBUTING.md) · [日本語](CONTRIBUTING.ja.md) · [Español](CONTRIBUTING.es.md) · **Français** · [Deutsch](CONTRIBUTING.de.md) · [Русский](CONTRIBUTING.ru.md) · [Português](CONTRIBUTING.pt.md)

Si vous pensez avoir découvert une vulnérabilité, consultez la [politique de sécurité](../security/SECURITY.fr.md) avant de communiquer des détails en public.

## Signaler un bug ou proposer une modification

Commencez par effectuer une recherche dans l’onglet **Issues** du dépôt. Pour signaler un bug, précisez le commit de CodeFast, votre environnement, un exemple minimal permettant de reproduire le problème et le résultat attendu. Pour proposer une fonctionnalité, décrivez le besoin des utilisateurs et la façon de vérifier que la modification y répond.

## Vérifier les modifications

Utilisez les versions de Node.js et de pnpm indiquées dans [package.json](../../package.json). Exécutez ces commandes à la racine du dépôt.

```sh
git submodule update --init --recursive
pnpm install --frozen-lockfile
pnpm audit
pnpm check
pnpm --dir apps/web build
```

Laissez les sous-modules en amont intacts. Implémentez les adaptations propres à la plateforme dans les plugins de CodeFast.

## Ouvrir une pull request

- Limitez la pull request à une modification ciblée. Expliquez son intérêt, ajoutez un lien vers le ticket associé s’il existe et précisez ce que vous avez testé et ce que vous n’avez pas pu tester.
- Si vous modifiez l’interface, joignez des captures d’écran avant et après la modification avec des données fictives. Supprimez les identifiants de connexion, les données personnelles et les paramètres locaux.
- Si vous modifiez un document traduit, mettez à jour les autres versions linguistiques et vérifiez les liens de changement de langue dans les pages telles qu’elles s’affichent.
- Ne soumettez que des contributions que vous avez le droit de partager. Consultez la [licence MIT](../../LICENSE) et conservez les mentions relatives aux tiers.
