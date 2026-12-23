import type { LegalMatter } from '@tc96/blocks/data/legal/legal-1'
import { http, HttpResponse } from 'msw/http'
import type { MatterChange, NewMatter } from '../../api/matters.ts'
import { byArchived, listPage } from '../list-page.ts'
import {
  actions,
  clients,
  contracts,
  divisions,
  documents,
  fees,
  owners,
  phases,
  subjects,
  tags,
  venues,
} from '../records/matters.ts'
import { store } from '../store.ts'

const clientIdOf = (name: string) =>
  clients.find(({ label }) => label === name)?.id ?? name

const byText =
  (textOf: (matter: LegalMatter) => string | null) =>
  (a: LegalMatter, b: LegalMatter) =>
    (textOf(a) ?? '~').localeCompare(textOf(b) ?? '~', 'pt-BR')

const rules = {
  filters: {
    client: (matter: LegalMatter) => matter.clients.map(clientIdOf),
    owner: (matter: LegalMatter) => [matter.ownerId ?? 'none'],
    pole: (matter: LegalMatter) => [matter.pole ?? 'none'],
    stage: (matter: LegalMatter) => [matter.phaseId ?? 'none'],
    tags: (matter: LegalMatter) => matter.tagIds,
    view: (matter: LegalMatter) => [matter.kind],
  },
  groups: {
    kind: (matter: LegalMatter) => matter.kind,
    owner: (matter: LegalMatter) => matter.ownerId ?? '~',
    stage: (matter: LegalMatter) =>
      String(phases.findIndex(({ id }) => id === matter.phaseId)),
  },
  sorts: {
    owner: byText((matter) => matter.ownerId),
    phase: byText((matter) => matter.phaseId),
    title: byText((matter) => matter.title),
  },
}

export const matterHandlers = [
  http.get('/api/matters', ({ request }) => {
    const shown = byArchived(store.matters, request)
    return HttpResponse.json({
      ...listPage(shown, request, rules),
      counts: {
        all: shown.length,
        lawsuit: shown.filter(({ kind }) => kind === 'lawsuit').length,
        matter: shown.filter(({ kind }) => kind === 'matter').length,
      },
    })
  }),
  http.get('/api/matters/catalogs', () =>
    HttpResponse.json({
      actions,
      clients,
      contracts,
      divisions,
      people: owners,
      phases,
      subjects,
      tags,
      venues,
    }),
  ),
  http.get('/api/matters/:id/files', () =>
    HttpResponse.json({ documents, fees }),
  ),
  http.post('/api/matters', async ({ request }) => {
    const matter: LegalMatter = {
      ...((await request.json()) as NewMatter),
      archived: false,
      area: null,
      court: null,
      id: crypto.randomUUID(),
      instance: null,
      nextDeadline: null,
      tagIds: [],
    }
    store.matters.unshift(matter)
    return HttpResponse.json(matter, { status: 201 })
  }),
  http.patch('/api/matters', async ({ request }) => {
    const { addedTagId, ids, values } = (await request.json()) as MatterChange
    store.matters = store.matters.map((matter) => {
      if (!ids.includes(matter.id)) return matter
      const changed = { ...matter, ...values }
      if (addedTagId)
        changed.tagIds = [...new Set([...changed.tagIds, addedTagId])]
      return changed
    })
    return HttpResponse.json(store.matters.filter(({ id }) => ids.includes(id)))
  }),
]
