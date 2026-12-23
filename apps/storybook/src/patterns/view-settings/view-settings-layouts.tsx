import {
  type Icon as PhosphorIcon,
  UserCircleIcon,
  UserIcon,
} from '@phosphor-icons/react'
import {
  clearViewSettingsFilters,
  countActiveFilters,
  isViewSettingsModified,
  resetViewSettings,
  resolveViewSettingsLayout,
  useViewSettingsState,
  ViewSettings,
  ViewSettingsFieldSection,
  ViewSettingsMenu,
  type ViewSettingsMode,
  type ViewSettingsSchemaOption,
  ViewSettingsShowAllFields,
  ViewSettingsSubmenu,
  type ViewSettingsValue,
} from '@tc96/patterns'
import {
  propertyIcons,
  viewSettingsIcons,
} from '@tc96/primitives/lib/vocabulary'
import {
  MenuCheckboxItem,
  MenuSub,
  MenuSubPopup,
  MenuSubTrigger,
} from '@tc96/primitives/menu'
import type { ReactNode } from 'react'
import type { ViewSettingsControls } from './view-settings-controls.ts'
import {
  agendaModes,
  priorityOptions,
  spreadsheetModes,
  statusOptions,
  viewModes,
} from './view-settings-data.tsx'
import {
  agendaViewSettingsSchema,
  plainViewSettingsSchema,
  spreadsheetViewSettingsSchema,
  tasksViewSettingsSchema,
} from './view-settings-schema-ui.ts'
import {
  propertyLabels,
  viewSettingsLabels,
} from '../../vocabulary/pt-br/vocabulary.ts'
import {
  viewSettingsPtBr,
  viewSettingsShowAllFieldsPtBr,
} from '../../vocabulary/pt-br/patterns/collection.ts'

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

export const StackedModeTabsLayout = (
  controls: Readonly<ViewSettingsControls>,
) => <PropertySubmenusLayout {...controls} modes={agendaModes} />

const fieldIcons = {
  date: propertyIcons.date,
  number: viewSettingsIcons.number,
  person: propertyIcons.person,
  priority: propertyIcons.priority,
  status: propertyIcons.status,
  text: viewSettingsIcons.text,
} as const

const optionIcons = new Map<string, ReactNode>(
  [...statusOptions, ...priorityOptions].map((option) => [
    option.value,
    option.icon,
  ]),
)

const choiceOptions = (
  options: readonly ViewSettingsSchemaOption[] | undefined,
) =>
  (options ?? []).map((option) => ({
    icon: optionIcons.get(option.value),
    label: option.label,
    value: option.value,
  }))

function SectionSubmenu({
  children,
  icon: Icon,
  label,
}: Readonly<{
  children: ReactNode
  icon: PhosphorIcon
  label: string
}>) {
  return (
    <MenuSub>
      <MenuSubTrigger>
        <Icon aria-hidden="true" />
        {label}
      </MenuSubTrigger>
      <MenuSubPopup className="w-80">{children}</MenuSubPopup>
    </MenuSub>
  )
}

type TasksValue = ViewSettingsValue<typeof tasksViewSettingsSchema>
type TasksLayout = TasksValue['layouts'][TasksValue['mode']]
type TasksFieldId = TasksLayout['columns'][number]

interface TasksSettingsApi {
  fields: ReturnType<
    typeof resolveViewSettingsLayout<typeof tasksViewSettingsSchema>
  >['fields']
  fieldOrder: TasksFieldId[]
  hiddenFieldIds: TasksFieldId[]
  itemOf: (
    id: string,
  ) =>
    | ReturnType<
        typeof resolveViewSettingsLayout<typeof tasksViewSettingsSchema>
      >['sections'][number]['items'][number]
    | undefined
  layout: TasksLayout
  setLayout: (next: TasksLayout) => void
  visibleFieldIds: TasksLayout['columns']
}

