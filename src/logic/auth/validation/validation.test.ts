import { describe, expect, it } from 'vitest'
import { z } from 'zod'

import { validationMessages } from '@/data/auth'
import {
  signInSchema,
  signUpSchema,
  type SignUpFormValues,
} from '@/logic/auth/validation/validation'

const validSignUpValues: SignUpFormValues = {
  name: 'Marc',
  email: 'marc@example.com',
  password: 'motdepasse',
}

const errorsFor = (values: SignUpFormValues) => {
  const parsed = signUpSchema.safeParse(values)

  return parsed.success ? {} : z.flattenError(parsed.error).fieldErrors
}

describe('signUpSchema — RM10, RM11, RM20 : validation de format au signup', () => {
  it('ne renvoie aucune erreur quand les 3 champs sont bien formés', () => {
    const errorsForValidValues = errorsFor(validSignUpValues)

    expect(errorsForValidValues).toEqual({})
  })

  it('refuse un prénom vide (RM10)', () => {
    const valuesWithoutName: SignUpFormValues = { ...validSignUpValues, name: '' }

    const errorsForEmptyName = errorsFor(valuesWithoutName)

    expect(errorsForEmptyName.name).toEqual([validationMessages.name])
  })

  it('refuse un prénom fait uniquement d’espaces, vide une fois trimé (RM10)', () => {
    const valuesWithBlankName: SignUpFormValues = { ...validSignUpValues, name: '   ' }

    const errorsForBlankName = errorsFor(valuesWithBlankName)

    expect(errorsForBlankName.name).toEqual([validationMessages.name])
  })

  it('accepte un prénom entouré d’espaces et l’envoie trimé (RM10)', () => {
    const valuesWithPaddedName: SignUpFormValues = { ...validSignUpValues, name: '  Marc  ' }

    const parsedPaddedName = signUpSchema.parse(valuesWithPaddedName)

    expect(parsedPaddedName.name).toBe('Marc')
  })

  it('refuse un email vide (RM11)', () => {
    const valuesWithoutEmail: SignUpFormValues = { ...validSignUpValues, email: '' }

    const errorsForEmptyEmail = errorsFor(valuesWithoutEmail)

    expect(errorsForEmptyEmail.email).toEqual([validationMessages.email])
  })

  it('refuse un mot de passe de 7 caractères (RM20)', () => {
    const valuesWithShortPassword: SignUpFormValues = { ...validSignUpValues, password: '1234567' }

    const errorsForShortPassword = errorsFor(valuesWithShortPassword)

    expect(errorsForShortPassword.password).toEqual([validationMessages.password])
  })

  it('accepte un mot de passe de 8 caractères exactement (RM20)', () => {
    const valuesWithMinimalPassword: SignUpFormValues = { ...validSignUpValues, password: '12345678' }

    const errorsForMinimalPassword = errorsFor(valuesWithMinimalPassword)

    expect(errorsForMinimalPassword.password).toBeUndefined()
  })

  it('refuse un mot de passe vide (RM20)', () => {
    const valuesWithoutPassword: SignUpFormValues = { ...validSignUpValues, password: '' }

    const errorsForEmptyPassword = errorsFor(valuesWithoutPassword)

    expect(errorsForEmptyPassword.password).toEqual([validationMessages.password])
  })

  it('signale les 3 champs à la fois quand aucun n’est bien formé (RM10, RM11, RM20)', () => {
    const invalidValues: SignUpFormValues = { name: ' ', email: 'marc', password: 'court' }

    const errorsForInvalidValues = errorsFor(invalidValues)

    expect(errorsForInvalidValues).toEqual({
      name: [validationMessages.name],
      email: [validationMessages.email],
      password: [validationMessages.password],
    })
  })
})

describe('signInSchema — RM20 : aucun format n’est vérifié au signin', () => {
  it('ne signale pas un email mal formé', () => {
    const malformedEmailValues = { email: 'marc', password: 'motdepasse' }

    const parsedMalformedEmail = signInSchema.safeParse(malformedEmailValues)

    expect(parsedMalformedEmail.success).toBe(true)
  })

  it('ne signale pas un mot de passe de moins de 8 caractères', () => {
    const shortPasswordValues = { email: 'marc@example.com', password: '123' }

    const parsedShortPassword = signInSchema.safeParse(shortPasswordValues)

    expect(parsedShortPassword.success).toBe(true)
  })
})
