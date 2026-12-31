export type ServerStatus = 'online' | 'waking' | 'suspended' | 'unknown'

type ServerCheck = {
  isError: boolean
  isSuccess: boolean
  isSlowToAnswer: boolean
}

/** Au-delà de ce délai, une requête toujours en attente vient d'un service éteint
 *  que l'hébergeur rallume : il tient la connexion 30 à 60 s. */
export const WAKING_THRESHOLD_MS = 3000

export const describeServerStatus = ({
  isError,
  isSuccess,
  isSlowToAnswer,
}: ServerCheck): ServerStatus => {
  // Un service suspendu ne renvoie pas un 503 : sa page d'erreur n'a pas les en-têtes
  // CORS, donc le navigateur rejette la requête en moins d'une seconde.
  if (isError) {
    return 'suspended'
  }

  if (isSuccess) {
    return 'online'
  }

  return isSlowToAnswer ? 'waking' : 'unknown'
}
