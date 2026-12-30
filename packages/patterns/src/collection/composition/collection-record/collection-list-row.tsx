'use client'

import type { ReactElement, ReactNode } from 'react'
import {
  ListRow,
  ListRowBody,
  ListRowDescription,
  ListRowExpandToggle,
  ListRowHeader,
  ListRowLeading,
  ListRowOpenTrigger,
  ListRowSelect,
  ListRowTitle,
  ListRowTrailing,
} from '../../../list-view/components/list-row'
import type { CollectionRecordView } from '../../types/parts'
import { captionContentOf } from './collection-caption'

export interface CollectionListRowProps extends Pick<
  CollectionRecordView,
  | 'fields'
  | 'marks'
  | 'onOpen'
  | 'onSelectedChange'
  | 'openLabel'
  | 'selectable'
  | 'selected'
  | 'selectLabel'
  | 'title'
> {
  /** Text under the title; a list of texts is drawn with a dot between them. */
  caption?: ReactNode
  /** Content before the title, such as an icon or the complete toggle. */
  leading?: ReactNode
}

/** A record as a list row: the select box, the toggle of its sub-records, the title that opens it with its marks, the caption under it and the fields at the end. Takes the props of a list renderer as they come, so it can be `parts.records.list` itself. */
export function CollectionListRow({
  caption,
  fields,
  leading,
  marks,
  onOpen,
  onSelectedChange,
  openLabel,
  selectable,
  selected,
  selectLabel,
  title,
}: Readonly<CollectionListRowProps>): ReactElement {
  const captionContent = captionContentOf(caption)
  return (
    <ListRow interactive={onOpen !== undefined} selected={selected}>
      {onSelectedChange === undefined ? null : (
        <ListRowLeading>
          <ListRowSelect
            aria-label={selectLabel}
            checked={selected}
            disabled={!selectable}
            onCheckedChange={(checked) => onSelectedChange(checked === true)}
          />
        </ListRowLeading>
      )}
      <ListRowExpandToggle />
      <ListRowBody>
        <ListRowHeader>
          {leading ? <ListRowLeading>{leading}</ListRowLeading> : null}
          <ListRowTitle>
            {onOpen === undefined ? (
              title
            ) : (
              <ListRowOpenTrigger aria-label={openLabel} onClick={onOpen}>
                {title}
              </ListRowOpenTrigger>
            )}
          </ListRowTitle>
          {marks}
        </ListRowHeader>
        {captionContent === null ? null : (
          <ListRowDescription>{captionContent}</ListRowDescription>
        )}
      </ListRowBody>
      {fields ? <ListRowTrailing>{fields}</ListRowTrailing> : null}
    </ListRow>
  )
}
