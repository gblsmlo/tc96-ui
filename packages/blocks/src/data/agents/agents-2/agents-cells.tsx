import { formatDate, parseIsoDate } from '@tc96/core/helpers/date'
import type { CollectionCellProps } from '@tc96/patterns/collection/parts'
import { AgentAvatar, AgentStatusValue } from '../shared/agents-cells'
import type { agents2Definition } from './agents-2-definition'

/** The props every cell of `agents2Parts` receives. */
export type MyAgentCellProps = CollectionCellProps<typeof agents2Definition>

/** The avatar and the name, with the marks of the record. */
export function MyAgentNameCell({ marks, record }: MyAgentCellProps) {
  return (
    <span className="flex min-w-0 items-center gap-3">
      <AgentAvatar agent={record} />
      <span className="truncate font-medium">{record.name}</span>
      {marks}
    </span>
  )
}

/** The status of the agent, read-only. */
export function MyAgentStatusCell({
  labels,
  record,
}: Pick<MyAgentCellProps, 'labels' | 'record'>) {
  return (
    <AgentStatusValue
      ariaLabel={labels.columns.status}
      labels={labels.options.status}
      status={record.status}
    />
  )
}

/** The model the agent calls. */
export function MyAgentModelCell({ record }: Pick<MyAgentCellProps, 'record'>) {
  return <span className="truncate">{record.model}</span>
}

/** The day of the last conversation, or that there was none. */
export function MyAgentLastConversationCell({
  locale,
  record,
  texts,
  timeZone,
}: Pick<MyAgentCellProps, 'locale' | 'record' | 'texts' | 'timeZone'>) {
  const date = parseIsoDate(record.lastConversationAt)
  return (
    <span className="truncate">
      {date
        ? texts.lastConversation.replace(
            '{date}',
            formatDate(date, 'date', { locale, timeZone }),
          )
        : texts.noConversation}
    </span>
  )
}