function TasksSettingsShell({
  children,
  savePreference,
}: Readonly<{
  children: (api: TasksSettingsApi) => ReactNode
  savePreference: boolean
}>) {
  const schema = tasksViewSettingsSchema
  const { onValueChange, value } = useViewSettingsState(schema)
  const mode = value.mode
  const layout = value.layouts[mode]
  const resolved = resolveViewSettingsLayout(schema, mode)
  const items = resolved.sections.flatMap((section) => section.items)
  const itemOf = (id: string) => items.find((item) => item.id === id)
  const activeFilterCount = countActiveFilters(schema, value)
  const modified = isViewSettingsModified(schema, value)
  const fields = resolved.fields
  const visibleFieldIds = layout.columns
  const fieldOrder = (fields?.fields.map((field) => field.id) ??
    []) as TasksFieldId[]
  const hiddenFieldIds = fieldOrder.filter(
    (id) => !visibleFieldIds.includes(id),
  )

  const setLayout = (next: TasksLayout) => {
    onValueChange({
      ...value,
      layouts: { ...value.layouts, [mode]: next },
    })
  }

  return (
    <ViewSettings
      {...viewSettingsPtBr}
      activeFilterCount={activeFilterCount}
      mode={mode}
      modes={viewModes}
      onClearFilters={() =>
        onValueChange(clearViewSettingsFilters(schema, value))
      }
      onModeChange={(next) => onValueChange({ ...value, mode: next })}
      onReset={() => onValueChange(resetViewSettings(schema, value))}
      onSavePreference={savePreference ? () => undefined : undefined}
      resetDisabled={!modified}
      savePreferenceDisabled={!modified}
    >
      {children({
        fieldOrder,
        fields,
        hiddenFieldIds,
        itemOf,
        layout,
        setLayout,
        visibleFieldIds,
      })}
    </ViewSettings>
  )
}

function TasksDisplayFields({
  fieldOrder,
  fields,
  hiddenFieldIds,
  layout,
  setLayout,
  visibleFieldIds,
}: Readonly<
  Pick<
    TasksSettingsApi,
    | 'fieldOrder'
    | 'fields'
    | 'hiddenFieldIds'
    | 'layout'
    | 'setLayout'
    | 'visibleFieldIds'
  >
>) {
  if (!fields) return null

  return (
    <>
      <ViewSettingsFieldSection
        fields={fields.fields.map((field) => ({
          icon:
            field.icon && field.icon in fieldIcons
              ? fieldIcons[field.icon as keyof typeof fieldIcons]
              : undefined,
          id: field.id,
          label: field.label,
          typeLabel: field.typeLabel,
          visible: visibleFieldIds.includes(field.id as TasksFieldId),
        }))}
        label={fields.label}
        onVisibleChange={(id, visible) => {
          const fieldId = id as TasksFieldId
          setLayout({
            ...layout,
            columns: visible
              ? fieldOrder.filter(
                  (entry) =>
                    entry === fieldId || visibleFieldIds.includes(entry),
                )
              : visibleFieldIds.filter((entry) => entry !== fieldId),
          })
        }}
      />
      <ViewSettingsShowAllFields
        {...viewSettingsShowAllFieldsPtBr}
        hiddenCount={hiddenFieldIds.length}
        label={fields.showAllLabel}
        onShowAll={() =>
          setLayout({
            ...layout,
            columns: [...visibleFieldIds, ...hiddenFieldIds],
          })
        }
      />
    </>
  )
}

const assigneeChoices = [
  {
    icon: <UserIcon aria-hidden="true" />,
    label: 'Sem responsável',
    value: 'unassigned',
  },
  {
    icon: <UserCircleIcon aria-hidden="true" />,
    label: 'Ana Souza',
    value: 'ana',
  },
  {
    icon: <UserCircleIcon aria-hidden="true" />,
    label: 'Bruno Lima',
    value: 'bruno',
  },
] as const

