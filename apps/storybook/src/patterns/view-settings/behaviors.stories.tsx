import { ViewSettingsMenu } from '@tc96/patterns'
import { expect, fn, screen, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  inToolbar,
  toolbarParameters,
  viewSettingsArgs,
} from './view-settings-fixtures.tsx'

const meta = preview.meta({
  args: { ...viewSettingsArgs, onSavePreference: fn(), onValueChange: fn() },
  component: ViewSettingsMenu,
  decorators: [inToolbar],
  parameters: toolbarParameters,
  tags: ['!autodocs'],
  title: 'Patterns/ViewSettings/Behaviors',
})

interface User {
  click: (element: Element) => Promise<void>
  keyboard: (text: string) => Promise<void>
}

const item = (name: RegExp | string) => screen.getByRole('menuitem', { name })

const openMenu = async (trigger: HTMLElement, user: User) => {
  await user.click(trigger)
  await waitFor(() => expect(item('Reset')).toBeVisible())
}

const openSubmenu = async (user: User, row: RegExp | string) => {
  item(row).focus()
  await user.keyboard('{ArrowRight}')
}

const pick = async (user: User, row: RegExp, option: string) => {
  await openSubmenu(user, row)
  const choice = await screen.findByRole('menuitemradio', { name: option })
  await waitFor(() => expect(choice).toBeVisible())
  await user.click(choice)
  await user.keyboard('{ArrowLeft}')
  await waitFor(() =>
    expect(screen.queryByRole('menuitemradio', { name: option })).toBeNull(),
  )
}

export const PickingALayoutReportsItAndCloses = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await openMenu(canvas.getByRole('button', { name: 'Display' }), userEvent)
    await userEvent.click(screen.getByRole('menuitemradio', { name: 'Board' }))
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenCalledWith(
      expect.objectContaining({ mode: 'kanban' }),
      { id: 'mode', reason: 'mode' },
    )
  },
})

export const EachLayoutKeepsItsOwnGrouping = meta.story({
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Display' })
    await openMenu(trigger, userEvent)
    await expect(item(/^Group by/)).toHaveTextContent('Group byNone')
    await userEvent.click(screen.getByRole('menuitemradio', { name: 'Board' }))
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await openMenu(trigger, userEvent)
    await expect(item(/^Group by/)).toHaveTextContent('Group byFolder')
  },
})

export const PickingAnOptionShowsItAndKeepsTheMenuOpen = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await openMenu(canvas.getByRole('button', { name: 'Display' }), userEvent)
    await pick(userEvent, /^Density/, 'Compact')
    await waitFor(() =>
      expect(item(/^Density/)).toHaveTextContent('DensityCompact'),
    )
    await expect(item(/^Density/)).toBeVisible()
    await expect(args.onValueChange).toHaveBeenCalledOnce()
  },
})

export const CheckingTwoTagsCountsOneFilter = meta.story({
  play: async ({ canvas, userEvent }) => {
    await openMenu(canvas.getByRole('button', { name: 'Display' }), userEvent)
    await openSubmenu(userEvent, 'Tags')
    const lease = await screen.findByRole('menuitemcheckbox', { name: 'Lease' })
    await waitFor(() => expect(lease).toBeVisible())
    await expect(
      screen.getByRole('menuitemcheckbox', { name: 'Any tag' }),
    ).toBeChecked()
    const supplier = screen.getByRole('menuitemcheckbox', { name: 'Supplier' })
    await userEvent.click(lease)
    await userEvent.click(supplier)
    await expect(lease).toBeChecked()
    await expect(supplier).toBeChecked()
    await expect(
      screen.getByRole('menuitemcheckbox', { name: 'Any tag' }),
    ).not.toBeChecked()
    await expect(
      canvas.getByRole('button', { hidden: true, name: 'Display (1)' }),
    ).toBeInTheDocument()
  },
})

export const ClearFiltersKeepsTheOtherSettings = meta.story({
  play: async ({ canvas, userEvent }) => {
    await openMenu(canvas.getByRole('button', { name: 'Display' }), userEvent)
    await pick(userEvent, /^Density/, 'Compact')
    await pick(userEvent, /^Owner/, 'Marina Costa')
    await waitFor(() =>
      expect(item(/^Owner/)).toHaveTextContent('OwnerMarina Costa'),
    )
    await userEvent.click(item('Clear filters'))
    await waitFor(() => expect(item(/^Owner/)).toHaveTextContent('OwnerAnyone'))
    await expect(item(/^Density/)).toHaveTextContent('DensityCompact')
    await expect(item('Clear filters')).toHaveAttribute('aria-disabled', 'true')
  },
})

export const ResetReturnsToTheDefaultsAndKeepsTheMenuOpen = meta.story({
  play: async ({ canvas, userEvent }) => {
    await openMenu(canvas.getByRole('button', { name: 'Display' }), userEvent)
    await expect(item('Reset')).toHaveAttribute('aria-disabled', 'true')
    await pick(userEvent, /^Density/, 'Compact')
    await waitFor(() =>
      expect(item('Reset')).not.toHaveAttribute('aria-disabled', 'true'),
    )
    await userEvent.click(item('Reset'))
    await waitFor(() =>
      expect(item(/^Density/)).toHaveTextContent('DensityComfortable'),
    )
    await expect(item('Reset')).toHaveAttribute('aria-disabled', 'true')
  },
})

export const SavePreferenceReportsTheSettingsAndCloses = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await openMenu(canvas.getByRole('button', { name: 'Display' }), userEvent)
    await pick(userEvent, /^Density/, 'Compact')
    await waitFor(() =>
      expect(item('Save preference')).not.toHaveAttribute(
        'aria-disabled',
        'true',
      ),
    )
    await userEvent.click(item('Save preference'))
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(args.onSavePreference).toHaveBeenCalledOnce()
    await expect(args.onSavePreference).toHaveBeenCalledWith({
      value: expect.objectContaining({
        layouts: expect.objectContaining({
          table: expect.objectContaining({ density: 'compact' }),
        }),
      }),
      version: 1,
    })
  },
})

export const HiddenFieldsComeBackWithShowAll = meta.story({
  play: async ({ canvas, userEvent }) => {
    const field = (name: RegExp) =>
      screen.getByRole('menuitemcheckbox', { name })
    await openMenu(canvas.getByRole('button', { name: 'Display' }), userEvent)
    await userEvent.click(field(/^Signed on/))
    await expect(field(/^Signed on/)).not.toBeChecked()
    await expect(field(/^Folder/)).not.toBeChecked()
    await userEvent.click(item('Show all fields'))
    await expect(field(/^Signed on/)).toBeChecked()
    await expect(field(/^Folder/)).toBeChecked()
    await expect(item('Show all fields')).toHaveAttribute(
      'aria-disabled',
      'true',
    )
  },
})
