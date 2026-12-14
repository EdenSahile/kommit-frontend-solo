import type { SignInFormValues, SignUpFormValues } from '@/logic/auth/validation/validation'

export function isSignUpSubmitDisabled(
  values: SignUpFormValues,
  isPending: boolean,
): boolean {
  return (
    isPending ||
    values.name.trim() === '' ||
    values.email === '' ||
    values.password === ''
  )
}

export function isSignInSubmitDisabled(
  values: SignInFormValues,
  isPending: boolean,
): boolean {
  return isPending || values.email === '' || values.password === ''
}
