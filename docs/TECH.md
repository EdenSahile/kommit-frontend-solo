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
- ESLint 10.17.0 (avec typescript-eslint 8.75.0)

## Pas encore installé

Ces briques appartiennent à la stack cible et attendent leur ticket. Elles ne sont
disponibles ni dans `package.json`, ni dans `node_modules`.

- Zod
- Vitest
- React Testing Library
- Playwright

## Infra

- Vercel, hébergement du front
- Render, hébergement du back
- GitHub, versionnement (`EdenSahile/kommit-frontend-solo`)
- Notion, suivi des tickets

GitHub Actions fait partie de la cible, mais aucun workflow n'existe encore dans ce repo.

## Notes de version

- **TypeScript 6 et pas 7** : la 6 est retenue pour la compatibilité avec ESLint 10. Le
  scaffold Vite propose la 7 par défaut, la version est donc épinglée à `^6.0.0` dans le
  `package.json`. Le peer de `typescript-eslint` accepte `>=4.8.4 <6.1.0` : passer en
  TypeScript 6.1 le casserait.
