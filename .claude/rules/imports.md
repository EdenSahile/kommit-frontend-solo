# Imports — frontend

Le projet utilise l'alias `@/` qui pointe sur `src/`.

## La règle

**Alias `@/` pour tout import interne.** `import X from '@/components/ui/Logo'`, jamais `'../../ui/Logo'`. Ça reste lisible et ne casse pas quand on déplace un fichier.

**Toujours `@/`, y compris pour un voisin du même dossier** — un test vers sa prod s'écrit `@/logic/commits/format/format`. Ni `./` ni `../` dans `src/`.

Les imports de paquets externes (`react`, `zod`…) restent des specifiers nus.

## Exception : `e2e/`

Le dossier `e2e/` est à la racine du repo, donc **hors de `src/`, donc hors de portée de l'alias**. Un import entre fichiers de `e2e/` se fait en relatif — c'est la seule option, `@/` ne peut pas les atteindre.

## Où l'alias est câblé

L'alias tient sur 3 réglages. Quand un import en `@/` ne résout pas, les vérifier dans cet ordre avant de retomber sur un chemin relatif.

1. **`paths` dans `tsconfig.app.json`** : c'est ce que lit TypeScript pour typer les imports.
2. **`paths` dans `tsconfig.json`** (la racine) : ce fichier ne sert qu'à référencer les 2 autres, mais la CLI shadcn y cherche l'alias et n'ouvre pas `tsconfig.app.json`. Sans ce doublon, `shadcn add` crée un dossier littéral `@/` à la racine du repo au lieu d'écrire dans `src/`.
3. **`resolve.tsconfigPaths: true` dans `vite.config.ts`** : c'est ce qui fait résoudre l'alias à l'exécution, par Vite comme par Vitest.

**Pas de `vite-tsconfig-paths`.** Depuis Vite 8, la résolution est native via le réglage ci-dessus et le plugin fait doublon : Vite l'annonce lui-même au démarrage quand il le détecte. Ne pas le réinstaller en voyant une doc plus ancienne le recommander.

**Pas de `baseUrl`.** TypeScript 6 le déprécie et le build échoue dessus (`TS5101`). `paths` se résout relativement à l'emplacement du fichier tsconfig, donc `"@/*": ["./src/*"]` suffit.
