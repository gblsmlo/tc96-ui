import { ViewSettingsMenu } from '@tc96/patterns'
import { expect, fn, screen, waitFor } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { documentSettings, inToolbar } from './view-settings-fixtures.tsx'

const meta = preview.meta({
  args: { onSavePreference: fn(), schema: documentSettings },
  component: ViewSettingsMenu,
  decorators: [inToolbar],
  parameters: { layout: 'padded' },
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/ViewSettings/Measures',
})

export const ThreeLayoutNamesFitOnOneLine = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Exibição' }))
    const table = await screen.findByRole('menuitemradio', { name: 'Table' })
    await waitFor(() => expect(table).toBeVisible())
    const tabs = ['Table', 'List', 'Board'].map((name) =>
      screen.getByRole('menuitemradio', { name }),
    )
    const tops = tabs.map((tab) => Math.round(tab.getBoundingClientRect().top))
    await expect(new Set(tops).size).toBe(1)
    for (const name of ['Table', 'List', 'Board']) {
      const label = screen.getByText(name)
      await expect(label.scrollWidth).toBeLessThanOrEqual(label.clientWidth)
    }
  },
})
