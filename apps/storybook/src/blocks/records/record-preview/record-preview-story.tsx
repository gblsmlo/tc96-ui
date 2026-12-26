import type { ArgTypes } from '@storybook/react-vite'
import { type ComponentType, type ReactElement, useState } from 'react'
import { fn } from 'storybook/test'
import { ptBRPropertyLabels } from '../../../patterns/properties/properties-labels.ts'
import {
  activityValue,
  infoValue,
  owners,
  propertiesValue,
  scheduleValue,
} from '../record-group/record-group-values.ts'
import { recordGroupLabels } from '../record-group/fixtures/record-group-texts.ts'
import { recordPreviewLabels } from './fixtures/record-preview-texts.ts'

export const recordPreviewArgs = {
  displayLabels: ptBRPropertyLabels,
  groupLabels: recordGroupLabels,
  labels: recordPreviewLabels,
  onExpand: fn(),
  onOpenChange: fn(),
  onValueChange: fn(),
  open: true,
  status: 'ready',
  timeZone: 'America/Sao_Paulo',
  variant: 'card',
} as const

export const recordPreviewArgTypes: Partial<ArgTypes> = {
  calendarLocale: { control: false },
  displayLabels: { control: false },
  groups: { control: false },
  schema: { control: false },
  status: {
    control: 'inline-radio',
    options: ['ready', 'loading', 'error', 'not-found'],
  },
  variant: { control: 'inline-radio', options: ['card', 'plain', 'inset'] },
}

export const ownerGroups = {
  details: { options: { owner: owners } },
  info: { options: { createdBy: owners } },
  properties: { options: { owner: owners } },
}

export const taskValue = {
  activity: activityValue,
  info: infoValue,
  properties: propertiesValue,
  schedule: scheduleValue,
}

interface StatefulArgs {
  onValueChange?: (next: unknown, details: unknown) => void
  value?: unknown
}

interface StatefulRecordPreviewProps<P extends object> {
  args: P
  block: ComponentType<P>
}

/** Mounts the block with its value kept in state. */
export function StatefulRecordPreview<P extends object>({
  args,
  block,
}: StatefulRecordPreviewProps<P>): ReactElement {
  const stateful = args as unknown as StatefulArgs
  return (
    <Stateful
      args={stateful}
      block={block as unknown as ComponentType<StatefulArgs>}
      key={JSON.stringify(stateful.value)}
    />
  )
}

function Stateful({
  args,
  block: Block,
}: StatefulRecordPreviewProps<StatefulArgs>) {
  const [value, setValue] = useState(args.value)

  return (
    <Block
      {...args}
      onValueChange={(next, details) => {
        setValue(next)
        args.onValueChange?.(next, details)
      }}
      value={value}
    />
  )
}

export const documentValue = {
  info: infoValue,
  properties: propertiesValue,
  schedule: scheduleValue,
}

export const documentThumbnail = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90"><rect width="160" height="90" fill="#e7e5e4"/><rect x="56" y="10" width="48" height="70" rx="2" fill="#fafaf9"/><rect x="62" y="20" width="36" height="3" fill="#a8a29e"/><rect x="62" y="28" width="30" height="3" fill="#d6d3d1"/><rect x="62" y="35" width="34" height="3" fill="#d6d3d1"/><rect x="62" y="42" width="28" height="3" fill="#d6d3d1"/></svg>',
)}`
