'use client'

import { Button } from '@tc96/primitives/button'
import type { ReactElement } from 'react'
import type { RecordGroupActionProps } from '../../core'

/** A command of a `RecordGroup`, for its `actions` slot or the end of a row: an icon button named by `label`, or a text button without `icon`. It takes the props of a `Button`, so it can be the trigger of a menu or a dialog. */
export function RecordGroupAction({
  icon: Icon,
  label,
  ...props
}: Readonly<RecordGroupActionProps>): ReactElement {
  return (
    <Button
      {...props}
      aria-label={Icon ? label : undefined}
      size={Icon ? 'icon-sm' : 'sm'}
      variant="ghost"
    >
      {Icon ? <Icon aria-hidden="true" /> : label}
    </Button>
  )
}
