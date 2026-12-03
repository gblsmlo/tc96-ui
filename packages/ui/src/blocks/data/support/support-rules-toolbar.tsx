import { ArrowCounterClockwiseIcon } from '@phosphor-icons/react'
import {
  CollectionToolbarDescription,
  CollectionToolbarHeading,
  CollectionToolbarTitle,
} from '@tc96/ui/patterns/toolbar/components/collection-toolbar-heading'
import { TableToolbar, TableToolbarButton } from '../shared/table/table-toolbar'
import type { SupportRulesLabels } from './types'

export interface SupportRulesToolbarProps {
  /** Description shown under the title in the toolbar heading. */
  description: string
  /** Resolved texts of the block, with every key present. */
  labels: SupportRulesLabels
  /** Renders Restaurar ordem; called when it is pressed. */
  onResetOrder?: () => void
  /**
   * Whether the order differs from the saved one; Restaurar ordem shows only
   * then.
   */
  orderChanged: boolean
}

/**
 * Toolbar of `SupportRules`: the heading on the left and the controls (search, view
 * settings menu and the action buttons) on the right. The block builds it from
 * its own props, so it is not meant to be mounted alone.
 */
export function SupportRulesToolbar({
  description,
  labels,
  onResetOrder,
  orderChanged,
}: Readonly<SupportRulesToolbarProps>) {
  return (
    <TableToolbar
      aria-label={labels.toolbar}
      left={
        <CollectionToolbarHeading>
          <CollectionToolbarTitle>{labels.title}</CollectionToolbarTitle>
          <CollectionToolbarDescription>
            {description}
          </CollectionToolbarDescription>
        </CollectionToolbarHeading>
      }
      right={
        onResetOrder ? (
          <TableToolbarButton disabled={!orderChanged} onClick={onResetOrder}>
            <ArrowCounterClockwiseIcon aria-hidden="true" />
            {labels.resetOrder}
          </TableToolbarButton>
        ) : undefined
      }
    />
  )
}
