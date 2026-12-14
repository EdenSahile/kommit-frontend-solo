export const signUpTexts = {
  title: 'Créer un compte',
  submit: 'Créer un compte',
  pendingLabel: 'Création du compte en cours',
  footerQuestion: 'Tu as déjà un compte ? ',
  footerLink: 'Connecte-toi.',
  fields: {
    name: { label: 'prénom*', placeholder: '' },
    email: { label: 'email*', placeholder: 'jean.dev@gmail.com' },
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
    email: { label: 'email', placeholder: 'jean.dev@gmail.com' },
    password: { label: 'mot de passe', placeholder: '' },
  },
}

export const securityNoticeText = 'AUTHENTICATION SÉCURISÉE'

export const validationMessages = {
  name: 'Le prénom est obligatoire.',
  email: "L'adresse email n'est pas valide.",
  password: 'Le mot de passe doit contenir au moins 8 caractères.',
}

export const apiErrorMessages = {
  EMAIL_ALREADY_EXISTS: 'Un compte avec cet email existe déjà.',
  INVALID_CREDENTIALS: 'Email ou mot de passe incorrect.',
  VALIDATION_ERROR: 'Les informations saisies ont été refusées.',
  INTERNAL_ERROR: 'Le serveur est indisponible, réessaye dans un instant.',
  ROUTE_NOT_FOUND: "La page demandée n'existe pas.",
}

export const toastMessages = {
  signUp: (name: string) => `Bienvenue ${name}, ton compte est créé.`,
  signIn: (name: string) => `Content de te revoir ${name}.`,
}
