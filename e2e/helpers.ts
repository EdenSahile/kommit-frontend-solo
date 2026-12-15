import { expect, type Page } from '@playwright/test'

export const FIRST_NAME = 'Marc'
export const PASSWORD = 'motdepasse123'

export const VISITOR_TITLE = 'Prêt(e) pour ton daily standup ?'
export const MEMBER_TITLE = "Quoi de neuf aujourd'hui, Marc ?"
export const VISITOR_SUBTITLE =
  'Track tes résultats pour que les jours ne se ressemblent pas.'

export const SIGN_UP_TOAST = 'Bienvenue Marc, ton compte est créé.'
export const SIGN_IN_TOAST = 'Content de te revoir Marc.'

export const API_ORIGIN = 'http://localhost:3000'

/** Retard imposé à une réponse pour que l'état de chargement reste observable.
 *  C'est l'équivalent du « Slow 3G » que le smoke demande de régler à la main. */
export const SLOWED_RESPONSE_MS = 3000

/** Sonner referme un toast de lui-même : au-delà, il n'a pas disparu tout seul. */
export const TOAST_LIFETIME_MS = 15000

// L'inscription écrit une vraie ligne en base : chaque exécution a besoin de son email.
export const uniqueEmail = (): string =>
  `kom07-${Date.now()}-${Math.random().toString(36).slice(2, 8)}@test.dev`

export const header = (page: Page) => page.getByRole('banner')

export async function fillSignUpForm(page: Page, email: string): Promise<void> {
  await page.getByLabel('prénom').fill(FIRST_NAME)
  await page.getByLabel('email').fill(email)
  await page.getByLabel('mot de passe').fill(PASSWORD)
}

export async function fillSignInForm(page: Page, email: string): Promise<void> {
  await page.getByLabel('email').fill(email)
  await page.getByLabel('mot de passe').fill(PASSWORD)
}

export async function expectConnectedHome(page: Page): Promise<void> {
  await expect(page).toHaveURL('/')
  await expect(page.getByRole('heading', { name: MEMBER_TITLE })).toBeVisible()
  await expect(header(page).getByRole('button', { name: 'Se déconnecter' })).toBeVisible()
}

export async function expectVisitorHome(page: Page): Promise<void> {
  await expect(page.getByRole('heading', { name: VISITOR_TITLE })).toBeVisible()
  await expect(header(page).getByRole('link', { name: 'Se connecter' })).toBeVisible()
  await expect(
    header(page).getByRole('link', { name: 'Créer un compte', exact: true }),
  ).toBeVisible()
}

/** Crée le compte de l'exécution par le vrai parcours d'inscription. */
export async function signUpThroughForm(page: Page, email: string): Promise<void> {
  await page.goto('/signup')
  await fillSignUpForm(page, email)
  await page.getByRole('button', { name: 'Créer un compte' }).click()
  await expectConnectedHome(page)
}

export async function signOutThroughHeader(page: Page): Promise<void> {
  await header(page).getByRole('button', { name: 'Se déconnecter' }).click()
  await expectVisitorHome(page)
}

/** Attend que le toast d'arrivée se soit refermé de lui-même. */
export async function waitForToastToVanish(page: Page, message: string): Promise<void> {
  await expect(page.getByText(message)).toBeHidden({ timeout: TOAST_LIFETIME_MS })
}
