const fallback = 'Não foi possível concluir. Tente de novo.'

const messageOf = (body: unknown) =>
  typeof body === 'object' &&
  body !== null &&
  'message' in body &&
  typeof body.message === 'string'
    ? body.message
    : fallback

/** A refused request; `message` is the text the server wrote for the person. */
export class HttpError extends Error {
  constructor(
    readonly status: number,
    message: string = fallback,
  ) {
    super(message)
    this.name = 'HttpError'
  }
}

export async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, init)
  if (!response.ok) {
    const body: unknown = await response.json().catch(() => null)
    throw new HttpError(response.status, messageOf(body))
  }
  return response.json() as Promise<T>
}

export const send = <T>(
  method: 'DELETE' | 'PATCH' | 'POST' | 'PUT',
  path: string,
  body?: unknown,
) =>
  request<T>(path, {
    body: JSON.stringify(body),
    headers: { 'content-type': 'application/json' },
    method,
  })
