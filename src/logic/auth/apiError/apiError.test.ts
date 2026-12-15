import { describe, expect, it } from 'vitest'

import { fallbackErrorMessage } from '@/data/auth'
import { describeAuthError } from '@/logic/auth/apiError/apiError'

describe('describeAuthError — RM9, RM13 : le code dit où afficher, le backend dit quoi', () => {
  it('affiche EMAIL_ALREADY_EXISTS sous le champ email (RM9)', () => {
    const displayForExistingEmail = describeAuthError(
      'EMAIL_ALREADY_EXISTS',
      'Un compte avec cet email existe déjà',
    )

    expect(displayForExistingEmail).toEqual({
      target: 'email',
      message: 'Un compte avec cet email existe déjà',
    })
  })

  it('affiche INVALID_CREDENTIALS en message global du formulaire (RM13)', () => {
    const displayForBadCredentials = describeAuthError(
      'INVALID_CREDENTIALS',
      'Email ou mot de passe incorrect',
    )

    expect(displayForBadCredentials).toEqual({
      target: 'form',
      message: 'Email ou mot de passe incorrect',
    })
  })

  it('reprend le texte du backend tel quel, sans le réécrire', () => {
    const displayForServerFailure = describeAuthError(
      'INTERNAL_ERROR',
      'Une erreur interne est survenue',
    )

    expect(displayForServerFailure.message).toBe('Une erreur interne est survenue')
  })

  it('envoie tout autre code que EMAIL_ALREADY_EXISTS vers le message global', () => {
    const displayForValidationError = describeAuthError('VALIDATION_ERROR', 'Saisie refusée')

    expect(displayForValidationError.target).toBe('form')
  })

  it('tombe sur le texte de repli quand aucun message n’est revenu', () => {
    const displayForUnreachableServer = describeAuthError(null, null)

    expect(displayForUnreachableServer).toEqual({
      target: 'form',
      message: fallbackErrorMessage,
    })
  })
})
