import { http, HttpResponse } from 'msw/http'
import type { Credentials } from '../../api/session.ts'
import {
  refusal,
  requireFound,
  requireSignedIn,
  sessionOf,
  workspacesOf,
} from '../access.ts'
import { store } from '../store.ts'

export const sessionHandlers = [
  http.get('/api/session', () => HttpResponse.json(sessionOf())),
  http.post('/api/session', async ({ request }) => {
    const { email } = (await request.json()) as Credentials
    const person = store.people.find(
      (candidate) => candidate.email === email.trim().toLowerCase(),
    )
    if (!person) return refusal(401, 'E-mail ou senha incorretos.')
    const organization = store.organizations.find(({ id }) =>
      store.members.some(
        ({ organizationId, personId }) =>
          organizationId === id && personId === person.id,
      ),
    )
    const [first] = organization ? workspacesOf({ organization, person }) : []
    store.session = { personId: person.id, workspaceId: first?.id ?? null }
    return HttpResponse.json({ name: person.name }, { status: 201 })
  }),
  http.patch('/api/session', async ({ request }) => {
    const { workspaceId } = (await request.json()) as { workspaceId: string }
    const signedIn = requireSignedIn()
    const workspace = requireFound(
      workspacesOf(signedIn).find(({ id }) => id === workspaceId),
      'Workspace não encontrado.',
    )
    store.session = { personId: signedIn.person.id, workspaceId: workspace.id }
    return HttpResponse.json(sessionOf())
  }),
  http.delete('/api/session', () => {
    store.session = null
    return HttpResponse.json(null)
  }),
]
