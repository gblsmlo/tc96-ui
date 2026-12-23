import {
  ArrowsDownUpIcon,
  CalendarDotsIcon,
  CalendarIcon,
  CaretLeftIcon,
  CaretRightIcon,
  ClockCounterClockwiseIcon,
  FunnelSimpleIcon,
  KanbanIcon,
  ListBulletsIcon,
  type Icon as PhosphorIcon,
  RowsIcon,
  ShapesIcon,
  SortAscendingIcon,
  StackIcon,
  UserIcon,
} from '@phosphor-icons/react'
import { formatDate, formatDateRange } from '@tc96/core/helpers/date'
import {
  addCalendarDays,
  type CalendarDate,
  type CalendarViewMode,
  CollectionSearchField,
  CollectionToolbar,
  CollectionToolbarGroup,
  CollectionToolbarHeading,
  CollectionToolbarTitle,
  calendarRange,
  FilterRadioSubmenu,
  toZonedDateTime,
  ViewSettings,
  type ViewSettingsOption,
  ViewSettingsSection,
  ViewSettingsSubmenu,
} from '@tc96/patterns'
import { Action } from '@tc96/patterns/collection/shared/components/collection-action'
import { Badge } from '@tc96/primitives/badge'
import { Button } from '@tc96/primitives/button'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import {
  Menu,
  MenuItem,
  MenuPopup,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from '@tc96/primitives/menu'
import { Text } from '@tc96/primitives/text'
import { ToggleGroup, ToggleGroupItem } from '@tc96/primitives/toggle-group'
import { ToolbarButton } from '@tc96/primitives/toolbar'
import { type ReactNode, useState } from 'react'
import {
  assigneeOptions,
  priorityOptions,
  statusOptions,
  type TaskAssignee,
  type TaskPriority,
  type TaskStatus,
} from '../view-settings/view-settings-data.tsx'
import { propertyLabels } from '../../vocabulary/pt-br/vocabulary.ts'
import {
  collectionSearchFieldPtBr,
  collectionToolbarPtBr,
  viewSettingsPtBr,
} from '../../vocabulary/pt-br/patterns/collection.ts'

const ignore = () => undefined

type TaskView = 'board' | 'list' | 'timeline'

type TaskSort = 'due' | 'priority' | 'updated'

type TaskGrouping = 'assignee' | 'none' | 'priority' | 'status'

const views: readonly { icon: PhosphorIcon; label: string; value: TaskView }[] =
  [
    { icon: ListBulletsIcon, label: 'Lista', value: 'list' },
    { icon: KanbanIcon, label: 'Quadro', value: 'board' },
    { icon: CalendarIcon, label: 'Cronograma', value: 'timeline' },
  ]

const sortOptions: readonly ViewSettingsOption<TaskSort>[] = [
  {
    icon: <CalendarDotsIcon aria-hidden="true" />,
    label: propertyLabels.dueDate,
    value: 'due',
  },
  {
    icon: <propertyIcons.priority aria-hidden="true" />,
    label: propertyLabels.priority,
    value: 'priority',
  },
  {
    icon: <ClockCounterClockwiseIcon aria-hidden="true" />,
    label: 'Atualização',
    value: 'updated',
  },
]

const groupingOptions: readonly ViewSettingsOption<TaskGrouping>[] = [
  { icon: <RowsIcon aria-hidden="true" />, label: 'Nenhum', value: 'none' },
  {
    icon: <propertyIcons.status aria-hidden="true" />,
    label: propertyLabels.status,
    value: 'status',
  },
  {
    icon: <propertyIcons.priority aria-hidden="true" />,
    label: propertyLabels.priority,
    value: 'priority',
  },
  {
    icon: <UserIcon aria-hidden="true" />,
    label: propertyLabels.owner,
    value: 'assignee',
  },
]

interface IconMenuProps {
  children: ReactNode
  icon: PhosphorIcon
  label: string
  trailing?: ReactNode
}

const IconMenu = ({
  children,
  icon: Icon,
  label,
  trailing,
}: Readonly<IconMenuProps>) => (
  <Menu>
    <MenuTrigger
      render={
        <ToolbarButton
          render={
            <Button
              aria-label={label}
              size={trailing ? 'default' : 'icon'}
              type="button"
              variant="ghost"
            />
          }
        />
      }
    >
      <Icon aria-hidden="true" />
      {trailing}
    </MenuTrigger>
    <MenuPopup align="end">{children}</MenuPopup>
  </Menu>
)

interface OptionsMenuProps<TValue extends string> {
  icon: PhosphorIcon
  label: string
  onValueChange: (value: TValue) => void
  options: readonly ViewSettingsOption<TValue>[]
  section: string
  value: TValue
}

const OptionsMenu = <TValue extends string>({
  icon,
  label,
  onValueChange,
  options,
  section,
  value,
}: Readonly<OptionsMenuProps<TValue>>) => (
  <IconMenu icon={icon} label={label}>
    <ViewSettingsSection label={section}>
      <MenuRadioGroup
        onValueChange={(next: TValue) => onValueChange(next)}
        value={value}
      >
        {options.map((option) => (
          <MenuRadioItem key={option.value} value={option.value}>
            {option.icon}
            {option.label}
          </MenuRadioItem>
        ))}
      </MenuRadioGroup>
    </ViewSettingsSection>
  </IconMenu>
)

export function ViewMenusToolbar() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState<TaskStatus | undefined>('in-progress')
  const [priority, setPriority] = useState<TaskPriority | undefined>('high')
  const [assignee, setAssignee] = useState<TaskAssignee | undefined>('ana')
  const [view, setView] = useState<TaskView>('list')
  const [sort, setSort] = useState<TaskSort>('due')
  const [grouping, setGrouping] = useState<TaskGrouping>('none')

  const activeFilterCount = [status, priority, assignee].filter(Boolean).length

  const clearFilters = () => {
    setStatus(undefined)
    setPriority(undefined)
    setAssignee(undefined)
  }

  return (
    <CollectionToolbar
      {...collectionToolbarPtBr}
      aria-label="Controles das tarefas"
      left={
        <CollectionToolbarHeading>
          <CollectionToolbarTitle>Todas as tarefas</CollectionToolbarTitle>
        </CollectionToolbarHeading>
      }
      right={
        <>
          <CollectionSearchField
            {...collectionSearchFieldPtBr}
            label="Buscar tarefas"
            onCommit={setSearch}
            placeholder="Buscar tarefas"
            value={search}
          />
          <IconMenu
            icon={FunnelSimpleIcon}
            label="Filtrar"
            trailing={
              activeFilterCount > 0 ? (
                <Badge aria-hidden="true">{activeFilterCount}</Badge>
              ) : undefined
            }
          >
            <ViewSettingsSection label="Filtrado por">
              <ViewSettingsSubmenu
                icon={propertyIcons.status}
                label="Status"
                onValueChange={setStatus}
                options={statusOptions}
                value={status}
              />
              <ViewSettingsSubmenu
                icon={propertyIcons.priority}
                label="Prioridade"
                onValueChange={setPriority}
                options={priorityOptions}
                value={priority}
              />
              <ViewSettingsSubmenu
                icon={UserIcon}
                label="Responsável"
                onValueChange={setAssignee}
                options={assigneeOptions}
                value={assignee}
              />
            </ViewSettingsSection>
            <MenuSeparator />
            <MenuItem disabled={activeFilterCount === 0} onClick={clearFilters}>
              Limpar filtros
            </MenuItem>
          </IconMenu>
          <CollectionToolbarGroup aria-label="Visualização">
            <ToggleGroup
              onValueChange={(value) => {
                const next = value[0] as TaskView | undefined
                if (next) setView(next)
              }}
              size="default"
              value={[view]}
            >
              {views.map(({ icon: Icon, label, value }) => (
                <ToolbarButton
                  key={value}
                  render={<ToggleGroupItem aria-label={label} value={value} />}
                >
                  <Icon aria-hidden="true" />
                </ToolbarButton>
              ))}
            </ToggleGroup>
          </CollectionToolbarGroup>
          <OptionsMenu
            icon={SortAscendingIcon}
            label="Ordenar"
            onValueChange={setSort}
            options={sortOptions}
            section="Ordenação"
            value={sort}
          />
          <OptionsMenu
            icon={StackIcon}
            label="Agrupar"
            onValueChange={setGrouping}
            options={groupingOptions}
            section="Agrupamento"
            value={grouping}
          />
          <Action label="Nova tarefa" onClick={() => undefined} />
        </>
      }
    />
  )
}

