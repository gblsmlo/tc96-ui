import { IconFrame } from '@tc96/primitives/icon-frame'
import { Text } from '@tc96/primitives/text'
import type { ReactElement, ReactNode } from 'react'

/** One row of `FigureRows`. */
export interface FigureRow {
  /** Color of the icon and its frame; the muted frame without it. */
  color?: string
  icon: ReactNode
  id: string
  label: ReactNode
  /** Figure at the end of the row, already formatted. */
  value: ReactNode
}

/** Rows with an icon, a label and a figure, separated by dashed lines. */
export function FigureRows({
  'aria-label': ariaLabel,
  rows,
}: Readonly<{
  'aria-label'?: string
  rows: readonly FigureRow[]
}>): ReactElement {
  return (
    <ul aria-label={ariaLabel} className="divide-y divide-dashed">
      {rows.map(({ color, icon, id, label, value }) => (
        <li
          className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
          data-item={id}
          key={id}
        >
          <IconFrame color={color} shape="rounded" size="sm">
            {icon}
          </IconFrame>
          <Text className="min-w-0 flex-1" size="sm" truncate>
            {label}
          </Text>
          <Text className="tabular-nums" size="sm" weight="medium">
            {value}
          </Text>
        </li>
      ))}
    </ul>
  )
}
