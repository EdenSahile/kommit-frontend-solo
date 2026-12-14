import type { SignUpFormatErrors } from '@/logic/auth/validation/validation'

export function visibleFormatErrors(
  _errors: SignUpFormatErrors,
  _hasSubmittedOnce: boolean,
): SignUpFormatErrors {
  return {}
}
