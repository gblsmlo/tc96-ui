import { Toolbar } from '@tc96/primitives/toolbar'
import { expect, fireEvent, fn, waitFor, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  ComposedToolbar,
  toolbarArgs,
  ToolbarBeforeNeighbour,
  ToolbarWithAWideItem,
  ToolbarWithUnfocusableItem,
  type ActionArgs,
} from './toolbar-fixtures.tsx'

const press = async (
  userEvent: { keyboard: (keys: string) => Promise<unknown> },
  key: string,
  expected: HTMLElement,
) => {
  await userEvent.keyboard(`{${key}}`)
  await waitFor(() => expect(expected).toHaveFocus())
}

const meta = preview.type<{ args: ActionArgs }>().meta({
  title: 'Primitives/Toolbar/Behaviors',
  component: Toolbar,
  tags: ['!autodocs'],
  args: { ...toolbarArgs, onAction: fn() },
  render: (args) => <ComposedToolbar {...args} />,
})

export const NamesTheToolbarAndItsGroups = meta.story({
  play: async ({ canvas }) => {
    const toolbar = canvas.getByRole('toolbar', { name: 'Editor' })
    await expect(toolbar).toHaveAttribute('aria-orientation', 'horizontal')
    await expect(
      canvas.getByRole('group', { name: 'Formatting' }),
    ).toBeVisible()
    const history = canvas.getByRole('group', { name: 'History' })
    await expect(
      within(history).getByRole('button', { name: 'Undo' }),
    ).toBeVisible()
  },
})

export const DrawsVerticalSeparatorsInARow = meta.story({
  play: async ({ canvas }) => {
    const itemHeight = canvas
      .getByRole('button', { name: 'Undo' })
      .getBoundingClientRect().height
    for (const separator of canvas.getAllByRole('separator')) {
      const line = separator.getBoundingClientRect()
      await expect(separator).toHaveAttribute('aria-orientation', 'vertical')
      await expect(line.width).toBe(1)
      await expect(line.height).toBeGreaterThan(line.width)
      await expect(line.height).toBeLessThan(itemHeight)
    }
  },
})

export const DrawsHorizontalSeparatorsInAColumn = meta.story({
  args: { orientation: 'vertical' },
  play: async ({ canvas }) => {
    const itemWidth = canvas
      .getByRole('button', { name: 'Undo' })
      .getBoundingClientRect().width
    for (const separator of canvas.getAllByRole('separator')) {
      const line = separator.getBoundingClientRect()
      await expect(separator).toHaveAttribute('aria-orientation', 'horizontal')
      await expect(line.height).toBe(1)
      await expect(line.width).toBeGreaterThan(itemWidth)
    }
  },
})

export const StacksItsControlsWhenVertical = meta.story({
  args: { orientation: 'vertical' },
  play: async ({ canvas }) => {
    const boxOf = (name: string) =>
      canvas.getByRole('button', { name }).getBoundingClientRect()
    await expect(boxOf('Redo').top).toBeGreaterThan(boxOf('Undo').bottom)
    await expect(boxOf('Bold').top).toBeGreaterThan(boxOf('Redo').bottom)
    await expect(boxOf('Save').top).toBeGreaterThan(boxOf('Underline').bottom)
  },
})

export const IsASingleTabStop = meta.story({
  render: (args) => <ToolbarBeforeNeighbour {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Undo' })).toHaveFocus()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Publish' })).toHaveFocus()
  },
})

export const ReturnsFocusToTheLastItemOnShiftTab = meta.story({
  render: (args) => <ToolbarBeforeNeighbour {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Undo' })).toHaveFocus()
    await press(
      userEvent,
      'ArrowRight',
      canvas.getByRole('button', { name: 'Redo' }),
    )
    await press(
      userEvent,
      'ArrowRight',
      canvas.getByRole('button', { name: 'Bold' }),
    )
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Publish' })).toHaveFocus()
    await userEvent.tab({ shift: true })
    await expect(canvas.getByRole('button', { name: 'Bold' })).toHaveFocus()
  },
})

