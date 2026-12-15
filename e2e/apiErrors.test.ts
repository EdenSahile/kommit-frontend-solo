import { expect, test } from '@playwright/test'

import {
  FIRST_NAME,
  PASSWORD,
  fillSignUpForm,
  signUpThroughForm,
  signOutThroughHeader,
  uniqueEmail,
} from './helpers'

// Transcription de testing/smokes-KOM-07.md, SM-15 et SM-16.

// Les textes sont ceux du backend : le front les affiche tels quels (RM9, RM13).
const EMAIL_TAKEN = 'Un compte avec cet email existe déjà'
const BAD_CREDENTIALS = 'Email ou mot de passe incorrect'

test('SM-15 · email déjà pris : le message s’affiche sous le champ email', async ({
  page,
}) => {
  const email = uniqueEmail()
  await signUpThroughForm(page, email)
  await signOutThroughHeader(page)

  await page.goto('/signup')
  await fillSignUpForm(page, email)
  await page.getByRole('button', { name: 'Créer un compte' }).click()

  await expect(page).toHaveURL('/signup')
  const emailField = page.getByLabel('email')
  await expect(emailField).toHaveAttribute('aria-invalid', 'true')
  const describedBy = await emailField.getAttribute('aria-describedby')
  expect(describedBy).not.toBeNull()
  await expect(page.locator(`#${describedBy}`)).toHaveText(EMAIL_TAKEN)
})

test('SM-16 · identifiants faux : message générique du formulaire', async ({ page }) => {
  const email = uniqueEmail()
  await signUpThroughForm(page, email)
  await signOutThroughHeader(page)

  await page.goto('/signin')
  await page.getByLabel('email').fill(email)
  await page.getByLabel('mot de passe').fill(`${PASSWORD}-faux`)
  await page.getByRole('button', { name: 'Me connecter' }).click()

  await expect(page).toHaveURL('/signin')
  await expect(page.getByRole('alert')).toHaveText(BAD_CREDENTIALS)

  // Le message est global : il ne désigne aucun champ en particulier.
  await expect(page.getByLabel('email')).not.toHaveAttribute('aria-invalid', 'true')
  await expect(page.getByLabel('mot de passe')).not.toHaveAttribute('aria-invalid', 'true')
  await expect(page.getByRole('alert')).not.toContainText(FIRST_NAME)
})
