import type { Meta, StoryObj } from '@storybook/react-native'
import { StateSurface } from './state-surface'
import { stateSurfaceArgs } from './state-surface-fixtures'

const meta = {
  title: 'Patterns/StateSurface',
  component: StateSurface,
  args: stateSurfaceArgs,
} satisfies Meta<typeof StateSurface>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
