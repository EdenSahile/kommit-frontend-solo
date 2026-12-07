const configuredUrl: string | undefined = import.meta.env.VITE_API_URL

export const API_URL = configuredUrl ?? 'http://localhost:3000'

export class ApiError extends Error {
  status: number

  constructor(status: number) {
    super(`L'API a répondu ${status}`)
    this.status = status
  }
}
