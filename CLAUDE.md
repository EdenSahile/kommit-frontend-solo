# kommit-frontend-solo

Le frontend de Kommit : une application React construite par Vite, qui consomme l'API du repo `kommit-backend-solo`.

## Arborescence

```
kommit-frontend-solo/
├── README.md           # présentation du dépôt, démarrage, crédits de la maquette
├── CLAUDE.md           # ce fichier
├── .claude/
│   ├── agents/         # les subagents du workflow de ticket
│   ├── hooks/          # les hooks Claude Code, câblés dans settings.json
│   ├── rules/          # les règles de code du repo
│   ├── skills/         # les skills du workflow de ticket
│   └── settings.json   # les réglages Claude Code du repo
├── docs/
│   ├── TECH.md         # la stack installée, avec les versions
│   ├── testing-strategy.md       # ce qui se teste en unitaire, en smoke, en e2e
│   ├── vocabulaire-maquette.md   # les mots employés pour parler d'une maquette Figma
│   └── workflow-ticket-frontend.md  # le déroulé d'un ticket, de la maquette au ship
├── maquettes/          # les extractions Figma, un dossier par flux
│   └── F1/             # le flux d'authentification, 16 frames
│       ├── FLOW.md     # le parcours et les états, décrits en clair
│       ├── screenshots/    # les captures des frames, pour comprendre le flux
│       ├── code-brut/      # le code rendu par le MCP Figma, source des valeurs
│       └── assets-bruts/   # les SVG et images, commités car les URLs expirent
├── index.html          # le point d'entrée HTML, monte /src/main.tsx
├── .env.example        # les variables d'environnement attendues, à copier en .env
├── public/             # les fichiers servis tels quels, sans passer par le build
├── e2e/                # les parcours Playwright, hors de src/ et de son alias @/
├── testing/            # l'inventaire de test et les smokes, un fichier par ticket
├── src/
│   ├── setupTests.ts   # étend expect avec jest-dom, chargé par Vitest
│   ├── main.tsx        # monte l'app dans le DOM, importe le CSS global
│   ├── App.tsx         # assemble l'app : providers et routes
│   ├── index.css       # Tailwind et les tokens de thème shadcn
│   ├── components/
│   │   ├── ui/         # les composants génériques, dont ceux générés par shadcn
│   │   └── pages/      # un dossier par écran, avec ses morceaux spécifiques
│   │       ├── Health/     # l'état des connexions au backend
│   │       ├── Home/       # l'accueil, visiteur ou connecté
│   │       ├── SignIn/     # la page de connexion
│   │       └── SignUp/     # la page d'inscription
│   ├── logic/          # la logique métier, en fonctions pures sans React
│   │   ├── auth/           # validation, activation des boutons, erreurs, toast
│   │   └── greeting/       # la phrase d'accueil de l'utilisateur connecté
│   ├── data/           # le contenu statique des écrans (textes, libellés)
│   ├── assets/         # les images utilisées au runtime
│   ├── lib/
│   │   ├── api/        # le seul endroit qui connaît le réseau
│   │   └── queryClient.ts  # la config de TanStack Query
│   └── types/
│       ├── apiContract.ts  # partagé au bit près avec le backend, ne pas modifier
│       └── health.ts   # les routes de santé, hors contrat partagé
├── components.json     # la config de la CLI shadcn
├── eslint.config.js    # les règles ESLint, lancées par le script lint
├── playwright.config.ts # les parcours e2e, leur serveur et leur navigateur
├── vercel.json         # le build Vercel et la réécriture SPA, prioritaires sur le dashboard
├── vite.config.ts      # plugins Vite, alias @/ et configuration de Vitest
├── tsconfig*.json      # tsconfig.json référence app et node
├── pnpm-workspace.yaml # les versions acceptées sous le seuil d'âge de pnpm
└── package.json
```

**Cette arborescence décrit ce qui existe, pas ce qui est prévu.** Elle se met à jour dans le même commit que le changement : dès qu'un dossier apparaît ou disparaît, il apparaît ou disparaît ici.

Elle ne remplace pas `.claude/rules/architecture-frontend.md`, qui est la seule source pour la structure **cible**, le rôle de chaque emplacement et le sens autorisé des dépendances. Les 2 fichiers ne se recouvrent donc pas : ici l'état du jour, là-bas la convention.

**`docs/TECH.md` suit la même règle** : toute arrivée ou suppression de dépendance
(`pnpm add`, `pnpm remove`) s'y répercute dans le même commit. Une brique qui arrive
quitte la section « Pas encore installé » pour la liste du haut, avec la version
réellement installée.
