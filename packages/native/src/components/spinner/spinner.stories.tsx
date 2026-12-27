import type { Meta, StoryObj } from '@storybook/react-native'
import { Spinner } from './spinner'
import { spinnerArgs } from './spinner-fixtures'

const meta = {
  title: 'Primitives/Spinner',
  component: Spinner,
  args: spinnerArgs,
} satisfies Meta<typeof Spinner>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
