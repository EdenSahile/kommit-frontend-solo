import { z } from 'zod'

import { validationMessages } from '@/data/auth'

const MINIMUM_PASSWORD_LENGTH = 6

/** Les 3 critères vérifiés à la soumission du signup (RM10, RM11, RM20).
 *  `trim()` s'applique avant `min(1)` : un prénom fait d'espaces est donc refusé,
 *  et un prénom entouré d'espaces part au serveur sans eux. */
export const signUpSchema = z.object({
  name: z.string().trim().min(1, validationMessages.name),
  email: z.email(validationMessages.email),
  password: z.string().min(MINIMUM_PASSWORD_LENGTH, validationMessages.password),
})

/** Le signin ne vérifie aucun format (RM20) : des identifiants faux sont signalés par
 *  le serveur (RM13), et le bouton grisé suffit à bloquer les champs vides (RM32).
 *  Le schéma existe quand même pour que les 2 formulaires aient la même forme. */
export const signInSchema = z.object({
  email: z.string(),
  password: z.string(),
})

export type SignUpFormValues = z.input<typeof signUpSchema>
export type SignInFormValues = z.input<typeof signInSchema>

export type SignUpFieldName = keyof SignUpFormValues
export type SignInFieldName = keyof SignInFormValues
