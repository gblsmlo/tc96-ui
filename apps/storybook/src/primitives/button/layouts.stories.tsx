import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import { fn } from 'storybook/test'
import {
  buttonArgs,
  LabelWithIconAfter,
  LabelWithIconBefore,
} from './button-fixtures.tsx'

const meta = {
  title: 'Primitives/Button/Layouts',
  component: Button,
  tags: ['!autodocs'],
  args: { ...buttonArgs, onClick: fn() },
  argTypes: { render: { control: false } },
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

/** When an icon makes the action quicker to recognise. */
export const IconBeforeLabel: Story = {
  args: { children: <LabelWithIconBefore /> },
}

/** When the icon shows where the action leads, such as the next step. */
export const IconAfterLabel: Story = {
  args: { children: <LabelWithIconAfter /> },
}
