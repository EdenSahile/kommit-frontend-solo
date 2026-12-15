# kommit-frontend-solo

Le frontend de Kommit, une application React construite par Vite, qui consomme l'API du
dépôt `kommit-backend-solo`.

Kommit permet de renseigner son daily standup et de suivre ses journées renseignées.

## Démarrer

```bash
pnpm install
cp .env.example .env     # l'URL de l'API, http://localhost:3000 par défaut
pnpm dev                 # http://localhost:5173
```

Le backend doit tourner en parallèle pour que l'authentification fonctionne.

## Les commandes

| Commande | Ce qu'elle fait |
|---|---|
| `pnpm dev` | le serveur de développement |
| `pnpm build` | le typecheck puis le build de production |
| `pnpm lint` | ESLint sur tout le dépôt |
| `pnpm test` | les tests unitaires, en mode surveillance |
| `pnpm test:run` | les tests unitaires, une fois |
| `pnpm test:e2e` | les parcours Playwright |
| `pnpm test:e2e:headed` | les mêmes, dans une fenêtre visible et au ralenti |

## La stack

React 19, TypeScript 6, Vite 8, Tailwind CSS 4, shadcn/ui, TanStack Query, React Router,
Zod et React Hook Form. Les versions exactes sont dans [`docs/TECH.md`](docs/TECH.md).

## Comment ce dépôt est organisé

- [`CLAUDE.md`](CLAUDE.md) décrit l'arborescence réelle, fichier par fichier.
- [`.claude/rules/`](.claude/rules) porte les conventions de code du dépôt.
- [`docs/`](docs) porte la stack, la stratégie de test et le déroulé d'un ticket.
- [`testing/`](testing) porte, pour chaque ticket, l'inventaire de ses tests et ses
  scénarios de vérification manuelle.
- [`maquettes/`](maquettes) porte les extractions Figma, une par flux.

## Crédits

**Les maquettes Figma de ce projet ne sont pas de moi.** Elles viennent de la formation
Kommit, conçue par ViDev ([chaîne YouTube](https://www.youtube.com/@videv9858)), qui en est
l'auteur. Le sujet du projet, ses règles métier et le contrat d'API viennent de la même
source.

Ce dépôt est ma propre implémentation, refaite seule à partir de ces maquettes et de ces
tickets, sur mes propres dépôts. Le code, les tests, les conventions de `.claude/rules/` et
le dispositif agentique du dossier `.claude/` sont mon travail.

La mention de crédit qui figurait dans le pied de page des écrans de la maquette a été
retirée de l'interface le 15/12/2026, et remplacée par cette section. La règle métier
correspondante, RM15, est marquée comme écartée dans
[`testing/inventaire-KOM-07.md`](testing/inventaire-KOM-07.md).