export const MovesFocusWithLeftAndRightArrows = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Undo' })).toHaveFocus()
    await press(
      userEvent,
      'ArrowRight',
      canvas.getByRole('button', { name: 'Redo' }),
    )
    await press(
      userEvent,
      'ArrowRight',
      canvas.getByRole('button', { name: 'Bold' }),
    )
    await press(
      userEvent,
      'ArrowRight',
      canvas.getByRole('button', { name: 'Italic' }),
    )
    await press(
      userEvent,
      'ArrowRight',
      canvas.getByRole('button', { name: 'Underline' }),
    )
    await press(
      userEvent,
      'ArrowRight',
      canvas.getByRole('button', { name: 'Save' }),
    )
    await press(
      userEvent,
      'ArrowLeft',
      canvas.getByRole('button', { name: 'Underline' }),
    )
    await press(
      userEvent,
      'ArrowLeft',
      canvas.getByRole('button', { name: 'Italic' }),
    )
    await press(
      userEvent,
      'ArrowLeft',
      canvas.getByRole('button', { name: 'Bold' }),
    )
    await press(
      userEvent,
      'ArrowLeft',
      canvas.getByRole('button', { name: 'Redo' }),
    )
    await press(
      userEvent,
      'ArrowLeft',
      canvas.getByRole('button', { name: 'Undo' }),
    )
  },
})

export const KeepsFocusOnUpDownHomeAndEndKeys = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Undo' })).toHaveFocus()
    await press(
      userEvent,
      'ArrowRight',
      canvas.getByRole('button', { name: 'Redo' }),
    )
    await press(
      userEvent,
      'ArrowRight',
      canvas.getByRole('button', { name: 'Bold' }),
    )
    await userEvent.keyboard('{ArrowDown}')
    await expect(canvas.getByRole('button', { name: 'Bold' })).toHaveFocus()
    await userEvent.keyboard('{ArrowUp}')
    await expect(canvas.getByRole('button', { name: 'Bold' })).toHaveFocus()
    await userEvent.keyboard('{Home}')
    await expect(canvas.getByRole('button', { name: 'Bold' })).toHaveFocus()
    await userEvent.keyboard('{End}')
    await expect(canvas.getByRole('button', { name: 'Bold' })).toHaveFocus()
  },
})

export const UsesUpAndDownArrowsWhenVertical = meta.story({
  args: { orientation: 'vertical' },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('toolbar')).toHaveAttribute(
      'aria-orientation',
      'vertical',
    )
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Undo' })).toHaveFocus()
    await press(
      userEvent,
      'ArrowDown',
      canvas.getByRole('button', { name: 'Redo' }),
    )
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('button', { name: 'Redo' })).toHaveFocus()
    await press(
      userEvent,
      'ArrowUp',
      canvas.getByRole('button', { name: 'Undo' }),
    )
  },
})

export const WrapsFocusAtTheEnds = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Undo' })).toHaveFocus()
    await press(
      userEvent,
      'ArrowLeft',
      canvas.getByRole('button', { name: 'Save' }),
    )
    await press(
      userEvent,
      'ArrowRight',
      canvas.getByRole('button', { name: 'Undo' }),
    )
  },
})

export const StopsAtTheEndsWithoutLoopFocus = meta.story({
  args: { loopFocus: false },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Undo' })).toHaveFocus()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(canvas.getByRole('button', { name: 'Undo' })).toHaveFocus()
    await press(
      userEvent,
      'ArrowRight',
      canvas.getByRole('button', { name: 'Redo' }),
    )
    await press(
      userEvent,
      'ArrowRight',
      canvas.getByRole('button', { name: 'Bold' }),
    )
    await press(
      userEvent,
      'ArrowRight',
      canvas.getByRole('button', { name: 'Italic' }),
    )
    await press(
      userEvent,
      'ArrowRight',
      canvas.getByRole('button', { name: 'Underline' }),
    )
    await press(
      userEvent,
      'ArrowRight',
      canvas.getByRole('button', { name: 'Save' }),
    )
    await userEvent.keyboard('{ArrowRight}')
    await expect(canvas.getByRole('button', { name: 'Save' })).toHaveFocus()
  },
})

