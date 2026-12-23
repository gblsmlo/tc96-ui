import type {
  Invite,
  Member,
  Organization,
  Person,
  Workspace,
} from '../../domain/types.ts'

export const people: Person[] = [
  {
    email: 'helena@souzalima.example',
    id: 'helena',
    monthStartDay: 5,
    name: 'Helena Souza',
  },
  {
    email: 'caio@souzalima.example',
    id: 'caio',
    monthStartDay: 1,
    name: 'Caio Lima',
  },
  {
    email: 'lucia@souzalima.example',
    id: 'lucia',
    monthStartDay: 1,
    name: 'Lúcia Souza',
  },
]

export const organizations: Organization[] = [
  { id: 'org-souza-lima', kind: 'family', name: 'Família Souza Lima' },
]

export const members: Member[] = [
  { organizationId: 'org-souza-lima', personId: 'helena', role: 'owner' },
  { organizationId: 'org-souza-lima', personId: 'caio', role: 'member' },
  { organizationId: 'org-souza-lima', personId: 'lucia', role: 'viewer' },
]

export const invites: Invite[] = [
  {
    email: 'teresa@souzalima.example',
    expiresOn: '2026-12-27',
    id: 'invite-teresa',
    invitedById: 'helena',
    organizationId: 'org-souza-lima',
    role: 'viewer',
    sentOn: '2026-12-20',
    status: 'pending',
  },
  {
    email: 'rafael@souzalima.example',
    expiresOn: '2026-11-17',
    id: 'invite-rafael',
    invitedById: 'helena',
    organizationId: 'org-souza-lima',
    role: 'member',
    sentOn: '2026-11-10',
    status: 'pending',
  },
]

export const workspaces: Workspace[] = [
  {
    id: 'ws-casa',
    kind: 'home',
    monthStartDay: 1,
    name: 'Casa',
    organizationId: 'org-souza-lima',
    ownerId: null,
    split: {
      mode: 'income',
      shares: [
        { incomeCents: 600_000, personId: 'helena' },
        { incomeCents: 300_000, personId: 'caio' },
      ],
    },
  },
  {
    id: 'ws-helena',
    kind: 'separate',
    monthStartDay: null,
    name: 'Helena',
    organizationId: 'org-souza-lima',
    ownerId: 'helena',
    split: null,
  },
  {
    id: 'ws-caio',
    kind: 'separate',
    monthStartDay: null,
    name: 'Caio',
    organizationId: 'org-souza-lima',
    ownerId: 'caio',
    split: null,
  },
]
