import type { Meta, StoryObj } from '@storybook/react-vite'
import { Toggle } from '@tc96/primitives/toggle'
import {
  expect,
  fn,
  isInaccessible,
  userEvent,
  waitFor,
  within,
} from 'storybook/test'
import { ComposedToggle } from './toggle-layouts.tsx'
import { toggleSizeNames } from './toggle-variants.ts'

const onPressedChange = fn()
const onSubmit = fn()

const meta = {
  beforeEach: () => {
    onPressedChange.mockClear()
    onSubmit.mockClear()
  },
  component: Toggle,
  parameters: { layout: 'centered' },
  render: (args) => <ComposedToggle {...args} />,
  title: 'Primitives/Toggle',
} satisfies Meta<typeof Toggle>

export default meta

type Story = StoryObj<typeof meta>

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

export const Pressed: Story = {
  args: { defaultPressed: true },
}

export const Disabled: Story = {
  args: { disabled: true },
}

export const IconOnly: Story = {
  render: (args) => <ComposedToggle {...args} iconOnly />,
}

export const LeadingIcon: Story = {
  render: (args) => <ComposedToggle {...args} icon />,
}

export const TogglesOnClick: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedToggle onPressedChange={onPressedChange} />,
  play: async ({ canvasElement }) => {
    const toggle = within(canvasElement).getByRole('button', { name: 'Bold' })
    await expect(toggle).toHaveAttribute('aria-pressed', 'false')
    await expect(toggle).not.toHaveAttribute('data-pressed')
    await userEvent.click(toggle)
    await expect(onPressedChange).toHaveBeenLastCalledWith(
      true,
      expect.anything(),
    )
    await expect(toggle).toHaveAttribute('aria-pressed', 'true')
    await expect(toggle).toHaveAttribute('data-pressed')
    await userEvent.click(toggle)
    await expect(onPressedChange).toHaveBeenLastCalledWith(
      false,
      expect.anything(),
    )
    await expect(toggle).toHaveAttribute('aria-pressed', 'false')
  },
}

export const KeyboardToggle: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedToggle />,
  play: async ({ canvasElement }) => {
    const toggle = within(canvasElement).getByRole('button', { name: 'Bold' })
    await userEvent.tab()
    await expect(toggle).toHaveFocus()
    await userEvent.keyboard(' ')
    await expect(toggle).toHaveAttribute('aria-pressed', 'true')
    await userEvent.keyboard('{Enter}')
    await expect(toggle).toHaveAttribute('aria-pressed', 'false')
  },
}

export const FocusVisibleFromKeyboard: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedToggle />,
  play: async ({ canvasElement }) => {
    const toggle = within(canvasElement).getByRole('button', { name: 'Bold' })
    const restingShadow = getComputedStyle(toggle).boxShadow
    await userEvent.tab()
    await expect(toggle).toHaveFocus()
    await waitFor(() => {
      const focusedShadow = getComputedStyle(toggle).boxShadow
      expect(focusedShadow).not.toBe(restingShadow)
      expect(focusedShadow).toMatch(/0px 0px 0px 3px/)
    })
  },
}

export const IconOnlyNamedByLabel: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedToggle iconOnly />,
  play: async ({ canvasElement }) => {
    const toggle = within(canvasElement).getByRole('button')
    await expect(toggle).toHaveAccessibleName('Bold')
    await expect(toggle).toHaveTextContent(/^$/)
    const icon = toggle.querySelector('svg')
    await expect(icon).not.toBeNull()
    await expect(isInaccessible(icon as SVGElement)).toBe(true)
  },
}

export const ControlledFollowsPressed: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <Toggle onPressedChange={onPressedChange} pressed={false}>
      Bold
    </Toggle>
  ),
  play: async ({ canvasElement }) => {
    const toggle = within(canvasElement).getByRole('button', { name: 'Bold' })
    await userEvent.click(toggle)
    await expect(onPressedChange).toHaveBeenCalledOnce()
    await expect(onPressedChange).toHaveBeenLastCalledWith(
      true,
      expect.anything(),
    )
    await expect(toggle).toHaveAttribute('aria-pressed', 'false')
    await expect(toggle).not.toHaveAttribute('data-pressed')
  },
}

export const CanceledChangeKeepsState: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <Toggle
      onPressedChange={(pressed, eventDetails) => {
        onPressedChange(pressed)
        eventDetails.cancel()
      }}
    >
      Bold
    </Toggle>
  ),
  play: async ({ canvasElement }) => {
    const toggle = within(canvasElement).getByRole('button', { name: 'Bold' })
    await userEvent.click(toggle)
    await expect(onPressedChange).toHaveBeenCalledOnce()
    await expect(onPressedChange).toHaveBeenLastCalledWith(true)
    await expect(toggle).toHaveAttribute('aria-pressed', 'false')
  },
}

export const DisabledIgnoresClicks: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedToggle disabled onPressedChange={onPressedChange} />,
  play: async ({ canvasElement }) => {
    const toggle = within(canvasElement).getByRole('button', { name: 'Bold' })
    await expect(toggle).toBeDisabled()
    await expect(toggle).toHaveAttribute('data-disabled')
    await userEvent.click(toggle, { pointerEventsCheck: 0 })
    await expect(onPressedChange).not.toHaveBeenCalled()
    await expect(toggle).toHaveAttribute('aria-pressed', 'false')
  },
}

export const DisabledLeavesTabOrder: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedToggle disabled />,
  play: async ({ canvasElement }) => {
    const toggle = within(canvasElement).getByRole('button', { name: 'Bold' })
    await userEvent.tab()
    await expect(toggle).not.toHaveFocus()
  },
}

export const NeverSubmitsForm: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit()
      }}
    >
      <Toggle type="submit">Bold</Toggle>
    </form>
  ),
  play: async ({ canvasElement }) => {
    const toggle = within(canvasElement).getByRole('button', { name: 'Bold' })
    await expect(toggle).toHaveAttribute('type', 'button')
    await userEvent.click(toggle)
    await expect(toggle).toHaveAttribute('aria-pressed', 'true')
    await expect(onSubmit).not.toHaveBeenCalled()
  },
}

export const SizesGrowInHeight: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <div className="flex items-center gap-3">
      {toggleSizeNames.map((size) => (
        <Toggle key={size} size={size} variant="outline">
          {size}
        </Toggle>
      ))}
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const heights = toggleSizeNames.map((size) =>
      Number.parseFloat(
        getComputedStyle(canvas.getByRole('button', { name: size })).height,
      ),
    )
    await expect(heights).toEqual([...heights].sort((a, b) => a - b))
    await expect(new Set(heights).size).toBe(toggleSizeNames.length)
  },
}