export const AnnouncesEveryControlAsDisabled = meta.story({
  args: { disabled: true },
  render: (args) => <ComposedToolbar {...args} input />,
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'Search' })
    for (const item of [...canvas.getAllByRole('button'), input]) {
      await expect(item).toHaveAttribute('aria-disabled', 'true')
      await expect(item).not.toBeDisabled()
    }
  },
})

export const DisabledItemsStayReachableByArrowKeys = meta.story({
  args: { disabled: true },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Undo' })).toHaveFocus()
    await press(
      userEvent,
      'ArrowRight',
      canvas.getByRole('button', { name: 'Redo' }),
    )
    await press(
      userEvent,
      'ArrowRight',
      canvas.getByRole('button', { name: 'Bold' }),
    )
    await press(
      userEvent,
      'ArrowLeft',
      canvas.getByRole('button', { name: 'Redo' }),
    )
  },
})

export const DisabledIgnoresClicks = meta.story({
  args: { disabled: true },
  play: async ({ args, canvas }) => {
    const save = canvas.getByRole('button', { name: 'Save' })
    const bold = canvas.getByRole('button', { name: 'Bold' })
    await expect(save).toHaveAttribute('aria-disabled', 'true')
    await expect(bold).toHaveAttribute('aria-disabled', 'true')
    await fireEvent.click(bold)
    await expect(bold).toHaveAttribute('aria-pressed', 'false')
    await fireEvent.click(save)
    await expect(args.onAction).not.toHaveBeenCalled()
  },
})

export const DisabledIgnoresSpace = meta.story({
  args: { disabled: true },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Undo' })).toHaveFocus()
    await press(
      userEvent,
      'ArrowRight',
      canvas.getByRole('button', { name: 'Redo' }),
    )
    await press(
      userEvent,
      'ArrowRight',
      canvas.getByRole('button', { name: 'Bold' }),
    )
    await userEvent.keyboard(' ')
    await expect(canvas.getByRole('button', { name: 'Bold' })).toHaveAttribute(
      'aria-pressed',
      'false',
    )
  },
})

export const DisabledIgnoresEnter = meta.story({
  args: { disabled: true },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Undo' })).toHaveFocus()
    await press(
      userEvent,
      'ArrowLeft',
      canvas.getByRole('button', { name: 'Save' }),
    )
    await userEvent.keyboard('{Enter}')
    await expect(args.onAction).not.toHaveBeenCalled()
  },
})

export const DisabledInputIgnoresTyping = meta.story({
  args: { disabled: true },
  render: (args) => <ComposedToolbar {...args} input />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Search' })
    await expect(input).toHaveAttribute('aria-disabled', 'true')
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Undo' })).toHaveFocus()
    await press(
      userEvent,
      'ArrowLeft',
      canvas.getByRole('button', { name: 'Save' }),
    )
    await press(userEvent, 'ArrowLeft', input)
    await userEvent.keyboard('q3')
    await expect(input).toHaveValue('')
  },
})

export const KeepsItsLinkEnabledWhenDisabled = meta.story({
  args: { disabled: true },
  render: (args) => <ComposedToolbar {...args} link />,
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'All files' })
    await expect(canvas.getByRole('button', { name: 'Undo' })).toHaveAttribute(
      'aria-disabled',
      'true',
    )
    await expect(link).not.toHaveAttribute('aria-disabled')
  },
})

