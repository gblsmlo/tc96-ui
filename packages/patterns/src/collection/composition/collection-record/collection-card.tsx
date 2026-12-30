'use client'

import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPanel,
  CardTitle,
} from '@tc96/primitives/card'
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
import { captionContentOf } from './collection-caption'

export interface CollectionCardProps extends Pick<
  CollectionRecordView,
  | 'fields'
  | 'layout'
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
  /** The last row of the card. On a kanban card it takes the place of the sub-records count; `null` leaves the row out. */
  footer?: ReactNode
  /** Content before the title, such as an avatar or an icon. */
  leading?: ReactNode
  /** Gallery only: the picture or the preview at the top of the card. */
  media?: ReactNode
}

type AnatomyProps = Readonly<
  Omit<CollectionCardProps, 'caption' | 'layout'> & {
    captionContent: ReactNode
  }
>

function withLeading(leading: ReactNode, heading: ReactElement) {
  return leading ? (
    <span className="flex min-w-0 items-center gap-2">
      {leading}
      {heading}
    </span>
  ) : (
    heading
  )
}

function BoardCard({
  captionContent,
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
}: AnatomyProps): ReactElement {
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

function GalleryCard({
  captionContent,
  children,
  footer,
  leading,
  marks,
  media,
  onOpen,
  openLabel,
  rowMenu,
  title,
}: AnatomyProps): ReactElement {
  return (
    <Card
      className="h-full overflow-hidden"
      density="compact"
      render={<article aria-label={title} />}
    >
      {media}
      <CardHeader className="gap-1">
        {withLeading(
          leading,
          <CardTitle
            className="flex min-w-0 items-center gap-1.5 text-sm leading-5"
            render={(heading) => <h3 {...heading} />}
          >
            {onOpen === undefined ? (
              <Text
                family="heading"
                foreground="inherit"
                size="sm"
                truncate
                weight="semibold"
              >
                {title}
              </Text>
            ) : (
              <button
                aria-label={openLabel}
                className="min-w-0 truncate text-start outline-none after:absolute after:inset-0 after:rounded-[calc(var(--card-radius,var(--radius-lg))-1px)] focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-inset"
                data-slot="collection-card-open-trigger"
                onClick={onOpen}
                type="button"
              >
                {title}
              </button>
            )}
            {marks}
          </CardTitle>,
        )}
        {captionContent === null ? null : (
          <CardDescription className="min-w-0 truncate tabular-nums">
            {captionContent}
          </CardDescription>
        )}
        {rowMenu ? (
          <CardAction className="relative z-10">{rowMenu}</CardAction>
        ) : null}
      </CardHeader>
      {children ? <CardPanel>{children}</CardPanel> : null}
      {footer ? (
        <CardFooter className="mt-auto justify-between gap-3 pt-0">
          {footer}
        </CardFooter>
      ) : null}
    </Card>
  )
}

/** A record as a card of the kanban or of the gallery, by its `layout`: the title that opens it with its marks, the caption, the row menu, the fields and the last row. Takes the props of a kanban or gallery renderer as they come, so it can be `parts.records.kanban` and `parts.records.gallery` itself. */
export function CollectionCard({
  caption,
  layout,
  ...card
}: Readonly<CollectionCardProps>): ReactElement {
  const Anatomy = layout === 'gallery' ? GalleryCard : BoardCard
  return <Anatomy {...card} captionContent={captionContentOf(caption)} />
}
