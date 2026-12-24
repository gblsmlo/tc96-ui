import {
  CalendarBlankIcon,
  FileTextIcon,
  RadioButtonIcon,
} from '@phosphor-icons/react'
import type { Decorator } from '@storybook/react-vite'
import {
  KanbanCard,
  KanbanCardBody,
  KanbanCardControl,
  KanbanCardDescription,
  type KanbanCardDisplay,
  KanbanCardFooter,
  KanbanCardHeader,
  type KanbanCardMove,
  KanbanCardOpenTrigger,
  KanbanCardTitle,
  type KanbanColumnData,
  KanbanView,
  PersonProperty,
  projectCollection,
} from '@tc96/patterns'
import { useEffect, useState } from 'react'
import { sleep } from '../../test-utils/sleep'
import {
  kanbanColumnActionsPtBr,
  kanbanViewPtBr,
} from '../../vocabulary/pt-br/patterns/kanban.ts'
import {
  createDealCollection,
  type Deal,
  type DealStage,
  initialDeals,
  isDealStage,
  STAGE_COLOR,
} from '../collection/fixtures/deals'
import type { CollectionItem } from '../collection/fixtures/default-collection'
import {
  CardCountMenu,
  CardField,
  CardMenu,
} from '../collection/fixtures/kanban-card-parts'
import { projectTaskColumns } from '../collection/fixtures/kanban-tasks'
import { DealCard } from '../collection/fixtures/pipeline-usage'
import { personOptions } from '../collection/fixtures/task-fields'
import {
  renderTaskKanbanCard,
  useTasks,
} from '../collection/fixtures/task-renderers'
import { isStatus } from '../collection/fixtures/tasks'
import {
  applyCardMove,
  boardColumns,
  columnColorOptions,
  dealCardAnatomy,
  LOAD_DELAY,
  taskCardAnatomy,
} from './kanban-data.ts'

interface CardControls {
  description: boolean
  dimmed?: boolean
  display?: KanbanCardDisplay
  fields: boolean
  footer: boolean
  menu: boolean
  openTrigger: boolean
  selected?: boolean
}

export interface KanbanStoryArgs extends CardControls {
  addAction: boolean
  collapsed?: boolean
  emptyGroupLabel: string
  hidden?: boolean
  loading?: boolean
  settingsAction?: boolean
}

export const kanbanArgs: KanbanStoryArgs = {
  addAction: true,
  description: true,
  emptyGroupLabel: 'Nenhum card nesta coluna.',
  fields: true,
  footer: true,
  menu: true,
  openTrigger: true,
}

export const kanbanArgTypes = {
  collapsed: { control: 'boolean' },
  dimmed: { control: 'boolean' },
  display: { control: 'radio', options: ['full', 'minimal'] },
  hidden: { control: 'boolean' },
  loading: { control: 'boolean' },
  selected: { control: 'boolean' },
  settingsAction: { control: 'boolean' },
} as const

export const KanbanCanvas: Decorator = (Story) => (
  <div className="h-[44rem] w-full max-w-6xl min-w-0 p-4">
    <Story />
  </div>
)

const ignore = () => undefined

function SampleCard({
  card,
  description,
  dimmed,
  display,
  fields,
  footer,
  menu,
  onOpen = ignore,
  openTrigger,
  selected,
}: Readonly<CardControls & { card: CollectionItem; onOpen?: () => void }>) {
  return (
    <KanbanCard
      dimmed={dimmed}
      display={display}
      interactive={openTrigger}
      selected={selected}
    >
      {openTrigger ? (
        <KanbanCardOpenTrigger
          aria-label={`Abrir ${card.title}`}
          onClick={onOpen}
        />
      ) : null}
      <KanbanCardHeader>
        <KanbanCardTitle>{card.title}</KanbanCardTitle>
        {description ? (
          <KanbanCardDescription>
            Descrição curta do card.
          </KanbanCardDescription>
        ) : null}
        {menu ? (
          <CardMenu
            items={[{ label: 'Editar' }, { label: 'Duplicar' }]}
            label={`Mais ações de ${card.title}`}
          />
        ) : null}
      </KanbanCardHeader>
      {fields ? (
        <KanbanCardBody>
          <CardField icon={<RadioButtonIcon aria-hidden />} label="Campo">
            Valor
          </CardField>
          <CardField icon={<CalendarBlankIcon aria-hidden />} label="Prazo">
            20 nov.
          </CardField>
        </KanbanCardBody>
      ) : null}
      {footer ? (
        <KanbanCardFooter>
          <KanbanCardControl className="min-w-0 flex-1">
            <CardCountMenu
              count={1}
              icon={<FileTextIcon aria-hidden />}
              items={[{ label: 'Criar nota' }, { label: 'Ver notas' }]}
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
      ) : null}
    </KanbanCard>
  )
}

