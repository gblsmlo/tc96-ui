import type { Meta, StoryObj } from '@storybook/react-native'
import { Spinner } from './spinner'
import { SpinnerSizeRow, spinnerArgs } from './spinner-fixtures'

const meta = {
  title: 'Primitives/Spinner/Sizes',
  component: Spinner,
  args: spinnerArgs,
} satisfies Meta<typeof Spinner>

export default meta

type Story = StoryObj<typeof meta>

export const All: Story = { render: () => <SpinnerSizeRow /> }

export const Small: Story = { args: { size: 'sm' } }

export const Large: Story = { args: { size: 'lg' } }
