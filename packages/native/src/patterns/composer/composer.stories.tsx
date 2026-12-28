import type { Meta, StoryObj } from '@storybook/react-native'
import { Draft } from './composer-fixtures'

const meta = {
  title: 'Patterns/Composer',
  component: Draft,
} satisfies Meta<typeof Draft>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
