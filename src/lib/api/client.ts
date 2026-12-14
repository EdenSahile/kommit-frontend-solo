import type { ApiError as ApiErrorBody } from '@/types/apiContract'

const configuredUrl: string | undefined = import.meta.env.VITE_API_URL

export const API_URL = configuredUrl ?? 'http://localhost:3000'

export class ApiError extends Error {
  status: number
  code: ApiErrorBody['code'] | null

  constructor(status: number, code: ApiErrorBody['code'] | null = null) {
    super(`L'API a répondu ${status}`)
    this.status = status
    this.code = code
  }
}

const isApiErrorBody = (body: unknown): body is ApiErrorBody =>
  typeof body === 'object' &&
  body !== null &&
  typeof (body as ApiErrorBody).code === 'string'

// Le back ré-emballe toute erreur en { code, message } : on remonte le code, qui est ce
// dont les formulaires ont besoin pour choisir leur message (RM9, RM13).
export const toApiError = async (response: Response): Promise<ApiError> => {
  const body: unknown = await response.json().catch(() => null)

  return new ApiError(response.status, isApiErrorBody(body) ? body.code : null)
}

export const requestJson = async <T>(
  path: string,
  init?: RequestInit,
): Promise<T> => {
  const response = await fetch(`${API_URL}${path}`, {
    // Better Auth tient la session par cookie, et le front n'est pas sur l'origine du
    // back : sans ce réglage le navigateur ne joint pas le cookie (CT3).
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    ...init,
  })

  if (!response.ok) {
    throw await toApiError(response)
  }

  return response.json() as Promise<T>
}
