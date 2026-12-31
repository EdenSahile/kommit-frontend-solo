export const queryKeys = {
  health: ['health'] as const,
  dbHealth: ['dbHealth'] as const,
  // Le bandeau interroge /health au montage. Clé distincte de `health`, qui est la
  // vérification manuelle de la page /health : partager la clé remplirait son cache
  // et afficherait « ok » sans que personne ait cliqué.
  serverStatus: ['serverStatus'] as const,
  session: ['session'] as const,
}
