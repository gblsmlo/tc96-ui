import { RecordPreview } from '@tc96/patterns'
import { expect, screen, waitFor } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { recordPreviewDocs } from './record-preview-fixtures.tsx'
import { recordPreviewArgs } from './record-preview-harness.tsx'

const meta = preview.meta({
  args: recordPreviewArgs,
  component: RecordPreview,
  parameters: recordPreviewDocs,
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/RecordPreview/Measures',
})

const lines = Array.from({ length: 40 }, (_, index) => `Line ${index + 1}`)

export const FooterStaysInViewWithLongContent = meta.story({
  args: { children: lines.map((line) => <p key={line}>{line}</p>) },
  play: async () => {
    const dialog = await screen.findByRole('dialog')
    const footer = screen.getByRole('button', { name: 'Restore' })
    await waitFor(() => expect(footer).toBeVisible())
    await expect(
      screen.getByText('Line 40').getBoundingClientRect().bottom,
    ).toBeGreaterThan(dialog.getBoundingClientRect().bottom)
    await expect(footer.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      dialog.getBoundingClientRect().bottom,
    )
  },
})

export const LongTitleWrapsBesideTheActions = meta.story({
  args: {
    title:
      'Rework the onboarding flow so that the sign-up, the e-mail check and the first project share one continuous path',
  },
  play: async () => {
    const dialog = await screen.findByRole('dialog')
    const title = screen.getByRole('heading', { name: /^Rework/ })
    const more = screen.getByRole('button', { name: 'More actions' })
    const close = screen.getByRole('button', { name: 'Close preview' })
    await waitFor(() => expect(close).toBeVisible())
    await expect(title.getBoundingClientRect().height).toBeGreaterThan(40)
    await expect(title.scrollWidth).toBeLessThanOrEqual(title.clientWidth)
    await expect(title.getBoundingClientRect().right).toBeLessThanOrEqual(
      more.getBoundingClientRect().left,
    )
    await expect(close.getBoundingClientRect().right).toBeLessThanOrEqual(
      dialog.getBoundingClientRect().right,
    )
  },
})
