'use client'

import type { CollectionSlotProps } from '@tc96/patterns/collection/parts'
import { Switch } from '@tc96/primitives/switch'
import { useId } from 'react'
import type { team1Definition } from './team-1-definition'
import type { TeamPartsOptions } from './types'

type TeamSlotProps = CollectionSlotProps<
  typeof team1Definition,
  TeamPartsOptions
>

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
