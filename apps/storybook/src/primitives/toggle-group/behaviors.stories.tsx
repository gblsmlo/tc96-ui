import { ToggleGroup } from '@tc96/primitives/toggle-group'
import { expect, fn, screen, waitFor, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedToggleGroup,
  FormattingToolbar,
  ItemWithItsOwnSize,
  ToggleGroupBeforeNeighbour,
  toggleGroupArgs,
} from './toggle-group-fixtures.tsx'

const meta = preview.meta({
  title: 'Primitives/ToggleGroup/Behaviors',
  component: ToggleGroup,
  tags: ['!autodocs'],
  args: { ...toggleGroupArgs, onValueChange: fn() },
  render: (args) => <ComposedToggleGroup {...args} />,
})

export const NamesTheGroupOfToggleButtons = meta.story({
  play: async ({ canvas }) => {
    const group = canvas.getByRole('group', { name: 'Text alignment' })
    await expect(
      within(group).getAllByRole('button', { pressed: true }),
    ).toHaveLength(1)
    await expect(
      within(group).getAllByRole('button', { pressed: false }),
    ).toHaveLength(2)
  },
})

export const PressesOnlyTheClickedItem = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Center' }))
    await expect(args.onValueChange).toHaveBeenCalledOnce()
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      ['center'],
      expect.anything(),
    )
    await expect(
      canvas.getByRole('button', { name: 'Center' }),
    ).toHaveAttribute('aria-pressed', 'true')
    await expect(canvas.getByRole('button', { name: 'Left' })).toHaveAttribute(
      'aria-pressed',
      'false',
    )
  },
})

export const ReleasesThePressedItemOnClick = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Left' }))
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      [],
      expect.anything(),
    )
    await expect(canvas.getByRole('button', { name: 'Left' })).toHaveAttribute(
      'aria-pressed',
      'false',
    )
  },
})

export const PressesTheFocusedItemWithSpace = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Left' })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('button', { name: 'Center' })).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      ['center'],
      expect.anything(),
    )
    await expect(
      canvas.getByRole('button', { name: 'Center' }),
    ).toHaveAttribute('aria-pressed', 'true')
  },
})

export const PressesTheFocusedItemWithEnter = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Left' })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('button', { name: 'Center' })).toHaveFocus()
    await userEvent.keyboard('{Enter}')
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      ['center'],
      expect.anything(),
    )
    await expect(
      canvas.getByRole('button', { name: 'Center' }),
    ).toHaveAttribute('aria-pressed', 'true')
  },
})

export const PressesSeveralItemsWhenMultiple = meta.story({
  args: { multiple: true },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Right' }))
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      ['left', 'right'],
      expect.anything(),
    )
    await userEvent.click(canvas.getByRole('button', { name: 'Center' }))
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      ['left', 'right', 'center'],
      expect.anything(),
    )
    await expect(canvas.getAllByRole('button', { pressed: true })).toHaveLength(
      3,
    )
  },
})

export const ReleasesOnlyTheClickedItemWhenMultiple = meta.story({
  args: { defaultValue: ['left', 'right'], multiple: true },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Left' }))
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      ['right'],
      expect.anything(),
    )
    await expect(canvas.getByRole('button', { name: 'Left' })).toHaveAttribute(
      'aria-pressed',
      'false',
    )
    await expect(canvas.getByRole('button', { name: 'Right' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  },
})

export const KeepsItsValueWhenControlled = meta.story({
  args: { defaultValue: undefined, value: ['left'] },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Left' }))
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      [],
      expect.anything(),
    )
    await expect(canvas.getByRole('button', { name: 'Left' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  },
})

export const IsASingleTabStop = meta.story({
  args: { defaultValue: ['right'] },
  render: (args) => <ToggleGroupBeforeNeighbour {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Left' })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('button', { name: 'Center' })).toHaveFocus()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Next' })).toHaveFocus()
  },
})

export const ReturnsFocusToTheLastItemOnShiftTab = meta.story({
  render: (args) => <ToggleGroupBeforeNeighbour {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Left' })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Next' })).toHaveFocus()
    await userEvent.tab({ shift: true })
    await expect(canvas.getByRole('button', { name: 'Center' })).toHaveFocus()
  },
})

export const UsesLeftAndRightArrowsWhenHorizontal = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Left' })).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    await expect(canvas.getByRole('button', { name: 'Left' })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('button', { name: 'Center' })).toHaveFocus()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(canvas.getByRole('button', { name: 'Left' })).toHaveFocus()
  },
})

export const MovesFocusWithoutPressing = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Left' })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('button', { name: 'Center' })).toHaveFocus()
    await expect(
      canvas.getByRole('button', { name: 'Center' }),
    ).toHaveAttribute('aria-pressed', 'false')
    await expect(args.onValueChange).not.toHaveBeenCalled()
  },
})

export const JumpsToTheEndsWithHomeAndEnd = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Left' })).toHaveFocus()
    await userEvent.keyboard('{End}')
    await expect(canvas.getByRole('button', { name: 'Right' })).toHaveFocus()
    await userEvent.keyboard('{Home}')
    await expect(canvas.getByRole('button', { name: 'Left' })).toHaveFocus()
  },
})

