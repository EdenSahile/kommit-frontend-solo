# Inventaire de test — KOM-07 · Authentification frontend

Tri effectué selon `docs/testing-strategy.md`. Une ligne par RM, dans l'ordre du ticket.

> **Le découpage en paquets vient de cet inventaire, pas du ticket.** Le ticket liste
> 17 lignes de RM sans groupes. Au-delà de 8, la doctrine d'inventaire demande un
> regroupement par thème : c'est ce qui est fait ci-dessous. L'ordre des RM à l'intérieur
> des paquets reste celui du ticket.

### Accueil et navigation

| RM | Ce qu'on vérifie | Testable unitaire ? | Pourquoi | Comment |
|---|---|---|---|---|
| RM1 | L'accueil visiteur affiche le message d'accueil et les 2 boutons du header | 🔴 | Rendu réel dans le navigateur. `tests.md` interdit par ailleurs de tester le rendu statique en unitaire | Manuel (smoke navigateur) |
| RM2 | Le corps connecté affiche « Quoi de neuf aujourd'hui, {prénom} ? » | 🟢 | La composition de la phrase à partir de `SessionUser.name` est une fonction pure de `logic/`. Son affichage est déjà traversé par le smoke du happy path (RM8, RM12) | Unitaire, test-first |
| RM15 | Le lien ViDev du footer ouvre `https://www.youtube.com/@videv9858` dans un nouvel onglet | ⬜ | **Non implémentée, décision du 15/12/2026.** Le pied de page a été retiré des écrans : ce dépôt refait le projet seul, le crédit de la maquette est porté par le `README` et non par l'interface | Sans objet |
| RM6 | Clic « Créer un compte » → page de signup | 🔴 | Navigation réellement effectuée par React Router | Manuel (smoke navigateur) |
| RM7 | Clic « Se connecter » → page de signin | 🔴 | Navigation réellement effectuée par React Router | Manuel (smoke navigateur) |

### Activation du bouton de soumission

| RM | Ce qu'on vérifie | Testable unitaire ? | Pourquoi | Comment |
|---|---|---|---|---|
| RM32 | Bouton « Me connecter » grisé tant que les champs sont vides, et aucune requête ne part | 🟠 | La décision d'activation est à nous (🟢). L'absence réelle de requête réseau n'est constatable que dans le navigateur, et aucune autre RM ne la couvre pour le cas « champs vides » | Unitaire (décision d'état) + smoke manuel |
| RM33 | Bouton « Créer un compte » grisé tant qu'un champ requis est vide ; un prénom fait d'espaces compte comme vide | 🟢 | Décision d'état pure, trim compris : entrées → booléen | Unitaire, test-first |

### Validation de format au signup

| RM | Ce qu'on vérifie | Testable unitaire ? | Pourquoi | Comment |
|---|---|---|---|---|
| RM10, RM11, RM20 | Prénom trimé non vide, email bien formé, mot de passe ≥ 8 caractères ; aucun format vérifié au signin | 🟠 | Les 3 critères sont à nous, donc testables en unitaire (🟢). Mais l'unitaire prouve que le schéma refuse la valeur, pas que l'écran la signale : la validation native du navigateur peut intercepter avant lui | Unitaire (schéma) + smoke manuel |
| RM30 | Les erreurs de format apparaissent à la 1re soumission, puis se mettent à jour pendant la saisie | 🔴 | Depuis l'arrivée de react-hook-form, ce comportement est son `mode: 'onSubmit'` + `reValidateMode: 'onChange'`. `tests.md` interdit de tester le câblage react-hook-form | Manuel (smoke navigateur) |

### État de chargement pendant l'appel

