import { PlusIcon } from '@phosphor-icons/react'
import type { ReactElement } from 'react'
import { flowInsertPointVariants } from '../lib/variants'

export function FlowInsertPoint({
  active,
  beside,
}: Readonly<{ active: boolean; beside: boolean }>): ReactElement {
  return (
    <span
      aria-hidden="true"
      className={flowInsertPointVariants({ active, beside })}
      data-active={active || undefined}
      data-slot="flow-insert-point"
    >
      {active ? <PlusIcon className="size-5" /> : null}
    </span>
  )
}