export type AnswerMove = (
  move: KanbanCardMove<CollectionItem>,
) => boolean | Promise<boolean>

export interface ComposedKanbanProps extends KanbanStoryArgs {
  onCollapsedGroupIdsChange?: (groupIds: readonly string[]) => void
  onColorChange?: (columnId: string, color: string) => void
  onOpen?: () => void
  onRecordAdd?: (columnId: string) => void
  onRecordMove?: AnswerMove
}

export function ComposedKanban({
  addAction,
  collapsed,
  description,
  dimmed,
  display,
  emptyGroupLabel,
  fields,
  footer,
  hidden,
  loading,
  menu,
  onCollapsedGroupIdsChange,
  onColorChange,
  onOpen,
  onRecordAdd = ignore,
  onRecordMove,
  openTrigger,
  selected,
  settingsAction,
}: Readonly<ComposedKanbanProps>) {
  const [columns, setColumns] = useState(boardColumns)
  const [collapsedIds, setCollapsedIds] = useState<readonly string[]>([])
  const firstColumnId = boardColumns[0]?.id
  const firstCardId = boardColumns[0]?.cards[0]?.id
  const lastColumnId = boardColumns.at(-1)?.id
  const collapsedGroupIds =
    collapsed && firstColumnId && !collapsedIds.includes(firstColumnId)
      ? [...collapsedIds, firstColumnId]
      : collapsedIds
  const actions = {
    ...(addAction ? { onRecordAdd } : {}),
    ...(settingsAction
      ? {
          colorOptions: columnColorOptions,
          onColorChange: (columnId: string, color: string) => {
            onColorChange?.(columnId, color)
            setColumns((current) =>
              current.map((column) =>
                column.id === columnId ? { ...column, color } : column,
              ),
            )
          },
        }
      : {}),
  }

  return (
    <KanbanView<CollectionItem>
      {...kanbanViewPtBr}
      collapsedGroupIds={collapsedGroupIds}
      columns={columns.map((column) => ({
        ...column,
        hidden: hidden && column.id === lastColumnId,
      }))}
      {...(settingsAction
        ? {
            onCollapsedGroupIdsChange: (groupIds: readonly string[]) => {
              onCollapsedGroupIdsChange?.(groupIds)
              setCollapsedIds(groupIds)
            },
          }
        : {})}
      emptyGroupLabel={emptyGroupLabel}
      getGroupActions={(column) =>
        addAction || settingsAction
          ? { ...actions, ...kanbanColumnActionsPtBr(column.title) }
          : undefined
      }
      getKey={(card) => card.id}
      getRecordLabel={(card) => card.title}
      loading={loading}
      loadingAnatomy={{
        assignee: footer,
        counts: footer ? 1 : 0,
        descriptionLines: description ? 1 : 0,
        fields: fields ? 2 : 0,
        menu,
      }}
      loadingCount={2}
      loadingLabel="Carregando card"
      onRecordMove={(move) => {
        const settle = (accepted: boolean) => {
          if (accepted) setColumns((current) => applyCardMove(current, move))
          return accepted
        }
        const answer = onRecordMove?.(move) ?? true
        return typeof answer === 'boolean'
          ? settle(answer)
          : answer.then(settle)
      }}
      renderRecord={(card) => (
        <SampleCard
          card={card}
          description={description}
          dimmed={dimmed && card.id === firstCardId}
          display={display}
          fields={fields}
          footer={footer}
          menu={menu}
          onOpen={onOpen}
          openTrigger={openTrigger}
          selected={selected && card.id === firstCardId}
        />
      )}
    />
  )
}