export const DisablesOnlyTheItemsOfADisabledGroup = meta.story({
  render: (args) => <ComposedToolbar {...args} disabledGroup />,
  play: async ({ canvas }) => {
    for (const name of ['Bold', 'Italic', 'Underline']) {
      await expect(canvas.getByRole('button', { name })).toHaveAttribute(
        'aria-disabled',
        'true',
      )
    }
    for (const name of ['Undo', 'Redo', 'Save']) {
      await expect(canvas.getByRole('button', { name })).toHaveAttribute(
        'aria-disabled',
        'false',
      )
    }
  },
})

export const SkipsADisabledItemThatIsNotFocusable = meta.story({
  render: ({ onAction, ...args }) => <ToolbarWithUnfocusableItem {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole('button', { name: 'Redo' })).toBeDisabled()
    await userEvent.tab()
    await expect(canvas.getByRole('button', { name: 'Undo' })).toHaveFocus()
    await press(
      userEvent,
      'ArrowRight',
      canvas.getByRole('button', { name: 'History' }),
    )
    await press(
      userEvent,
      'ArrowLeft',
      canvas.getByRole('button', { name: 'Undo' }),
    )
  },
})

export const MovesTheCaretInTheInputBeforeLeavingIt = meta.story({
  render: (args) => <ComposedToolbar {...args} input />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Search' })
    await userEvent.click(input)
    await userEvent.type(input, 'q3')
    await userEvent.keyboard('{ArrowLeft}')
    await expect(input).toHaveFocus()
    await expect(input).toHaveProperty('selectionStart', 1)
    await userEvent.keyboard('{ArrowRight}')
    await expect(input).toHaveFocus()
    await expect(input).toHaveProperty('selectionStart', 2)
    await press(
      userEvent,
      'ArrowRight',
      canvas.getByRole('button', { name: 'Save' }),
    )
  },
})

export const SelectsTheTextOnArrivingAtTheInput = meta.story({
  render: (args) => <ComposedToolbar {...args} input />,
  play: async ({ canvas, userEvent }) => {
    const input = canvas.getByRole('textbox', { name: 'Search' })
    await userEvent.click(input)
    await userEvent.type(input, 'q3')
    await press(
      userEvent,
      'ArrowRight',
      canvas.getByRole('button', { name: 'Save' }),
    )
    await press(userEvent, 'ArrowLeft', input)
    await expect(input).toHaveProperty('selectionStart', 0)
    await expect(input).toHaveProperty('selectionEnd', 2)
  },
})

export const ReachesItsLinkWithArrowKeys = meta.story({
  render: (args) => <ComposedToolbar {...args} link />,
  play: async ({ canvas, userEvent }) => {
    const link = canvas.getByRole('link', { name: 'All files' })
    await userEvent.tab()
    await expect(link).toHaveFocus()
    await press(
      userEvent,
      'ArrowRight',
      canvas.getByRole('button', { name: 'Undo' }),
    )
    await press(userEvent, 'ArrowLeft', link)
  },
})

export const TogglesAToggleRenderedAsAnItem = meta.story({
  play: async ({ canvas, userEvent }) => {
    const bold = canvas.getByRole('button', { name: 'Bold' })
    await userEvent.click(bold)
    await expect(bold).toHaveAttribute('aria-pressed', 'true')
  },
})

export const CallsTheHandlerOfAButtonItem = meta.story({
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Save' }))
    await expect(args.onAction).toHaveBeenCalledOnce()
  },
})

export const AppliesTheClassOfAnItemToItsElement = meta.story({
  render: ({ onAction, ...args }) => <ToolbarWithAWideItem {...args} />,
  play: async ({ canvas }) => {
    const publish = canvas.getByRole('button', { name: 'Publish' })
    const preview = canvas.getByRole('button', { name: 'Preview' })
    await expect(publish.getBoundingClientRect().width).toBeGreaterThan(
      preview.getBoundingClientRect().width,
    )
  },
})
