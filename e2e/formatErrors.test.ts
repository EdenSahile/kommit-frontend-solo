import { expect, test } from '@playwright/test'

import { FIRST_NAME, uniqueEmail } from './helpers'

// Transcription de testing/smokes-KOM-07.md, SM-14.

const PASSWORD_ERROR = 'Le mot de passe doit contenir au moins 8 caractères.'

test('SM-14 · les erreurs de format n’apparaissent qu’à la 1re soumission, puis suivent la saisie', async ({
  page,
}) => {
  await page.goto('/signup')
  await page.getByLabel('prénom').fill(FIRST_NAME)
  await page.getByLabel('email').fill(uniqueEmail())
  await page.getByLabel('mot de passe').fill('court')

  // Avant toute soumission, le mot de passe est trop court et pourtant rien ne s'affiche.
  await expect(page.getByText(PASSWORD_ERROR)).toHaveCount(0)

  await page.getByRole('button', { name: 'Créer un compte' }).click()

  await expect(page.getByText(PASSWORD_ERROR)).toBeVisible()

  // La saisie suivante corrige le message sans 2e soumission.
  await page.getByLabel('mot de passe').fill('motdepasse123')

  await expect(page.getByText(PASSWORD_ERROR)).toHaveCount(0)
})
