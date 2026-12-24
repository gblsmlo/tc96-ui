import {
  CollectionToolbar,
  type CollectionToolbarProps,
  PresetsMenu,
} from '@tc96/patterns'
import { Action } from '@tc96/patterns/collection/shared/components/collection-action'
import { MenuItem } from '@tc96/primitives/menu'
import { ToolbarButton } from '@tc96/primitives/toolbar'
import { expect, fn, screen, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { collectionToolbarPtBr } from '../../vocabulary/pt-br/patterns/collection.ts'
import { CollectionToolbarCanvas } from './collection-toolbar-fixtures.tsx'

type ToolbarWithActionArgs = CollectionToolbarProps & { onAction?: () => void }

const meta = preview.type<{ args: ToolbarWithActionArgs }>().meta({
  args: collectionToolbarPtBr,
  component: CollectionToolbar,
  decorators: [CollectionToolbarCanvas],
  parameters: { layout: 'fullscreen' },
  tags: ['!autodocs'],
  title: 'Patterns/CollectionToolbar/Behaviors',
})

export const ArrowRightMovesFocusToTheNextSlot = meta.story({
  args: {
    left: <ToolbarButton>Hoje</ToolbarButton>,
    right: <ToolbarButton>Exportar</ToolbarButton>,
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Hoje' })).toHaveFocus()

    await userEvent.keyboard('{ArrowRight}')

    await expect(canvas.getByRole('button', { name: 'Exportar' })).toHaveFocus()
  },
})

export const PresetsMenuOpensItsItems = meta.story({
  args: {
    left: (
      <PresetsMenu count={24} countLabel="24 tarefas" label="Minhas tarefas">
        <MenuItem>Todos os filtros</MenuItem>
      </PresetsMenu>
    ),
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: /Minhas tarefas/ }),
    )
    const preset = await screen.findByRole('menuitem', {
      name: 'Todos os filtros',
    })
    await waitFor(() => expect(preset).toBeVisible())

    await userEvent.click(preset)

    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(screen.queryByRole('menu')).toBeNull()
  },
})

export const DisabledActionIgnoresEnter = meta.story({
  args: { onAction: fn() },
  render: ({ onAction = () => undefined, ...args }) => (
    <CollectionToolbar
      {...args}
      right={<Action disabled label="Nova tarefa" onClick={onAction} />}
    />
  ),
  play: async ({ args, canvas, userEvent }) => {
    const action = canvas.getByRole('button', { name: 'Nova tarefa' })
    await expect(action).toHaveAttribute('aria-disabled', 'true')

    await userEvent.tab()
    await expect(action).toHaveFocus()
    await userEvent.keyboard('{Enter}')

    await expect(args.onAction).not.toHaveBeenCalled()
  },
})
