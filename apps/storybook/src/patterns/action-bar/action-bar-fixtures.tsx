import {
  ArchiveIcon,
  PaperPlaneRightIcon,
  TrashIcon,
} from '@phosphor-icons/react'
import type { Decorator } from '@storybook/react-vite'
import type {
  ActionBarGroup,
  ActionBarItem,
  ActionBarProps,
} from '@tc96/patterns'

export interface DraftRow {
  id: string
}

export const actionBarControls = {
  include: [
    'selectedCount',
    'movable',
    'notice',
  ] satisfies (keyof ActionBarProps)[],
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
