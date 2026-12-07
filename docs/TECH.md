# Stack technique

## Frontend

- **Langage** : TypeScript (v6)
- **Framework** : React (v19)
- **Build** : Vite (v8)
- **Styling** : Tailwind (v4), shadcn/ui (avec Base UI)
- **Icônes** : Lucide
- **Routing** : React Router (v8)
- **Données** : TanStack Query (v5)

## Infra

- **Hébergement front** : Vercel
- **Hébergement back** : Render
- **Versionnement et CI/CD** : GitHub, GitHub Actions
- **Suivi** : Notion

## Pas encore installé

Le ticket KOM-04 limite l'installation aux dépendances nécessaires à ses règles métier. Deux briques de la stack cible attendent donc leur ticket :

- **Validation** : Zod
- **Tests** : Vitest, React Testing Library, Playwright
- **Linter** : non retenu pour l'instant

## Notes de version

- **TypeScript v6 et pas v7** : v6 est retenue pour la compatibilité avec ESLint v10. Le scaffold Vite propose v7 par défaut, la version est donc épinglée à `^6.0.0` dans le `package.json`.
- **`baseUrl` absent du tsconfig** : TypeScript 6 le déprécie. L'alias `@/` ne repose que sur `paths`, résolu relativement à l'emplacement du tsconfig.
- **`cn` vient du paquet `cn`** : shadcn ne génère plus le helper à partir de `clsx` + `tailwind-merge`, il publie une version compilée. `src/lib/utils.ts` le ré-exporte pour garder l'alias déclaré dans `components.json`.
