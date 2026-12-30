import {
  ArchiveIcon,
  PaperPlaneRightIcon,
  TrashIcon,
} from '@phosphor-icons/react'
import { ActionBar } from '@tc96/patterns'
import { fn } from 'storybook/test'
import { ActionBarCanvas, actionBarControls } from './action-bar-fixtures'
import preview from '../../../.storybook/preview'

const meta = preview.meta({
  args: {
    clearSelectionLabel: 'Limpar seleção',
    formatSelection: (count: number) =>
      `${count} ${count === 1 ? 'selecionado' : 'selecionados'}`,
    label: 'Ações dos itens selecionados',
    moveLabel: 'Mover barra de ações',
    onClearSelection: fn(),
    selectedCount: 1,
    selectedRows: [{ id: 'draft-1' }],
  },
  component: ActionBar,
  decorators: [ActionBarCanvas],
  parameters: { controls: actionBarControls },
  tags: ['!autodocs'],
  title: 'Patterns/ActionBar/Variants',
})

/** For the main action of the selection. */
export const ActionPrimary = meta.story({
  args: {
    actions: [
      {
        id: 'main',
        items: [
          {
            icon: <PaperPlaneRightIcon aria-hidden="true" />,
            id: 'send',
            label: 'Enviar',
            onSelect: fn(),
            variant: 'primary',
          },
          {
            icon: <ArchiveIcon aria-hidden="true" />,
            id: 'archive',
            label: 'Arquivar',
            onSelect: fn(),
          },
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
                  { id: 'duplicate', label: 'Duplicar', onSelect: fn() },
                  { id: 'move', label: 'Mover para…', onSelect: fn() },
                ],
              },
              {
                id: 'danger',
                items: [
                  {
                    icon: <TrashIcon aria-hidden="true" />,
                    id: 'delete',
                    label: 'Excluir',
                    onSelect: fn(),
                    variant: 'destructive',
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
})

/** For an action that deletes or cannot be undone. */
export const ActionDestructive = meta.story({
  args: {
    actions: [
      {
        id: 'main',
        items: [
          {
            icon: <PaperPlaneRightIcon aria-hidden="true" />,
            id: 'send',
            label: 'Enviar',
            onSelect: fn(),
            variant: 'destructive',
          },
          {
            icon: <ArchiveIcon aria-hidden="true" />,
            id: 'archive',
            label: 'Arquivar',
            onSelect: fn(),
          },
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
                  { id: 'duplicate', label: 'Duplicar', onSelect: fn() },
                  { id: 'move', label: 'Mover para…', onSelect: fn() },
                ],
              },
              {
                id: 'danger',
                items: [
                  {
                    icon: <TrashIcon aria-hidden="true" />,
                    id: 'delete',
                    label: 'Excluir',
                    onSelect: fn(),
                    variant: 'destructive',
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
})