export function SearchFieldToolbar() {
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('name_asc')
  const [type, setType] = useState('')
  const activeFilterCount = [search, type].filter(Boolean).length

  return (
    <CollectionToolbar
      {...collectionToolbarPtBr}
      center={
        <CollectionSearchField
          {...collectionSearchFieldPtBr}
          label="Buscar contatos"
          onCommit={setSearch}
          placeholder="Nome, e-mail ou telefone"
          value={search}
        />
      }
      right={
        <>
          <ViewSettings
            {...viewSettingsPtBr}
            activeFilterCount={activeFilterCount}
            onClearFilters={() => {
              setSearch('')
              setType('')
            }}
          >
            <ViewSettingsSection label="Organizado por">
              <FilterRadioSubmenu
                clearLabel="Nome (A–Z)"
                icon={ArrowsDownUpIcon}
                label="Ordenação"
                onValueChange={(value) => setSort(value || 'name_asc')}
                options={[
                  ['name_desc', 'Nome (Z–A)'],
                  ['created_desc', 'Mais recentes'],
                ]}
                value={sort === 'name_asc' ? '' : sort}
              />
            </ViewSettingsSection>
            <MenuSeparator />
            <ViewSettingsSection label="Filtrado por">
              <FilterRadioSubmenu
                icon={ShapesIcon}
                label="Tipo"
                onValueChange={setType}
                options={[
                  ['person', 'Pessoa'],
                  ['organization', 'Organização'],
                ]}
                value={type}
              />
            </ViewSettingsSection>
          </ViewSettings>
          <Action label="Novo contato" onClick={ignore} />
        </>
      }
    />
  )
}

