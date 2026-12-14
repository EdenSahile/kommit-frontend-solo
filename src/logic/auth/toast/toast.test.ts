import { describe, expect, it } from 'vitest'

import { toastMessages } from '@/data/auth'
import { composeArrivalToast } from '@/logic/auth/toast/toast'

describe('composeArrivalToast — RM3, RM4 : le libellé du toast dépend de l’action réalisée', () => {
  it('souhaite la bienvenue après une création de compte (RM3)', () => {
    const toastAfterSignUp = composeArrivalToast('signUp', 'Marc')

    expect(toastAfterSignUp).toBe('Bienvenue Marc, ton compte est créé.')
  })

  it('reprend le libellé de création de compte du contenu statique (RM3)', () => {
    const toastAfterSignUp = composeArrivalToast('signUp', 'Marc')

    expect(toastAfterSignUp).toBe(toastMessages.signUp('Marc'))
  })

  it('accueille un retour après une connexion (RM4)', () => {
    const toastAfterSignIn = composeArrivalToast('signIn', 'Marc')

    expect(toastAfterSignIn).toBe('Content de te revoir Marc.')
  })

  it('reprend le libellé de connexion du contenu statique (RM4)', () => {
    const toastAfterSignIn = composeArrivalToast('signIn', 'Marc')

    expect(toastAfterSignIn).toBe(toastMessages.signIn('Marc'))
  })

  it('insère le prénom de la session, quel qu’il soit', () => {
    const toastAfterSignUpForMarieClaire = composeArrivalToast('signUp', 'Marie-Claire')

    expect(toastAfterSignUpForMarieClaire).toBe('Bienvenue Marie-Claire, ton compte est créé.')
  })
})
