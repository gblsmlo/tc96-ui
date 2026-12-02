import { CollectionToolbar } from '@tc96/ui/patterns/toolbar/components/collection-toolbar'
import {
  CollectionToolbarDescription,
  CollectionToolbarHeading,
  CollectionToolbarTitle,
} from '@tc96/ui/patterns/toolbar/components/collection-toolbar-heading'
import {
  ViewSettings,
  type ViewSettingsMode,
} from '@tc96/ui/patterns/view-settings/components'
import type { ReactNode } from 'react'
import { dataCollectionModeIcons } from './data-collection-toolbar'
import type {
  DataCollectionMode,
  DataCollectionSettingsToolbarLabels,
} from './types'

export interface DataCollectionSettingsToolbarProps<
  TMode extends DataCollectionMode,
> {
  /** Actions rendered at the end of the row or toolbar. */
  actions?: ReactNode
  /** Number of active filters; shown on the filter trigger and used to name it. */
  activeFilterCount: number
  /** Content rendered inside the element. */
  children: ReactNode
  /** Secondary text under the title. */
  description?: string
  /** Texts the component shows; any key left out keeps its pt-BR default. */
  labels: DataCollectionSettingsToolbarLabels
  /** Content of the left toolbar slot. */
  left?: ReactNode
  /** Shows the loading state. */
  loading: boolean
  /** The active layout. The block keeps it locally when absent. */
  mode?: TMode
  /** Texts of the layout switch. */
  modeLabels?: Readonly<Record<TMode, string>>
  /** Layouts the block offers. */
  modes?: readonly TMode[]
  /** Called when the user clears every filter. */
  onClearFilters: () => void
  /** Called with the new layout when the user changes it. */
  onModeChange?: (mode: TMode) => void
  /** Called with the current settings when the user saves the preference; the action shows only when set. */
  onSavePreference?: () => void
  /** Disables Salvar preferência. */
  savePreferenceDisabled?: boolean
  /** Label of Salvar preferência. */
  savePreferenceLabel?: string
  /** The search text. The block keeps it locally when absent. */
  search?: ReactNode
}

/** Toolbar of a data collection with the title, the description, the Exibição settings menu and the primary actions. Reports every change through callbacks; it never filters. */
export function DataCollectionSettingsToolbar<
  TMode extends DataCollectionMode,
>({
  actions,
  activeFilterCount,
  children,
  description,
  labels,
  left,
  loading,
  mode,
  modeLabels,
  modes,
  onClearFilters,
  onModeChange,
  onSavePreference,
  savePreferenceDisabled,
  savePreferenceLabel,
  search,
}: Readonly<DataCollectionSettingsToolbarProps<TMode>>) {
  const viewModes =
    modes && modeLabels
      ? modes.map(
          (value): ViewSettingsMode<TMode> => ({
            icon: dataCollectionModeIcons[value],
            label: modeLabels[value],
            value,
          }),
        )
      : undefined

  return (
    <CollectionToolbar
      aria-label={labels.toolbar}
      className="min-h-14 flex-wrap gap-y-3"
      left={
        left ?? (
          <CollectionToolbarHeading>
            <CollectionToolbarTitle>{labels.title}</CollectionToolbarTitle>
            <CollectionToolbarDescription>
              {loading ? undefined : description}
            </CollectionToolbarDescription>
          </CollectionToolbarHeading>
        )
      }
      right={
        <>
          {loading ? null : search}
          <ViewSettings
            activeFilterCount={activeFilterCount}
            clearLabel={labels.clearFilters}
            formatTriggerLabel={labels.filterCount}
            label={labels.display}
            mode={mode}
            modes={viewModes}
            onClearFilters={onClearFilters}
            onModeChange={onModeChange}
            onSavePreference={onSavePreference}
            savePreferenceDisabled={savePreferenceDisabled}
            savePreferenceLabel={savePreferenceLabel}
          >
            {children}
          </ViewSettings>
          {loading ? null : actions}
        </>
      }
    />
  )
}