const APPOINTMENT_LOCALE = 'pt-BR'
const APPOINTMENT_TIME_ZONE = 'America/Sao_Paulo'
const APPOINTMENT_WEEK_STARTS_ON = 1

const appointmentRangeModes: readonly {
  label: string
  value: CalendarViewMode
}[] = [
  { label: 'Dia', value: 'day' },
  { label: 'Semana', value: 'week' },
  { label: 'Mês', value: 'month' },
]

const isAppointmentRangeMode = (value: string): value is CalendarViewMode =>
  appointmentRangeModes.some((mode) => mode.value === value)

const shiftAppointmentDate = (
  date: CalendarDate,
  mode: CalendarViewMode,
  step: -1 | 1,
): CalendarDate => {
  if (mode === 'day') return addCalendarDays(date, step)
  if (mode === 'week') return addCalendarDays(date, step * 7)
  return addCalendarDays({ ...date, day: 1, month: date.month + step }, 0)
}

export const appointmentToday = (): CalendarDate =>
  toZonedDateTime(new Date(), APPOINTMENT_TIME_ZONE).date

export const formatAppointmentPeriod = (
  date: CalendarDate,
  mode: CalendarViewMode,
) => {
  const locale = { locale: APPOINTMENT_LOCALE }
  if (mode === 'day') return formatDate(date, 'day', locale)
  if (mode === 'month') return formatDate(date, 'monthLong', locale)
  const range = calendarRange(date, 'week', APPOINTMENT_WEEK_STARTS_ON)
  const first = range[0] ?? date
  const last = range[range.length - 1] ?? date
  return formatDateRange(
    first,
    last,
    first.year === last.year ? 'day' : 'date',
    locale,
  )
}

export function AppointmentsToolbar() {
  const [anchor, setAnchor] = useState(appointmentToday)
  const [mode, setMode] = useState<CalendarViewMode>('week')

  return (
    <CollectionToolbar
      {...collectionToolbarPtBr}
      aria-label="Controles da agenda"
      center={
        <ToggleGroup
          aria-label="Período"
          onValueChange={(next) => {
            const [value] = next as string[]
            if (value && isAppointmentRangeMode(value)) setMode(value)
          }}
          value={[mode]}
        >
          {appointmentRangeModes.map((option) => (
            <ToggleGroupItem
              key={option.value}
              render={
                <Button
                  size="sm"
                  variant={option.value === mode ? 'secondary' : 'ghost'}
                />
              }
              value={option.value}
            >
              {option.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      }
      left={
        <div className="flex min-w-0 items-center gap-2">
          <ToolbarButton
            onClick={() => setAnchor(appointmentToday())}
            render={<Button variant="secondary" />}
          >
            Hoje
          </ToolbarButton>
          <ToolbarButton
            aria-label="Período anterior"
            onClick={() => setAnchor(shiftAppointmentDate(anchor, mode, -1))}
            render={<Button size="icon-sm" variant="ghost" />}
          >
            <CaretLeftIcon aria-hidden="true" />
          </ToolbarButton>
          <ToolbarButton
            aria-label="Próximo período"
            onClick={() => setAnchor(shiftAppointmentDate(anchor, mode, 1))}
            render={<Button size="icon-sm" variant="ghost" />}
          >
            <CaretRightIcon aria-hidden="true" />
          </ToolbarButton>
          <Text
            aria-live="polite"
            className="min-w-0 first-letter:uppercase"
            render={<p />}
            size="sm"
            truncate
            weight="medium"
          >
            {formatAppointmentPeriod(anchor, mode)}
          </Text>
        </div>
      }
      right={<Action label="Novo compromisso" onClick={ignore} />}
    />
  )
}
