'use client'

import { useRender } from '@base-ui/react/use-render'
import { IconFrame } from '@tc96/primitives/icon-frame'
import { Text } from '@tc96/primitives/text'
import { cn } from '@tc96/utils'
import type { ReactElement } from 'react'
import type { ListProps } from '../../core'
import {
  listActionsClassName,
  listContentClassName,
  listDescriptionClassName,
  listLeadingClassName,
  listRootVariants,
} from '../../lib/variants'

/**
 * One icon row: an optional `leading` slot, an icon frame or `media`, a
 * title with an optional description, and an optional `actions` slot.
 * `render` turns the row into a static `div`, a link or button row, or a
 * `label` for a choice.
 */
export function List({
  actions,
  className,
  description,
  icon,
  iconColor,
  leading,
  media,
  render,
  title,
  variant = 'outline',
}: Readonly<ListProps>): ReactElement {
  return useRender({
    defaultTagName: 'div',
    props: {
      children: (
        <>
          {leading ? (
            <span className={listLeadingClassName} data-slot="list-leading">
              {leading}
            </span>
          ) : null}
          {media ??
            (icon ? (
              <IconFrame color={iconColor} shape="rounded" size="sm">
                {icon}
              </IconFrame>
            ) : null)}
          <span className={listContentClassName} data-slot="list-content">
            <Text data-slot="list-title" size="sm" truncate weight="medium">
              {title}
            </Text>
            {description ? (
              <Text
                className={listDescriptionClassName}
                data-slot="list-description"
                foreground="muted"
                size="sm"
              >
                {description}
              </Text>
            ) : null}
          </span>
          {actions ? (
            <span className={listActionsClassName} data-slot="list-actions">
              {actions}
            </span>
          ) : null}
        </>
      ),
      className: cn(listRootVariants({ variant }), className),
      'data-slot': 'list',
      'data-variant': variant,
    },
    render,
  })
}
