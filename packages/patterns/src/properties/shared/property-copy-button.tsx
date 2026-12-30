'use client'

import { CheckIcon, CopyIcon } from '@phosphor-icons/react'
import { copyToClipboard } from '@tc96/core/helpers/clipboard'
import { cn } from '@tc96/utils'
import { useEffect, useState } from 'react'

const copiedFeedbackMs = 2000

const copyIconClassName =
  'col-start-1 row-start-1 size-4 transition-[opacity,scale] duration-normal ease-spring'

/** Copies `text`; a check takes the place of the icon for a moment. */
export function PropertyCopyButton({
  label,
  text,
}: Readonly<{ label: string; text: string }>) {
  const [copiedAt, setCopiedAt] = useState<number | null>(null)
  const copied = copiedAt !== null

  useEffect(() => {
    if (copiedAt === null) return
    const timeout = setTimeout(() => setCopiedAt(null), copiedFeedbackMs)
    return () => clearTimeout(timeout)
  }, [copiedAt])

  return (
    <button
      aria-label={label}
      className="grid h-full shrink-0 cursor-pointer place-items-center px-1.5 opacity-80 transition-[opacity,scale] duration-fast ease-out hover:opacity-100 active:scale-85"
      data-copied={copied || undefined}
      data-slot="text-property-copy"
      onClick={() =>
        void copyToClipboard(text)?.then(
          () => setCopiedAt(Date.now()),
          () => undefined,
        )
      }
      type="button"
    >
      <CopyIcon
        aria-hidden="true"
        className={cn(copyIconClassName, copied && 'scale-50 opacity-0')}
      />
      <CheckIcon
        aria-hidden="true"
        className={cn(copyIconClassName, !copied && 'scale-50 opacity-0')}
      />
    </button>
  )
}
