import type { Meta, StoryObj } from '@storybook/react-vite'
import { defineViewSwitcher, ViewSwitcher } from '@tc96/patterns'
import type { ComponentType } from 'react'
import { expect, within } from 'storybook/test'
import { ViewSwitcherCanvas } from './view-switcher-canvas.tsx'
import {
  type ViewSwitcherControls,
  viewSwitcherControlArgs,
} from './view-switcher-controls.ts'
import { ComposedViewSwitcher } from './view-switcher-layouts.tsx'

const meta = {
  args: viewSwitcherControlArgs,
  component: ViewSwitcher as unknown as ComponentType<ViewSwitcherControls>,
  decorators: [ViewSwitcherCanvas],
  parameters: { layout: 'fullscreen' },
  render: (args) => <ComposedViewSwitcher {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/ViewSwitcher/Variants',
} satisfies Meta<ViewSwitcherControls>

export default meta

type Story = StoryObj<typeof meta>

const savedGroupSchema = defineViewSwitcher({
  defaultView: 'all',
  groups: [
    {
      id: 'base',
      label: 'Views',
      views: [
        { id: 'all', label: 'Todas' },
        { id: 'team', label: 'Equipe' },
      ],
    },
  ],
})

/** The ghost trigger has no fill until it is hovered. */
export const Ghost: Story = {
  args: { variant: 'ghost' },
  render: () => <ViewSwitcher schema={savedGroupSchema} variant="ghost" />,
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', { name: 'Todas' })
    await expect(trigger).toHaveClass('hover:bg-accent')
    await expect(trigger).not.toHaveClass('bg-secondary')
  },
}
