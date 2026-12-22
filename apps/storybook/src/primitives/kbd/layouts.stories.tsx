import { Kbd } from '@tc96/primitives/kbd'
import preview from '../../../.storybook/preview'
import {
  EnterIcon,
  KeyAndIconKey,
  KeyCombinationRow,
  SaveButton,
  kbdArgs,
} from './kbd-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Kbd/Layouts',
  component: Kbd,
  tags: ['!autodocs'],
  args: kbdArgs,
})

/** For a shortcut of keys pressed together. */
export const KeyCombination = meta.story({
  render: (args) => <KeyCombinationRow {...args} />,
})

/** For a key better known by its symbol than by its name. */
export const IconAsKey = meta.story({
  args: { children: <EnterIcon /> },
})

/** For a shortcut that mixes a symbol key and a key drawn by an icon. */
export const KeyBesideIconKey = meta.story({
  render: (args) => <KeyAndIconKey {...args} />,
})

/** To show the shortcut of the button that performs it. */
export const InsideButton = meta.story({
  render: (args) => <SaveButton {...args} />,
})
