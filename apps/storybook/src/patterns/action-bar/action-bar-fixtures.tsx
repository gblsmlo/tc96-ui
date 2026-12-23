import {
  ArchiveIcon,
  PaperPlaneRightIcon,
  TrashIcon,
} from '@phosphor-icons/react'
import type { Decorator } from '@storybook/react-vite'
import {
  ActionBar,
  type ActionBarContext,
  type ActionBarGroup,
  type ActionBarItem,
  type ActionBarProps,
} from '@tc96/patterns'
import { actionBarPtBr } from '../../vocabulary/pt-br/patterns/action-bar.ts'

export interface DraftRow {
  id: string
}

export type ActionHandler = (
  action: string,
  context: ActionBarContext<DraftRow>,
) => void

export type ActionBarStoryArgs = ActionBarProps<DraftRow> & {
  firstActionVariant?: NonNullable<ActionBarItem['variant']>
  onAction?: ActionHandler
}

export const draftRows = (count: number): DraftRow[] =>
  Array.from({ length: Math.max(count, 0) }, (_, index) => ({
    id: `draft-${index + 1}`,
  }))

export const mixedNotice =
  'Só publicações sem processo são vinculadas ou descartadas juntas.'

export const positionKey = 'storybook:action-bar:position'

export const ActionBarCanvas: Decorator = (Story) => (
  <div className="px-16 pt-80 pb-16">
    <Story />
  </div>
)

const sendAction: ActionBarItem<DraftRow> = {
  icon: <PaperPlaneRightIcon aria-hidden="true" />,
  id: 'send',
  label: 'Enviar',
}

const archiveAction: ActionBarItem<DraftRow> = {
  icon: <ArchiveIcon aria-hidden="true" />,
  id: 'archive',
  label: 'Arquivar',
}

const moreAction: ActionBarItem<DraftRow> = {
  id: 'more',
  label: 'Mais opções',
  submenu: [
    {
      id: 'organize',
      items: [
        { id: 'duplicate', label: 'Duplicar' },
        { id: 'move', label: 'Mover para…' },
      ],
    },
    {
      id: 'danger',
      items: [
        {
          icon: <TrashIcon aria-hidden="true" />,
          id: 'delete',
          label: 'Excluir',
          variant: 'destructive',
        },
      ],
    },
  ],
}

export const actionBarActions: ActionBarGroup<DraftRow>[] = [
  { id: 'main', items: [sendAction, archiveAction] },
  { id: 'more', items: [moreAction] },
]

export const actionsWithoutSubmenu: ActionBarGroup<DraftRow>[] = [
  { id: 'main', items: [sendAction, archiveAction] },
]

export const actionsWithoutIcons: ActionBarGroup<DraftRow>[] = [
  {
    id: 'main',
    items: [
      { id: 'send', label: 'Enviar' },
      { id: 'archive', label: 'Arquivar' },
    ],
  },
  {
    id: 'more',
    items: [
      {
        id: 'more',
        label: 'Mais opções',
        submenu: [
          {
            id: 'organize',
            items: [
              { id: 'duplicate', label: 'Duplicar' },
              { id: 'move', label: 'Mover para…' },
            ],
          },
          {
            id: 'danger',
            items: [{ id: 'delete', label: 'Excluir', variant: 'destructive' }],
          },
        ],
      },
    ],
  },
]

export const actionsWithShortcuts: ActionBarGroup<DraftRow>[] = [
  {
    id: 'main',
    items: [
      { ...sendAction, shortcut: 'S' },
      { ...archiveAction, shortcut: 'E' },
    ],
  },
  {
    id: 'more',
    items: [
      {
        ...moreAction,
        submenu: [
          {
            id: 'organize',
            items: [
              { id: 'duplicate', label: 'Duplicar', shortcut: 'D' },
              { id: 'move', label: 'Mover para…', shortcut: 'V' },
            ],
          },
          {
            id: 'danger',
            items: [
              {
                icon: <TrashIcon aria-hidden="true" />,
                id: 'delete',
                label: 'Excluir',
                shortcut: '#',
                variant: 'destructive',
              },
            ],
          },
        ],
      },
    ],
  },
]

