import { toastMessages } from '@/data/auth'

export type AuthAction = 'signUp' | 'signIn'

export function composeArrivalToast(action: AuthAction, firstName: string): string {
  return toastMessages[action](firstName)
}
