import { describe, expect, it } from 'vitest'

import { describeAuthError } from '@/logic/auth/apiError/apiError'

describe('describeAuthError — RM9, RM13 : le message et sa cible viennent du code d’erreur', () => {
  it('route EMAIL_ALREADY_EXISTS sous le champ email (RM9)', () => {
    const displayForExistingEmail = describeAuthError('EMAIL_ALREADY_EXISTS')

    expect(displayForExistingEmail).toEqual({
      target: 'email',
      message: 'Un compte avec cet email existe déjà.',
    })
  })

  it('route INVALID_CREDENTIALS vers le message global, sans dire quel champ est faux (RM13)', () => {
    const displayForBadCredentials = describeAuthError('INVALID_CREDENTIALS')

    expect(displayForBadCredentials).toEqual({
      target: 'form',
      message: 'Email ou mot de passe incorrect.',
    })
  })

  it('route une panne serveur vers le message global du formulaire', () => {
    const displayForServerFailure = describeAuthError('INTERNAL_ERROR')

    expect(displayForServerFailure).toEqual({
      target: 'form',
      message: 'Le serveur est indisponible, réessaye dans un instant.',
    })
  })

  it('traite une erreur sans code comme une panne serveur', () => {
    const displayForMissingCode = describeAuthError(null)

    expect(displayForMissingCode).toEqual({
      target: 'form',
      message: 'Le serveur est indisponible, réessaye dans un instant.',
    })
  })
})
