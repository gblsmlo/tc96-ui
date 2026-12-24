import type { Decorator } from '@storybook/react-vite'
import {
  type RecordStatus,
  recordStatuses,
  RecordStatusItem,
  RecordStatusList,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { useState } from 'react'

export interface StatusListStoryArgs {
  action: boolean
  detail: string
  label: string
  status: RecordStatus
  title: string
}

export const statusListArgs: StatusListStoryArgs = {
  action: false,
  detail: 'buscando ação e objeto',
  label: 'Fontes consultadas',
  status: 'running',
  title: 'DataJud',
}

export const statusListArgTypes = {
  status: { control: 'inline-radio', options: [...recordStatuses] },
} as const

export const StatusListCanvas: Decorator = (Story) => (
  <div className="w-md max-w-full">
    <Story />
  </div>
)

export const ComposedStatusList = ({
  action,
  detail,
  label,
  status,
  title,
}: Readonly<StatusListStoryArgs>) => (
  <RecordStatusList label={label}>
    <RecordStatusItem
      detail="3 publicações, 2 partes, tribunal e vara"
      status="done"
      title="DJEN"
    />
    <RecordStatusItem
      action={
        action ? (
          <Button size="sm" variant="outline">
            Tentar de novo
          </Button>
        ) : undefined
      }
      detail={detail}
      status={status}
      title={title}
    />
    <RecordStatusItem
      detail="sem consulta direta para o TJSP"
      status="skipped"
      title="Tribunal"
    />
  </RecordStatusList>
)

export function LookupInProgress() {
  const [status, setStatus] = useState<RecordStatus>('running')
  const [seconds, setSeconds] = useState(0)

  return (
    <div className="flex flex-col gap-3">
      <RecordStatusList label="Fontes consultadas">
        <RecordStatusItem
          announcement="DataJud respondeu"
          detail={status === 'running' ? `há ${seconds} s` : 'ação e objeto'}
          status={status}
          title="DataJud"
        />
      </RecordStatusList>
      <div className="flex gap-2">
        <Button
          onClick={() => setSeconds((value) => value + 10)}
          size="sm"
          variant="outline"
        >
          Passar 10 s
        </Button>
        <Button onClick={() => setStatus('done')} size="sm" variant="outline">
          Responder
        </Button>
      </div>
    </div>
  )
}
