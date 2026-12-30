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
import type { CollectionRecordView } from '../../types/parts'
import { withLeading } from './card-heading'
import { captionContentOf } from './collection-caption'

export interface CollectionGalleryCardProps extends Pick<
  CollectionRecordView,
  'marks' | 'onOpen' | 'openLabel' | 'rowMenu' | 'title'
> {
  /** Text under the title; a list of texts is drawn with a dot between them. */
  caption?: ReactNode
  /** Content of the body. */
  children?: ReactNode
  /** The last row of the card. */
  footer?: ReactNode
  /** Content before the title, such as an avatar or an icon. */
  leading?: ReactNode
  /** The picture or the preview at the top of the card. */
  media?: ReactNode
}

/** A record as a gallery card: the preview, the title that opens it with its marks, the caption, the row menu and the last row. Takes the props of a gallery renderer as they come, so it can be `parts.records.gallery` itself. */
export function CollectionGalleryCard({
  caption,
  children,
  footer,
  leading,
  marks,
  media,
  onOpen,
  openLabel,
  rowMenu,
  title,
}: Readonly<CollectionGalleryCardProps>): ReactElement {
  const captionContent = captionContentOf(caption)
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
                data-slot="collection-gallery-card-open-trigger"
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
