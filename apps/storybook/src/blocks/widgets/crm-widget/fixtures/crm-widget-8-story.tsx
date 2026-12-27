import {
  CrmWidget8,
  type CrmWidget8Props,
} from '@tc96/blocks/widgets/crm-widget/crm-widget-8'
import { useState } from 'react'

export function StatefulCrmWidget8(args: Readonly<CrmWidget8Props>) {
  const [kindFilter, setKindFilter] = useState(args.kindFilter ?? [])

  return (
    <CrmWidget8
      {...args}
      kindFilter={kindFilter}
      onKindFilterChange={(kinds) => {
        setKindFilter(kinds)
        args.onKindFilterChange?.(kinds)
      }}
    />
  )
}
