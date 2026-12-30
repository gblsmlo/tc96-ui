import { ViewSwitcher } from '@tc96/patterns'
import { expect, screen, waitFor, within } from 'storybook/test'
import preview from '../../../.storybook/preview'
import {
  toolbarParameters,
  viewSwitcherArgs,
} from './view-switcher-fixtures.tsx'
import { inToolbar } from './view-switcher-harness.tsx'

const longLabel = 'Contacts the sales team of the south region met this month'

const meta = preview.meta({
  args: {
    ...viewSwitcherArgs,
    counts: { long: 1284 },
    defaultValue: 'long',
    formatCountLabel: undefined,
    views: { saved: [{ id: 'long', label: longLabel }] },
  },
  component: ViewSwitcher,
  parameters: toolbarParameters,
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/ViewSwitcher/Measures',
})

export const LongNameIsCutBeforeItsCountAndOptions = meta.story({
  decorators: [inToolbar],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: longLabel }))
    const dialog = await screen.findByRole('dialog')
    await waitFor(() => expect(dialog).toBeVisible())
    const row = within(dialog)
    const name = row.getByText(longLabel)
    const count = row.getByText('1284')
    await expect(name.scrollWidth).toBeGreaterThan(name.clientWidth)
    await expect(name.getBoundingClientRect().right).toBeLessThanOrEqual(
      count.getBoundingClientRect().left,
    )
    await expect(count.getBoundingClientRect().right).toBeLessThanOrEqual(
      row
        .getByRole('button', { name: `Options for ${longLabel}` })
        .getBoundingClientRect().left,
    )
  },
})

export const LongNameIsCutInANarrowToolbar = meta.story({
  decorators: [
    inToolbar,
    (Story) => (
      <div className="w-48">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole('button', { name: longLabel })
    const name = within(trigger).getByText(longLabel)
    await expect(name.scrollWidth).toBeGreaterThan(name.clientWidth)
    await expect(trigger.getBoundingClientRect().width).toBeLessThanOrEqual(192)
  },
})
