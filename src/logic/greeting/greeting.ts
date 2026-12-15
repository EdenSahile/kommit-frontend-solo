import { homeTexts } from '@/data/home'

export type Greeting = {
  lead: string
  accent: string
}

export function composeGreeting(firstName: string): Greeting {
  return {
    lead: homeTexts.memberTitle,
    accent: `${firstName}${homeTexts.memberTitleAccent}`,
  }
}
