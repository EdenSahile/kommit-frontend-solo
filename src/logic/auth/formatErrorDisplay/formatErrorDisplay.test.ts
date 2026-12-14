import { describe, expect, it } from 'vitest'

import { validationMessages } from '@/data/auth'
import { visibleFormatErrors } from '@/logic/auth/formatErrorDisplay/formatErrorDisplay'
import type { SignUpFormatErrors } from '@/logic/auth/validation/validation'

const emailFormatError: SignUpFormatErrors = { email: validationMessages.email }

describe('visibleFormatErrors — RM30 : les erreurs de format n’apparaissent qu’à partir de la 1re soumission', () => {
  it('n’affiche rien avant la première soumission, même si un champ est mal formé', () => {
    const errorsBeforeFirstSubmit = visibleFormatErrors(emailFormatError, false)

    expect(errorsBeforeFirstSubmit).toEqual({})
  })

  it('affiche les erreurs une fois le formulaire soumis', () => {
    const errorsAfterFirstSubmit = visibleFormatErrors(emailFormatError, true)

    expect(errorsAfterFirstSubmit).toEqual(emailFormatError)
  })

  it('affiche tous les champs en erreur une fois le formulaire soumis', () => {
    const allFormatErrors: SignUpFormatErrors = {
      name: validationMessages.name,
      email: validationMessages.email,
      password: validationMessages.password,
    }

    const errorsAfterFirstSubmit = visibleFormatErrors(allFormatErrors, true)

    expect(errorsAfterFirstSubmit).toEqual(allFormatErrors)
  })

  it('n’affiche plus rien quand la saisie a corrigé le champ après la soumission', () => {
    const noFormatError: SignUpFormatErrors = {}

    const errorsAfterCorrection = visibleFormatErrors(noFormatError, true)

    expect(errorsAfterCorrection).toEqual({})
  })
})
