import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import { fn } from 'storybook/test'
import { buttonArgs } from './button-fixtures.tsx'

const meta = {
  title: 'Primitives/Button/States',
  component: Button,
  tags: ['!autodocs'],
  args: { ...buttonArgs, onClick: fn() },
  argTypes: { render: { control: false } },
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

/** The action is not available yet; the user cannot focus or press it. */
export const Disabled: Story = { args: { disabled: true } }

/** The action is running; the user waits and cannot press it again. */
export const Loading: Story = { args: { loading: true } }
