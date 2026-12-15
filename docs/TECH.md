# Stack technique

Les versions sont celles réellement installées dans `node_modules`, pas les plages
déclarées dans `package.json`.

## Frontend

- React 19.3.1
- TypeScript 6.0.3
- Vite 8.4.1
- Tailwind CSS 4.3.5
- shadcn/ui (Base UI 1.9.0)
- Lucide 1.88.0
- TanStack Query 5.108.5
- React Router 8.5.3
- Zod 4.6.7 (la validation des formulaires)
- React Hook Form 7.93.0 (avec @hookform/resolvers 7.0.20)
- Sonner 2.0.8 (les toasts, via shadcn/ui)
- Inter Variable 5.3.2 (la police de la maquette)
- ESLint 10.17.0 (avec typescript-eslint 8.75.0)

## Tests

- Vitest 5.1.2 (environnement jsdom 31.3.0)
- React Testing Library 16.3.3 (avec jest-dom 8.0.0 et user-event 14.6.15)
- Playwright 1.66.0 (navigateur Chromium seul)

## Pas encore installé

Ces briques appartiennent à la stack cible et attendent leur ticket. Elles ne sont
disponibles ni dans `package.json`, ni dans `node_modules`.

- (aucune pour l'instant)

## Infra

- Vercel, hébergement du front
- Render, hébergement du back
- GitHub, versionnement (`EdenSahile/kommit-frontend-solo`)
- Notion, suivi des tickets

GitHub Actions fait partie de la cible, mais aucun workflow n'existe encore dans ce repo.

## Notes de version

- **`defineConfig` vient de `vitest/config`, pas de `vite`** : la clé `test` n'existe pas
  dans le type de celui de Vite, et `tsc -b` échoue dessus (`TS2769`). Les 2 fonctions sont
  identiques par ailleurs, celle de Vitest ajoute seulement le type de la clé `test`.
- **jsdom pour tous les tests, pas seulement ceux de composant** : Vitest 5 a retiré
  `environmentMatchGlobs`, qui permettait de choisir l'environnement par motif de fichier.
  Le remplacement, `projects`, demande 2 projets déclarés pour gagner `node` sur la logique
  pure. Le gain est de quelques dizaines de millisecondes par fichier : la config reste
  simple tant que la suite est courte.
- **Playwright ne réutilise jamais un serveur déjà ouvert** (`reuseExistingServer: false`) :
  un `pnpm dev` laissé tourner sur 5173 ferait passer les parcours contre un autre front
  que celui du commit en cours.
- **TypeScript 6 et pas 7** : la 6 est retenue pour la compatibilité avec ESLint 10. Le
  scaffold Vite propose la 7 par défaut, la version est donc épinglée à `^6.0.0` dans le
  `package.json`. Le peer de `typescript-eslint` accepte `>=4.8.4 <6.1.0` : passer en
  TypeScript 6.1 le casserait.
