import type { Meta, StoryObj } from '@storybook/react-native'
import { Spinner } from './spinner'
import { SpinnerBesideText, spinnerArgs } from './spinner-fixtures'

const meta = {
  title: 'Primitives/Spinner/Layouts',
  component: Spinner,
  args: spinnerArgs,
} satisfies Meta<typeof Spinner>

export default meta

type Story = StoryObj<typeof meta>

/** When the text beside it already says what is loading. */
export const BesideText: Story = { render: () => <SpinnerBesideText /> }
