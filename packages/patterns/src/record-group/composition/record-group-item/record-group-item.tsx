'use client'

import { useRender } from '@base-ui/react/use-render'
import { cn } from '@tc96/utils'
import { type ReactElement, useId } from 'react'
import type { RecordGroupItemProps } from '../../core'
import { isShown } from '../../lib/is-shown'
import {
  recordGroupContentToneClassName,
  recordGroupItemOffsetClassName,
  recordGroupRowHeightClassName,
  recordGroupRowPaddingClassName,
} from '../../lib/variants'

const titleClassName = cn(
  'min-w-0 flex-1 truncate',
  recordGroupContentToneClassName,
)

function ItemControl({
  active,
  href,
  metaId,
  onClick,
  render,
  title,
}: Readonly<
  Pick<
    RecordGroupItemProps,
    'active' | 'href' | 'onClick' | 'render' | 'title'
  > & {
    metaId?: string
  }
>) {
  const isButton = href === undefined && render === undefined

  return useRender({
    defaultTagName: isButton ? 'button' : 'a',
    props: {
      'aria-current': active ? 'page' : undefined,
      'aria-describedby': metaId,
      children: title,
      className: cn(
        titleClassName,
        "text-start outline-none after:absolute after:inset-0 after:rounded-md after:content-[''] focus-visible:after:ring-2 focus-visible:after:ring-ring",
      ),
      'data-slot': 'record-group-item-title',
      onClick,
      ...(isButton ? { type: 'button' } : {}),
      ...(render ? {} : { href }),
    },
    render,
  })
}

/** A list row: an icon, a title, a text and controls at the end. With `href`, `onClick` or `render` the title is a link or a button that covers the row, and the controls of `trailing` stay usable above it. */
export function RecordGroupItem({
  active = false,
  className,
  href,
  leading,
  meta,
  onClick,
  render,
  title,
  trailing,
  trailingOnHover = false,
}: Readonly<RecordGroupItemProps>): ReactElement {
  const metaId = `record-group-item-meta-${useId()}`
  const hasMeta = isShown(meta)
  const hasTrailing = isShown(trailing)
  const opens =
    href !== undefined || onClick !== undefined || render !== undefined

  return (
    <div
      className={cn(
        'group/record-group-item relative flex min-w-0 items-center gap-2 text-sm',
        recordGroupRowHeightClassName,
        opens
          ? cn(
              'rounded-md transition-colors hover:bg-accent',
              recordGroupItemOffsetClassName,
              active && 'bg-accent',
            )
          : recordGroupRowPaddingClassName,
        className,
      )}
      data-slot="record-group-item"
    >
      {isShown(leading) ? (
        <span className="flex shrink-0 items-center text-muted-foreground [&>svg]:size-4">
          {leading}
        </span>
      ) : null}
      {opens ? (
        <ItemControl
          active={active}
          href={href}
          metaId={hasMeta ? metaId : undefined}
          onClick={onClick}
          render={render}
          title={title}
        />
      ) : (
        <span className={titleClassName} data-slot="record-group-item-title">
          {title}
        </span>
      )}
      {hasMeta || hasTrailing ? (
        <div className="flex min-w-0 max-w-1/2 shrink-0 items-center justify-end gap-1">
          {hasMeta ? (
            <span
              className="min-w-0 truncate text-muted-foreground"
              data-slot="record-group-item-meta"
              id={metaId}
            >
              {meta}
            </span>
          ) : null}
          {hasTrailing ? (
            <div
              className={cn(
                'relative flex min-w-0 items-center justify-end gap-1',
                trailingOnHover &&
                  'pointer-fine:opacity-0 group-focus-within/record-group-item:opacity-100 group-hover/record-group-item:opacity-100 has-data-popup-open:opacity-100',
              )}
              data-slot="record-group-item-trailing"
            >
              {trailing}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
