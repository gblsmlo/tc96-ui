import type { Meta, StoryObj } from '@storybook/react-native'
import { StateSurface } from './state-surface'
import { stateSurfaceArgs } from './state-surface-fixtures'

const meta = {
  title: 'Patterns/StateSurface/Layouts',
  component: StateSurface,
  args: stateSurfaceArgs,
} satisfies Meta<typeof StateSurface>

export default meta

type Story = StoryObj<typeof meta>

/** When the region is small and the text is enough. */
export const TextOnly: Story = { args: { actions: null, icon: null } }
