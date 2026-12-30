'use client'

import { Text } from '@tc96/primitives/text'
import type { ReactElement, ReactNode } from 'react'
import {
  KanbanCard,
  KanbanCardAction,
  KanbanCardBody,
  KanbanCardDescription,
  KanbanCardFooter,
  KanbanCardHeader,
  KanbanCardOpenTrigger,
  KanbanCardTitle,
} from '../../../kanban-card/components/kanban-card'
import type { CollectionRecordView } from '../../types/parts'
import { withLeading } from './card-heading'
import { captionContentOf } from './collection-caption'

export interface CollectionKanbanCardProps extends Pick<
  CollectionRecordView,
  | 'fields'
  | 'marks'
  | 'onOpen'
  | 'openLabel'
  | 'rowMenu'
  | 'selected'
  | 'subRecords'
  | 'title'
> {
  /** Text under the title; a list of texts is drawn with a dot between them. */
  caption?: ReactNode
  /** Content of the body, after the fields. */
  children?: ReactNode
  /** The last row of the card, in place of the sub-records count; `null` leaves the row out. */
  footer?: ReactNode
  /** Content before the title, such as an avatar or an icon. */
  leading?: ReactNode
}

/** A record as a kanban card: the title that opens it with its marks, the caption, the row menu, the fields and the last row. Takes the props of a kanban renderer as they come, so it can be `parts.records.kanban` itself. */
export function CollectionKanbanCard({
  caption,
  children,
  fields,
  footer,
  leading,
  marks,
  onOpen,
  openLabel,
  rowMenu,
  selected,
  subRecords,
  title,
}: Readonly<CollectionKanbanCardProps>): ReactElement {
  const captionContent = captionContentOf(caption)
  const lastRow = footer === undefined ? subRecords : footer
  return (
    <KanbanCard interactive={onOpen !== undefined} selected={selected}>
      {onOpen === undefined ? null : (
        <KanbanCardOpenTrigger aria-label={openLabel} onClick={onOpen} />
      )}
      <KanbanCardHeader>
        {withLeading(
          leading,
          <KanbanCardTitle className="flex min-w-0 items-center gap-1.5">
            <Text
              family="heading"
              foreground="inherit"
              size="sm"
              truncate
              weight="medium"
            >
              {title}
            </Text>
            {marks}
          </KanbanCardTitle>,
        )}
        {captionContent === null ? null : (
          <KanbanCardDescription className="truncate tabular-nums">
            {captionContent}
          </KanbanCardDescription>
        )}
        {rowMenu ? <KanbanCardAction>{rowMenu}</KanbanCardAction> : null}
      </KanbanCardHeader>
      {fields || children ? (
        <KanbanCardBody>
          {fields}
          {children}
        </KanbanCardBody>
      ) : null}
      {lastRow ? <KanbanCardFooter>{lastRow}</KanbanCardFooter> : null}
    </KanbanCard>
  )
}
