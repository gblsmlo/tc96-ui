'use client'

import { MenuItem, MenuSeparator } from '@tc96/primitives/menu'
import type { ReactElement } from 'react'
import type { FlowPageLabels } from '../../shared/types'
import { flow2Labels } from './flow-2-labels'

export interface Flow2MenuProps {
  /** Page labels; defaults to the agent labels. */
  labels?: FlowPageLabels
  /** Adds Limpar resultados when set. */
  onClearResults?: () => void
  /** Adds Copiar como JSON when set. */
  onCopyJson?: () => void
  /** Adds Restaurar exemplo when set. */
  onRestoreExample?: () => void
}

/** Items of the Ações menu of `Flow2`: Limpar resultados, Restaurar exemplo and Copiar como JSON, each rendered only when its callback is passed. */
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
