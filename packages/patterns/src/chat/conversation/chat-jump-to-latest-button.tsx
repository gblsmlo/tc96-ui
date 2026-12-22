'use client'

import { ArrowDownIcon } from '@phosphor-icons/react'
import { Button, type ButtonProps } from '@tc96/primitives/button'
import { cn } from '@tc96/utils'
import type { ReactElement, ReactNode } from 'react'

export type ChatJumpToLatestButtonProps = Omit<
  ButtonProps,
  'children' | 'size' | 'variant'
> & {
  /** The button label, shown after the arrow icon. */
  children: ReactNode
}

/** A small outline button with a down arrow, for returning to the newest message. `size` and `variant` are fixed. */
export function ChatJumpToLatestButton({
  className,
  children,
  ...props
}: ChatJumpToLatestButtonProps): ReactElement {
  return (
    <div
      data-slot="chat-jump-to-latest"
      className="rounded-lg bg-popover/90 backdrop-blur-xs"
    >
      <Button
        variant="outline"
        size="sm"
        className={cn('pointer-events-auto', className)}
        {...props}
      >
        <ArrowDownIcon aria-hidden="true" />
        {children}
      </Button>
    </div>
  )
}
