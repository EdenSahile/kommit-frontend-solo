import { fallbackErrorMessage } from '@/data/auth'
import type { ApiError } from '@/types/apiContract'

export type AuthErrorTarget = 'email' | 'form'

export type AuthErrorDisplay = {
  target: AuthErrorTarget
  message: string
}

// Le contrat ne porte pas le champ en faute : c'est le code qui dit OÙ afficher. Le texte,
// lui, vient du backend, que le contrat déclare « déjà prêt à afficher ».
const targetByCode: Partial<Record<ApiError['code'], AuthErrorTarget>> = {
  EMAIL_ALREADY_EXISTS: 'email',
}

export function describeAuthError(
  code: ApiError['code'] | null,
  message: string | null,
): AuthErrorDisplay {
  return {
    target: (code && targetByCode[code]) ?? 'form',
    message: message ?? fallbackErrorMessage,
  }
}
