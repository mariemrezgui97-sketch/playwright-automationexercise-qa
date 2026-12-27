
## CI/CD & Exécution des tests

La suite Playwright (API + UI, Page Object Model, TypeScript) est validée en local et intégrée à GitHub Actions via `.github/workflows/playwright.yml` :

- **Validation automatique (`validate`)** : exécutée à chaque `push` et `pull_request` (`npm ci`, `npm run typecheck`, `npx playwright test --list`).
- **Exécution live (`e2e-live`)** : lance l'ensemble des tests API et UI (`npm test`) et publie l'artefact `playwright-report`. Elle est déclenchée manuellement via **Actions → Playwright CI → Run workflow** (`workflow_dispatch`) afin de découpler la validation statique des aléas réseau/filtrage d'un site tiers.
- **Comportement observé** : les tests API (TC1, TC3, TC5) et UI (TC6, TC9) passent en local et ont également passé sur un run `workflow_dispatch` GitHub Actions. Selon la réputation de l'IP du runner, des blocages ponctuels (`403` / challenge Cloudflare) restent possibles sur `automationexercise.com`.

## Documentation & Procédure agent

- **[DEMARCHE.md](DEMARCHE.md)** : résumé de la démarche technique, du travail avec l'agent et des limites connues.
- **[.agent/skills/add-playwright-test.md](.agent/skills/add-playwright-test.md)** : procédure réutilisable pour analyser une fonctionnalité/route, proposer les cas de test et automatiser le cas retenu (utilisée pour **TC6**).
