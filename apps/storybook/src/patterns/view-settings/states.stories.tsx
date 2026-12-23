import type { Meta, StoryObj } from '@storybook/react-vite'
import { CollectionToolbar, ViewSettingsMenu } from '@tc96/patterns'
import type { ComponentType } from 'react'
import { expect, screen, userEvent, waitFor, within } from 'storybook/test'
import { ViewSettingsCanvas } from './view-settings-canvas.tsx'
import {
  type ViewSettingsControls,
  viewSettingsControlArgs,
} from './view-settings-controls.ts'
import { PropertySubmenusLayout } from './view-settings-layouts.tsx'
import { collectionToolbarPtBr } from '../../vocabulary/pt-br/patterns/collection.ts'

const meta = {
  args: viewSettingsControlArgs,
  component: ViewSettingsMenu as unknown as ComponentType<ViewSettingsControls>,
  decorators: [ViewSettingsCanvas],
  parameters: { layout: 'fullscreen' },
  render: (args) => <PropertySubmenusLayout {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/ViewSettings/States',
} satisfies Meta<ViewSettingsControls>

export default meta

type Story = StoryObj<typeof meta>

const menuItem = (name: RegExp | string) =>
  screen.getByRole('menuitem', { name })

const closeMenu = async () => {
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
}

/** Runtime options are still loading: the submenu is busy and the choices are gone. */
export const LoadingOptions: Story = {
  render: () => (
    <CollectionToolbar
      {...collectionToolbarPtBr}
      right={
        <PropertySubmenusLayout {...viewSettingsControlArgs} loadingOptions />
      }
    />
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Exibição' }),
    )
    await screen.findByRole('menu')
    await userEvent.click(menuItem(/^Responsável/))
    await waitFor(() =>
      expect(document.querySelector('[aria-busy="true"]')).not.toBeNull(),
    )
    await expect(
      screen.queryByRole('menuitemradio', { name: 'Ana Souza' }),
    ).toBeNull()
    await userEvent.keyboard('{Escape}')
    await userEvent.click(menuItem(/^Tags/))
    await waitFor(() =>
      expect(document.querySelector('[aria-busy="true"]')).not.toBeNull(),
    )
    await expect(
      screen.queryByRole('menuitemcheckbox', { name: 'Frontend' }),
    ).toBeNull()
    await userEvent.keyboard('{Escape}')
    await closeMenu()
  },
}
