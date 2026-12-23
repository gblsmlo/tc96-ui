'use client'

import { MenuItem, MenuSeparator } from '@tc96/primitives/menu'
import type { ReactElement } from 'react'
import type { FlowPageLabels } from '../../shared/types'
import { flow2Labels } from './flow-2-labels'

export interface Flow2MenuProps {
  /** Page labels; defaults to the agent labels. */
  labels?: FlowPageLabels
  /** Adds Clear results when set. */
  onClearResults?: () => void
  /** Adds Copy as JSON when set. */
  onCopyJson?: () => void
  /** Adds Restore example when set. */
  onRestoreExample?: () => void
}

/** Items of the Actions menu of `Flow2`: Clear results, Restore example and Copy as JSON, each rendered only when its callback is passed. */
export function Flow2Menu({
  labels = flow2Labels,
  onClearResults,
  onCopyJson,
  onRestoreExample,
}: Readonly<Flow2MenuProps>): ReactElement {
  return (
    <>
      {onClearResults ? (
        <MenuItem onClick={onClearResults}>{labels.clearResults}</MenuItem>
      ) : null}
      {onRestoreExample ? (
        <MenuItem onClick={onRestoreExample}>{labels.restoreExample}</MenuItem>
      ) : null}
      {onCopyJson ? (
        <>
          {onClearResults || onRestoreExample ? <MenuSeparator /> : null}
          <MenuItem onClick={onCopyJson}>{labels.copyJson}</MenuItem>
        </>
      ) : null}
    </>
  )
}
