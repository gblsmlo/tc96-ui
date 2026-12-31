import { ViewSwitcher } from '@tc96/patterns'
import { expect, fn, screen, waitFor, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  toolbarParameters,
  viewSwitcherArgs,
} from './view-switcher-fixtures.tsx'
import { inToolbar } from './view-switcher-harness.tsx'

const meta = preview.meta({
  args: {
    ...viewSwitcherArgs,
    onAction: fn(),
    onCreate: fn(),
    onValueChange: fn(),
  },
  component: ViewSwitcher,
  decorators: [inToolbar],
  parameters: toolbarParameters,
  tags: ['!autodocs'],
  title: 'Patterns/ViewSwitcher/Behaviors',
})

const shownDialog = async () => {
  const dialog = await screen.findByRole('dialog')
  await waitFor(() => expect(dialog).toBeVisible())
  return within(dialog)
}

const dialogIsGone = () =>
  waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())

export const EnterOpensAndEscapeReturnsTheFocus = meta.story({
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'All contacts' })
    await userEvent.tab()
    await expect(trigger).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await shownDialog()
    await userEvent.keyboard('{Escape}')
    await dialogIsGone()
    await waitFor(() => expect(trigger).toHaveFocus())
  },
})

export const PickingAViewReportsItAndCloses = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'All contacts' }))
    const dialog = await shownDialog()
    await userEvent.click(
      dialog.getByRole('button', { name: 'Contacted this week, 12 contacts' }),
    )
    await dialogIsGone()
    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenCalledWith('recent', {
      group: 'saved',
    })
    await expect(
      canvas.getByRole('button', { name: 'Contacted this week' }),
    ).toBeVisible()
  },
})

export const SearchFiltersAndStartsOverOnTheNextOpening = meta.story({
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'All contacts' })
    await userEvent.click(trigger)
    const dialog = await shownDialog()
    const search = dialog.getByRole('searchbox', {
      name: 'Buscar visualizações',
    })
    await userEvent.type(search, 'REPLY')
    await waitFor(() =>
      expect(dialog.queryByRole('button', { name: /^My contacts/ })).toBeNull(),
    )
    await expect(
      dialog.getByRole('button', { name: /^Waiting for a reply/ }),
    ).toBeVisible()
    await userEvent.type(search, 'zzz')
    await expect(
      await dialog.findByText('Nenhuma visualização encontrada'),
    ).toBeVisible()
    await userEvent.keyboard('{Escape}')
    await dialogIsGone()
    await userEvent.click(trigger)
    await expect(
      (await shownDialog()).getByRole('button', { name: /^My contacts/ }),
    ).toBeVisible()
  },
})

export const ActionReportsItsViewAndCloses = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'All contacts' }))
    const dialog = await shownDialog()
    await userEvent.click(
      dialog.getByRole('button', { name: 'Opções de Waiting for a reply' }),
    )
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Renomear' }),
    )
    await dialogIsGone()
    await expect(args.onAction).toHaveBeenCalledOnce()
    await expect(args.onAction).toHaveBeenCalledWith('overdue', {
      action: 'rename',
      group: 'saved',
    })
    await expect(args.onValueChange).not.toHaveBeenCalled()
  },
})

export const EscapeInTheOptionsKeepsTheSwitcherOpen = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'All contacts' }))
    const dialog = await shownDialog()
    await userEvent.click(
      dialog.getByRole('button', { name: 'Opções de Waiting for a reply' }),
    )
    await waitFor(() => expect(screen.getByRole('menu')).toBeVisible())
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(screen.getByRole('dialog')).toBeVisible()
  },
})

export const UpdateReportsTheEditedViewAndCloses = meta.story({
  args: { defaultValue: 'recent', modified: true },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole('button', { name: 'Contacted this week (edited)' }),
    )
    const dialog = await shownDialog()
    await userEvent.click(
      dialog.getByRole('button', { name: 'Atualizar visualização' }),
    )
    await dialogIsGone()
    await expect(args.onAction).toHaveBeenCalledOnce()
    await expect(args.onAction).toHaveBeenCalledWith('recent', {
      action: 'update',
      group: 'saved',
    })
  },
})

export const CreateCallsItsHandlerAndCloses = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'All contacts' }))
    const dialog = await shownDialog()
    await userEvent.click(
      dialog.getByRole('button', { name: 'Criar visualização' }),
    )
    await dialogIsGone()
    await expect(args.onCreate).toHaveBeenCalledOnce()
  },
})

export const KnownViewsCanBePickedWhileTheOthersLoad = meta.story({
  args: { loading: { saved: true } },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'All contacts' }))
    const dialog = await shownDialog()
    await userEvent.click(
      dialog.getByRole('button', { name: /^Contacted this week/ }),
    )
    await expect(args.onValueChange).toHaveBeenCalledWith('recent', {
      group: 'saved',
    })
  },
})
