import {
  CalendarBlankIcon,
  ChatCircleIcon,
  DotsThreeIcon,
  FileTextIcon,
  ListChecksIcon,
  MoneyIcon,
  RadioButtonIcon,
} from '@phosphor-icons/react'
import { formatDate } from '@tc96/core/helpers/date'
import { formatAmount } from '@tc96/core/helpers/format'
import {
  KanbanCard,
  KanbanCardAction,
  KanbanCardActionButton,
  KanbanCardBody,
  KanbanCardControl,
  KanbanCardDescription,
  type KanbanCardDisplay,
  KanbanCardField,
  KanbanCardFieldLabel,
  KanbanCardFieldValue,
  KanbanCardFooter,
  KanbanCardHeader,
  type KanbanCardMove,
  KanbanCardOpenTrigger,
  type KanbanCardProps,
  KanbanCardTitle,
  type KanbanColumnData,
  KanbanView,
  PersonProperty,
  SelectProperty,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import {
  type Dispatch,
  type ReactElement,
  type ReactNode,
  type SetStateAction,
  useState,
} from 'react'
import { useMockedRecords } from '../../mocks/mocked-records.ts'
import {
  type Deal,
  type DealStage,
  initialDeals,
  isDealStage,
  stageOptions,
} from '../collection/fixtures/deals'
import type { CollectionItem } from '../collection/fixtures/default-collection'
import { personOptions } from '../collection/fixtures/task-fields'
import { TIME_ZONE } from '../collection/fixtures/tasks'
import {
  kanbanColumnActionsPtBr,
  kanbanViewPtBr,
} from './fixtures/kanban-texts.ts'
import {
  applyCardMove,
  boardColumns,
  columnColorOptions,
  dealCardAnatomy,
} from './kanban-data.ts'

interface CardMenuItem {
  label: string
  onSelect?: () => void
}

function CardMenuItems({
  items,
}: Readonly<{ items: readonly CardMenuItem[] }>) {
  return items.map((item) => (
    <MenuItem key={item.label} onClick={item.onSelect}>
      {item.label}
    </MenuItem>
  ))
}

function CardMenu({
  items,
  label,
}: Readonly<{ items: readonly CardMenuItem[]; label: string }>): ReactElement {
  return (
    <KanbanCardAction>
      <Menu>
        <MenuTrigger
          render={<KanbanCardActionButton aria-label={label} size="icon" />}
        >
          <DotsThreeIcon aria-hidden className="size-4" />
        </MenuTrigger>
        <MenuPopup align="end">
          <CardMenuItems items={items} />
        </MenuPopup>
      </Menu>
    </KanbanCardAction>
  )
}

function CardCountMenu({
  count,
  icon,
  items,
  label,
}: Readonly<{
  count: number
  icon: ReactNode
  items: readonly CardMenuItem[]
  label: string
}>): ReactElement {
  return (
    <Menu>
      <MenuTrigger
        render={<Button aria-label={label} size="sm" variant="secondary" />}
      >
        {icon}
        <span>{count}</span>
      </MenuTrigger>
      <MenuPopup align="start">
        <CardMenuItems items={items} />
      </MenuPopup>
    </Menu>
  )
}

function CardField({
  children,
  icon,
  interactive = false,
  label,
}: Readonly<{
  children: ReactNode
  icon: ReactNode
  interactive?: boolean
  label: string
}>): ReactElement {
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

const LOCALE = 'pt-BR'

const formatValue = (value: number) =>
  formatAmount(value, {
    currency: 'BRL',
    locale: LOCALE,
    maximumFractionDigits: 0,
  })

function DealCard({
  deal,
  onOpen,
  onOwnerChange,
  onStageChange,
  ...cardProps
}: Readonly<
  Omit<KanbanCardProps, 'children'> & {
    deal: Deal
    onOpen?: () => void
    onOwnerChange: (ownerId: string) => void
    onStageChange: (stage: DealStage) => void
  }
>) {
  const owner = (
    <KanbanCardControl className="ml-auto">
      <PersonProperty
        placeholder="Sem responsável"
        ariaLabel="Responsável"
        avatarSize="sm"
        display="avatar"
        onValueChange={onOwnerChange}
        options={personOptions}
        value={deal.ownerId}
        variant="plain"
      />
    </KanbanCardControl>
  )

  return (
    <KanbanCard interactive={Boolean(onOpen)} {...cardProps}>
      {onOpen ? (
        <KanbanCardOpenTrigger
          aria-label={`Abrir negócio ${deal.company}`}
          onClick={onOpen}
        />
      ) : null}
      <KanbanCardHeader>
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <KanbanCardTitle className="min-w-0 flex-1 truncate">
            {deal.company}
          </KanbanCardTitle>
          {cardProps.display === 'minimal' ? owner : null}
        </div>
        <KanbanCardDescription>{deal.contact}</KanbanCardDescription>
        <CardMenu
          items={[{ label: 'Editar negócio' }, { label: 'Duplicar negócio' }]}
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
              if (value && isDealStage(value)) onStageChange(value)
            }}
            options={stageOptions}
            value={deal.stage}
            variant="plain"
          />
        </CardField>
        <CardField icon={<CalendarBlankIcon aria-hidden />} label="Prazo">
          <time dateTime={deal.closeDate}>
            {formatDate(new Date(`${deal.closeDate}T12:00:00Z`), 'day', {
              locale: LOCALE,
              timeZone: TIME_ZONE,
            })}
          </time>
        </CardField>
        <CardField icon={<MoneyIcon aria-hidden />} label="Valor">
          {formatValue(deal.value)}
        </CardField>
      </KanbanCardBody>
      <KanbanCardFooter>
        <KanbanCardControl className="min-w-0 flex-1">
          <CardCountMenu
            count={1}
            icon={<FileTextIcon aria-hidden />}
            items={[{ label: 'Criar nota' }, { label: 'Ver notas' }]}
            label="Notas: 1"
          />
          <CardCountMenu
            count={1}
            icon={<ListChecksIcon aria-hidden />}
            items={[{ label: 'Criar tarefa' }, { label: 'Ver tarefas' }]}
            label="Tarefas: 1"
          />
          <CardCountMenu
            count={1}
            icon={<ChatCircleIcon aria-hidden />}
            items={[
              { label: 'Criar comentário' },
              { label: 'Ver comentários' },
            ]}
            label="Comentários: 1"
          />
        </KanbanCardControl>
        {owner}
      </KanbanCardFooter>
    </KanbanCard>
  )
}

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

