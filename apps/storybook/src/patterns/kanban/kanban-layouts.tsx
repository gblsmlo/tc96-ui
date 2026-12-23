import {
  type KanbanCardMove,
  type KanbanColumnData,
  KanbanView,
} from '@tc96/patterns'
import { useEffect, useState } from 'react'
import { sleep } from '../../test-utils/sleep'
import {
  type Deal,
  type DealStage,
  initialDeals,
} from '../collection/fixtures/deals'
import type { CollectionItem } from '../collection/fixtures/default-collection'
import { projectTaskColumns } from '../collection/fixtures/kanban-tasks'
import { DealCard } from '../collection/fixtures/pipeline-usage'
import {
  renderTaskKanbanCard,
  useTasks,
} from '../collection/fixtures/task-renderers'
import { isStatus } from '../collection/fixtures/tasks'
import { SampleKanbanCard } from '../kanban-card/kanban-card-layouts.tsx'
import { type KanbanControls, kanbanControlArgs } from './kanban-controls.ts'
import {
  applyCardMove,
  boardColumns,
  columnColorOptions,
  dealCardAnatomy,
  taskCardAnatomy,
} from './kanban-data.ts'
import {
  kanbanColumnActionsPtBr,
  kanbanViewPtBr,
} from '../../vocabulary/pt-br/patterns/kanban.ts'

export function useSimulatedLoading(delay: number | undefined) {
  const [loading, setLoading] = useState(delay !== undefined)

  useEffect(() => {
    if (delay === undefined) return
    let active = true
    sleep(delay).then(() => {
      if (active) setLoading(false)
    })
    return () => {
      active = false
    }
  }, [delay])

  return loading
}

const ignore = () => undefined

export interface ComposedKanbanProps extends KanbanControls {
  onRecordAdd?: (columnId: string) => void
  onCollapsedGroupIdsChange?: (groupIds: readonly string[]) => void
  onColorChange?: (columnId: string, color: string) => void
  onRecordMove?: (
    move: KanbanCardMove<CollectionItem>,
  ) => boolean | Promise<boolean>
}

export function ComposedKanban({
  addAction,
  collapsed,
  description,
  emptyGroupLabel,
  fields,
  footer,
  hidden,
  loading,
  menu,
  onRecordAdd = ignore,
  onCollapsedGroupIdsChange,
  onColorChange,
  onRecordMove,
  openTrigger,
  settingsAction,
}: Readonly<ComposedKanbanProps>) {
  const [columns, setColumns] = useState(boardColumns)
  const [collapsedIds, setCollapsedIds] = useState<readonly string[]>([])
  const firstColumnId = columns[0]?.id
  const lastColumnId = columns.at(-1)?.id
  const collapsedGroupIds =
    collapsed && firstColumnId && !collapsedIds.includes(firstColumnId)
      ? [...collapsedIds, firstColumnId]
      : collapsedIds
  const shownColumns = columns.map(
    (column): KanbanColumnData<CollectionItem> => ({
      ...column,
      hidden: hidden && column.id === lastColumnId,
    }),
  )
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
      columns={shownColumns}
      {...(settingsAction
        ? {
            onCollapsedGroupIdsChange: (groupIds: readonly string[]) => {
              onCollapsedGroupIdsChange?.(groupIds)
              setCollapsedIds(groupIds)
            },
          }
        : {})}
      emptyGroupLabel={emptyGroupLabel}
      getRecordLabel={(card) => card.title}
      getGroupActions={(column) =>
        addAction || settingsAction
          ? { ...actions, ...kanbanColumnActionsPtBr(column.title) }
          : undefined
      }
      getKey={(card) => card.id}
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
        <SampleKanbanCard
          card={card}
          description={description}
          dimmed={false}
          display="full"
          fields={fields}
          footer={footer}
          menu={menu}
          openTrigger={openTrigger}
          selected={false}
        />
      )}
    />
  )
}

export function DataMovedBoard({
  onRecordMove,
}: Readonly<Required<Pick<ComposedKanbanProps, 'onRecordMove'>>>) {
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
        <SampleKanbanCard
          card={card}
          description={false}
          dimmed={false}
          display="full"
          fields={false}
          footer={false}
          menu={false}
          openTrigger={false}
          selected={false}
        />
      )}
    />
  )
}

export function LoadingSampleBoard({
  loadingFor,
}: Readonly<{ loadingFor: number }>) {
  const loading = useSimulatedLoading(loadingFor)

  return <ComposedKanban {...kanbanControlArgs} loading={loading} />
}

export function TaskBoard({
  loadingFor,
  onRecordAdd = ignore,
}: Readonly<{
  loadingFor?: number
  onRecordAdd?: (columnId: string) => void
}>) {
  const loading = useSimulatedLoading(loadingFor)
  const { tasks, updateTask } = useTasks()

  return (
    <KanbanView
      {...kanbanViewPtBr}
      columns={projectTaskColumns(tasks)}
      getRecordLabel={(task) => task.title}
      getGroupActions={(column) => ({
        ...kanbanColumnActionsPtBr(column.title),
        onRecordAdd,
      })}
      getKey={(task) => task.id}
      loading={loading}
      loadingAnatomy={taskCardAnatomy}
      loadingLabel="Carregando tarefa"
      onRecordMove={({ card, targetColumnId }) => {
        if (!isStatus(targetColumnId)) return false
        updateTask(card.id, { status: targetColumnId })
        return true
      }}
      renderRecord={renderTaskKanbanCard(updateTask)}
    />
  )
}

export function DealColumn({
  loadingFor,
  onOpen,
}: Readonly<{ loadingFor?: number; onOpen: () => void }>) {
  const loading = useSimulatedLoading(loadingFor)
  const [deal, setDeal] = useState<Deal>(initialDeals[0] as Deal)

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
          onStageChange={(stage: DealStage) =>
            setDeal((previous) => ({ ...previous, stage }))
          }
        />
      )}
    />
  )
}
