export const signUpTexts = {
  title: 'Créer un compte',
  submit: 'Créer un compte',
  pendingLabel: 'Création du compte en cours',
  footerQuestion: 'Tu as déjà un compte ? ',
  footerLink: 'Connecte-toi.',
  fields: {
    name: { label: 'prénom*', placeholder: '' },
    email: { label: 'email*', placeholder: 'jean.dev@example.com' },
    password: { label: 'mot de passe*', placeholder: '' },
  },
}

export const signInTexts = {
  title: 'Se connecter',
  submit: 'Me connecter',
  pendingLabel: 'Connexion en cours',
  footerQuestion: 'Pas de compte ? ',
  footerLink: 'Créer un compte maintenant',
  fields: {
    email: { label: 'email', placeholder: 'jean.dev@example.com' },
    password: { label: 'mot de passe', placeholder: '' },
  },
}

export const securityNoticeText = 'AUTHENTIFICATION SÉCURISÉE'

export const validationMessages = {
  name: 'Le prénom est obligatoire.',
  email: "L'adresse email n'est pas valide.",
  password: 'Le mot de passe doit contenir au moins 8 caractères.',
}

/** Le texte affiché vient du backend, que le contrat déclare « déjà prêt à afficher ».
 *  Celui-ci ne sert que lorsqu'aucun message exploitable n'est revenu : réseau coupé,
 *  réponse qui n'est pas une `ApiError`. */
export const fallbackErrorMessage =
  'Le serveur est indisponible, réessaye dans un instant.'

export const toastMessages = {
  signUp: (name: string) => `Bienvenue ${name}, ton compte est créé.`,
  signIn: (name: string) => `Content de te revoir ${name}.`,
}
