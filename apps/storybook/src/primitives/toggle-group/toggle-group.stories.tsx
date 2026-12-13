import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  ToggleGroup,
  ToggleGroupItem,
  ToggleGroupSeparator,
} from '@tc96/primitives/toggle-group'
import { expect, fn, userEvent, waitFor, within } from 'storybook/test'
import {
  ComposedToggleGroup,
  FormattingToolbar,
  ViewSwitcher,
} from './toggle-group-layouts.tsx'

const onValueChange = fn()

const meta = {
  beforeEach: () => {
    onValueChange.mockClear()
  },
  component: ToggleGroup,
  parameters: { layout: 'centered' },
  render: (args) => <ComposedToggleGroup {...args} />,
  subcomponents: { ToggleGroupItem, ToggleGroupSeparator },
  title: 'Primitives/ToggleGroup',
} satisfies Meta<typeof ToggleGroup>

export default meta

type Story = StoryObj<typeof meta>

const itemNamed = (canvasElement: HTMLElement, name: string) =>
  within(canvasElement).getByRole('button', { name })

export const Default: Story = {}

export const Outline: Story = {
  args: { variant: 'outline' },
}

export const SizeSm: Story = {
  args: { size: 'sm' },
}

export const SizeLg: Story = {
  args: { size: 'lg' },
}

export const Disabled: Story = {
  args: { disabled: true },
}

export const DisabledItem: Story = {
  render: (args) => <ComposedToggleGroup {...args} disabledItem />,
}

export const WithText: Story = {
  render: (args) => <ComposedToggleGroup {...args} text />,
}

export const TextOnly: Story = {
  render: (args) => <ComposedToggleGroup {...args} icons={false} />,
}

export const WithSeparators: Story = {
  render: (args) => <ComposedToggleGroup {...args} separators />,
}

export const VerticalOutline: Story = {
  args: { orientation: 'vertical', variant: 'outline' },
}

export const Multiple: Story = {
  args: { multiple: true },
}

export const Toolbar: Story = {
  render: () => <FormattingToolbar />,
}

export const NamedGroupOfToggleButtons: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedToggleGroup />,
  play: async ({ canvasElement }) => {
    const group = within(canvasElement).getByRole('group', {
      name: 'Text alignment',
    })
    const items = within(group).getAllByRole('button')
    await expect(items).toHaveLength(3)
    for (const item of items) {
      await expect(item).toHaveAttribute('aria-pressed')
    }
  },
}

export const ClickPressesOneItem: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedToggleGroup onValueChange={onValueChange} />,
  play: async ({ canvasElement }) => {
    const center = itemNamed(canvasElement, 'Center')
    await userEvent.click(center)
    await expect(onValueChange).toHaveBeenCalledOnce()
    await expect(onValueChange).toHaveBeenCalledWith(
      ['center'],
      expect.anything(),
    )
    await expect(center).toHaveAttribute('aria-pressed', 'true')
    await expect(center).toHaveAttribute('data-pressed')
    await expect(itemNamed(canvasElement, 'Left')).toHaveAttribute(
      'aria-pressed',
      'false',
    )
  },
}

export const ClickOnPressedItemClears: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedToggleGroup onValueChange={onValueChange} />,
  play: async ({ canvasElement }) => {
    const left = itemNamed(canvasElement, 'Left')
    await userEvent.click(left)
    await expect(onValueChange).toHaveBeenCalledWith([], expect.anything())
    for (const item of within(canvasElement).getAllByRole('button')) {
      await expect(item).toHaveAttribute('aria-pressed', 'false')
    }
  },
}

export const MultiplePressesSeveral: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedToggleGroup multiple onValueChange={onValueChange} />,
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('group')).toHaveAttribute(
      'data-multiple',
    )
    await userEvent.click(itemNamed(canvasElement, 'Right'))
    await expect(onValueChange).toHaveBeenLastCalledWith(
      ['left', 'right'],
      expect.anything(),
    )
    await userEvent.click(itemNamed(canvasElement, 'Center'))
    await expect(onValueChange).toHaveBeenLastCalledWith(
      ['left', 'right', 'center'],
      expect.anything(),
    )
    await userEvent.click(itemNamed(canvasElement, 'Left'))
    await expect(onValueChange).toHaveBeenLastCalledWith(
      ['right', 'center'],
      expect.anything(),
    )
    await expect(itemNamed(canvasElement, 'Right')).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    await expect(itemNamed(canvasElement, 'Left')).toHaveAttribute(
      'aria-pressed',
      'false',
    )
  },
}