export function SectionSubmenusLayout({
  savePreference,
}: Readonly<ViewSettingsControls>) {
  return (
    <TasksSettingsShell savePreference={savePreference}>
      {({
        fieldOrder,
        fields,
        hiddenFieldIds,
        itemOf,
        layout,
        setLayout,
        visibleFieldIds,
      }) => {
        const density = itemOf('density')
        const sort = itemOf('sort')
        const groupBy = itemOf('groupBy')
        const status = itemOf('status')
        const priority = itemOf('priority')
        const start = itemOf('start')
        const due = itemOf('due')

        return (
          <>
            <SectionSubmenu
              icon={viewSettingsIcons.filter}
              label={viewSettingsLabels.filters}
            >
              <ViewSettingsSubmenu
                all={{
                  label: 'Todos',
                  onSelect: () => setLayout({ ...layout, status: null }),
                }}
                icon={propertyIcons.status}
                label={propertyLabels.status}
                onValueChange={(next) =>
                  setLayout({
                    ...layout,
                    status: next as TasksLayout['status'],
                  })
                }
                options={choiceOptions(
                  status && status.kind !== 'toggle'
                    ? status.options
                    : undefined,
                )}
                value={layout.status ?? undefined}
              />
              <ViewSettingsSubmenu
                all={{
                  label: 'Todas',
                  onSelect: () => setLayout({ ...layout, priority: null }),
                }}
                icon={propertyIcons.priority}
                label={propertyLabels.priority}
                onValueChange={(next) =>
                  setLayout({
                    ...layout,
                    priority: next as TasksLayout['priority'],
                  })
                }
                options={choiceOptions(
                  priority && priority.kind !== 'toggle'
                    ? priority.options
                    : undefined,
                )}
                value={layout.priority ?? undefined}
              />
              <ViewSettingsSubmenu
                all={{
                  label: 'Qualquer',
                  onSelect: () => setLayout({ ...layout, assignee: null }),
                }}
                icon={propertyIcons.person}
                label={propertyLabels.owner}
                onValueChange={(next) =>
                  setLayout({
                    ...layout,
                    assignee: next as TasksLayout['assignee'],
                  })
                }
                options={assigneeChoices}
                value={layout.assignee ?? undefined}
              />
              <ViewSettingsSubmenu
                all={{
                  label: 'Qualquer',
                  onSelect: () => setLayout({ ...layout, start: null }),
                }}
                icon={propertyIcons.schedule}
                label="Início"
                onValueChange={(next) =>
                  setLayout({ ...layout, start: next as TasksLayout['start'] })
                }
                options={choiceOptions(
                  start && start.kind !== 'toggle' ? start.options : undefined,
                )}
                value={layout.start ?? undefined}
              />
              <ViewSettingsSubmenu
                all={{
                  label: 'Qualquer',
                  onSelect: () => setLayout({ ...layout, due: null }),
                }}
                icon={propertyIcons.due}
                label={propertyLabels.dueDate}
                onValueChange={(next) =>
                  setLayout({ ...layout, due: next as TasksLayout['due'] })
                }
                options={choiceOptions(
                  due && due.kind !== 'toggle' ? due.options : undefined,
                )}
                value={layout.due ?? undefined}
              />
              <MenuSub>
                <MenuSubTrigger>
                  <propertyIcons.tags aria-hidden="true" />
                  {propertyLabels.tags}
                </MenuSubTrigger>
                <MenuSubPopup>
                  <MenuCheckboxItem
                    checked={layout.tags.length === 0}
                    closeOnClick={false}
                    onCheckedChange={() => setLayout({ ...layout, tags: [] })}
                  >
                    Qualquer
                  </MenuCheckboxItem>
                  {tagOptions.map((option) => (
                    <MenuCheckboxItem
                      checked={layout.tags.includes(
                        option.value as TasksLayout['tags'][number],
                      )}
                      closeOnClick={false}
                      key={option.value}
                      onCheckedChange={() =>
                        setLayout({
                          ...layout,
                          tags: layout.tags.includes(
                            option.value as TasksLayout['tags'][number],
                          )
                            ? layout.tags.filter(
                                (entry) => entry !== option.value,
                              )
                            : [
                                ...layout.tags,
                                option.value as TasksLayout['tags'][number],
                              ],
                        })
                      }
                    >
                      {option.label}
                    </MenuCheckboxItem>
                  ))}
                </MenuSubPopup>
              </MenuSub>
            </SectionSubmenu>
            <SectionSubmenu
              icon={viewSettingsIcons.columns}
              label={viewSettingsLabels.display}
            >
              <ViewSettingsSubmenu
                icon={viewSettingsIcons.density}
                label="Densidade"
                onValueChange={(next) =>
                  setLayout({
                    ...layout,
                    density: next as TasksLayout['density'],
                  })
                }
                options={choiceOptions(
                  density && density.kind !== 'toggle'
                    ? density.options
                    : undefined,
                )}
                value={layout.density}
              />
              <TasksDisplayFields
                fieldOrder={fieldOrder}
                fields={fields}
                hiddenFieldIds={hiddenFieldIds}
                layout={layout}
                setLayout={setLayout}
                visibleFieldIds={visibleFieldIds}
              />
            </SectionSubmenu>
            <SectionSubmenu
              icon={viewSettingsIcons.group}
              label={viewSettingsLabels.organizeBy}
            >
              <ViewSettingsSubmenu
                icon={viewSettingsIcons.sort}
                label={viewSettingsLabels.sortBy}
                onValueChange={(next) =>
                  setLayout({ ...layout, sort: next as TasksLayout['sort'] })
                }
                options={choiceOptions(
                  sort && sort.kind !== 'toggle' ? sort.options : undefined,
                )}
                value={layout.sort}
              />
              <ViewSettingsSubmenu
                icon={viewSettingsIcons.group}
                label={viewSettingsLabels.groupBy}
                onValueChange={(next) =>
                  setLayout({
                    ...layout,
                    groupBy: next as TasksLayout['groupBy'],
                  })
                }
                options={choiceOptions(
                  groupBy && groupBy.kind !== 'toggle'
                    ? groupBy.options
                    : undefined,
                )}
                value={layout.groupBy}
              />
            </SectionSubmenu>
          </>
        )
      }}
    </TasksSettingsShell>
  )
}
