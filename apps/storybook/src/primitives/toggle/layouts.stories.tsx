import { Toggle } from '@tc96/primitives/toggle'
import { fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  BoldIcon,
  LabelWithIconBefore,
  toggleArgs,
} from './toggle-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Toggle/Layouts',
  component: Toggle,
  tags: ['!autodocs'],
  args: { ...toggleArgs, onPressedChange: fn() },
})

/** When an icon makes the option quicker to recognise. */
export const IconBeforeLabel = meta.story({
  args: { children: <LabelWithIconBefore /> },
})

/** When space is tight and the icon is well known, as in a text toolbar. */
export const WithoutLabel = meta.story({
  args: { 'aria-label': 'Bold', children: <BoldIcon /> },
})
