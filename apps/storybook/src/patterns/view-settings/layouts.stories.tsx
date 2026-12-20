import type { Meta, StoryObj } from '@storybook/react-vite'
import { CollectionToolbar, ViewSettingsMenu } from '@tc96/patterns'
import type { ComponentType } from 'react'
import { expect, screen, userEvent, waitFor, within } from 'storybook/test'
import { ViewSettingsCanvas } from './view-settings-canvas.tsx'
import {
  type ViewSettingsControls,
  viewSettingsControlArgs,
} from './view-settings-controls.ts'
import { spreadsheetModes } from './view-settings-data.tsx'
import {
  PropertySubmenusLayout,
  StackedModeTabsLayout,
} from './view-settings-layouts.tsx'

const meta = {
  args: viewSettingsControlArgs,
  component: ViewSettingsMenu as unknown as ComponentType<ViewSettingsControls>,
  decorators: [ViewSettingsCanvas],
  parameters: { layout: 'fullscreen' },
  render: (args) => <PropertySubmenusLayout {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/ViewSettings/Layouts',
} satisfies Meta<ViewSettingsControls>

export default meta

type Story = StoryObj<typeof meta>

const openMenu = async ({ canvasElement }: { canvasElement: HTMLElement }) => {
  await userEvent.click(
    within(canvasElement).getByRole('button', { name: 'Exibição' }),
  )
  await screen.findByRole('menu')
}

const closeMenu = async () => {
  await userEvent.keyboard('{Escape}')
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
}

/** Four or more layout tabs, each with its icon above the label. */
export const StackedModeTabs: Story = {
  render: () => <StackedModeTabsLayout {...viewSettingsControlArgs} />,
  play: openMenu,
}

/** Three layout tabs keep their labels on one row. */
export const ThreeModes: Story = {
  render: () => (
    <CollectionToolbar
      right={
        <PropertySubmenusLayout
          {...viewSettingsControlArgs}
          modes={spreadsheetModes}
        />
      }
    />
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Exibição' }),
    )
    const menu = within(await screen.findByRole('menu'))
    const tabs = menu.getAllByRole('menuitemradio')
    await expect(tabs).toHaveLength(3)
    for (const tab of tabs) {
      await expect(tab).toHaveAttribute('data-layout', 'inline')
      const label = tab.querySelector('.truncate')
      if (!(label instanceof HTMLElement))
        throw new Error('The mode tab did not render its label.')
      await waitFor(() =>
        expect(label.scrollWidth).toBeLessThanOrEqual(label.clientWidth),
      )
    }
    await closeMenu()
  },
}

/** Four layout tabs stack the icon above the label. */
export const FourModes: Story = {
  render: () => (
    <CollectionToolbar
      right={<StackedModeTabsLayout {...viewSettingsControlArgs} />}
    />
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Exibição' }),
    )
    const menu = within(await screen.findByRole('menu'))
    const tabs = menu.getAllByRole('menuitemradio')
    await expect(tabs).toHaveLength(4)
    for (const tab of tabs) {
      await expect(tab).toHaveAttribute('data-layout', 'stacked')
    }
    await closeMenu()
  },
}

/** With no layout tabs the menu keeps the base width. */
export const WithoutTabs: Story = {
  render: () => (
    <CollectionToolbar
      right={<PropertySubmenusLayout {...viewSettingsControlArgs} modes={[]} />}
    />
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole('button', { name: 'Exibição' }),
    )
    const menu = within(await screen.findByRole('menu'))
    await expect(menu.queryAllByRole('menuitemradio')).toHaveLength(0)
    await expect(await screen.findByRole('menu')).toHaveClass('w-80')
    await closeMenu()
  },
}
