import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    // Une vérification de connexion doit rapporter la panne tout de suite,
    // pas après 3 tentatives silencieuses.
    queries: { retry: false },
  },
})
