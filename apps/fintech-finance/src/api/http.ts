export class HttpError extends Error {
  constructor(readonly status: number) {
    super(`The request failed with status ${status}`)
  }
}

export async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(path, init)
  if (!response.ok) throw new HttpError(response.status)
  return response.json() as Promise<T>
}

export const send = <T>(
  method: 'DELETE' | 'PATCH' | 'POST',
  path: string,
  body: unknown,
) =>
  request<T>(path, {
    body: JSON.stringify(body),
    headers: { 'content-type': 'application/json' },
    method,
  })
