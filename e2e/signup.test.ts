import { expect, test } from '@playwright/test'

import {
  expectConnectedHome,
  fillSignUpForm,
  SIGN_UP_TOAST,
  SLOWED_RESPONSE_MS,
  uniqueEmail,
} from './helpers'

// Transcription de testing/smokes-KOM-07.md, SM-6, SM-8 et SM-9.

test('SM-6 · signup en cours : spinner à la place du libellé, état lisible en aria', async ({
  page,
}) => {
  // Le smoke ralentit le réseau dans les outils de développement : ici on retarde la
  // réponse pour que l'état de chargement reste observable.
  await page.route('**/api/auth/sign-up/email', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, SLOWED_RESPONSE_MS))
    await route.continue()
  })
  await page.goto('/signup')
  await fillSignUpForm(page, uniqueEmail())

  await page.getByRole('button', { name: 'Créer un compte' }).click()

  const pendingButton = page.getByRole('button', { name: 'Création du compte en cours' })
  await expect(pendingButton).toBeVisible()
  await expect(pendingButton).toBeDisabled()
  await expect(page.getByRole('button', { name: 'Créer un compte' })).toHaveCount(0)

  // Le texte d'état est dans l'arbre d'accessibilité (il nomme le bouton ci-dessus) mais
  // réduit à 1 px par le CSS calculé : aucune de ses lettres n'est lisible à l'écran.
  const pendingText = page.getByText('Création du compte en cours')
  const pendingTextBox = await pendingText.boundingBox()
  expect(pendingTextBox).not.toBeNull()
  expect(pendingTextBox?.width).toBeLessThanOrEqual(1)
  expect(pendingTextBox?.height).toBeLessThanOrEqual(1)

  await expectConnectedHome(page)
})

test('SM-8 · double-clic sur « Créer un compte » : une seule requête', async ({ page }) => {
  const signUpRequests: string[] = []
  page.on('request', (request) => {
    if (request.url().includes('/api/auth/sign-up/email')) {
      signUpRequests.push(request.method())
    }
  })
  await page.goto('/signup')
  await fillSignUpForm(page, uniqueEmail())

  await page.getByRole('button', { name: 'Créer un compte' }).dblclick()

  await expectConnectedHome(page)
  await expect(page.getByText(SIGN_UP_TOAST)).toBeVisible()
  await expect(page.getByText('Un compte avec cet email existe déjà.')).toHaveCount(0)
  expect(signUpRequests.filter((method) => method === 'POST')).toHaveLength(1)
})

test("SM-9 · signup réussi : retour sur l'accueil, connecté", async ({ page }) => {
  await page.goto('/signup')
  await fillSignUpForm(page, uniqueEmail())

  await page.getByRole('button', { name: 'Créer un compte' }).click()

  await expectConnectedHome(page)
  await expect(page.getByText(SIGN_UP_TOAST)).toBeVisible()
  await expect(page.getByRole('link', { name: 'Se connecter' })).toHaveCount(0)
  await expect(
    page.getByRole('link', { name: 'Créer un compte', exact: true }),
  ).toHaveCount(0)
})