export const ControlledValueWins: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ViewSwitcher />,
  play: async ({ canvasElement }) => {
    const board = itemNamed(canvasElement, 'Board')
    await expect(board).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(board)
    await expect(board).toHaveAttribute('aria-pressed', 'true')
  },
}

export const OneTabStop: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedToggleGroup defaultValue={['right']} />,
  play: async ({ canvasElement }) => {
    await userEvent.tab()
    await expect(itemNamed(canvasElement, 'Left')).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await userEvent.tab()
    for (const item of within(canvasElement).getAllByRole('button')) {
      await expect(item).not.toHaveFocus()
    }
    await userEvent.tab({ shift: true })
    await expect(itemNamed(canvasElement, 'Center')).toHaveFocus()
  },
}

export const ArrowKeysMoveFocusOnly: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedToggleGroup onValueChange={onValueChange} />,
  play: async ({ canvasElement }) => {
    const left = itemNamed(canvasElement, 'Left')
    const center = itemNamed(canvasElement, 'Center')
    const right = itemNamed(canvasElement, 'Right')
    await userEvent.tab()
    await userEvent.keyboard('{ArrowRight}')
    await expect(center).toHaveFocus()
    await expect(center).toHaveAttribute('aria-pressed', 'false')
    await userEvent.keyboard('{ArrowDown}')
    await expect(center).toHaveFocus()
    await userEvent.keyboard('{End}')
    await expect(right).toHaveFocus()
    await userEvent.keyboard('{Home}')
    await expect(left).toHaveFocus()
    await expect(onValueChange).not.toHaveBeenCalled()
  },
}

export const ArrowKeysWrap: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedToggleGroup />,
  play: async ({ canvasElement }) => {
    await userEvent.tab()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(itemNamed(canvasElement, 'Right')).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(itemNamed(canvasElement, 'Left')).toHaveFocus()
  },
}

export const LoopFocusOff: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedToggleGroup loopFocus={false} />,
  play: async ({ canvasElement }) => {
    await userEvent.tab()
    await userEvent.keyboard('{ArrowLeft}')
    await expect(itemNamed(canvasElement, 'Left')).toHaveFocus()
    await userEvent.keyboard('{End}{ArrowRight}')
    await expect(itemNamed(canvasElement, 'Right')).toHaveFocus()
  },
}

export const VerticalUsesUpAndDown: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedToggleGroup orientation="vertical" variant="outline" />
  ),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('group')).toHaveAttribute(
      'data-orientation',
      'vertical',
    )
    const center = itemNamed(canvasElement, 'Center')
    await userEvent.tab()
    await userEvent.keyboard('{ArrowDown}')
    await expect(center).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(center).toHaveFocus()
    await userEvent.keyboard('{ArrowUp}')
    await expect(itemNamed(canvasElement, 'Left')).toHaveFocus()
  },
}

export const DisabledItemSkipped: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ComposedToggleGroup disabledItem onValueChange={onValueChange} />
  ),
  play: async ({ canvasElement }) => {
    const center = itemNamed(canvasElement, 'Center')
    await expect(center).toBeDisabled()
    await expect(center).toHaveAttribute('data-disabled')
    await userEvent.click(center, { pointerEventsCheck: 0 })
    await expect(center).toHaveAttribute('aria-pressed', 'false')
    await expect(onValueChange).not.toHaveBeenCalled()
    await userEvent.tab()
    await userEvent.keyboard('{ArrowRight}')
    await expect(itemNamed(canvasElement, 'Right')).toHaveFocus()
  },
}

export const DisabledGroup: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedToggleGroup disabled onValueChange={onValueChange} />,
  play: async ({ canvasElement }) => {
    const group = within(canvasElement).getByRole('group')
    await expect(group).toHaveAttribute('data-disabled')
    for (const item of within(group).getAllByRole('button')) {
      await expect(item).toBeDisabled()
      await expect(item).toHaveAttribute('data-disabled')
    }
    const right = itemNamed(canvasElement, 'Right')
    await userEvent.click(right, { pointerEventsCheck: 0 })
    await expect(right).toHaveAttribute('aria-pressed', 'false')
    await expect(onValueChange).not.toHaveBeenCalled()
    await userEvent.tab()
    await expect(right).not.toHaveFocus()
    await expect(itemNamed(canvasElement, 'Left')).not.toHaveFocus()
  },
}

