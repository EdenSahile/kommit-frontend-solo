# Boutons — toujours `cursor-pointer`

Tout élément cliquable qui se comporte comme un bouton affiche le curseur main (`cursor-pointer`) au survol, sans exception : un `<button>`, un composant `Button` de shadcn, un lien stylé en bouton, une div/span rendue cliquable via `onClick`.

## Pourquoi

Le reset de Tailwind v4 (preflight) met les `<button>` en `cursor: default`, contrairement à l'ancien comportement du navigateur. Un bouton sans `cursor-pointer` ne signale donc plus qu'il est cliquable : c'est une régression silencieuse à corriger partout.

## C'est une seule règle CSS globale, pas une classe à répéter

La correction vit dans `src/index.css`, posée par le flag `--pointer` de `shadcn init` :

```css
button:not(:disabled), [role="button"]:not(:disabled) {
  cursor: pointer;
}
```

Elle couvre d'un coup **tout `<button>` natif et tout élément portant `role="button"`**, donc aussi le `Button` de shadcn, qui rend un `<button>`. Le `:not(:disabled)` règle au passage le cas désactivé, qui garde le curseur par défaut.

## À faire

- **Composant `Button` (shadcn)** et **`<button>` natif** : rien. La règle globale s'en charge.
- **Ne pas ajouter `cursor-pointer` dans un `className`**, ni dans `buttonVariants`. Ce serait redondant, et ça ferait croire que la règle se gère au cas par cas.
- **Élément non-bouton rendu cliquable** (`onClick` sur une `div`, un `span`, sans `role="button"`) : c'est **le seul cas que la règle globale ne couvre pas**. Se demander d'abord si ça ne devrait pas être un vrai `<button>` ; si c'en est vraiment un déguisé, lui donner `role="button"` plutôt que la classe, pour que le curseur et l'accessibilité se règlent ensemble.

## Si le curseur disparaît

Vérifier que le bloc ci-dessus est toujours dans `src/index.css`. Une réinitialisation de shadcn sans `--pointer` le laisserait de côté, et le preflight de Tailwind reprendrait la main.
