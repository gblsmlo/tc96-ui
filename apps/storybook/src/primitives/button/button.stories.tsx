import { Button } from '@tc96/primitives/button'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { buttonArgs } from './button-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Starts an action. Use a link when the click only navigates.',
      },
    },
  },
  args: { ...buttonArgs, onClick: fn() },
  argTypes: { render: { control: false } },
})

export const Default = meta.story()
