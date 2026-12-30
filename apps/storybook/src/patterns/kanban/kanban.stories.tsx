import {
  CalendarBlankIcon,
  DotsThreeIcon,
  FileTextIcon,
  RadioButtonIcon,
} from '@phosphor-icons/react'
import {
  KanbanBadge,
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
  KanbanCardSkeleton,
  KanbanCardTitle,
  KanbanColumn,
  type KanbanColumnData,
  KanbanColumnSelector,
  KanbanColumnSettings,
  KanbanView,
  PersonProperty,
} from '@tc96/patterns'
import { Button } from '@tc96/primitives/button'
import { Menu, MenuItem, MenuPopup, MenuTrigger } from '@tc96/primitives/menu'
import { useState } from 'react'
import preview from '../../../.storybook/preview'
import type { CollectionItem } from '../collection/fixtures/default-collection'
import { personOptions } from '../collection/fixtures/task-fields'
import {
  kanbanColumnActionsPtBr,
  kanbanViewPtBr,
} from './fixtures/kanban-texts.ts'
import { applyCardMove, boardColumns } from './kanban-data.ts'
import { KanbanCanvas, kanbanControls } from './kanban-fixtures.tsx'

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
        <KanbanCardAction>
          <Menu>
            <MenuTrigger
              render={
                <KanbanCardActionButton
                  aria-label={`Mais ações de ${card.title}`}
                  size="icon"
                />
              }
            >
              <DotsThreeIcon aria-hidden className="size-4" />
            </MenuTrigger>
            <MenuPopup align="end">
              <MenuItem>Editar</MenuItem>
              <MenuItem>Duplicar</MenuItem>
            </MenuPopup>
          </Menu>
        </KanbanCardAction>
      </KanbanCardHeader>
      <KanbanCardBody>
        <KanbanCardField>
          <KanbanCardFieldLabel>
            <RadioButtonIcon aria-hidden />
            <span className="truncate">Campo</span>
          </KanbanCardFieldLabel>
          <KanbanCardFieldValue>Valor</KanbanCardFieldValue>
        </KanbanCardField>
        <KanbanCardField>
          <KanbanCardFieldLabel>
            <CalendarBlankIcon aria-hidden />
            <span className="truncate">Prazo</span>
          </KanbanCardFieldLabel>
          <KanbanCardFieldValue>20 nov.</KanbanCardFieldValue>
        </KanbanCardField>
      </KanbanCardBody>
      <KanbanCardFooter>
        <KanbanCardControl className="min-w-0 flex-1">
          <Menu>
            <MenuTrigger
              render={
                <Button
                  aria-label={`Notas de ${card.title}: 1`}
                  size="sm"
                  variant="secondary"
                />
              }
            >
              <FileTextIcon aria-hidden />
              <span>1</span>
            </MenuTrigger>
            <MenuPopup align="start">
              <MenuItem>Criar nota</MenuItem>
              <MenuItem>Ver notas</MenuItem>
            </MenuPopup>
          </Menu>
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
  parameters: { controls: kanbanControls },
  subcomponents: {
    KanbanBadge,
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
    KanbanCardSkeleton,
    KanbanCardTitle,
    KanbanColumn,
    KanbanColumnSelector,
    KanbanColumnSettings,
  },
  tags: ['autodocs'],
  title: 'Patterns/Kanban',
})

export const Default = meta.story({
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
})
