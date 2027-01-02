import { RecordGroup } from '@tc96/patterns/records/record-group/composition/record-group/record-group'
import { Button } from '@tc96/primitives/button'
import { ScrollArea } from '@tc96/primitives/scroll-area'
import { type ReactElement, type ReactNode, useState } from 'react'

const collapsedCount = 5

export interface ChatRecentListProps<T extends { id: string }> {
  /** Commands at the end of the title, such as a filter. */
  actions?: ReactNode
  /** Text in place of the rows when there is none. */
  emptyLabel?: string | undefined
  /** The records, most recent first. */
  items: readonly T[]
  /** Texts of the button under the list. */
  labels: { showLess: string; showMore: string }
  /** Draws the row of a record. */
  renderItem: (item: T) => ReactNode
  /** Heading of the list. */
  title: string
}

/** A list under the composer: the first five records show, and the button under them opens the others in a scroll area. */
export function ChatRecentList<T extends { id: string }>({
  actions,
  emptyLabel,
  items,
  labels,
  renderItem,
  title,
}: Readonly<ChatRecentListProps<T>>): ReactElement {
  const [expanded, setExpanded] = useState(false)
  const shown = expanded ? items : items.slice(0, collapsedCount)

  return (
    <RecordGroup
      actions={actions}
      collapsible={false}
      empty={items.length === 0}
      emptyLabel={emptyLabel}
      footer={
        items.length > collapsedCount ? (
          <Button
            onClick={() => setExpanded(!expanded)}
            size="sm"
            variant="secondary"
          >
            {expanded ? labels.showLess : labels.showMore}
          </Button>
        ) : undefined
      }
      title={title}
    >
      {items.length > 0 ? (
        <ScrollArea
          className="-mx-2 h-auto w-auto"
          contentProps={{ className: 'px-2' }}
          scrollFade
          viewportProps={{ 'aria-label': title, className: 'max-h-80' }}
        >
          <ul className="flex flex-col gap-1">
            {shown.map((item) => (
              <li key={item.id}>{renderItem(item)}</li>
            ))}
          </ul>
        </ScrollArea>
      ) : null}
    </RecordGroup>
  )
}
