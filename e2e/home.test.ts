import { expect, test } from '@playwright/test'

import { header, VISITOR_SUBTITLE, VISITOR_TITLE } from './helpers'

// Transcription de testing/smokes-KOM-07.md, SM-1.

test("SM-1 · l'accueil visiteur affiche le message d'accueil et les 2 boutons du header", async ({
  page,
}) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { name: VISITOR_TITLE })).toBeVisible()
  await expect(page.getByText(VISITOR_SUBTITLE)).toBeVisible()
  await expect(header(page).getByRole('link', { name: 'Se connecter' })).toBeVisible()
  await expect(
    header(page).getByRole('link', { name: 'Créer un compte', exact: true }),
  ).toBeVisible()
  await expect(page.getByRole('button', { name: 'Se déconnecter' })).toHaveCount(0)
})

