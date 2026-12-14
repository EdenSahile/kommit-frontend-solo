export type Greeting = {
  lead: string
  accent: string
}

export function composeGreeting(_firstName: string): Greeting {
  return { lead: '', accent: '' }
}
