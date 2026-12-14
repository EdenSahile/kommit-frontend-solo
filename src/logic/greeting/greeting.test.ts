import { describe, expect, it } from 'vitest'

import { homeTexts } from '@/data/home'
import { composeGreeting } from '@/logic/greeting/greeting'

describe('composeGreeting — RM2 : la phrase d’accueil connecté est composée du prénom', () => {
  it('compose la phrase complète avec le prénom de la session', () => {
    const sessionFirstName = 'Marc'

    const greetingForMarc = composeGreeting(sessionFirstName)

    expect(greetingForMarc.lead + greetingForMarc.accent).toBe(
      "Quoi de neuf aujourd'hui, Marc ?",
    )
  })

  it('reprend le début de phrase du contenu statique de l’accueil', () => {
    const greetingForMarc = composeGreeting('Marc')

    expect(greetingForMarc.lead).toBe(homeTexts.memberTitle)
  })

  it('met le prénom et la fin de phrase dans la partie accentuée', () => {
    const greetingForMarc = composeGreeting('Marc')

    expect(greetingForMarc.accent).toBe(`Marc${homeTexts.memberTitleAccent}`)
  })

  it('rend un prénom composé tel quel, sans le tronquer', () => {
    const composedFirstName = 'Marie-Claire'

    const greetingForMarieClaire = composeGreeting(composedFirstName)

    expect(greetingForMarieClaire.accent).toBe(`Marie-Claire${homeTexts.memberTitleAccent}`)
  })
})
