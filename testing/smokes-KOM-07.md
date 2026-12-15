# Smokes — KOM-07 · Authentification frontend

Scénarios écrits **avant** l'implémentation, à partir de `testing/inventaire-KOM-07.md`.
Périmètre : les RM 🔴 et le complément smoke des 🟠. Les RM 🟢 figurent dans les tableaux
récap pour la correspondance avec l'inventaire, sans scénario.

Après le code, chaque scénario ci-dessous est transcrit en un e2e Playwright par
`e2e-test-writer` (voir `docs/testing-strategy.md`). Le smoke reste la source en langage
humain, il ne se joue pas ici.

**Préconditions communes à tous les scénarios :**

- front lancé sur `http://localhost:5173` (`pnpm dev`), backend lancé sur `http://localhost:3000` ;
- **un email unique par exécution** (l'inscription écrit en base) : utiliser une forme
  `kom07-<horodatage>@test.dev` et la réutiliser telle quelle dans les étapes du scénario ;
- les sections et l'ordre des RM suivent l'inventaire, ligne pour ligne.

**Libellés de champs.** Les champs sont rendus en majuscules par le CSS (« PRÉNOM* » à
l'écran) alors que le libellé réel est en minuscules (`prénom*`, `src/data/auth.ts`). Les
scénarios citent la forme vue à l'écran ; la transcription Playwright cible le libellé
accessible, insensible à la casse.

---

## Accueil et navigation

| RM | Inventaire | Ce qu'on vérifie | Scénario |
|---|---|---|---|
| RM1 | 🔴 | L'accueil visiteur affiche le message d'accueil et les 2 boutons du header | SM-1 |
| RM2 | 🟢 | Phrase d'accueil connecté composée à partir du prénom | aucun smoke, couvert en unitaire |
| RM15 | ⬜ | Le lien ViDev du footer ouvre la chaîne YouTube dans un nouvel onglet | écartée le 15/12/2026, le pied de page a été retiré |
| RM6 | 🔴 | Clic « Créer un compte » → page de signup | SM-3 |
| RM7 | 🔴 | Clic « Se connecter » → page de signin | SM-4 |
| hors RM | 🔴 | Le logo du header ramène à l'accueil | SM-19 |

---

### SM-19 — hors RM · Le logo du header ramène à l'accueil

> ✅ **Ce qu'on vérifie :**
> - Depuis n'importe quel écran, un clic sur le logo revient sur `/`.
> - Ce comportement n'a **aucune règle métier dans le ticket** : c'est un ajout du
>   15/12/2026, une convention que tout visiteur attend d'un logo de site.
> - Il passe par un smoke pour la même raison que RM6 et RM7 : la navigation est
>   réellement effectuée par le routeur, pas calculée par une fonction.

Préconditions : aucune session ouverte.

1. Ouvrir `http://localhost:5173/signup`.
2. Cliquer sur le logo « Kommit », en haut à gauche du header.

Attendu : l'URL devient `/` et le titre de l'accueil visiteur s'affiche.

- [ ] Vérifié

---

### SM-1 — RM1 · Accueil visiteur : message d'accueil et les 2 boutons du header

> ✅ **Ce qu'on vérifie :**
> - L'accueil, consulté sans session, affiche le message d'accueil visiteur et son sous-titre.
> - Le header porte les 2 boutons « Se connecter » et « Créer un compte », et aucun bouton de déconnexion.
> - Cette RM passe par un smoke parce que c'est le rendu réel dans le navigateur qui est en
>   jeu, et que `tests.md` interdit par ailleurs de tester le rendu statique en unitaire.

Préconditions : aucune session ouverte (cookie de session absent, ou navigation privée).

1. Ouvrir `http://localhost:5173/`.

Attendu : le titre « Prêt(e) pour ton daily standup ? » et le sous-titre « Track tes
résultats pour que les jours ne se ressemblent pas. » s'affichent, le header contient les
boutons « Se connecter » et « Créer un compte », et aucun bouton « Se déconnecter » n'est
présent.

- [ ] Vérifié

---

### SM-3 — RM6 · « Créer un compte » mène à /signup

> ✅ **Ce qu'on vérifie :**
> - Depuis l'accueil visiteur, le bouton « Créer un compte » du header navigue vers `/signup`.
> - La page d'inscription est bien rendue à l'arrivée (son titre et ses 3 champs).
> - Cette RM passe par un smoke parce que c'est la navigation réellement effectuée par
>   React Router qui est vérifiée.

Préconditions : aucune session ouverte, page `/` ouverte.

1. Cliquer sur le bouton « Créer un compte » du header.

Attendu : l'URL devient `http://localhost:5173/signup`, la carte « Créer un compte »
s'affiche avec les champs « PRÉNOM* », « EMAIL* » et « MOT DE PASSE* ».

- [ ] Vérifié

---

### SM-4 — RM7 · « Se connecter » mène à /signin

> ✅ **Ce qu'on vérifie :**
> - Depuis l'accueil visiteur, le bouton « Se connecter » du header navigue vers `/signin`.
> - La page de connexion est bien rendue à l'arrivée (son titre et ses 2 champs).
> - Cette RM passe par un smoke pour la même raison que SM-3 : la navigation est effectuée
>   par React Router, pas par notre logique.

Préconditions : aucune session ouverte, page `/` ouverte.

1. Cliquer sur le bouton « Se connecter » du header.

Attendu : l'URL devient `http://localhost:5173/signin`, la carte « Se connecter » s'affiche
avec les champs « EMAIL » et « MOT DE PASSE », et le bouton « Me connecter ».

- [ ] Vérifié

---

## Activation du bouton de soumission

| RM | Inventaire | Ce qu'on vérifie | Scénario |
|---|---|---|---|
| RM32 | 🟠 | Champs vides sur `/signin` : aucune requête ne part | SM-5 (complément smoke) |
| RM33 | 🟢 | Activation du bouton de signup selon les champs requis, prénom trimé | aucun smoke, couvert en unitaire |

---

### SM-5 — RM32 · Champs vides sur /signin : aucune requête ne part

> ✅ **Ce qu'on vérifie :**
> - Avec les 2 champs laissés vides, le bouton « Me connecter » est grisé (désactivé).
> - Le clic ne déclenche **aucune requête réseau** vers l'API, et on reste sur `/signin`.
> - La décision d'activation elle-même est couverte en unitaire ; le smoke ne porte que sur
>   l'absence réelle de requête, qu'on ne peut constater que dans le navigateur et qu'aucune
>   autre RM ne couvre pour le cas « champs vides ».

Préconditions : page `/signin` ouverte, champs « EMAIL » et « MOT DE PASSE » vides, onglet
Réseau des outils de développement ouvert et vidé.

1. Cliquer sur le bouton « Me connecter ».

Attendu : le bouton est grisé et le clic reste sans effet, l'onglet Réseau n'enregistre
aucune requête vers `http://localhost:3000`, et on reste sur `/signin` (aucune navigation,
aucun message d'erreur).

- [ ] Vérifié

---

## Validation de format au signup

| RM | Inventaire | Ce qu'on vérifie | Scénario |
|---|---|---|---|
| RM10, RM11, RM20 | 🟠 | Prénom trimé non vide, email bien formé, mot de passe ≥ 8 ; aucun format au signin | SM-17, SM-18, compléments smoke |

### SM-17 — RM11 · Email mal formé au signup : notre message s'affiche sous le champ

> ✅ **Ce qu'on vérifie :**
> - Le message de format vient bien de nous et s'affiche sous le champ email.
> - La validation native du navigateur n'intercepte pas la soumission. Sans `noValidate`
>   sur le formulaire, le navigateur affiche sa propre bulle, dans sa langue, et notre
>   message n'apparaît jamais. L'unitaire ne peut pas le voir : il prouve que le schéma
>   refuse la valeur, pas que l'écran la signale.

Préconditions : aucune session ouverte.

1. Ouvrir `http://localhost:5173/signup`.
2. Saisir « Marc » dans « prénom », « marcus » dans « email », un mot de passe d'au
   moins 8 caractères.
3. Cliquer sur « Créer un compte ».

Attendu : aucune bulle du navigateur, et « L'adresse email n'est pas valide. » s'affiche
sous le champ email.

- [ ] Vérifié

---

### SM-18 — RM20 · Email mal formé au signin : c'est le serveur qui tranche

> ✅ **Ce qu'on vérifie :**
> - Le signin ne vérifie aucun format : la requête part malgré l'email mal formé.
> - Le message affiché est celui du backend, générique, conforme à RM13.

Préconditions : aucune session ouverte.

1. Ouvrir `http://localhost:5173/signin`.
2. Saisir « marcus » dans « email » et un mot de passe quelconque.
3. Cliquer sur « Me connecter ».

Attendu : la requête part, et « Email ou mot de passe incorrect » s'affiche en message du
formulaire.

- [ ] Vérifié
| RM30 | 🔴 | Quand les erreurs de format apparaissent et se mettent à jour | SM-14 |

### SM-14 — RM30 · Les erreurs de format n'apparaissent qu'à la 1re soumission, puis suivent la saisie

> ✅ **Ce qu'on vérifie :**
> - Un formulaire mal rempli n'affiche aucune erreur tant qu'il n'a pas été soumis.
> - La 1re soumission fait apparaître les erreurs des champs fautifs.
> - La saisie suivante met l'erreur à jour sans attendre une 2e soumission.
> - Cette RM passe par un smoke parce que le comportement est celui de react-hook-form,
>   que `tests.md` interdit de tester en unitaire.

Préconditions : aucune session ouverte.

1. Ouvrir `http://localhost:5173/signup`.
2. Saisir « Marc » dans « prénom », « marc@example.com » dans « email », « court » dans
   « mot de passe ».
3. Constater qu'aucun message d'erreur n'est affiché.
4. Cliquer sur « Créer un compte ».
5. Compléter le mot de passe jusqu'à 8 caractères, sans soumettre à nouveau.

Attendu : à l'étape 3 aucun message n'est visible ; à l'étape 4 le message « Le mot de
passe doit contenir au moins 8 caractères. » apparaît sous le champ mot de passe ; à
l'étape 5 ce message disparaît sans nouvelle soumission.

- [ ] Vérifié

---

## État de chargement pendant l'appel

| RM | Inventaire | Ce qu'on vérifie | Scénario |
|---|---|---|---|
| RM17 | 🟠 | Spinner à la place du libellé, texte d'état en aria et non visible | SM-6 (signup), SM-7 (signin), compléments smoke |
| RM16 | 🔴 | Un double-clic ne déclenche qu'une seule requête | SM-8 |

---

### SM-6 — RM17 · Signup en cours : spinner à la place du libellé, état lisible en aria

> ✅ **Ce qu'on vérifie :**
> - Pendant l'appel d'inscription, le libellé « Créer un compte » laisse la place à un
>   spinner et le bouton est désactivé.
> - Le texte « Création du compte en cours » est présent dans l'arbre d'accessibilité
>   (nom accessible du bouton ou région de statut) **sans être visible** à l'écran.
> - La décision « désactivé tant que la requête est en vol » est couverte en unitaire ; le
>   smoke porte sur le remplacement visuel et sur le CSS calculé qui masque le texte sans le
>   retirer de l'arbre d'accessibilité, qui dépendent du rendu réel.

Préconditions : page `/signup` ouverte, réseau ralenti dans les outils de développement
(profil « Slow 3G ») pour laisser l'état de chargement observable, email unique de
l'exécution.

1. Renseigner le formulaire avec « Marc », l'email unique de l'exécution et « motdepasse123 ».
2. Cliquer sur le bouton « Créer un compte ».
3. Observer le bouton pendant que la requête est en vol.

Attendu : le texte « Créer un compte » disparaît du bouton, un spinner s'affiche à sa place,
le bouton est désactivé ; « Création du compte en cours » est exposé dans l'arbre
d'accessibilité (inspecteur d'accessibilité) alors qu'aucune de ces lettres n'est lisible à
l'écran.

- [ ] Vérifié

---

### SM-7 — RM17 · Signin en cours : spinner à la place du libellé, état lisible en aria

> ✅ **Ce qu'on vérifie :**
> - Même comportement que SM-6, côté connexion : le libellé « Me connecter » laisse la place
>   à un spinner et le bouton est désactivé pendant l'appel.
> - Le texte « Connexion en cours » est présent dans l'arbre d'accessibilité sans être
>   visible à l'écran.
> - Même raison qu'en SM-6 : la part visuelle et le CSS calculé ne se constatent que dans un
>   vrai navigateur.

Préconditions : un compte existe déjà avec l'email unique de l'exécution et le mot de passe
« motdepasse123 » (créé par SM-6 ou SM-9), aucune session ouverte, page `/signin` ouverte,
réseau ralenti (« Slow 3G »).

1. Renseigner le formulaire avec cet email et « motdepasse123 ».
2. Cliquer sur le bouton « Me connecter ».
3. Observer le bouton pendant que la requête est en vol.

Attendu : le texte « Me connecter » disparaît du bouton, un spinner s'affiche à sa place, le
bouton est désactivé ; « Connexion en cours » est exposé dans l'arbre d'accessibilité alors
qu'aucune de ces lettres n'est lisible à l'écran.

- [ ] Vérifié

---

### SM-8 — RM16 · Double-clic sur le bouton de soumission : une seule requête

> ✅ **Ce qu'on vérifie :**
> - Deux clics rapprochés sur « Créer un compte » ne produisent **qu'une seule** requête
>   d'inscription.
> - Un seul compte est créé, et le second clic ne produit pas d'erreur
>   `EMAIL_ALREADY_EXISTS` à l'écran.
> - Cette RM passe par un smoke parce que ce qui est vérifié est le comportement réel du
>   navigateur et du réseau, pas la valeur d'un booléen.

Préconditions : page `/signup` ouverte, onglet Réseau ouvert et vidé, email unique de
l'exécution (jamais inscrit auparavant).

1. Renseigner le formulaire avec « Marc », l'email unique de l'exécution et « motdepasse123 ».
2. Double-cliquer sur le bouton « Créer un compte ».

Attendu : l'onglet Réseau n'enregistre **qu'une seule** requête d'inscription vers
`http://localhost:3000`, l'arrivée se fait sur `/` connecté avec le toast « Bienvenue Marc,
ton compte est créé. », et aucun message « Un compte avec cet email existe déjà. » ne
s'affiche.

- [ ] Vérifié

---

## Erreurs renvoyées par l'API

| RM | Inventaire | Ce qu'on vérifie | Scénario |
|---|---|---|---|
| RM9, RM13 | 🟠 | `EMAIL_ALREADY_EXISTS` → message sous le champ email, `INVALID_CREDENTIALS` → message global générique | SM-15, SM-16, compléments smoke |

### SM-15 — RM9 · Email déjà pris : le message s'affiche sous le champ email

> ✅ **Ce qu'on vérifie :**
> - Le backend renvoie bien `EMAIL_ALREADY_EXISTS` sur une 2e inscription du même email.
> - Le message du backend, « Un compte avec cet email existe déjà », apparaît tel quel,
>   et sous le champ email, pas en message global.
> - L'unitaire part du code déjà reçu : seul ce smoke vérifie la couture avec le backend.

Préconditions : un compte déjà créé avec l'email de l'exécution.

1. Ouvrir `http://localhost:5173/signup`.
2. Renseigner « Marc », l'email déjà inscrit, et « motdepasse123 ».
3. Cliquer sur « Créer un compte ».

Attendu : la page reste sur `/signup`, et « Un compte avec cet email existe déjà »
s'affiche sous le champ email, dans les termes exacts du backend.

- [ ] Vérifié

---

### SM-16 — RM13 · Identifiants faux : message générique du formulaire

> ✅ **Ce qu'on vérifie :**
> - Le backend renvoie bien `INVALID_CREDENTIALS` sur un mot de passe faux.
> - Le message du backend est repris tel quel, global au formulaire, et ne dit pas quel
>   champ est en cause.

Préconditions : un compte déjà créé avec l'email de l'exécution.

1. Ouvrir `http://localhost:5173/signin`.
2. Renseigner l'email inscrit et un mot de passe faux.
3. Cliquer sur « Me connecter ».

Attendu : la page reste sur `/signin`, « Email ou mot de passe incorrect » s'affiche en
message du formulaire, et aucun message n'apparaît sous un champ en particulier.

- [ ] Vérifié

---

## Succès et toast d'arrivée

| RM | Inventaire | Ce qu'on vérifie | Scénario |
|---|---|---|---|
| RM8, RM12 | 🔴 | Signup puis signin réussis → retour sur l'accueil, connecté | SM-9 (signup), SM-10 (signin) |
| RM3, RM4 | 🟢 | Choix du libellé de toast selon l'action réalisée | aucun smoke, couvert en unitaire |
| RM24, RM25 | 🔴 | Pas de toast au rechargement, au retour navigateur, ni sur session persistée | SM-11 |

---

### SM-9 — RM8 · Signup réussi : retour sur l'accueil, connecté

> ✅ **Ce qu'on vérifie :**
> - Une inscription valide crée la session et ramène sur l'accueil en état connecté.
> - Le toast « Bienvenue {prénom}, ton compte est créé. » s'affiche à l'arrivée, et le
>   header passe au bouton « Se déconnecter ».
> - Cette RM passe par un smoke parce que la session est réellement posée par l'API et la
>   navigation réellement effectuée : mocker l'une ou l'autre reviendrait à simuler ce qu'on
>   teste.

Préconditions : aucune session ouverte, page `/signup` ouverte, email unique de l'exécution
(jamais inscrit auparavant).

1. Renseigner le formulaire avec « Marc », l'email unique de l'exécution et « motdepasse123 ».
2. Cliquer sur le bouton « Créer un compte ».

Attendu : l'URL revient à `http://localhost:5173/`, le titre « Quoi de neuf aujourd'hui,
Marc ? » s'affiche, le header porte « Se déconnecter » (et plus « Se connecter » ni « Créer
un compte »), et le toast « Bienvenue Marc, ton compte est créé. » apparaît.

- [ ] Vérifié

---

### SM-10 — RM12 · Signin réussi : retour sur l'accueil, connecté

> ✅ **Ce qu'on vérifie :**
> - Une connexion valide sur un compte existant ouvre la session et ramène sur l'accueil en
>   état connecté.
> - Le toast « Content de te revoir {prénom}. » s'affiche à l'arrivée, distinct de celui de
>   l'inscription.
> - Même raison qu'en SM-9 : vraie session posée par l'API, vraie navigation.

Préconditions : le compte « Marc » créé en SM-9 existe (même email unique, mot de passe
« motdepasse123 »), session fermée, page `/signin` ouverte.

1. Renseigner le formulaire avec cet email et « motdepasse123 ».
2. Cliquer sur le bouton « Me connecter ».

Attendu : l'URL revient à `http://localhost:5173/`, le titre « Quoi de neuf aujourd'hui,
Marc ? » s'affiche, le header porte « Se déconnecter », et le toast « Content de te revoir
Marc. » apparaît.

- [ ] Vérifié

---

### SM-11 — RM24, RM25 · Aucun toast au rechargement, au retour navigateur, ni sur session persistée

> ✅ **Ce qu'on vérifie :**
> - Après un rechargement de l'accueil connecté, aucun toast ne réapparaît.
> - Après un « Précédent » puis un « Suivant » du navigateur, aucun toast ne réapparaît.
> - Une session déjà ouverte, restaurée en ouvrant `/` dans un nouvel onglet, n'affiche
>   aucun toast.
> - Cette RM passe par un smoke parce que ce qui est vérifié est le comportement réel du
>   rechargement, de l'historique du navigateur et de la restauration de session.

Préconditions : SM-9 vient d'être joué, on est sur `/` connecté en tant que « Marc » et le
toast de bienvenue a disparu de lui-même.

1. Recharger la page `/`.
2. Cliquer sur « Précédent » puis sur « Suivant » dans le navigateur.
3. Ouvrir `http://localhost:5173/` dans un nouvel onglet du même navigateur.

Attendu : à chacune des 3 étapes, l'accueil s'affiche en état connecté (« Quoi de neuf
aujourd'hui, Marc ? », bouton « Se déconnecter ») et **aucun toast** n'apparaît, ni
« Bienvenue Marc, ton compte est créé. » ni « Content de te revoir Marc. ».

⚠️ 3 étapes qui testent 3 déclencheurs différents : à la transcription Playwright, ce
scénario se découpe probablement en 3 e2e indépendants.

- [ ] Vérifié

---

## Fin de session

| RM | Inventaire | Ce qu'on vérifie | Scénario |
|---|---|---|---|
| RM5 | 🔴 | Déconnexion : accueil non connecté, sans modale ni toast | SM-12 |
| RM31 | 🔴 | Session expirée : accueil non connecté, sans message | SM-13 |

---

### SM-12 — RM5 · Déconnexion : accueil non connecté, sans modale ni toast

> ✅ **Ce qu'on vérifie :**
> - Le clic sur « Se déconnecter » ferme la session et rend l'accueil en état visiteur.
> - Aucune modale de confirmation n'est demandée avant, et aucun toast n'est affiché après.
> - Cette RM passe par un smoke parce que la session est réellement fermée côté API, suivie
>   du rendu réel de l'accueil non connecté.

Préconditions : session ouverte en tant que « Marc » (SM-9 ou SM-10 joué), page `/` ouverte
en état connecté.

1. Cliquer sur le bouton « Se déconnecter » du header.

Attendu : aucune modale de confirmation n'apparaît, l'accueil repasse en état visiteur
(« Prêt(e) pour ton daily standup ? », boutons « Se connecter » et « Créer un compte »),
aucun toast ne s'affiche, et un rechargement de `/` laisse l'état visiteur.

- [ ] Vérifié

---

### SM-13 — RM31 · Session expirée : accueil non connecté, sans message

> ✅ **Ce qu'on vérifie :**
> - Quand le cookie de session n'est plus valide, le chargement suivant rend l'accueil en
>   état visiteur.
> - Aucun message d'erreur ni toast n'est affiché : l'expiration est silencieuse.
> - Cette RM passe par un smoke parce qu'elle dépend de l'expiration réelle du cookie et de
>   la réponse réelle de l'API au chargement.

Préconditions : session ouverte en tant que « Marc », page `/` affichée en état connecté,
onglet Application des outils de développement ouvert sur les cookies de `localhost`.

1. Supprimer le cookie de session de `localhost` dans l'onglet Application.
2. Recharger la page `/`.

Attendu : l'accueil s'affiche en état visiteur (« Prêt(e) pour ton daily standup ? »,
boutons « Se connecter » et « Créer un compte »), sans aucun message d'erreur, sans toast et
sans redirection vers `/signin`.

- [ ] Vérifié
