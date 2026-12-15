import { expect, test } from '@playwright/test'

import {
  expectVisitorHome,
  header,
  SIGN_IN_TOAST,
  SIGN_UP_TOAST,
  signUpThroughForm,
  uniqueEmail,
  waitForToastToVanish,
} from './helpers'

// Transcription de testing/smokes-KOM-07.md, SM-12.

test('SM-12 · déconnexion : accueil non connecté, sans modale ni toast', async ({ page }) => {
  await signUpThroughForm(page, uniqueEmail())
  await waitForToastToVanish(page, SIGN_UP_TOAST)

  await header(page).getByRole('button', { name: 'Se déconnecter' }).click()

  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(page.getByRole('alertdialog')).toHaveCount(0)
  await expectVisitorHome(page)
  await expect(page.getByText(SIGN_UP_TOAST)).toHaveCount(0)
  await expect(page.getByText(SIGN_IN_TOAST)).toHaveCount(0)

  await page.reload()
  await expectVisitorHome(page)
})
