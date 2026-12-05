import { UserCircleIcon, UserIcon } from '@phosphor-icons/react'
import {
  useViewSettingsState,
  ViewSettingsMenu,
  type ViewSettingsMode,
  type ViewSettingsSchemaOption,
} from '@tc96/ui/patterns'
import type { ViewSettingsControls } from './view-settings-controls.ts'
import {
  agendaModes,
  spreadsheetModes,
  viewModes,
} from './view-settings-data.tsx'
import {
  agendaViewSettingsSchema,
  plainViewSettingsSchema,
  spreadsheetViewSettingsSchema,
  tasksViewSettingsSchema,
} from './view-settings-schema-ui.ts'

const assigneeOptions: readonly ViewSettingsSchemaOption[] = [
  { icon: 'user', label: 'Sem responsável', value: 'unassigned' },
  { icon: 'userCircle', label: 'Ana Souza', value: 'ana' },
  { icon: 'userCircle', label: 'Bruno Lima', value: 'bruno' },
]

const tagOptions: readonly ViewSettingsSchemaOption[] = [
  { icon: 'tag', label: 'Frontend', value: 'frontend' },
  { icon: 'tag', label: 'Backend', value: 'backend' },
  { icon: 'tag', label: 'Design', value: 'design' },
]

const icons = { user: UserIcon, userCircle: UserCircleIcon }

type DisplaySchema =
  | typeof agendaViewSettingsSchema
  | typeof plainViewSettingsSchema
  | typeof spreadsheetViewSettingsSchema
  | typeof tasksViewSettingsSchema

const schemaByModes = new Map<readonly ViewSettingsMode[], DisplaySchema>([
  [viewModes, tasksViewSettingsSchema],
  [spreadsheetModes, spreadsheetViewSettingsSchema],
  [agendaModes, agendaViewSettingsSchema],
])

export interface PropertySubmenusLayoutProps extends ViewSettingsControls {
  loadingOptions?: boolean
  modes?: readonly ViewSettingsMode[]
}

export function PropertySubmenusLayout({
  loadingOptions = false,
  modes = viewModes,
  savePreference,
}: Readonly<PropertySubmenusLayoutProps>) {
  const schema: DisplaySchema =
    modes.length === 0
      ? plainViewSettingsSchema
      : (schemaByModes.get(modes) ?? tasksViewSettingsSchema)
  const state = useViewSettingsState(schema)

  return (
    <ViewSettingsMenu
      icons={icons}
      loading={loadingOptions ? { assignee: true, tags: true } : undefined}
      onSavePreference={savePreference ? () => undefined : undefined}
      options={
        loadingOptions
          ? undefined
          : { assignee: assigneeOptions, tags: tagOptions }
      }
      schema={schema}
      {...state}
    />
  )
}

export const InlineModeTabsLayout = (
  controls: Readonly<ViewSettingsControls>,
) => <PropertySubmenusLayout {...controls} modes={viewModes} />

export const StackedModeTabsLayout = (
  controls: Readonly<ViewSettingsControls>,
) => <PropertySubmenusLayout {...controls} modes={agendaModes} />