export const ItemsTakeGroupLook: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <ToggleGroup
      aria-label="Text alignment"
      defaultValue={['left']}
      size="sm"
      variant="outline"
    >
      <ToggleGroupItem value="left">Left</ToggleGroupItem>
      <ToggleGroupItem size="lg" value="center" variant="default">
        Center
      </ToggleGroupItem>
    </ToggleGroup>
  ),
  play: async ({ canvasElement }) => {
    const group = within(canvasElement).getByRole('group')
    await expect(group).toHaveAttribute('data-variant', 'outline')
    await expect(group).toHaveAttribute('data-size', 'sm')
    const left = itemNamed(canvasElement, 'Left')
    const center = itemNamed(canvasElement, 'Center')
    for (const item of [left, center]) {
      await expect(item).toHaveAttribute('data-variant', 'outline')
      await expect(item).toHaveAttribute('data-size', 'sm')
    }
    await expect(center.getBoundingClientRect().height).toBe(
      left.getBoundingClientRect().height,
    )
  },
}

export const OutlineJoinsItems: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedToggleGroup variant="outline" />,
  play: async ({ canvasElement }) => {
    const left = itemNamed(canvasElement, 'Left')
    const center = itemNamed(canvasElement, 'Center')
    await expect(center.getBoundingClientRect().left).toBe(
      left.getBoundingClientRect().right,
    )
    await expect(getComputedStyle(left).borderTopRightRadius).toBe('0px')
    await expect(getComputedStyle(center).borderTopLeftRadius).toBe('0px')
    await expect(getComputedStyle(left).borderRightWidth).toBe('0px')
    await expect(getComputedStyle(center).borderLeftWidth).toBe('0px')
  },
}

export const DefaultVariantGap: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedToggleGroup />,
  play: async ({ canvasElement }) => {
    const left = itemNamed(canvasElement, 'Left').getBoundingClientRect()
    const center = itemNamed(canvasElement, 'Center').getBoundingClientRect()
    await expect(center.left - left.right).toBe(2)
  },
}

export const VerticalLayoutByVariant: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <div className="flex gap-8">
      <ToggleGroup
        aria-label="Outline"
        orientation="vertical"
        variant="outline"
      >
        <ToggleGroupItem value="top">Top</ToggleGroupItem>
        <ToggleGroupItem value="bottom">Bottom</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup aria-label="Default" orientation="vertical">
        <ToggleGroupItem value="start">Start</ToggleGroupItem>
        <ToggleGroupItem value="end">End</ToggleGroupItem>
      </ToggleGroup>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const top = itemNamed(canvasElement, 'Top').getBoundingClientRect()
    const bottom = itemNamed(canvasElement, 'Bottom').getBoundingClientRect()
    await expect(bottom.top).toBe(top.bottom)
    await expect(bottom.left).toBe(top.left)
    const start = itemNamed(canvasElement, 'Start').getBoundingClientRect()
    const end = itemNamed(canvasElement, 'End').getBoundingClientRect()
    await expect(end.top).toBe(start.top)
    await expect(end.left).toBeGreaterThan(start.right)
  },
}

export const SeparatorsSkippedByArrowKeys: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedToggleGroup separators />,
  play: async ({ canvasElement }) => {
    const separators = within(canvasElement).getAllByRole('separator')
    await expect(separators).toHaveLength(2)
    for (const separator of separators) {
      await expect(separator).not.toHaveAttribute('tabindex')
    }
    await userEvent.tab()
    await userEvent.keyboard('{ArrowRight}')
    await expect(itemNamed(canvasElement, 'Center')).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(itemNamed(canvasElement, 'Right')).toHaveFocus()
  },
}

export const ItemsInsideTooltipTriggers: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <FormattingToolbar onValueChange={onValueChange} />,
  play: async ({ canvasElement }) => {
    const italic = itemNamed(canvasElement, 'Italic')
    await userEvent.click(italic)
    await expect(onValueChange).toHaveBeenLastCalledWith(
      ['bold', 'italic'],
      expect.anything(),
    )
    await expect(italic).toHaveAttribute('aria-pressed', 'true')
    await expect(italic).toHaveFocus()
    await userEvent.keyboard('{ArrowRight}')
    await expect(itemNamed(canvasElement, 'Underline')).toHaveFocus()
    await userEvent.unhover(italic)
    await userEvent.keyboard('{Escape}')
    await waitFor(
      () =>
        expect(
          document.querySelector('[data-slot="tooltip-popup"]'),
        ).toBeNull(),
      { timeout: 5000 },
    )
  },
}
