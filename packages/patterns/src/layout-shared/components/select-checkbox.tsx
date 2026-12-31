'use client'

import { Checkbox } from '@tc96/primitives/checkbox'
import type { ComponentProps, ReactElement } from 'react'
import { usePatternTexts } from '../../locale/use-pattern-texts'
import { defaultCollectionLayoutTexts } from '../lib/texts'
import { CollectionHeaderSelect } from './collection-header-select'

/** The select-all checkbox of a header, named by the provider when it has no `aria-label`. */
export function SelectAllCheckbox({
  'aria-label': ariaLabel,
  header = false,
  ...props
}: ComponentProps<typeof Checkbox> & {
  /** Draws the hit area of a table header. */
  header?: boolean
}): ReactElement {
  const texts = usePatternTexts('layouts', defaultCollectionLayoutTexts)
  const name = ariaLabel ?? texts.selectAll
  return header ? (
    <CollectionHeaderSelect {...props} aria-label={name} />
  ) : (
    <Checkbox {...props} aria-label={name} />
  )
}

/** The checkbox of a row, named by the provider when it has no `aria-label`. */
export function SelectRecordCheckbox({
  'aria-label': ariaLabel,
  ...props
}: ComponentProps<typeof Checkbox>): ReactElement {
  const texts = usePatternTexts('layouts', defaultCollectionLayoutTexts)
  return <Checkbox {...props} aria-label={ariaLabel ?? texts.selectRecord} />
}
