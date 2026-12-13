import type { Meta, StoryObj } from '@storybook/react-vite'
import { Kbd, KbdGroup } from '@tc96/primitives/kbd'
import { expect, within } from 'storybook/test'
import { ComposedKbd, SaveButton } from './kbd-layouts.tsx'

const meta = {
  args: { children: '⌘' },
  component: Kbd,
  parameters: { layout: 'centered' },
  subcomponents: { KbdGroup },
  title: 'Primitives/Kbd',
} satisfies Meta<typeof Kbd>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Group: Story = {
  render: () => <ComposedKbd keys="Ctrl Shift P" />,
}

export const IconKey: Story = {
  render: () => <ComposedKbd icon keys="" />,
}

export const GroupWithIconKey: Story = {
  render: () => <ComposedKbd icon />,
}

export const ShortcutHint: Story = {
  render: () => <SaveButton />,
}

export const KeyElement: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedKbd />,
  play: async ({ canvasElement }) => {
    const key = canvasElement.querySelector('kbd')
    await expect(key).toHaveTextContent('⌘')
    await expect(key).toHaveAttribute('data-slot', 'kbd')
  },
}

export const GroupInOrder: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedKbd keys="Ctrl Shift P" />,
  play: async ({ canvasElement }) => {
    const group = canvasElement.querySelector('[data-slot="kbd-group"]')
    if (!(group instanceof HTMLElement))
      throw new Error('The key group did not render.')
    await expect(group.tagName).toBe('KBD')
    const keys = within(group).getAllByText(/^(Ctrl|Shift|P)$/)
    await expect(keys.map((key) => key.textContent)).toEqual([
      'Ctrl',
      'Shift',
      'P',
    ])
    for (const key of keys)
      await expect(key).toHaveAttribute('data-slot', 'kbd')
  },
}

export const FixedHeight: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => (
    <div className="flex items-center gap-2">
      <Kbd>K</Kbd>
      <Kbd>Backspace</Kbd>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const single = canvas.getByText('K').getBoundingClientRect()
    const word = canvas.getByText('Backspace').getBoundingClientRect()
    await expect(single.height).toBe(20)
    await expect(single.width).toBe(20)
    await expect(word.height).toBe(20)
    await expect(word.width).toBeGreaterThan(20)
  },
}

export const IconSize: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ComposedKbd icon keys="" />,
  play: async ({ canvasElement }) => {
    const icon = within(canvasElement).getByRole('img', { name: 'Enter' })
    const { height, width } = icon.getBoundingClientRect()
    await expect(width).toBe(12)
    await expect(height).toBe(12)
  },
}

export const HiddenFromControlName: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <SaveButton />,
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Save' })
    await expect(button.querySelector('[data-slot="kbd"]')).toHaveTextContent(
      '⌘ ↵',
    )
  },
}
