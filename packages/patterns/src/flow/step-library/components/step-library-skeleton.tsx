'use client'

import { Skeleton } from '@tc96/primitives/skeleton'
import type { ReactElement } from 'react'
import type { FlowStepLibraryLayout } from '../core'
import {
  flowStepGroupClassName,
  flowStepLibraryGroupsClassName,
  flowStepLibraryItemsVariants,
} from '../lib/variants'

const groups = [0, 1]
const items = [0, 1, 2]
const itemClassNames = {
  collapsed: 'size-12',
  grid: 'h-20 w-full rounded-xl',
  list: 'h-14 w-full rounded-xl',
} as const

export function FlowStepLibrarySkeleton({
  layout,
}: Readonly<{ layout: FlowStepLibraryLayout | 'collapsed' }>): ReactElement {
  return (
    <div
      className={flowStepLibraryGroupsClassName}
      data-slot="flow-step-library-skeleton"
    >
      {groups.map((group) => (
        <div className={flowStepGroupClassName} key={group}>
          <Skeleton className="mb-2 h-3 w-24" />
          <div className={flowStepLibraryItemsVariants({ layout })}>
            {items.map((item) => (
              <Skeleton className={itemClassNames[layout]} key={item} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