export const WrapsFocusAtTheEnds = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Left' })).toHaveFocus()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(canvas.getByRole('button', { name: 'Right' })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('button', { name: 'Left' })).toHaveFocus()
  },
})

export const StopsAtTheEndsWithoutLoopFocus = meta.story({
  args: { loopFocus: false },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Left' })).toHaveFocus()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(canvas.getByRole('button', { name: 'Left' })).toHaveFocus()
    await userEvent.keyboard('{End}{ArrowRight}')
    await expect(canvas.getByRole('button', { name: 'Right' })).toHaveFocus()
  },
})

export const UsesUpAndDownArrowsWhenVertical = meta.story({
  args: { orientation: 'vertical' },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Left' })).toHaveFocus()
    await userEvent.keyboard('{ArrowDown}')
    await expect(canvas.getByRole('button', { name: 'Center' })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('button', { name: 'Center' })).toHaveFocus()
    await userEvent.keyboard('{ArrowUp}')
    await expect(canvas.getByRole('button', { name: 'Left' })).toHaveFocus()
  },
})

export const DisabledItemIsSkippedByArrowKeys = meta.story({
  render: (args) => <ComposedToggleGroup {...args} disabledItem />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Left' })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('button', { name: 'Right' })).toHaveFocus()
  },
})

export const DisabledIsSkippedByTab = meta.story({
  args: { disabled: true },
  render: (args) => <ToggleGroupBeforeNeighbour {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Next' })).toHaveFocus()
  },
})

export const ArrowKeysPassOverSeparators = meta.story({
  render: (args) => <ComposedToggleGroup {...args} separators />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getAllByRole('separator')).toHaveLength(2)
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Left' })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('button', { name: 'Center' })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('button', { name: 'Right' })).toHaveFocus()
  },
})

export const GivesItsSizeToAnItemThatSetsAnother = meta.story({
  args: { size: 'sm' },
  render: (args) => <ItemWithItsOwnSize {...args} />,
  play: async ({ canvas }) => {
    const left = canvas.getByRole('button', { name: 'Left' })
    const center = canvas.getByRole('button', { name: 'Center' })
    await expect(center.getBoundingClientRect().height).toBe(
      left.getBoundingClientRect().height,
    )
  },
})

export const JoinsItsItemsWhenOutline = meta.story({
  args: { variant: 'outline' },
  play: async ({ canvas }) => {
    const left = canvas.getByRole('button', { name: 'Left' })
    const center = canvas.getByRole('button', { name: 'Center' })
    await expect(center.getBoundingClientRect().left).toBe(
      left.getBoundingClientRect().right,
    )
  },
})

export const SpacesItsItemsApartByDefault = meta.story({
  play: async ({ canvas }) => {
    const left = canvas.getByRole('button', { name: 'Left' })
    const center = canvas.getByRole('button', { name: 'Center' })
    await expect(center.getBoundingClientRect().left).toBeGreaterThan(
      left.getBoundingClientRect().right,
    )
  },
})

export const StacksItsItemsWhenVertical = meta.story({
  args: { orientation: 'vertical' },
  play: async ({ canvas }) => {
    const left = canvas.getByRole('button', { name: 'Left' })
    const center = canvas.getByRole('button', { name: 'Center' })
    await expect(center.getBoundingClientRect().left).toBe(
      left.getBoundingClientRect().left,
    )
    await expect(center.getBoundingClientRect().top).toBeGreaterThan(
      left.getBoundingClientRect().bottom,
    )
  },
})

export const JoinsItsItemsWhenVerticalAndOutline = meta.story({
  args: { orientation: 'vertical', variant: 'outline' },
  play: async ({ canvas }) => {
    const left = canvas.getByRole('button', { name: 'Left' })
    const center = canvas.getByRole('button', { name: 'Center' })
    await expect(center.getBoundingClientRect().left).toBe(
      left.getBoundingClientRect().left,
    )
    await expect(center.getBoundingClientRect().top).toBe(
      left.getBoundingClientRect().bottom,
    )
  },
})

export const PressesAnItemThatHasATooltip = meta.story({
  args: {
    'aria-label': 'Text formatting',
    defaultValue: ['bold'],
    multiple: true,
  },
  render: (args) => <FormattingToolbar {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const italic = canvas.getByRole('button', { name: 'Italic' })
    await userEvent.click(italic)
    await userEvent.unhover(italic)
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByText('Ctrl+I')).toBeNull(), {
      timeout: 5000,
    })
    await expect(args.onValueChange).toHaveBeenLastCalledWith(
      ['bold', 'italic'],
      expect.anything(),
    )
    await expect(italic).toHaveAttribute('aria-pressed', 'true')
  },
})

export const ArrowKeysMoveThroughItemsWithTooltips = meta.story({
  args: {
    'aria-label': 'Text formatting',
    defaultValue: ['bold'],
    multiple: true,
  },
  render: (args) => <FormattingToolbar {...args} />,
  play: async ({ canvas, userEvent }) => {
    const italic = canvas.getByRole('button', { name: 'Italic' })
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Bold' })).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(italic).toHaveFocus()
    await userEvent.unhover(italic)
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByText('Ctrl+I')).toBeNull(), {
      timeout: 5000,
    })
    await expect(italic).toHaveFocus()
  },
})