export const actionsWithGroupLabels: ActionBarGroup<DraftRow>[] = [
  { id: 'main', items: [sendAction, archiveAction], label: 'Principais' },
  {
    id: 'more',
    items: [
      {
        id: 'more',
        label: 'Mais opções',
        submenu: [
          {
            id: 'organize',
            items: [
              { id: 'duplicate', label: 'Duplicar' },
              { id: 'move', label: 'Mover para…' },
            ],
            label: 'Organizar',
          },
          {
            id: 'danger',
            items: [
              {
                icon: <TrashIcon aria-hidden="true" />,
                id: 'delete',
                label: 'Excluir',
                variant: 'destructive',
              },
            ],
            label: 'Remover',
          },
        ],
      },
    ],
    label: 'Mais',
  },
]

export const actionsWithNestedSubmenu: ActionBarGroup<DraftRow>[] = [
  {
    id: 'more',
    items: [
      {
        id: 'more-actions',
        label: 'Mais ações',
        submenu: [
          {
            items: [
              {
                id: 'priority',
                label: 'Prioridade',
                submenu: [
                  {
                    items: [
                      { id: 'priority-high', label: 'Alta' },
                      { id: 'priority-low', label: 'Baixa' },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
]

export const actionsWithDisabledSend: ActionBarGroup<DraftRow>[] = [
  {
    id: 'main',
    items: [{ ...sendAction, disabled: true }, archiveAction],
  },
  { id: 'more', items: [moreAction] },
]

export const actionsWithDisabledMore: ActionBarGroup<DraftRow>[] = [
  { id: 'main', items: [sendAction, archiveAction] },
  { id: 'more', items: [{ ...moreAction, disabled: true }] },
]

export const actionsWithDisabledMove: ActionBarGroup<DraftRow>[] = [
  { id: 'main', items: [sendAction, archiveAction] },
  {
    id: 'more',
    items: [
      {
        id: 'more',
        label: 'Mais opções',
        submenu: [
          {
            id: 'organize',
            items: [
              { id: 'duplicate', label: 'Duplicar' },
              { disabled: true, id: 'move', label: 'Mover para…' },
            ],
          },
          {
            id: 'danger',
            items: [
              {
                icon: <TrashIcon aria-hidden="true" />,
                id: 'delete',
                label: 'Excluir',
                variant: 'destructive',
              },
            ],
          },
        ],
      },
    ],
  },
]

export const actionBarArgs: ActionBarStoryArgs = {
  actions: actionBarActions,
  selectedCount: 1,
  selectedRows: draftRows(1),
}

const wireItem = (
  item: ActionBarItem<DraftRow>,
  onAction: ActionHandler,
): ActionBarItem<DraftRow> => {
  if (item.submenu) {
    return {
      ...item,
      submenu: item.submenu.map((group) => ({
        ...group,
        items: group.items.map((child) => wireItem(child, onAction)),
      })),
    }
  }
  return {
    ...item,
    onSelect: (context) => onAction(item.id ?? item.label, context),
  }
}

const withFirstActionVariant = (
  actions: ActionBarGroup<DraftRow>[],
  variant: NonNullable<ActionBarItem['variant']>,
): ActionBarGroup<DraftRow>[] => {
  const [first, ...rest] = actions
  if (!first) return actions
  const [head, ...tail] = first.items
  if (!head) return actions
  return [{ ...first, items: [{ ...head, variant }, ...tail] }, ...rest]
}

export const ComposedActionBar = ({
  actions,
  firstActionVariant,
  onAction,
  selectedCount,
  selectedRows,
  ...props
}: Readonly<ActionBarStoryArgs>) => {
  const rows = selectedRows ?? draftRows(selectedCount)
  const nextActions = firstActionVariant
    ? withFirstActionVariant(actions, firstActionVariant)
    : actions

  return (
    <ActionBar
      {...actionBarPtBr}
      {...props}
      actions={
        onAction
          ? nextActions.map((group) => ({
              ...group,
              items: group.items.map((item) => wireItem(item, onAction)),
            }))
          : nextActions
      }
      selectedCount={selectedCount}
      selectedRows={rows}
    />
  )
}

export const NarrowActionBar = (args: Readonly<ActionBarStoryArgs>) => (
  <div className="flex w-96 flex-col items-center">
    <ComposedActionBar {...args} />
  </div>
)