export function DataMovedKanban({
  onRecordMove,
}: Readonly<{ onRecordMove: AnswerMove }>) {
  const [columns, setColumns] = useState(boardColumns)

  return (
    <KanbanView<CollectionItem>
      {...kanbanViewPtBr}
      columns={columns}
      getGroupActions={(column) => ({
        ...kanbanColumnActionsPtBr(column.title),
        onRecordAdd: ignore,
      })}
      getKey={(card) => card.id}
      getRecordLabel={(card) => card.title}
      onRecordMove={(move) => {
        setColumns(applyCardMove(columns, move))
        void Promise.resolve(onRecordMove(move)).then((accepted) => {
          if (!accepted) setColumns(columns)
        })
        return false
      }}
      renderRecord={(card) => (
        <SampleCard
          card={card}
          description={false}
          fields={false}
          footer={false}
          menu={false}
          openTrigger={false}
        />
      )}
    />
  )
}

export function TaskKanban() {
  const { tasks, updateTask } = useTasks()

  return (
    <KanbanView
      {...kanbanViewPtBr}
      columns={projectTaskColumns(tasks)}
      getGroupActions={(column) => ({
        ...kanbanColumnActionsPtBr(column.title),
        onRecordAdd: ignore,
      })}
      getKey={(task) => task.id}
      getRecordLabel={(task) => task.title}
      loadingAnatomy={taskCardAnatomy}
      onRecordMove={({ card, targetColumnId }) => {
        if (!isStatus(targetColumnId)) return false
        updateTask(card.id, { status: targetColumnId })
        return true
      }}
      renderRecord={renderTaskKanbanCard(updateTask)}
    />
  )
}

const dealColumns = (deals: readonly Deal[]): KanbanColumnData<Deal>[] =>
  projectCollection(createDealCollection(deals), 'stage').map((group) => ({
    cards: [...group.records],
    color: STAGE_COLOR[group.value as DealStage],
    count: group.count,
    id: group.value ?? group.id,
    title: group.label,
  }))

export function DealKanban() {
  const [deals, setDeals] = useState<readonly Deal[]>(initialDeals)
  const updateDeal = (id: string, change: Partial<Deal>) =>
    setDeals((current) =>
      current.map((deal) => (deal.id === id ? { ...deal, ...change } : deal)),
    )

  return (
    <KanbanView<Deal>
      {...kanbanViewPtBr}
      columns={dealColumns(deals)}
      getGroupActions={(column) => ({
        ...kanbanColumnActionsPtBr(column.title),
        onRecordAdd: ignore,
      })}
      getKey={(deal) => deal.id}
      getRecordLabel={(deal) => deal.company}
      onRecordMove={({ card, targetColumnId }) => {
        if (!isDealStage(targetColumnId)) return false
        updateDeal(card.id, { stage: targetColumnId })
        return true
      }}
      renderRecord={(deal) => (
        <DealCard
          deal={deal}
          onOpen={ignore}
          onOwnerChange={(ownerId) => updateDeal(deal.id, { ownerId })}
          onStageChange={(stage) => updateDeal(deal.id, { stage })}
        />
      )}
    />
  )
}

function useSimulatedLoading(enabled: boolean) {
  const [loading, setLoading] = useState(enabled)

  useEffect(() => {
    if (!enabled) return
    let active = true
    sleep(LOAD_DELAY).then(() => {
      if (active) setLoading(false)
    })
    return () => {
      active = false
    }
  }, [enabled])

  return loading
}

export function LoadingKanban() {
  return <ComposedKanban {...kanbanArgs} loading={useSimulatedLoading(true)} />
}

export function DealColumn({
  loadsFirst = false,
  onOpen,
}: Readonly<{ loadsFirst?: boolean; onOpen: () => void }>) {
  const loading = useSimulatedLoading(loadsFirst)
  const [deal, setDeal] = useState(initialDeals[0] as Deal)

  return (
    <KanbanView<Deal>
      {...kanbanViewPtBr}
      columns={[{ cards: [deal], count: 1, id: 'deals', title: 'Negócios' }]}
      getKey={(current) => current.id}
      loading={loading}
      loadingAnatomy={dealCardAnatomy}
      loadingLabel="Carregando negócio"
      renderRecord={(current) => (
        <DealCard
          deal={current}
          onOpen={onOpen}
          onOwnerChange={(ownerId) =>
            setDeal((previous) => ({ ...previous, ownerId }))
          }
          onStageChange={(stage) =>
            setDeal((previous) => ({ ...previous, stage }))
          }
        />
      )}
    />
  )
}
