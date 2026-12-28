import { cn } from '@tc96/utils'
import type * as React from 'react'
import { View, type ViewProps } from 'react-native'

interface IconTileProps extends ViewProps {
  className?: string
}

/** The decorative frame around an icon: the text beside it names the thing. */
export function IconTile({
  className,
  ...props
}: IconTileProps): React.ReactElement {
  return (
    <View
      aria-hidden
      className={cn(
        'size-8 shrink-0 items-center justify-center rounded-lg bg-muted',
        className,
      )}
      {...props}
    />
  )
}
