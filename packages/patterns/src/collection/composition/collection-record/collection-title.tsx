import { Text } from '@tc96/primitives/text'
import type { ReactElement, ReactNode } from 'react'
import { captionContentOf } from './collection-caption'

export interface CollectionTitleProps {
  /** Text under the title; a list of texts is drawn with a dot between them. */
  caption?: ReactNode
  /** The `marks` the cell receives, after the title. */
  marks?: ReactNode
  /** The title of the record. */
  title: ReactNode
}

/** The title cell of a record: its title, the marks after it and a caption under it, each on one line. */
export function CollectionTitle({
  caption,
  marks,
  title,
}: Readonly<CollectionTitleProps>): ReactElement {
  const captionContent = captionContentOf(caption)
  return (
    <span className="grid min-w-0 gap-0.5" data-slot="collection-title">
      <span className="flex min-w-0 items-center gap-1.5">
        <Text foreground="inherit" size="sm" truncate weight="medium">
          {title}
        </Text>
        {marks}
      </span>
      {captionContent === null ? null : (
        <Text className="tabular-nums" foreground="muted" size="sm" truncate>
          {captionContent}
        </Text>
      )}
    </span>
  )
}
