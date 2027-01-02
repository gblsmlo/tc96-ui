import type { ReactElement } from 'react'
import type { RecordGroupViewProps } from '../core'
import type { RecordGroupIconName } from '../lib/record-group-schema'
import { resolveRecordGroupIcon } from '../lib/view'

export function recordGroupIconElement(
  name: RecordGroupIconName | undefined,
  icons: RecordGroupViewProps['icons'],
): ReactElement | undefined {
  const Icon = resolveRecordGroupIcon(name, icons)
  return Icon ? <Icon aria-hidden="true" /> : undefined
}
