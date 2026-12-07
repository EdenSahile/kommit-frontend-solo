// Les routes de santé ne sont pas dans apiContract.ts : ce fichier est partagé
// au bit près avec le backend et ne se modifie pas d'un seul côté.

export type Health = {
  status: 'ok'
  uptime: number
  timestamp: string
}

export type DbHealth = { status: 'ok'; latencyMs: number } | { status: 'ko' }
