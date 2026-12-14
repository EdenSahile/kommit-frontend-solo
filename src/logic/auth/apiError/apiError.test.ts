import { describe, expect, it } from 'vitest'

import { apiErrorMessages } from '@/data/auth'
import { describeAuthError } from '@/logic/auth/apiError/apiError'

describe('describeAuthError — RM9, RM13 : le message et sa cible viennent du code d’erreur', () => {
  it('route EMAIL_ALREADY_EXISTS sous le champ email (RM9)', () => {
    const displayForExistingEmail = describeAuthError('EMAIL_ALREADY_EXISTS')

    expect(displayForExistingEmail.target).toBe('email')
  })

  it('donne le message « compte déjà existant » pour EMAIL_ALREADY_EXISTS (RM9)', () => {
    const displayForExistingEmail = describeAuthError('EMAIL_ALREADY_EXISTS')

    expect(displayForExistingEmail.message).toBe(apiErrorMessages.EMAIL_ALREADY_EXISTS)
  })

  it('route INVALID_CREDENTIALS vers le message global du formulaire (RM13)', () => {
    const displayForBadCredentials = describeAuthError('INVALID_CREDENTIALS')

    expect(displayForBadCredentials.target).toBe('form')
  })

  it('donne un message générique pour INVALID_CREDENTIALS, sans dire quel champ est faux (RM13)', () => {
    const displayForBadCredentials = describeAuthError('INVALID_CREDENTIALS')

    expect(displayForBadCredentials.message).toBe(apiErrorMessages.INVALID_CREDENTIALS)
  })

  it('route tout autre code vers le message global du formulaire', () => {
    const displayForServerFailure = describeAuthError('INTERNAL_ERROR')

    expect(displayForServerFailure).toEqual({
      target: 'form',
      message: apiErrorMessages.INTERNAL_ERROR,
    })
  })
})
