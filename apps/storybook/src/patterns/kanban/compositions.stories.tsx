import {
  CalendarBlankIcon,
  CellSignalFullIcon,
  ChatCircleIcon,
  ClockIcon,
  DotsThreeIcon,
  FileTextIcon,
  ListChecksIcon,
  MoneyIcon,
  RadioButtonIcon,
} from '@phosphor-icons/react'
import { formatDate } from '@tc96/core/helpers/date'
import { formatAmount } from '@tc96/core/helpers/format'
import { properties as ptBRPropertyLabels } from '@tc96/locales/pt-BR/patterns/properties'
import {
  DateProperty,
  KanbanCard,
  KanbanCardAction,
  KanbanCardActionButton,
  KanbanCardBody,
  KanbanCardControl,
  KanbanCardDescription,
  KanbanCardField,
  KanbanCardFieldLabel,
  KanbanCardFieldValue,
  KanbanCardFooter,
  KanbanCardHeader,
  KanbanCardOpenTrigger,
  type KanbanCardProps,
  KanbanCardTitle,
  type KanbanColumnData,
  KanbanView,
  PersonProperty,
  SelectProperty,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { propertyIcons } from '@tc96/primitives/lib/vocabulary'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import { type ReactNode, useState } from 'react'
import preview from '../../../.storybook/preview'
import {
  type Deal,
  initialDeals,
  isDealStage,
  stageOptions,
} from '../collection/fixtures/deals'
import type { CollectionItem } from '../collection/fixtures/default-collection'
import { projectTaskColumns } from '../collection/fixtures/kanban-tasks'
import {
  dueOf,
  moveDue,
  personOptions,
  type TaskChange,
} from '../collection/fixtures/task-fields'
import {
  initialTasks,
  isPriority,
  isStatus,
  NOW,
  priorityOptions,
  statusOptions,
  type Task,
  TIME_ZONE,
} from '../collection/fixtures/tasks'
import {
  kanbanColumnActionsPtBr,
  kanbanViewPtBr,
} from './fixtures/kanban-texts.ts'
import { applyCardMove, boardColumns, dealColumns } from './kanban-data.ts'
import { KanbanCanvas, kanbanControls } from './kanban-fixtures.tsx'

function CardMenu({
  items,
  label,
}: Readonly<{ items: readonly string[]; label: string }>) {
  return (
    <KanbanCardAction>
      <Menu>
        <MenuTrigger
          render={<KanbanCardActionButton aria-label={label} size="icon" />}
        >
          <DotsThreeIcon aria-hidden className="size-4" />
        </MenuTrigger>
        <MenuPopup align="end">
          {items.map((item) => (
            <MenuItem key={item}>{item}</MenuItem>
          ))}
        </MenuPopup>
      </Menu>
    </KanbanCardAction>
  )
}

function CardCount({
  icon,
  items,
  label,
}: Readonly<{ icon: ReactNode; items: readonly string[]; label: string }>) {
  return (
    <Menu>
      <MenuTrigger
        render={<Button aria-label={label} size="sm" variant="secondary" />}
      >
        {icon}
        <span>1</span>
      </MenuTrigger>
      <MenuPopup align="start">
        {items.map((item) => (
          <MenuItem key={item}>{item}</MenuItem>
        ))}
      </MenuPopup>
    </Menu>
  )
}

function CardField({
  children,
  icon,
  interactive,
  label,
}: Readonly<{
  children: ReactNode
  icon: ReactNode
  interactive?: boolean
  label: string
}>) {
  return (
    <KanbanCardField>
      <KanbanCardFieldLabel>
        {icon}
        <span className="truncate">{label}</span>
      </KanbanCardFieldLabel>
      <KanbanCardFieldValue interactive={interactive}>
        {children}
      </KanbanCardFieldValue>
    </KanbanCardField>
  )
}

function ItemCard({
  card,
  ...props
}: Readonly<Omit<KanbanCardProps, 'children'> & { card: CollectionItem }>) {
  return (
    <KanbanCard interactive {...props}>
      <KanbanCardOpenTrigger
        aria-label={`Abrir ${card.title}`}
        onClick={() => undefined}
      />
      <KanbanCardHeader>
        <KanbanCardTitle>{card.title}</KanbanCardTitle>
        <KanbanCardDescription>Descrição curta do card.</KanbanCardDescription>
        <CardMenu
          items={['Editar', 'Duplicar']}
          label={`Mais ações de ${card.title}`}
        />
      </KanbanCardHeader>
      <KanbanCardBody>
        <CardField icon={<RadioButtonIcon aria-hidden />} label="Campo">
          Valor
        </CardField>
        <CardField icon={<CalendarBlankIcon aria-hidden />} label="Prazo">
          20 nov.
        </CardField>
      </KanbanCardBody>
      <KanbanCardFooter>
        <KanbanCardControl className="min-w-0 flex-1">
          <CardCount
            icon={<FileTextIcon aria-hidden />}
            items={['Criar nota', 'Ver notas']}
            label={`Notas de ${card.title}: 1`}
          />
        </KanbanCardControl>
        <KanbanCardControl className="ml-auto">
          <PersonProperty
            ariaLabel="Responsável"
            avatarSize="sm"
            display="avatar"
            options={personOptions}
            placeholder="Sem responsável"
            readOnly
            value="ana"
            variant="plain"
          />
        </KanbanCardControl>
      </KanbanCardFooter>
    </KanbanCard>
  )
}

function TaskCard({
  onChange,
  task,
}: Readonly<{ onChange: (change: TaskChange) => void; task: Task }>) {
  return (
    <KanbanCard interactive>
      <KanbanCardHeader>
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <KanbanCardTitle className="min-w-0 flex-1 truncate">
            {task.title}
          </KanbanCardTitle>
        </div>
        <KanbanCardDescription className="line-clamp-2">
          {task.description}
        </KanbanCardDescription>
        <CardMenu
          items={['Editar tarefa', 'Duplicar tarefa']}
          label="Mais ações da tarefa"
        />
      </KanbanCardHeader>
      <KanbanCardBody>
        <CardField
          icon={<propertyIcons.status aria-hidden />}
          interactive
          label="Status"
        >
          <SelectProperty
            ariaLabel="Status"
            onValueChange={(value) => {
              if (value && isStatus(value)) onChange({ status: value })
            }}
            options={statusOptions}
            value={task.status}
            variant="plain"
          />
        </CardField>
        <CardField
          icon={<CalendarBlankIcon aria-hidden />}
          interactive
          label="Prazo"
        >
          <DateProperty
            allowClear={false}
            ariaLabel="Prazo"
            isOverdue={
              task.status !== 'done' && Date.parse(dueOf(task)) < NOW.getTime()
            }
            labels={ptBRPropertyLabels.date}
            locale="pt-BR"
            onValueChange={(value) => {
              if (value) onChange(moveDue(task, value))
            }}
            timeZone={TIME_ZONE}
            value={dueOf(task)}
            variant="plain"
          />
        </CardField>
        <CardField icon={<ClockIcon aria-hidden />} label="Estimativa">
          {`${task.estimate} h`}
        </CardField>
        <CardField
          icon={<CellSignalFullIcon aria-hidden />}
          interactive
          label="Prioridade"
        >
          <SelectProperty
            ariaLabel="Prioridade"
            onValueChange={(value) => {
              if (value && isPriority(value)) onChange({ priority: value })
            }}
            options={priorityOptions}
            value={task.priority}
            variant="plain"
          />
        </CardField>
      </KanbanCardBody>
      <KanbanCardFooter>
        <KanbanCardControl className="min-w-0 flex-1">
          <CardCount
            icon={<FileTextIcon aria-hidden />}
            items={['Criar nota', 'Ver notas']}
            label="Notas: 1"
          />
          <CardCount
            icon={<ListChecksIcon aria-hidden />}
            items={['Criar subtarefa', 'Ver subtarefas']}
            label="Subtarefas: 1"
          />
          <CardCount
            icon={<ChatCircleIcon aria-hidden />}
            items={['Criar comentário', 'Ver comentários']}
            label="Comentários: 1"
          />
        </KanbanCardControl>
        <KanbanCardControl className="ml-auto">
          <PersonProperty
            ariaLabel="Responsável"
            avatarSize="sm"
            display="avatar"
            onValueChange={(assigneeId) => onChange({ assigneeId })}
            options={personOptions}
            placeholder="Sem responsável"
            value={task.assigneeId}
            variant="plain"
          />
        </KanbanCardControl>
      </KanbanCardFooter>
    </KanbanCard>
  )
}

function DealCard({
  deal,
  onChange,
}: Readonly<{ deal: Deal; onChange: (change: Partial<Deal>) => void }>) {
  return (
    <KanbanCard interactive>
      <KanbanCardOpenTrigger
        aria-label={`Abrir negócio ${deal.company}`}
        onClick={() => undefined}
      />
      <KanbanCardHeader>
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <KanbanCardTitle className="min-w-0 flex-1 truncate">
            {deal.company}
          </KanbanCardTitle>
        </div>
        <KanbanCardDescription>{deal.contact}</KanbanCardDescription>
        <CardMenu
          items={['Editar negócio', 'Duplicar negócio']}
          label="Mais ações do negócio"
        />
      </KanbanCardHeader>
      <KanbanCardBody>
        <CardField
          icon={<RadioButtonIcon aria-hidden />}
          interactive
          label="Etapa"
        >
          <SelectProperty
            ariaLabel="Etapa"
            onValueChange={(value) => {
              if (value && isDealStage(value)) onChange({ stage: value })
            }}
            options={stageOptions}
            value={deal.stage}
            variant="plain"
          />
        </CardField>
        <CardField icon={<CalendarBlankIcon aria-hidden />} label="Prazo">
          <time dateTime={deal.closeDate}>
            {formatDate(new Date(`${deal.closeDate}T12:00:00Z`), 'day', {
              locale: 'pt-BR',
              timeZone: TIME_ZONE,
            })}
          </time>
        </CardField>
        <CardField icon={<MoneyIcon aria-hidden />} label="Valor">
          {formatAmount(deal.value, {
            currency: 'BRL',
            locale: 'pt-BR',
            maximumFractionDigits: 0,
          })}
        </CardField>
      </KanbanCardBody>
      <KanbanCardFooter>
        <KanbanCardControl className="min-w-0 flex-1">
          <CardCount
            icon={<FileTextIcon aria-hidden />}
            items={['Criar nota', 'Ver notas']}
            label="Notas: 1"
          />
          <CardCount
            icon={<ListChecksIcon aria-hidden />}
            items={['Criar tarefa', 'Ver tarefas']}
            label="Tarefas: 1"
          />
          <CardCount
            icon={<ChatCircleIcon aria-hidden />}
            items={['Criar comentário', 'Ver comentários']}
            label="Comentários: 1"
          />
        </KanbanCardControl>
        <KanbanCardControl className="ml-auto">
          <PersonProperty
            ariaLabel="Responsável"
            avatarSize="sm"
            display="avatar"
            onValueChange={(ownerId) => onChange({ ownerId })}
            options={personOptions}
            placeholder="Sem responsável"
            value={deal.ownerId}
            variant="plain"
          />
        </KanbanCardControl>
      </KanbanCardFooter>
    </KanbanCard>
  )
}

const meta = preview.meta({
  args: {
    columns: boardColumns,
    emptyGroupLabel: 'Nenhum card nesta coluna.',
    getGroupActions: (column: KanbanColumnData<CollectionItem>) => ({
      ...kanbanColumnActionsPtBr(column.title),
      onRecordAdd: () => undefined,
    }),
    getKey: (card: CollectionItem) => card.id,
    getRecordLabel: (card: CollectionItem) => card.title,
    getRecordMoveLabel: kanbanViewPtBr.getRecordMoveLabel,
    loadingAnatomy: {
      assignee: true,
      counts: 1,
      descriptionLines: 1,
      fields: 2,
      menu: true,
    },
    loadingLabel: 'Carregando card',
    mobileColumnLabel: kanbanViewPtBr.mobileColumnLabel,
    renderRecord: (card: CollectionItem) => <ItemCard card={card} />,
  },
  component: KanbanView<CollectionItem>,
  decorators: [KanbanCanvas],
  parameters: {
    controls: kanbanControls,
  },
  render: function Render(args) {
    const [columns, setColumns] = useState(args.columns)
    return (
      <KanbanView
        {...args}
        columns={columns}
        onRecordMove={(move) => {
          setColumns((current) => applyCardMove(current, move))
          return true
        }}
      />
    )
  },
  tags: ['!autodocs'],
  title: 'Patterns/Kanban/Compositions',
})

/** For records known by their name alone. */
export const TitleCards = meta.story({
  args: {
    loadingAnatomy: {
      assignee: false,
      counts: 0,
      descriptionLines: 0,
      fields: 0,
      menu: false,
    },
    renderRecord: (card: CollectionItem) => (
      <KanbanCard interactive>
        <KanbanCardOpenTrigger
          aria-label={`Abrir ${card.title}`}
          onClick={() => undefined}
        />
        <KanbanCardHeader>
          <KanbanCardTitle>{card.title}</KanbanCardTitle>
        </KanbanCardHeader>
      </KanbanCard>
    ),
  },
})

/** For many cards on one screen, with one line each. */
export const MinimalCards = meta.story({
  args: {
    renderRecord: (card: CollectionItem) => (
      <ItemCard card={card} display="minimal" />
    ),
  },
})

/** For records the user edits on the card, each field a control. */
export const TaskCards = meta.story({
  parameters: { controls: { disable: true } },
  render: function Render() {
    const [tasks, setTasks] = useState<readonly Task[]>(initialTasks)
    const change = (id: string, next: TaskChange) =>
      setTasks((current) =>
        current.map((task) => (task.id === id ? { ...task, ...next } : task)),
      )
    return (
      <KanbanView<Task>
        columns={projectTaskColumns(tasks)}
        getGroupActions={(column) => ({
          ...kanbanColumnActionsPtBr(column.title),
          onRecordAdd: () => undefined,
        })}
        getKey={(task) => task.id}
        getRecordLabel={(task) => task.title}
        getRecordMoveLabel={kanbanViewPtBr.getRecordMoveLabel}
        mobileColumnLabel={kanbanViewPtBr.mobileColumnLabel}
        onRecordMove={({ card, targetColumnId }) => {
          if (!isStatus(targetColumnId)) return false
          change(card.id, { status: targetColumnId })
          return true
        }}
        renderRecord={(task) => (
          <TaskCard onChange={(next) => change(task.id, next)} task={task} />
        )}
      />
    )
  },
})

/** For records the user follows by stage, date and amount. */
export const DealCards = meta.story({
  parameters: { controls: { disable: true } },
  render: function Render() {
    const [deals, setDeals] = useState<readonly Deal[]>(initialDeals)
    const change = (id: string, next: Partial<Deal>) =>
      setDeals((current) =>
        current.map((deal) => (deal.id === id ? { ...deal, ...next } : deal)),
      )
    return (
      <KanbanView<Deal>
        columns={dealColumns(deals)}
        getGroupActions={(column) => ({
          ...kanbanColumnActionsPtBr(column.title),
          onRecordAdd: () => undefined,
        })}
        getKey={(deal) => deal.id}
        getRecordLabel={(deal) => deal.company}
        getRecordMoveLabel={kanbanViewPtBr.getRecordMoveLabel}
        mobileColumnLabel={kanbanViewPtBr.mobileColumnLabel}
        onRecordMove={({ card, targetColumnId }) => {
          if (!isDealStage(targetColumnId)) return false
          change(card.id, { stage: targetColumnId })
          return true
        }}
        renderRecord={(deal) => (
          <DealCard deal={deal} onChange={(next) => change(deal.id, next)} />
        )}
      />
    )
  },
})
