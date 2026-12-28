import type { Meta, StoryObj } from '@storybook/react-native'
import { Steps } from './checklist-fixtures'

const meta = {
  title: 'Patterns/Checklist/Layouts',
  component: Steps,
} satisfies Meta<typeof Steps>

export default meta

type Story = StoryObj<typeof meta>

/** When each item has an action of its own. */
export const WithActions: Story = { args: { removable: true } }
