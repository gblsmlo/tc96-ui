import {
  CalendarDotsIcon,
  RowsIcon,
  SortAscendingIcon,
} from '@phosphor-icons/react'
import { propertyLabels } from '@tc96/ui/lib/vocabulary'
import {
  defineViewSettingsSubmenu,
  type ViewSettingsField,
  ViewSettingsMenu,
  type ViewSettingsMode,
  type ViewSettingsOption,
} from '@tc96/ui/patterns'
import { useState } from 'react'
import type { ViewSettingsControls } from './view-settings-controls.ts'
import {
  agendaModes,
  assigneeOptions,
  type CollectionField,
  type DateRange,
  dateRangeOptions,
  type FieldType,
  fieldTypes,
  priorityOptions,
  startDateIcon,
  statusOptions,
  type TaskAssignee,
  type TaskPriority,
  type TaskStatus,
  taskFields,
  viewModes,
} from './view-settings-data.tsx'

type Density = 'comfortable' | 'compact'

type ViewSort = 'due' | 'updated'

const densityOptions: readonly ViewSettingsOption<Density>[] = [
  { label: 'Confortável', value: 'comfortable' },
  { label: 'Compacta', value: 'compact' },
]

const sortOptions: readonly ViewSettingsOption<ViewSort>[] = [
  { label: propertyLabels.dueDate, value: 'due' },
  { label: 'Atualização', value: 'updated' },
]

const fieldType = (type: FieldType) =>
  fieldTypes.find(({ value }) => value === type) ?? fieldTypes[0]

const toMenuField = (field: CollectionField): ViewSettingsField => {
  const { icon, label } = fieldType(field.type)
  return {
    icon,
    id: field.id,
    label: field.label,
    typeLabel: label,
    visible: field.visible,
  }
}

export interface PropertySubmenusLayoutProps extends ViewSettingsControls {
  modes?: readonly ViewSettingsMode[]
}

export function PropertySubmenusLayout({
  label,
  modes = viewModes,
  resetLabel,
  reset: showReset,
  savePreference,
  savePreferenceLabel,
}: Readonly<PropertySubmenusLayoutProps>) {
  const initialMode = modes[0]?.value
  const [mode, setMode] = useState(initialMode)
  const [status, setStatus] = useState<TaskStatus>('todo')
  const [priority, setPriority] = useState<TaskPriority>('none')
  const [assignee, setAssignee] = useState<TaskAssignee>('unassigned')
  const [startDate, setStartDate] = useState<DateRange>()
  const [dueDate, setDueDate] = useState<DateRange>()
  const [density, setDensity] = useState<Density>('comfortable')
  const [sort, setSort] = useState<ViewSort>('due')
  const [fields, setFields] = useState(taskFields)

  const hiddenCount = fields.filter(({ visible }) => !visible).length

  const setVisible = (id: string, visible: boolean) => {
    setFields((current) =>
      current.map((field) => (field.id === id ? { ...field, visible } : field)),
    )
  }

  const showAll = () => {
    setFields((current) =>
      current.map((field) => ({ ...field, visible: true })),
    )
  }

  const reset = () => {
    setMode(initialMode)
    setDensity('comfortable')
    setSort('due')
    setStatus('todo')
    setPriority('none')
    setAssignee('unassigned')
    setStartDate(undefined)
    setDueDate(undefined)
    setFields(taskFields)
  }

  const modified =
    mode !== initialMode ||
    density !== 'comfortable' ||
    sort !== 'due' ||
    status !== 'todo' ||
    priority !== 'none' ||
    assignee !== 'unassigned' ||
    startDate !== undefined ||
    dueDate !== undefined ||
    fields.some((field, index) => field.visible !== taskFields[index]?.visible)

  return (
    <ViewSettingsMenu
      fields={{
        fields: fields.map(toMenuField),
        label: 'Exibir',
        onVisibleChange: setVisible,
        showAll: { hiddenCount, onShowAll: showAll },
      }}
      label={label}
      mode={mode}
      modes={modes}
      onModeChange={setMode}
      onReset={showReset ? reset : undefined}
      onSavePreference={savePreference ? () => undefined : undefined}
      resetDisabled={!modified}
      resetLabel={resetLabel}
      sections={[
        {
          id: 'organize',
          label: 'Organizado por',
          submenus: [
            defineViewSettingsSubmenu({
              icon: RowsIcon,
              id: 'density',
              label: 'Densidade',
              onValueChange: setDensity,
              options: densityOptions,
              value: density,
            }),
            defineViewSettingsSubmenu({
              icon: SortAscendingIcon,
              id: 'sort',
              label: 'Ordenação',
              onValueChange: setSort,
              options: sortOptions,
              value: sort,
            }),
          ],
        },
        {
          id: 'filter',
          label: 'Filtrado por',
          submenus: [
            defineViewSettingsSubmenu({
              id: 'status',
              label: 'Status',
              onValueChange: setStatus,
              options: statusOptions,
              value: status,
            }),
            defineViewSettingsSubmenu({
              id: 'priority',
              label: 'Prioridade',
              onValueChange: setPriority,
              options: priorityOptions,
              value: priority,
            }),
            defineViewSettingsSubmenu({
              id: 'assignee',
              label: 'Responsável',
              onValueChange: setAssignee,
              options: assigneeOptions,
              value: assignee,
            }),
            defineViewSettingsSubmenu({
              icon: startDateIcon,
              id: 'start',
              label: 'Início',
              onValueChange: setStartDate,
              options: dateRangeOptions,
              value: startDate,
            }),
            defineViewSettingsSubmenu({
              icon: CalendarDotsIcon,
              id: 'due',
              label: 'Prazo',
              onValueChange: setDueDate,
              options: dateRangeOptions,
              value: dueDate,
            }),
          ],
        },
      ]}
      savePreferenceDisabled={!modified}
      savePreferenceLabel={savePreferenceLabel}
    />
  )
}

export const InlineModeTabsLayout = (
  controls: Readonly<ViewSettingsControls>,
) => <PropertySubmenusLayout {...controls} modes={viewModes} />

export const StackedModeTabsLayout = (
  controls: Readonly<ViewSettingsControls>,
) => <PropertySubmenusLayout {...controls} modes={agendaModes} />
