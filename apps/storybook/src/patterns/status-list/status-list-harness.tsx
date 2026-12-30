import {
  type RecordStatus,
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
