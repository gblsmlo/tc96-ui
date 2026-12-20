import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  ViewSettings,
  ViewSettingsFieldSection,
  ViewSettingsFilterSection,
  ViewSettingsMenu,
  ViewSettingsMenuButton,
  ViewSettingsRadioMenu,
  ViewSettingsSection,
  ViewSettingsShowAllFields,
  ViewSettingsSubmenu,
} from '@tc96/patterns'
import type { ComponentType } from 'react'
import { ViewSettingsCanvas } from './view-settings-canvas.tsx'
import {
  type ViewSettingsControls,
  viewSettingsControlArgs,
  viewSettingsControlArgTypes,
} from './view-settings-controls.ts'
import { PropertySubmenusLayout } from './view-settings-layouts.tsx'

const meta = {
  args: viewSettingsControlArgs,
  argTypes: viewSettingsControlArgTypes,
  component: ViewSettingsMenu as unknown as ComponentType<ViewSettingsControls>,
  decorators: [ViewSettingsCanvas],
  parameters: { layout: 'fullscreen' },
  render: (args) => <PropertySubmenusLayout {...args} />,
  subcomponents: {
    ViewSettings,
    ViewSettingsFieldSection,
    ViewSettingsFilterSection,
    ViewSettingsMenuButton,
    ViewSettingsRadioMenu,
    ViewSettingsSection,
    ViewSettingsShowAllFields,
    ViewSettingsSubmenu,
  },
  tags: ['autodocs'],
  title: 'Patterns/ViewSettings',
} satisfies Meta<ViewSettingsControls>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