| RM | Ce qu'on vérifie | Testable unitaire ? | Pourquoi | Comment |
|---|---|---|---|---|
| RM17 | Pendant l'appel, bouton désactivé, libellé remplacé par un spinner, texte d'état présent en aria et non visible | 🟠 | La décision « désactivé tant que la requête est en vol » est à nous (🟢). Le remplacement visuel du libellé et la présence du texte dans l'arbre d'accessibilité sans être visible dépendent du rendu réel et du CSS calculé | Unitaire (décision d'état) + smoke manuel |
| RM16 | Un double-clic ne déclenche qu'une seule requête | 🔴 | Ce qu'on vérifie est le comportement réel du navigateur et du réseau, pas la valeur d'un booléen | Manuel (smoke navigateur) |

### Erreurs renvoyées par l'API

| RM | Ce qu'on vérifie | Testable unitaire ? | Pourquoi | Comment |
|---|---|---|---|---|
| RM9, RM13 | Le message et sa cible sont choisis d'après `ApiError['code']` : `EMAIL_ALREADY_EXISTS` → message sous le champ email, `INVALID_CREDENTIALS` → message global générique | 🟠 | Le choix du message d'après le code est à nous (🟢). Mais l'unitaire part du code déjà reçu : il ne prouve pas que le back envoie bien `EMAIL_ALREADY_EXISTS` et `INVALID_CREDENTIALS`, ni que le message atterrit au bon endroit à l'écran | Unitaire (mapping) + smoke manuel |

### Succès et toast d'arrivée

| RM | Ce qu'on vérifie | Testable unitaire ? | Pourquoi | Comment |
|---|---|---|---|---|
| RM8, RM12 | Signup ou signin réussi → retour sur l'accueil, connecté | 🔴 | Session réellement posée par l'API et navigation réellement effectuée : mocker l'une ou l'autre reviendrait à simuler ce qu'on teste | Manuel (smoke navigateur) |
| RM3, RM4 | Le libellé du toast dépend de l'action : « Bienvenue {prénom}, ton compte est créé. » après création, « Content de te revoir {prénom}. » après connexion | 🟢 | Le contrat note que ce choix se décide entièrement côté front (`SessionUser` ne porte aucun champ « nouvel utilisateur ») : action + prénom → libellé, fonction pure. L'apparition réelle du toast est traversée par les smokes de RM8 et RM12 | Unitaire, test-first |
| RM24, RM25 | Le toast ne réapparaît ni au rechargement, ni au « retour » navigateur ; une session persistée n'en voit aucun | 🔴 | Ce qu'on vérifie est le comportement réel du rechargement, de l'historique du navigateur et de la restauration de session | Manuel (smoke navigateur) |

### Fin de session

| RM | Ce qu'on vérifie | Testable unitaire ? | Pourquoi | Comment |
|---|---|---|---|---|
| RM5 | Clic « Déconnexion » : session fermée, accueil non connecté, sans modale ni toast | 🔴 | Fermeture réelle de session côté API puis rendu réel de l'accueil non connecté | Manuel (smoke navigateur) |
| RM31 | Session expirée : au prochain chargement, accueil non connecté, sans message | 🔴 | Dépend de l'expiration réelle du cookie de session et de la réponse réelle de l'API au chargement | Manuel (smoke navigateur) |

## Point du ticket resté ouvert

**Note KOM-06, `ROUTE_NOT_FOUND`.** Ce code **n'existe pas** dans
`src/types/apiContract.ts` : `ApiError['code']` est l'union de `AuthErrorCode`,
`StandupErrorCode`, `ValidationErrorCode` et `InternalErrorCode`, et aucune ne le contient.
Le front ne peut donc pas le lire aujourd'hui sans élargir le contrat, ce que
`architecture-frontend.md` interdit depuis ce repo. Ce n'est pas une RM : aucune ligne
d'inventaire ne lui correspond, et aucun code n'a été inventé pour la combler.

## Récap

> **RM15 est écartée** depuis le 15/12/2026, voir sa ligne ci-dessus. Elle ne compte dans aucun des 3 groupes.

### Test unitaire automatisé → `unit-test-writer`

- RM2 — composition de la phrase d'accueil connecté à partir du prénom.
- RM33 — activation du bouton de signup selon les champs requis, prénom trimé.
- RM3, RM4 — choix du libellé de toast selon l'action réalisée.

### Couverture partielle (🟠 : unitaire **+** smoke manuel)

- **RM32** — unitaire : la décision d'activation du bouton de signin sur champs vides.
  Smoke à faire : sur `/signin`, champs laissés vides, cliquer sur « Me connecter » et
  vérifier dans l'onglet Réseau qu'aucune requête ne part.
- **RM10, RM11, RM20** — unitaire : les 3 critères du schéma de signup.
  Smoke à faire : vérifier qu'un email mal formé affiche bien NOTRE message sous le champ,
  et pas la bulle de validation native du navigateur, que l'unitaire ne peut pas voir.
- **RM9, RM13** — unitaire : le mapping d'un code vers son message et sa cible.
  Smoke à faire : contre le vrai backend, une inscription sur un email déjà pris affiche
  « Un compte avec cet email existe déjà. » sous le champ email, et une connexion avec un
  mauvais mot de passe affiche le message générique du formulaire.
- **RM17** — unitaire : la décision « bouton désactivé tant que la requête est en vol ».
  Smoke à faire : soumettre un signup et un signin, vérifier que le libellé laisse place au
  spinner et que « Création du compte en cours » / « Connexion en cours » est lisible par
  l'arbre d'accessibilité sans être visible à l'écran.

### Vérification manuelle → `smoke-test-writer`

- RM1 — accueil visiteur : message d'accueil et les 2 boutons du header.
- RM6 — « Créer un compte » mène à `/signup`.
- RM7 — « Se connecter » mène à `/signin`.
- RM16 — double-clic sur le bouton de soumission, une seule requête.
- RM30 — erreurs de format à la 1re soumission, puis mises à jour pendant la saisie.
- RM8, RM12 — signup puis signin réussis, retour sur l'accueil connecté.
- RM24, RM25 — absence de toast au rechargement, au retour navigateur, et sur session persistée.
- RM5 — déconnexion, sans modale ni toast.
- RM31 — session expirée, accueil non connecté sans message.
