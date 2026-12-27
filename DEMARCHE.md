# Démarche de réalisation

## 1. Approche technique
Le projet automatise une sélection de cas de test sur `automationexercise.com` avec **Playwright**, **TypeScript** et le pattern **Page Object Model (POM)** pour la partie UI :
- **Tests API (`tests/api/`)** : TC1, TC3 et TC5, vérifiant le statut HTTP, le `responseCode` métier et les messages/structures JSON attendus.
- **Tests UI (`tests/ui/`)** : TC6 (formulaire de contact) et TC9 (recherche et ajout au panier), appuyés sur des Page Objects (ex. `CatalogPage.ts`).

## 2. Collaboration avec l'agent
J'ai utilisé l'agent comme pair-programmer tout au long du projet :
- **Cadrage & architecture** : définition de l'arborescence TypeScript/Playwright, des scripts npm (`typecheck`, `test`) et du workflow GitHub Actions.
- **Débogage itératif** : lecture des traces et erreurs Playwright (`Call log`, timeouts) pour fiabiliser les sélecteurs et gérer les contraintes du site cible, notamment les redirections publicitaires `google_vignette` sur TC6 et TC9.
- **CI/CD** : face au risque de blocage `403` (Cloudflare) depuis les IP datacenter de GitHub Actions, séparation du workflow en un job `validate` sur chaque `push` (`typecheck` + découverte des tests) et un job `e2e-live` déclenché manuellement via `workflow_dispatch` (qui a passé au vert sur les 5 tests).

## 3. Procédure réutilisable et test associé
La procédure réutilisable pour ajouter un test se trouve dans **`.agent/skills/add-playwright-test.md`**. Elle formalise les 4 étapes : analyse de la route/fonctionnalité, proposition des cas de test, automatisation selon les conventions du dépôt et vérification locale (`typecheck` + exécution ciblée).

- **Test concerné** : elle a été appliquée pour structurer et fiabiliser l'automatisation de **TC6 (`tests/ui/contact-form.spec.ts`)** (analyse du parcours Contact Us, gestion de `google_vignette`, sélecteur résilient sur le titre `GET IN TOUCH` et validation locale).

## 4. Limites connues et pistes d'amélioration
- Dépendance à un site tiers protégé par Cloudflare : l'exécution live en CI peut être ponctuellement instable selon l'IP du runner.
- Évolutions possibles : ajout d'un nettoyage de données pour les tests API qui créent un compte, et extension de la couverture UI (parcours checkout).
