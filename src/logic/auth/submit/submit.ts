import type { SignInFormValues, SignUpFormValues } from '@/logic/auth/validation/validation'

export function isSignUpSubmitDisabled(
  _values: SignUpFormValues,
  _isPending: boolean,
): boolean {
  return false
}

export function isSignInSubmitDisabled(
  _values: SignInFormValues,
  _isPending: boolean,
): boolean {
  return false
}
