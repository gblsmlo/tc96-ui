import { Button } from '@tc96/primitives/button'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { buttonArgs } from './button-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Button/States',
  component: Button,
  tags: ['!autodocs'],
  args: { ...buttonArgs, onClick: fn() },
  argTypes: { render: { control: false } },
})

/** The action is not available yet; the user cannot focus or press it. */
export const Disabled = meta.story({ args: { disabled: true } })

/** The action is running; the user waits and cannot press it again. */
export const Loading = meta.story({ args: { loading: true } })
