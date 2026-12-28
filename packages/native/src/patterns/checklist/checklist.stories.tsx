import type { Meta, StoryObj } from '@storybook/react-native'
import { Steps } from './checklist-fixtures'

const meta = {
  title: 'Patterns/Checklist',
  component: Steps,
} satisfies Meta<typeof Steps>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
