import { expect, test } from '@playwright/test'

import { FIRST_NAME, PASSWORD, uniqueEmail } from './helpers'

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

// Transcription de testing/smokes-KOM-07.md, SM-17 et SM-18.

const EMAIL_FORMAT_ERROR = "L'adresse email n'est pas valide."
const BAD_CREDENTIALS = 'Email ou mot de passe incorrect'

test('SM-17 · email mal formé au signup : notre message s’affiche sous le champ', async ({
  page,
}) => {
  await page.goto('/signup')
  await page.getByLabel('prénom').fill(FIRST_NAME)
  await page.getByLabel('email').fill('marcus')
  await page.getByLabel('mot de passe').fill(PASSWORD)

  await page.getByRole('button', { name: 'Créer un compte' }).click()

  // Sans noValidate, le navigateur bloquerait ici et afficherait sa propre bulle : le
  // message ci-dessous n'apparaîtrait jamais.
  const emailField = page.getByLabel('email')
  await expect(emailField).toHaveAttribute('aria-invalid', 'true')
  const describedBy = await emailField.getAttribute('aria-describedby')
  await expect(page.locator(`#${describedBy}`)).toHaveText(EMAIL_FORMAT_ERROR)
})

test('SM-18 · email mal formé au signin : le backend tranche, aucun format vérifié', async ({
  page,
}) => {
  await page.goto('/signin')
  await page.getByLabel('email').fill('marcus')
  await page.getByLabel('mot de passe').fill(PASSWORD)

  await page.getByRole('button', { name: 'Me connecter' }).click()

  // RM20 : le signin ne vérifie aucun format, la requête part et c'est le serveur qui
  // répond, avec le message générique de RM13.
  await expect(page.getByRole('alert')).toHaveText(BAD_CREDENTIALS)
})
