import type { Meta, StoryObj } from '@storybook/react-vite'
import { defineViewSwitcher, ViewSwitcher } from '@tc96/patterns'
import type { ComponentType } from 'react'
import { expect, screen, userEvent, waitFor, within } from 'storybook/test'
import { ViewSwitcherCanvas } from './view-switcher-canvas.tsx'
import {
  type ViewSwitcherControls,
  viewSwitcherControlArgs,
} from './view-switcher-controls.ts'
import {
  ComposedViewSwitcher,
  FavoritesAboveLayout,
  FixedAndSavedLayout,
} from './view-switcher-layouts.tsx'

const meta = {
  args: viewSwitcherControlArgs,
  component: ViewSwitcher as unknown as ComponentType<ViewSwitcherControls>,
  decorators: [ViewSwitcherCanvas],
  parameters: { layout: 'fullscreen' },
  render: (args) => <ComposedViewSwitcher {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/ViewSwitcher/Layouts',
} satisfies Meta<ViewSwitcherControls>

export default meta

type Story = StoryObj<typeof meta>

const longLabel =
  'Pessoas contatadas recentemente pela equipe comercial da região sul'

const longViewSchema = defineViewSwitcher({
  groups: [
    {
      id: 'base',
      label: 'Views',
      views: [{ id: 'regional', label: longLabel }],
    },
  ],
})

/** Favoritos first, then the other views after a separator. */
export const FavoritesAbove: Story = {
  render: () => <FavoritesAboveLayout {...viewSwitcherControlArgs} options />,
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('button', { name: 'Todas' }),
    ).toBeVisible()
  },
}

/** A group written in the schema, then a saved group that takes every action. */
export const FixedAndSaved: Story = {
  render: () => <FixedAndSavedLayout />,
  play: async ({ canvasElement }) => {
    await expect(
      within(canvasElement).getByRole('button', {
        name: 'Minha fila (alterada)',
      }),
    ).toBeVisible()
  },
}

/** A long view name is truncated in the trigger. */
export const TruncatesTrigger: Story = {
  render: () => (
    <div className="w-48 min-w-0">
      <ViewSwitcher schema={longViewSchema} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: longLabel,
    })
    await expect(trigger).toBeVisible()
    await expect(trigger.querySelector('.truncate')).not.toBeNull()
  },
}

/** A long view name is truncated in its row. */
export const TruncatesItem: Story = {
  render: () => <ViewSwitcher schema={longViewSchema} />,
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: longLabel }),
    )
    const dialogElement = await screen.findByRole('dialog', { name: longLabel })
    await waitFor(() => expect(dialogElement).toBeVisible())
    const dialog = within(dialogElement)
    await expect(
      dialog
        .getByRole('button', { name: longLabel })
        .querySelector('.truncate'),
    ).not.toBeNull()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  },
}
