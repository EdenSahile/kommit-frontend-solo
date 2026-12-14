import type { SignUpFormatErrors } from '@/logic/auth/validation/validation'

export function visibleFormatErrors(
  errors: SignUpFormatErrors,
  hasSubmittedOnce: boolean,
): SignUpFormatErrors {
  return hasSubmittedOnce ? errors : {}
}
