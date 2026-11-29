import {
  CreditCardIcon,
  DatabaseIcon,
  PuzzlePieceIcon,
  ShieldCheckIcon,
} from '@phosphor-icons/react'
import { defineStatusAppearance } from '@tc96/ui/lib/vocabulary'
import type { DataOptionAppearance } from '../../shared/properties/types'
import type { Support2Queue, Support2Status } from './types'

export const support2Queues: readonly Support2Queue[] = [
  'platform',
  'billing',
  'authentication',
  'integrations',
]

export const support2Statuses: readonly Support2Status[] = [
  'open',
  'pending',
  'resolved',
]

export const support2QueueAppearance = {
  authentication: { icon: ShieldCheckIcon, tone: 'info' },
  billing: { icon: CreditCardIcon, tone: 'warning' },
  integrations: { icon: PuzzlePieceIcon, tone: 'success' },
  platform: { icon: DatabaseIcon, tone: 'neutral' },
} as const satisfies Record<Support2Queue, DataOptionAppearance>

export const support2StatusAppearance = defineStatusAppearance<Support2Status>({
  open: 'todo',
  pending: 'in-review',
  resolved: 'done',
})
