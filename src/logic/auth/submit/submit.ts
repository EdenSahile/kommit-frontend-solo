import type { SignInFormValues, SignUpFormValues } from '@/logic/auth/validation/validation'

// Un champ qui ne contient que des espaces compte comme vide, et pas seulement le
// prénom du signup (RM32, RM33) : aucune requête ne part pour un email ou un mot de
// passe fait d'espaces.
const isBlank = (value: string): boolean => value.trim() === ''

export function isSignUpSubmitDisabled(
  values: SignUpFormValues,
  isPending: boolean,
): boolean {
  return (
    isPending || isBlank(values.name) || isBlank(values.email) || isBlank(values.password)
  )
}

export function isSignInSubmitDisabled(
  values: SignInFormValues,
  isPending: boolean,
): boolean {
  return isPending || isBlank(values.email) || isBlank(values.password)
}
