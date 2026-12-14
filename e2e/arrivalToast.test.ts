import { expect, test, type Page } from '@playwright/test'

import {
  expectConnectedHome,
  SIGN_IN_TOAST,
  SIGN_UP_TOAST,
  signUpThroughForm,
  uniqueEmail,
  waitForToastToVanish,
} from './helpers'

// Transcription de testing/smokes-KOM-07.md, SM-11. Le smoke couvre 3 déclencheurs
// différents, découpés ici en 3 e2e indépendants comme il le demande.

const expectNoArrivalToast = async (page: Page): Promise<void> => {
  await expect(page.getByText(SIGN_UP_TOAST)).toHaveCount(0)
  await expect(page.getByText(SIGN_IN_TOAST)).toHaveCount(0)
}

test('SM-11a · aucun toast après un rechargement de la page', async ({ page }) => {
  await signUpThroughForm(page, uniqueEmail())
  await waitForToastToVanish(page, SIGN_UP_TOAST)

  await page.reload()

  await expectConnectedHome(page)
  await expectNoArrivalToast(page)
})

test('SM-11b · aucun toast après un « Précédent » puis un « Suivant »', async ({ page }) => {
  await signUpThroughForm(page, uniqueEmail())
  await waitForToastToVanish(page, SIGN_UP_TOAST)

  await page.goBack()
  await expect(page).toHaveURL('/signup')
  await page.goForward()

  await expectConnectedHome(page)
  await expectNoArrivalToast(page)
})

test('SM-11c · aucun toast sur une session restaurée dans un nouvel onglet', async ({
  context,
  page,
}) => {
  await signUpThroughForm(page, uniqueEmail())
  await waitForToastToVanish(page, SIGN_UP_TOAST)

  const secondTab = await context.newPage()
  await secondTab.goto('/')

  await expectConnectedHome(secondTab)
  await expectNoArrivalToast(secondTab)
})
