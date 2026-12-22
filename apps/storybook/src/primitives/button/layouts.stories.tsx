import { Button } from '@tc96/primitives/button'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  buttonArgs,
  LabelWithIconAfter,
  LabelWithIconBefore,
} from './button-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Button/Layouts',
  component: Button,
  tags: ['!autodocs'],
  args: { ...buttonArgs, onClick: fn() },
  argTypes: { render: { control: false } },
})

/** When an icon makes the action quicker to recognise. */
export const IconBeforeLabel = meta.story({
  args: { children: <LabelWithIconBefore /> },
})

/** When the icon shows where the action leads, such as the next step. */
export const IconAfterLabel = meta.story({
  args: { children: <LabelWithIconAfter /> },
})
