import { API_URL, ApiError } from '@/lib/api/client'
import type { DbHealth, Health } from '@/types/apiContract'

export const getHealth = async (): Promise<Health> => {
  const response = await fetch(`${API_URL}/health`)

  if (!response.ok) {
    throw new ApiError(response.status)
  }

  return response.json()
}

export const getDbHealth = async (): Promise<DbHealth> => {
  const response = await fetch(`${API_URL}/db-health`)

  // Le backend répond 503 avec un corps métier valide quand la base est tombée.
  if (response.status !== 200 && response.status !== 503) {
    throw new ApiError(response.status)
  }

  return response.json()
}
