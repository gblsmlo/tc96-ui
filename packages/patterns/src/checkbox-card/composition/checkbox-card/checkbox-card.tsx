'use client'

import { useRender } from '@base-ui/react/use-render'
import { Checkbox } from '@tc96/primitives/checkbox'
import { Text } from '@tc96/primitives/text'
import { cn } from '@tc96/utils'
import { type ReactElement, useId } from 'react'
import type { CheckboxCardProps } from '../../core'
import {
  checkboxCardClassName,
  checkboxCardContentClassName,
} from '../../lib/variants'

/**
 * A bordered `label` that holds a `Checkbox`, a title and an optional
 * description. The whole card toggles the checkbox, and a checked card takes
 * an accent background.
 */
export function CheckboxCard({
  className,
  description,
  title,
  ...checkboxProps
}: Readonly<CheckboxCardProps>): ReactElement {
  const id = useId()
  const titleId = `${id}-title`
  const descriptionId = `${id}-description`

  return useRender({
    defaultTagName: 'label',
    props: {
      children: (
        <>
          <Checkbox
            aria-describedby={description ? descriptionId : undefined}
            aria-labelledby={titleId}
            {...checkboxProps}
          />
          <span
            className={checkboxCardContentClassName}
            data-slot="checkbox-card-content"
          >
            <Text
              data-slot="checkbox-card-title"
              id={titleId}
              size="sm"
              weight="medium"
            >
              {title}
            </Text>
            {description ? (
              <Text
                data-slot="checkbox-card-description"
                foreground="muted"
                id={descriptionId}
                size="xs"
              >
                {description}
              </Text>
            ) : null}
          </span>
        </>
      ),
      className: cn(checkboxCardClassName, className),
      'data-slot': 'checkbox-card',
    },
  })
}
