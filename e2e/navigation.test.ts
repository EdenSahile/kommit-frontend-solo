import { expect, test } from '@playwright/test'

import { header, VISITOR_TITLE } from './helpers'

// Transcription de testing/smokes-KOM-07.md, SM-3 et SM-4.

test('SM-3 · « Créer un compte » mène à /signup', async ({ page }) => {
  await page.goto('/')

  await header(page).getByRole('link', { name: 'Créer un compte', exact: true }).click()

  await expect(page).toHaveURL('/signup')
  await expect(page.getByRole('heading', { name: 'Créer un compte' })).toBeVisible()
  await expect(page.getByLabel('prénom')).toBeVisible()
  await expect(page.getByLabel('email')).toBeVisible()
  await expect(page.getByLabel('mot de passe')).toBeVisible()
})

test('SM-4 · « Se connecter » mène à /signin', async ({ page }) => {
  await page.goto('/')

  await header(page).getByRole('link', { name: 'Se connecter' }).click()

  await expect(page).toHaveURL('/signin')
  await expect(page.getByRole('heading', { name: 'Se connecter' })).toBeVisible()
  await expect(page.getByLabel('email')).toBeVisible()
  await expect(page.getByLabel('mot de passe')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Me connecter' })).toBeVisible()
})

// Hors RM : le ticket ne mentionne pas le logo cliquable, c'est un ajout du 15/12/2026.

test('le logo du header ramène à l’accueil depuis n’importe quel écran', async ({
  page,
}) => {
  await page.goto('/signup')

  await header(page).getByRole('link', { name: 'Kommit' }).click()

  await expect(page).toHaveURL('/')
  await expect(page.getByRole('heading', { name: VISITOR_TITLE })).toBeVisible()
})
