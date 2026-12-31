import type { SupportTicket } from '@tc96/blocks/data/support/support-1'
import type { SupportRule } from '@tc96/blocks/data/support/support-2'
import { tasksPriorities } from '@tc96/blocks/data/tasks/tasks-2'
import {
  type CollectionResource,
  rankOf,
} from '../../shared/collection-resource.ts'
import { rules, tickets } from './support.ts'
import { support1Definition } from '@tc96/blocks/data/support/support-1'
import { withTexts } from '@tc96/core/texts'
import {
  support1Texts,
  support2Texts,
} from '@tc96/locales/pt-BR/blocks/data/support'
import { support2Definition } from '@tc96/blocks/data/support/support-2'

export const ticketsResource: CollectionResource<SupportTicket> = {
  definition: withTexts(support1Definition, support1Texts),
  fields: {
    assignOwner: 'ownerId',
    priority: rankOf('priority', tasksPriorities),
    requester: ({ requester }) => requester.name,
    sla: ({ sla }) => sla.dueInMinutes,
    ticket: 'code',
  },
  path: '/api/support/tickets',
  records: tickets,
  searchText: ({ code, requester, title }) =>
    [code, title, requester.name, requester.company].join(' '),
}

export const rulesResource: CollectionResource<SupportRule> = {
  definition: withTexts(support2Definition, support2Texts),
  path: '/api/support/rules',
  records: rules,
  reduce: (records, { id, overId, type }) => {
    if (type !== 'reorder') return undefined
    const from = records.findIndex((rule) => rule.id === id)
    const to = records.findIndex((rule) => rule.id === overId)
    const moved = records[from]
    if (!moved || to === -1) return records
    const next = records.filter((rule) => rule !== moved)
    next.splice(to, 0, moved)
    return next
  },
}
