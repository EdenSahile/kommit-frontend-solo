import { expect, test } from '@playwright/test'

import {
  expectVisitorHome,
  SIGN_IN_TOAST,
  SIGN_UP_TOAST,
  signUpThroughForm,
  uniqueEmail,
  waitForToastToVanish,
} from './helpers'

// Transcription de testing/smokes-KOM-07.md, SM-13.

test('SM-13 · session expirée : accueil non connecté, sans message', async ({
  context,
  page,
}) => {
  await signUpThroughForm(page, uniqueEmail())
  await waitForToastToVanish(page, SIGN_UP_TOAST)

  // Le smoke supprime le cookie de session dans l'onglet Application : même effet ici,
  // le prochain chargement part sans cookie valide.
  await context.clearCookies()
  const sessionResponse = page.waitForResponse((response) =>
    response.url().includes('/api/auth/get-session'),
  )
  await page.reload()
  await sessionResponse

  await expectVisitorHome(page)
  await expect(page).toHaveURL('/')
  await expect(page.getByRole('alert')).toHaveCount(0)
  await expect(page.getByText(SIGN_UP_TOAST)).toHaveCount(0)
  await expect(page.getByText(SIGN_IN_TOAST)).toHaveCount(0)
})
