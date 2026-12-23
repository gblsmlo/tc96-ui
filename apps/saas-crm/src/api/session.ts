import { send } from './http.ts'

export interface Credentials {
  email: string
  password: string
  remember: boolean
}

export const signIn = (credentials: Credentials) =>
  send<{ name: string }>('POST', '/api/session', credentials)
