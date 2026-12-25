import type { ActivityEntry } from '@tc96/patterns'

const person = (id: string, label: string) => ({
  id,
  kind: 'person' as const,
  label,
})

export const activityClock = {
  now: new Date('2026-06-12T15:00:00.000Z'),
  timeZone: 'UTC',
}

export const activityEntries: ActivityEntry[] = [
  {
    actor: person('ana', 'Ana Martins'),
    at: '2026-06-12T13:00:00.000Z',
    id: 'call',
    kind: 'action',
    object: 'Acme Corp',
    verb: 'ligou para',
  },
  {
    actor: person('gabriel', 'Gabriel Melo'),
    at: '2026-06-12T10:00:00.000Z',
    id: 'mail',
    kind: 'action',
    object: 'Globex',
    preposition: 'para',
    subject: 'uma proposta',
    verb: 'enviou',
  },
  {
    actor: person('marina', 'Marina Souza'),
    at: '2026-06-11T14:00:00.000Z',
    id: 'meeting',
    kind: 'action',
    object: 'Initech',
    preposition: 'com',
    subject: 'uma demonstração',
    verb: 'agendou',
  },
]
