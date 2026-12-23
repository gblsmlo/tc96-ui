import { Button } from '@tc96/primitives/button'
import { StateSurface } from '@tc96/patterns/surfaces/state/composition/state-surface/state-surface'
import type { ReactNode } from 'react'
import { SettingsSkeleton } from './settings-skeleton'
import type { SettingsLoadLabels, SettingsLoadProps } from './types'

/**
 * Options of `settingsLoadState`: the load flags, the texts and the skeleton of
 * the calling block.
 */
export interface SettingsLoadStateOptions extends SettingsLoadProps {
  /** Overrides the English texts of the block; keys left out keep their defaults. */
  labels: SettingsLoadLabels
  /** Placeholder rendered inside the loading `output` while `pending` is true. */
  skeleton: ReactNode
}

export function settingsLoadState({
  error,
  labels,
  onRetry,
  pending,
  skeleton,
}: Readonly<SettingsLoadStateOptions>): ReactNode {
  if (pending)
    return (
      <SettingsSkeleton label={labels.loading}>{skeleton}</SettingsSkeleton>
    )
  if (error)
    return (
      <StateSurface
        actions={
          onRetry ? (
            <Button onClick={onRetry} size="sm" variant="outline">
              {labels.retry}
            </Button>
          ) : undefined
        }
        description={labels.errorDescription}
        kind="error"
        title={labels.errorTitle}
      />
    )
  return null
}
