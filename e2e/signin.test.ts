import { expect, test } from '@playwright/test'

import {
  API_ORIGIN,
  expectConnectedHome,
  fillSignInForm,
  SIGN_IN_TOAST,
  signOutThroughHeader,
  signUpThroughForm,
  SLOWED_RESPONSE_MS,
  uniqueEmail,
} from './helpers'

// Transcription de testing/smokes-KOM-07.md, SM-5, SM-7 et SM-10.

test('SM-5 · champs vides sur /signin : aucune requête ne part', async ({ page }) => {
  const apiRequests: string[] = []
  page.on('request', (request) => {
    if (request.url().startsWith(API_ORIGIN)) apiRequests.push(request.url())
  })
  await page.goto('/signin')

  const submitButton = page.getByRole('button', { name: 'Me connecter' })
  await expect(submitButton).toBeDisabled()
  await submitButton.click({ force: true })
  await page.waitForLoadState('networkidle')

  expect(apiRequests).toEqual([])
  await expect(page).toHaveURL('/signin')
  await expect(page.getByRole('alert')).toHaveCount(0)
})

test('SM-7 · signin en cours : spinner à la place du libellé, état lisible en aria', async ({
  page,
}) => {
  const email = uniqueEmail()
  await signUpThroughForm(page, email)
  await signOutThroughHeader(page)
  // Le smoke ralentit le réseau dans les outils de développement : ici on retarde la
  // réponse pour que l'état de chargement reste observable.
  await page.route('**/api/auth/sign-in/email', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, SLOWED_RESPONSE_MS))
    await route.continue()
  })
  await page.goto('/signin')
  await fillSignInForm(page, email)

  await page.getByRole('button', { name: 'Me connecter' }).click()

  const pendingButton = page.getByRole('button', { name: 'Connexion en cours' })
  await expect(pendingButton).toBeVisible()
  await expect(pendingButton).toBeDisabled()
  await expect(page.getByRole('button', { name: 'Me connecter' })).toHaveCount(0)

  // Le texte d'état est dans l'arbre d'accessibilité (il nomme le bouton ci-dessus) mais
  // réduit à 1 px par le CSS calculé : aucune de ses lettres n'est lisible à l'écran.
  const pendingText = page.getByText('Connexion en cours')
  const pendingTextBox = await pendingText.boundingBox()
  expect(pendingTextBox).not.toBeNull()
  expect(pendingTextBox?.width).toBeLessThanOrEqual(1)
  expect(pendingTextBox?.height).toBeLessThanOrEqual(1)

  await expectConnectedHome(page)
})

test("SM-10 · signin réussi : retour sur l'accueil, connecté", async ({ page }) => {
  const email = uniqueEmail()
  await signUpThroughForm(page, email)
  await signOutThroughHeader(page)
  await page.goto('/signin')
  await fillSignInForm(page, email)

  await page.getByRole('button', { name: 'Me connecter' }).click()

  await expectConnectedHome(page)
  await expect(page.getByText(SIGN_IN_TOAST)).toBeVisible()
})
