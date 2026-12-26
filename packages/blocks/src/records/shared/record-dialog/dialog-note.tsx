import { InfoIcon, WarningIcon } from '@phosphor-icons/react'
import { cn } from '@tc96/utils'
import type { ReactNode } from 'react'

/** A sentence in the body of a dialog that follows its values, announced when it changes. */
export function DialogNote({
  children,
  tone = 'neutral',
}: Readonly<{ children: ReactNode; tone?: 'neutral' | 'warning' }>) {
  const Icon = tone === 'warning' ? WarningIcon : InfoIcon
  return (
    <p
      className="flex items-start gap-2 text-sm"
      data-slot="dialog-note"
      data-tone={tone}
      role="status"
    >
      <Icon
        aria-hidden="true"
        className={cn(
          'mt-0.5 size-4 shrink-0',
          tone === 'warning'
            ? 'text-warning-foreground'
            : 'text-muted-foreground',
        )}
      />
      <span>{children}</span>
    </p>
  )
}
