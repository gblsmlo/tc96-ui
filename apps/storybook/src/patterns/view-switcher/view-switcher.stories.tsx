import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  ViewSwitcher,
  ViewSwitcherCreate,
  ViewSwitcherItem,
  ViewSwitcherItems,
  ViewSwitcherMenu,
  ViewSwitcherSearch,
} from '@tc96/patterns'
import type { ComponentType } from 'react'
import { ViewSwitcherCanvas } from './view-switcher-canvas.tsx'
import {
  type ViewSwitcherControls,
  viewSwitcherControlArgs,
  viewSwitcherControlArgTypes,
} from './view-switcher-controls.ts'
import { ComposedViewSwitcher } from './view-switcher-layouts.tsx'

const meta = {
  args: {
    ...viewSwitcherControlArgs,
    create: true,
    options: true,
    search: true,
  },
  argTypes: viewSwitcherControlArgTypes,
  component: ViewSwitcher as unknown as ComponentType<ViewSwitcherControls>,
  decorators: [ViewSwitcherCanvas],
  parameters: { layout: 'fullscreen' },
  render: (args) => <ComposedViewSwitcher {...args} />,
  subcomponents: {
    ViewSwitcherCreate,
    ViewSwitcherItem,
    ViewSwitcherItems,
    ViewSwitcherMenu,
    ViewSwitcherSearch,
  },
  tags: ['autodocs'],
  title: 'Patterns/ViewSwitcher',
} satisfies Meta<ViewSwitcherControls>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
