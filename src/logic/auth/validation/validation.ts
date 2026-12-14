import { validationMessages } from '@/data/auth'

export type SignUpFormValues = {
  name: string
  email: string
  password: string
}

export type SignInFormValues = {
  email: string
  password: string
}

export type SignUpFieldName = 'name' | 'email' | 'password'
export type SignInFieldName = 'email' | 'password'

export type SignUpFormatErrors = Partial<Record<SignUpFieldName, string>>
export type SignInFormatErrors = Partial<Record<SignInFieldName, string>>

const MINIMUM_PASSWORD_LENGTH = 8

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateSignUpFormat(values: SignUpFormValues): SignUpFormatErrors {
  const errors: SignUpFormatErrors = {}

  if (values.name.trim() === '') {
    errors.name = validationMessages.name
  }

  if (!emailPattern.test(values.email)) {
    errors.email = validationMessages.email
  }

  if (values.password.length < MINIMUM_PASSWORD_LENGTH) {
    errors.password = validationMessages.password
  }

  return errors
}

// Le signin ne vérifie aucun format : des identifiants faux sont signalés par le serveur
// (RM13), et le bouton grisé suffit à bloquer le cas des champs vides (RM32).
export function validateSignInFormat(_values: SignInFormValues): SignInFormatErrors {
  return {}
}
