import type { Meta, StoryObj } from '@storybook/react-vite'
import { Support } from '@tc96/ui/blocks/data/support'
import { expect, fn, userEvent, within } from 'storybook/test'
import { rules, tickets } from './fixtures/support.ts'

const meta = {
  args: {
    context: 'tickets',
    onRetry: fn(),
    pageSize: 6,
    pageSizeOptions: [6, 12, 24],
    tickets,
  },
  component: Support,
  parameters: { layout: 'padded' },
  title: 'Blocks/Data/Support',
} satisfies Meta<typeof Support>

export default meta

type Story = StoryObj<typeof Support>

export const Default: Story = {
  name: 'Support',
}

export const Rules: Story = {
  args: {
    context: 'rules',
    rules,
  },
}

export const RuleSwitch: Story = {
  args: {
    context: 'rules',
    onEnabledChange: fn(),
    rules,
  },
  play: async ({ args, canvasElement }) => {
    const rule = rules[0]
    if (!rule || args.context !== 'rules') return
    const canvas = within(canvasElement)
    await userEvent.click(
      canvas.getByRole('switch', { name: `Ativar a regra ${rule.name}` }),
    )
    await expect(args.onEnabledChange).toHaveBeenCalledWith(
      rule.id,
      !rule.enabled,
    )
  },
  tags: ['!dev', '!autodocs'],
}
