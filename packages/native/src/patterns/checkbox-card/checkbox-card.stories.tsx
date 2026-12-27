import type { Meta, StoryObj } from '@storybook/react-native'
import { CheckboxCard } from './checkbox-card'
import { checkboxCardArgs } from './checkbox-card-fixtures'

const meta = {
  title: 'Patterns/CheckboxCard',
  component: CheckboxCard,
  args: checkboxCardArgs,
} satisfies Meta<typeof CheckboxCard>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
