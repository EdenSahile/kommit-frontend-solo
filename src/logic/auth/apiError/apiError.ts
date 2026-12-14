import { apiErrorMessages } from '@/data/auth'
import type { ApiError } from '@/types/apiContract'

export type AuthErrorTarget = 'email' | 'form'

export type AuthErrorDisplay = {
  target: AuthErrorTarget
  message: string
}

// Le contrat ne porte pas le champ en faute : c'est le code qui dit où afficher le message.
const targetByCode: Partial<Record<ApiError['code'], AuthErrorTarget>> = {
  EMAIL_ALREADY_EXISTS: 'email',
}

const messageByCode: Partial<Record<ApiError['code'], string>> = apiErrorMessages

export function describeAuthError(
  code: ApiError['code'] | null,
): AuthErrorDisplay {
  if (!code) {
    return { target: 'form', message: apiErrorMessages.INTERNAL_ERROR }
  }

  return {
    target: targetByCode[code] ?? 'form',
    message: messageByCode[code] ?? apiErrorMessages.INTERNAL_ERROR,
  }
}
