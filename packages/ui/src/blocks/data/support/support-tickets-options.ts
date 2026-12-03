import {
  CreditCardIcon,
  DatabaseIcon,
  PuzzlePieceIcon,
  ShieldCheckIcon,
} from '@phosphor-icons/react'
import { defineStatusAppearance } from '@tc96/ui/lib/vocabulary'
import type { DataOptionAppearance } from '../shared/properties/types'
import type { SupportQueue, SupportStatus } from './types'

export const supportTicketsQueues: readonly SupportQueue[] = [
  'platform',
  'billing',
  'authentication',
  'integrations',
]

export const supportTicketsStatuses: readonly SupportStatus[] = [
  'open',
  'pending',
  'resolved',
]

export const supportTicketsQueueAppearance = {
  authentication: { icon: ShieldCheckIcon, tone: 'info' },
  billing: { icon: CreditCardIcon, tone: 'warning' },
  integrations: { icon: PuzzlePieceIcon, tone: 'success' },
  platform: { icon: DatabaseIcon, tone: 'neutral' },
} as const satisfies Record<SupportQueue, DataOptionAppearance>

export const supportTicketsStatusAppearance =
  defineStatusAppearance<SupportStatus>({
    open: 'todo',
    pending: 'in-review',
    resolved: 'done',
  })
