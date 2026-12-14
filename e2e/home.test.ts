import { expect, test } from '@playwright/test'

import { header, VISITOR_SUBTITLE, VISITOR_TITLE } from './helpers'

// Transcription de testing/smokes-KOM-07.md, SM-1 et SM-2.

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

test('SM-2 · le lien ViDev du footer ouvre la chaîne YouTube dans un nouvel onglet', async ({
  context,
  page,
}) => {
  // La chaîne YouTube elle-même n'est pas le sujet : on l'empêche de se charger pour que
  // l'URL du nouvel onglet reste celle visée, sans redirection ni dépendance au réseau.
  await context.route('https://www.youtube.com/**', (route) =>
    route.fulfill({ status: 200, contentType: 'text/html', body: '<html></html>' }),
  )
  await page.goto('/')

  const newTabPromise = context.waitForEvent('page')
  await page.getByRole('contentinfo').getByRole('link', { name: 'ViDev' }).click()
  const newTab = await newTabPromise

  await expect.poll(() => newTab.url()).toBe('https://www.youtube.com/@videv9858')
  await expect(page).toHaveURL('/')
  await expect(page.getByRole('heading', { name: VISITOR_TITLE })).toBeVisible()
})
