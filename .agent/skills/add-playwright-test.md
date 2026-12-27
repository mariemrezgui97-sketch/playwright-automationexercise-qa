# Procédure : Ajouter un test Playwright (API ou UI)

## Objectif
Automatiser un nouveau cas de test sur `automationexercise.com` en respectant l'architecture du dépôt (Playwright, TypeScript, Page Object Model pour l'UI, appels structurés pour l'API).

## Étape 1 — Analyser la fonctionnalité ou la route
1. Identifier le type de test :
   - **API** : méthode HTTP, endpoint, paramètres `form`/query attendus, code HTTP et structure JSON de réponse (`responseCode`, `message`, etc.).
   - **UI** : parcours utilisateur, URL cible, préconditions (consentement cookies, authentification) et obstacles connus (vignettes publicitaires `google_vignette`).
2. Vérifier les fichiers existants (`src/pages/`, `tests/api/`, `tests/ui/`) pour réutiliser les Page Objects et helpers plutôt que dupliquer.

## Étape 2 — Proposer les cas de test
Avant d'écrire le code, proposer une courte liste de cas de test :
- **Cas nominal** (happy path) et assertions clés.
- **Cas d'erreur / limites** pertinents (champs manquants, données invalides, doublon).
- Identifier le cas retenu à automatiser et les sélecteurs/assertions les plus robustes (`getByRole`, `data-qa`, vérification d'URL/statut).

## Étape 3 — Automatiser le cas retenu
1. **Si test UI** :
   - Créer ou enrichir le Page Object correspondant dans `src/pages/`.
   - Appeler le gestionnaire de consentement avant `page.goto('/')` si nécessaire.
   - Gérer la redirection `google_vignette` si un clic menu peut déclencher une vignette publicitaire.
   - Écrire le spec dans `tests/ui/<nom-du-parcours>.spec.ts` avec des assertions explicites et lisibles.
2. **Si test API** :
   - Écrire le spec dans `tests/api/<nom-de-la-route>.spec.ts`.
   - Vérifier le statut HTTP, le `responseCode` métier et les champs de réponse documentés.

## Étape 4 — Vérifier avant commit
1. Exécuter `npm run typecheck`.
2. Exécuter le test seul en local (`npx playwright test <chemin-du-spec>`).
3. En mode UI, utiliser `--headed` ou la trace en cas d'échec pour diagnostiquer le blocage exact (locator, timeout, pub).
4. Ne committer qu'une fois le test vert et `git status` propre.
