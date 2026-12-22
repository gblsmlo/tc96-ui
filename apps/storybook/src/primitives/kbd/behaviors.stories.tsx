import { Kbd } from '@tc96/primitives/kbd'
import { expect } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  EnterIcon,
  KeyCombinationRow,
  SaveButton,
  ShortAndLongKey,
  kbdArgs,
} from './kbd-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/Kbd/Behaviors',
  component: Kbd,
  tags: ['!autodocs'],
  args: kbdArgs,
})

export const IsAKeyboardElement = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText('⌘').tagName).toBe('KBD')
  },
})

export const KeepsTheKeysOfACombinationInOrder = meta.story({
  render: (args) => <KeyCombinationRow {...args} />,
  play: async ({ canvas, canvasElement }) => {
    await expect(canvasElement.querySelector('kbd')).toHaveTextContent(
      'CtrlShiftP',
    )
    const lefts = ['Ctrl', 'Shift', 'P'].map(
      (key) => canvas.getByText(key).getBoundingClientRect().left,
    )
    await expect(lefts).toEqual([...lefts].sort((a, b) => a - b))
  },
})

export const KeepsOneHeightAndWidensForALongName = meta.story({
  render: (args) => <ShortAndLongKey {...args} />,
  play: async ({ canvas }) => {
    const short = canvas.getByText('K').getBoundingClientRect()
    const long = canvas.getByText('Backspace').getBoundingClientRect()
    await expect(short.height).toBe(20)
    await expect(short.width).toBe(20)
    await expect(long.height).toBe(short.height)
    await expect(long.width).toBeGreaterThan(short.width)
  },
})

export const SizesAnIconToTheKey = meta.story({
  args: { children: <EnterIcon /> },
  play: async ({ canvas }) => {
    const { height, width } = canvas
      .getByRole('img', { name: 'Enter' })
      .getBoundingClientRect()
    await expect(width).toBe(12)
    await expect(height).toBe(12)
  },
})

export const StaysOutOfTheNameOfItsButton = meta.story({
  render: (args) => <SaveButton {...args} />,
  play: async ({ canvas }) => {
    await expect(canvas.getByText('⌘ ↵')).toBeVisible()
    await expect(canvas.getByRole('button')).toHaveAccessibleName('Save')
  },
})
