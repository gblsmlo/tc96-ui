'use client'

import type { CollectionViewSlotProps } from '@tc96/ui/patterns/collection-view/parts'
import { Switch } from '@tc96/ui/switch'
import { useId } from 'react'
import type { teamView } from './team-view'
import type { TeamPartsOptions } from './types'

type TeamSlotProps = CollectionViewSlotProps<typeof teamView, TeamPartsOptions>

/** Mostrar membros pausados, drawn only when `options.showPaused` is set: a switch that reports the `showPaused` event with the next value. */
export function TeamShowPaused({ options, report, texts }: TeamSlotProps) {
  const labelId = useId()
  if (options.showPaused === undefined) return null
  return (
    <div className="flex items-center gap-2" data-slot="team-show-paused">
      <span className="whitespace-nowrap text-sm" id={labelId}>
        {texts.pausedMembers}
      </span>
      <Switch
        aria-labelledby={labelId}
        checked={options.showPaused}
        onCheckedChange={(checked) =>
          report({ event: 'showPaused', payload: checked, type: 'event' })
        }
      />
    </div>
  )
}
