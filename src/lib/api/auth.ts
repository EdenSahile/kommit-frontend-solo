import { requestJson } from '@/lib/api/client'
import type { Session } from '@/types/apiContract'

export type SignUpBody = { name: string; email: string; password: string }
export type SignInBody = { email: string; password: string }

export const signUp = (body: SignUpBody): Promise<unknown> =>
  requestJson('/api/auth/sign-up/email', {
    method: 'POST',
    body: JSON.stringify(body),
  })

export const signIn = (body: SignInBody): Promise<unknown> =>
  requestJson('/api/auth/sign-in/email', {
    method: 'POST',
    body: JSON.stringify(body),
  })

export const signOut = (): Promise<unknown> =>
  requestJson('/api/auth/sign-out', { method: 'POST', body: '{}' })

// Better Auth répond `null` quand il n'y a pas de session ouverte (RM1, RM31).
export const getSession = (): Promise<Session> =>
  requestJson<Session>('/api/auth/get-session')
