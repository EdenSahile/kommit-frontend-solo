import { describe, expect, it } from 'vitest'

import {
  isSignInSubmitDisabled,
  isSignUpSubmitDisabled,
} from '@/logic/auth/submit/submit'
import type { SignInFormValues, SignUpFormValues } from '@/logic/auth/validation/validation'

const filledSignUpValues: SignUpFormValues = {
  name: 'Marc',
  email: 'marc@example.com',
  password: 'motdepasse',
}

const filledSignInValues: SignInFormValues = {
  email: 'marc@example.com',
  password: 'motdepasse',
}

describe('isSignUpSubmitDisabled — RM33 : « Créer un compte » grisé tant qu’un champ requis est vide', () => {
  it('active le bouton quand les 3 champs requis sont remplis', () => {
    expect(isSignUpSubmitDisabled(filledSignUpValues, false)).toBe(false)
  })

  it('grise le bouton quand le prénom est vide', () => {
    const valuesWithoutName: SignUpFormValues = { ...filledSignUpValues, name: '' }

    expect(isSignUpSubmitDisabled(valuesWithoutName, false)).toBe(true)
  })

  it('grise le bouton quand le prénom n’est fait que d’espaces', () => {
    const valuesWithBlankName: SignUpFormValues = { ...filledSignUpValues, name: '   ' }

    expect(isSignUpSubmitDisabled(valuesWithBlankName, false)).toBe(true)
  })

  it('grise le bouton quand l’email est vide', () => {
    const valuesWithoutEmail: SignUpFormValues = { ...filledSignUpValues, email: '' }

    expect(isSignUpSubmitDisabled(valuesWithoutEmail, false)).toBe(true)
  })

  it('grise le bouton quand le mot de passe est vide', () => {
    const valuesWithoutPassword: SignUpFormValues = { ...filledSignUpValues, password: '' }

    expect(isSignUpSubmitDisabled(valuesWithoutPassword, false)).toBe(true)
  })

  it('grise le bouton quand l’email n’est fait que d’espaces (RM32)', () => {
    const valuesWithBlankEmail: SignUpFormValues = { ...filledSignUpValues, email: '   ' }

    expect(isSignUpSubmitDisabled(valuesWithBlankEmail, false)).toBe(true)
  })

  it('grise le bouton quand le mot de passe n’est fait que d’espaces (RM32)', () => {
    const valuesWithBlankPassword: SignUpFormValues = { ...filledSignUpValues, password: '   ' }

    expect(isSignUpSubmitDisabled(valuesWithBlankPassword, false)).toBe(true)
  })

  it('garde le bouton actif sur un email mal formé, le format n’étant pas son affaire', () => {
    const valuesWithMalformedEmail: SignUpFormValues = { ...filledSignUpValues, email: 'marc' }

    expect(isSignUpSubmitDisabled(valuesWithMalformedEmail, false)).toBe(false)
  })

  it('grise le bouton pendant que la requête est en vol, champs remplis (RM17)', () => {
    expect(isSignUpSubmitDisabled(filledSignUpValues, true)).toBe(true)
  })
})

describe('isSignInSubmitDisabled — RM32 : « Me connecter » grisé tant que les champs sont vides', () => {
  it('active le bouton quand les 2 champs sont remplis', () => {
    expect(isSignInSubmitDisabled(filledSignInValues, false)).toBe(false)
  })

  it('grise le bouton quand les 2 champs sont vides', () => {
    const emptySignInValues: SignInFormValues = { email: '', password: '' }

    expect(isSignInSubmitDisabled(emptySignInValues, false)).toBe(true)
  })

  it('grise le bouton quand seul l’email est rempli', () => {
    const valuesWithoutPassword: SignInFormValues = { ...filledSignInValues, password: '' }

    expect(isSignInSubmitDisabled(valuesWithoutPassword, false)).toBe(true)
  })

  it('grise le bouton quand seul le mot de passe est rempli', () => {
    const valuesWithoutEmail: SignInFormValues = { ...filledSignInValues, email: '' }

    expect(isSignInSubmitDisabled(valuesWithoutEmail, false)).toBe(true)
  })

  it('grise le bouton quand l’email n’est fait que d’espaces (RM32)', () => {
    const valuesWithBlankEmail: SignInFormValues = { ...filledSignInValues, email: '   ' }

    expect(isSignInSubmitDisabled(valuesWithBlankEmail, false)).toBe(true)
  })

  it('grise le bouton quand le mot de passe n’est fait que d’espaces (RM32)', () => {
    const valuesWithBlankPassword: SignInFormValues = { ...filledSignInValues, password: '   ' }

    expect(isSignInSubmitDisabled(valuesWithBlankPassword, false)).toBe(true)
  })

  it('grise le bouton pendant que la requête est en vol, champs remplis (RM17)', () => {
    expect(isSignInSubmitDisabled(filledSignInValues, true)).toBe(true)
  })
})
