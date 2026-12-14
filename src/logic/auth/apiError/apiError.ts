import type { ApiError } from '@/types/apiContract'

export type AuthErrorTarget = 'email' | 'form'

export type AuthErrorDisplay = {
  target: AuthErrorTarget
  message: string
}

export function describeAuthError(_code: ApiError['code']): AuthErrorDisplay {
  return { target: 'form', message: '' }
}
