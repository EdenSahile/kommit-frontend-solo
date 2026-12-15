import type { ApiError as ApiErrorBody } from '@/types/apiContract'

const configuredUrl: string | undefined = import.meta.env.VITE_API_URL

export const API_URL = configuredUrl ?? 'http://localhost:3000'

export class ApiError extends Error {
  status: number
  code: ApiErrorBody['code'] | null
  /** Le texte métier du backend, que le contrat déclare « déjà prêt à afficher ».
   *  `null` quand la réponse ne porte pas d'`ApiError` exploitable. */
  apiMessage: string | null

  constructor(
    status: number,
    code: ApiErrorBody['code'] | null = null,
    apiMessage: string | null = null,
  ) {
    super(apiMessage ?? `L'API a répondu ${status}`)
    this.status = status
    this.code = code
    this.apiMessage = apiMessage
  }
}

const isApiErrorBody = (body: unknown): body is ApiErrorBody =>
  typeof body === 'object' &&
  body !== null &&
  typeof (body as ApiErrorBody).code === 'string' &&
  typeof (body as ApiErrorBody).message === 'string'

// Le back ré-emballe toute erreur en { code, message }. Le code dit OÙ afficher, le
// message dit QUOI afficher (RM9, RM13) : on remonte les 2.
export const toApiError = async (response: Response): Promise<ApiError> => {
  const body: unknown = await response.json().catch(() => null)

  if (!isApiErrorBody(body)) {
    return new ApiError(response.status)
  }

  return new ApiError(response.status, body.code, body.message)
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
