import {
  KanbanCard,
  KanbanCardBody,
  KanbanCardDescription,
  KanbanCardHeader,
  KanbanCardOpenTrigger,
  KanbanCardTitle,
} from '@tc96/patterns/kanban-card/components/kanban-card'
import type { ReactNode } from 'react'

export interface CampaignKanbanCardProps {
  /** A line under the title. */
  readonly caption?: string
  /** The fields the collection draws from `layouts.kanban`. */
  readonly fields: ReactNode
  /** The mark before the title, with the text assistive technology reads. */
  readonly leading: ReactNode
  /** Without it the card does not open. */
  readonly onOpen?: () => void
  readonly openLabel: string
  readonly title: string
}

/** The kanban card of the campaign blocks: the mark, the name and its fields. */
export function CampaignKanbanCard({
  caption,
  fields,
  leading,
  onOpen,
  openLabel,
  title,
}: CampaignKanbanCardProps) {
  return (
    <KanbanCard interactive={Boolean(onOpen)}>
      {onOpen ? (
        <KanbanCardOpenTrigger aria-label={openLabel} onClick={onOpen} />
      ) : null}
      <KanbanCardHeader>
        <span className="flex min-w-0 items-center gap-2">
          {leading}
          <KanbanCardTitle className="min-w-0 truncate">
            {title}
          </KanbanCardTitle>
        </span>
        {caption ? (
          <KanbanCardDescription className="truncate tabular-nums">
            {caption}
          </KanbanCardDescription>
        ) : null}
      </KanbanCardHeader>
      <KanbanCardBody>{fields}</KanbanCardBody>
    </KanbanCard>
  )
}
