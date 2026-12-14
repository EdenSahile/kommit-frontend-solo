import { describe, expect, it } from 'vitest'

import { validationMessages } from '@/data/auth'
import {
  validateSignInFormat,
  validateSignUpFormat,
  type SignUpFormValues,
} from '@/logic/auth/validation/validation'

const validSignUpValues: SignUpFormValues = {
  name: 'Marc',
  email: 'marc@example.com',
  password: 'motdepasse',
}

describe('validateSignUpFormat — RM10, RM11, RM20 : validation de format au signup', () => {
  it('ne renvoie aucune erreur quand les 3 champs sont bien formés', () => {
    const errorsForValidValues = validateSignUpFormat(validSignUpValues)

    expect(errorsForValidValues).toEqual({})
  })

  it('refuse un prénom vide (RM10)', () => {
    const valuesWithoutName: SignUpFormValues = { ...validSignUpValues, name: '' }

    const errorsForEmptyName = validateSignUpFormat(valuesWithoutName)

    expect(errorsForEmptyName.name).toBe(validationMessages.name)
  })

  it('refuse un prénom fait uniquement d’espaces, vide une fois trimé (RM10)', () => {
    const valuesWithBlankName: SignUpFormValues = { ...validSignUpValues, name: '   ' }

    const errorsForBlankName = validateSignUpFormat(valuesWithBlankName)

    expect(errorsForBlankName.name).toBe(validationMessages.name)
  })

  it('accepte un prénom entouré d’espaces mais non vide une fois trimé (RM10)', () => {
    const valuesWithPaddedName: SignUpFormValues = { ...validSignUpValues, name: '  Marc  ' }

    const errorsForPaddedName = validateSignUpFormat(valuesWithPaddedName)

    expect(errorsForPaddedName.name).toBeUndefined()
  })

  it('refuse un email sans arobase (RM11)', () => {
    const valuesWithoutAtSign: SignUpFormValues = { ...validSignUpValues, email: 'marc.example.com' }

    const errorsForEmailWithoutAtSign = validateSignUpFormat(valuesWithoutAtSign)

    expect(errorsForEmailWithoutAtSign.email).toBe(validationMessages.email)
  })

  it('refuse un email sans domaine après l’arobase (RM11)', () => {
    const valuesWithoutDomain: SignUpFormValues = { ...validSignUpValues, email: 'marc@' }

    const errorsForEmailWithoutDomain = validateSignUpFormat(valuesWithoutDomain)

    expect(errorsForEmailWithoutDomain.email).toBe(validationMessages.email)
  })

  it('refuse un email sans partie locale avant l’arobase (RM11)', () => {
    const valuesWithoutLocalPart: SignUpFormValues = { ...validSignUpValues, email: '@example.com' }

    const errorsForEmailWithoutLocalPart = validateSignUpFormat(valuesWithoutLocalPart)

    expect(errorsForEmailWithoutLocalPart.email).toBe(validationMessages.email)
  })

  it('refuse un email vide (RM11)', () => {
    const valuesWithoutEmail: SignUpFormValues = { ...validSignUpValues, email: '' }

    const errorsForEmptyEmail = validateSignUpFormat(valuesWithoutEmail)

    expect(errorsForEmptyEmail.email).toBe(validationMessages.email)
  })

  it('refuse un mot de passe de 7 caractères (RM20)', () => {
    const valuesWithShortPassword: SignUpFormValues = { ...validSignUpValues, password: '1234567' }

    const errorsForShortPassword = validateSignUpFormat(valuesWithShortPassword)

    expect(errorsForShortPassword.password).toBe(validationMessages.password)
  })

  it('accepte un mot de passe de 8 caractères exactement (RM20)', () => {
    const valuesWithMinimalPassword: SignUpFormValues = { ...validSignUpValues, password: '12345678' }

    const errorsForMinimalPassword = validateSignUpFormat(valuesWithMinimalPassword)

    expect(errorsForMinimalPassword.password).toBeUndefined()
  })

  it('refuse un mot de passe vide (RM20)', () => {
    const valuesWithoutPassword: SignUpFormValues = { ...validSignUpValues, password: '' }

    const errorsForEmptyPassword = validateSignUpFormat(valuesWithoutPassword)

    expect(errorsForEmptyPassword.password).toBe(validationMessages.password)
  })

  it('signale les 3 champs à la fois quand aucun n’est bien formé (RM10, RM11, RM20)', () => {
    const invalidValues: SignUpFormValues = { name: ' ', email: 'marc', password: 'court' }

    const errorsForInvalidValues = validateSignUpFormat(invalidValues)

    expect(errorsForInvalidValues).toEqual({
      name: validationMessages.name,
      email: validationMessages.email,
      password: validationMessages.password,
    })
  })
})

describe('validateSignInFormat — RM20 : aucun format n’est vérifié au signin', () => {
  it('ne signale pas un email mal formé', () => {
    const malformedEmailValues = { email: 'marc', password: 'motdepasse' }

    const errorsForMalformedEmail = validateSignInFormat(malformedEmailValues)

    expect(errorsForMalformedEmail).toEqual({})
  })

  it('ne signale pas un mot de passe de moins de 8 caractères', () => {
    const shortPasswordValues = { email: 'marc@example.com', password: '123' }

    const errorsForShortPassword = validateSignInFormat(shortPasswordValues)

    expect(errorsForShortPassword).toEqual({})
  })
})