type Board = KanbanColumnData<CollectionItem>[]

export interface ComposedKanbanProps extends KanbanStoryArgs {
  board?: readonly [Board, Dispatch<SetStateAction<Board>>]
  onCollapsedGroupIdsChange?: (groupIds: readonly string[]) => void
  onColorChange?: (columnId: string, color: string) => void
  onOpen?: () => void
  onRecordAdd?: (columnId: string) => void
  onRecordMove?: AnswerMove
}

export function ComposedKanban({
  addAction,
  board,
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
  const local = useState(boardColumns)
  const [columns, setColumns] = board ?? local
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

export const boardPath = '/patterns/board'

export const dealPath = '/patterns/deal'

const emptyBoard: Board = boardColumns.map((column) => ({
  ...column,
  cards: [],
}))

export function LoadingKanban() {
  const { loading, records, update } = useMockedRecords(boardPath, {
    pending: emptyBoard,
  })

  return (
    <ComposedKanban
      {...kanbanArgs}
      board={[
        records,
        (change) =>
          update(typeof change === 'function' ? change : () => change),
      ]}
      loading={loading}
    />
  )
}

export function DealColumn({
  loadsFirst = false,
  onOpen,
}: Readonly<{ loadsFirst?: boolean; onOpen: () => void }>) {
  const {
    loading,
    records: deals,
    update,
  } = useMockedRecords<readonly Deal[]>(dealPath, {
    initial: loadsFirst ? undefined : initialDeals.slice(0, 1),
    pending: [],
  })
  const change = (values: Partial<Deal>) =>
    update((current) => current.map((deal) => ({ ...deal, ...values })))

  return (
    <KanbanView<Deal>
      {...kanbanViewPtBr}
      columns={[
        { cards: [...deals], count: 1, id: 'deals', title: 'Negócios' },
      ]}
      getKey={(current) => current.id}
      loading={loading}
      loadingAnatomy={dealCardAnatomy}
      loadingLabel="Carregando negócio"
      renderRecord={(current) => (
        <DealCard
          deal={current}
          onOpen={onOpen}
          onOwnerChange={(ownerId) => change({ ownerId })}
          onStageChange={(stage) => change({ stage })}
        />
      )}
    />
  )
}
