import { BuildingIcon } from '@phosphor-icons/react'
import {
  type ActivityEntry,
  type Deal,
  IconFrame,
  type MarketShareSegment,
  type PipelineStage,
} from '@tc96/ui/patterns'

export type PipelinePeriod = 'month' | 'quarter'

export const pipelinePeriods = [
  { label: 'Month', value: 'month' },
  { label: 'Quarter', value: 'quarter' },
] as const

export const pipelineStages: Record<PipelinePeriod, PipelineStage[]> = {
  month: [
    { count: 18, id: 'lead', label: 'Lead', value: 96000 },
    { count: 11, id: 'qualified', label: 'Qualified', value: 74500 },
    { count: 6, id: 'proposal', label: 'Proposal', value: 52000 },
    { count: 3, id: 'negotiation', label: 'Negotiation', value: 31000 },
    { count: 2, id: 'won', label: 'Won', value: 18400 },
  ],
  quarter: [
    { count: 54, id: 'lead', label: 'Lead', value: 288000 },
    { count: 32, id: 'qualified', label: 'Qualified', value: 214000 },
    { count: 17, id: 'proposal', label: 'Proposal', value: 149000 },
    { count: 9, id: 'negotiation', label: 'Negotiation', value: 92000 },
    { count: 7, id: 'won', label: 'Won', value: 61200 },
  ],
}

export const people = {
  ana: { id: 'ana', label: 'Ana Martins' },
  gabriel: { id: 'gabriel', label: 'Gabriel Melo' },
  marina: { id: 'marina', label: 'Marina Souza' },
}

const companyIcon = (
  <IconFrame>
    <BuildingIcon aria-hidden="true" />
  </IconFrame>
)

export const deals: Deal[] = [
  {
    closeLabel: 'Closes Jun 30',
    company: 'Acme Corp',
    icon: companyIcon,
    id: 'acme',
    name: 'Website redesign',
    owner: people.ana,
    stage: { label: 'Negotiation', tone: 'warning' },
    value: 48000,
  },
  {
    closeLabel: 'Closes Jul 12',
    company: 'Globex',
    icon: companyIcon,
    id: 'globex',
    name: 'Annual license',
    owner: people.gabriel,
    stage: { label: 'Proposal', tone: 'info' },
    value: 32500,
  },
  {
    closeLabel: 'Closed Jun 2',
    company: 'Initech',
    icon: companyIcon,
    id: 'initech',
    name: 'Onboarding package',
    owner: people.marina,
    stage: { label: 'Won', tone: 'success' },
    value: 12500.5,
  },
]

export const bareDeals: Deal[] = [
  { id: 'support', name: 'Support plan', value: 4800 },
  { id: 'training', name: 'Team training', value: 2250 },
]

export const activityClock = {
  locale: 'en',
  now: new Date('2026-06-12T15:00:00.000Z'),
  timeZone: 'UTC',
}

const person = (id: keyof typeof people) => ({
  id,
  kind: 'person' as const,
  label: people[id].label,
})

export const activities: ActivityEntry[] = [
  {
    actor: person('ana'),
    at: '2026-06-12T13:00:00.000Z',
    id: 'call',
    kind: 'action',
    object: 'Acme Corp',
    verb: 'called',
  },
  {
    actor: person('gabriel'),
    at: '2026-06-12T10:00:00.000Z',
    id: 'mail',
    kind: 'action',
    object: 'Globex',
    subject: 'a proposal',
    preposition: 'to',
    verb: 'sent',
  },
  {
    actor: person('marina'),
    at: '2026-06-11T14:00:00.000Z',
    id: 'meeting',
    kind: 'action',
    object: 'Initech',
    subject: 'a demo',
    preposition: 'with',
    verb: 'booked',
  },
  {
    actor: person('ana'),
    at: '2026-06-10T09:30:00.000Z',
    id: 'note',
    kind: 'action',
    object: 'at risk',
    subject: 'Umbrella',
    preposition: 'as',
    verb: 'flagged',
  },
]

export const contactActivities: ActivityEntry[] = [
  {
    actor: person('gabriel'),
    at: '2026-06-12T13:00:00.000Z',
    id: 'call',
    kind: 'action',
    object: 'Ana',
    verb: 'called',
  },
  {
    actor: person('marina'),
    at: '2026-06-11T16:00:00.000Z',
    id: 'mail',
    kind: 'action',
    object: 'the renewal proposal',
    verb: 'sent',
  },
  {
    actor: person('gabriel'),
    at: '2026-06-09T12:00:00.000Z',
    id: 'meeting',
    kind: 'action',
    object: 'a review',
    verb: 'scheduled',
  },
]

export const leadSources: MarketShareSegment[] = [
  { change: 0.082, id: 'organic', label: 'Organic', value: 42 },
  { change: 0.031, id: 'referral', label: 'Referral', value: 28 },
  { change: -0.012, id: 'paid', label: 'Paid', value: 18 },
  {
    change: 0.004,
    color: 'var(--muted-foreground)',
    id: 'other',
    label: 'Other',
    value: 12,
  },
]
