'use client'

import { EyeIcon } from '@phosphor-icons/react'
import { MenuItem } from '@tc96/primitives/menu'
import type { ReactElement } from 'react'
import { usePatternTexts } from '../../../locale/use-pattern-texts'
import { defaultCollectionToolbarTexts } from '../../lib/texts'

export interface ViewSettingsShowAllFieldsProps {
  /** Number of hidden fields. */
  hiddenCount: number
  /** Text of the item. */
  label?: string
  /** Called when the item is pressed. */
  onShowAll: () => void
}

/** Item that makes every hidden field visible again. */
export function ViewSettingsShowAllFields({
  hiddenCount,
  label: labelProp,
  onShowAll,
}: Readonly<ViewSettingsShowAllFieldsProps>): ReactElement {
  const texts = usePatternTexts(
    'collectionToolbar',
    defaultCollectionToolbarTexts,
  )
  const label = labelProp ?? texts.showAllFields
  return (
    <MenuItem
      closeOnClick={false}
      disabled={hiddenCount <= 0}
      onClick={onShowAll}
    >
      <EyeIcon aria-hidden="true" />
      {label}
    </MenuItem>
  )
}
