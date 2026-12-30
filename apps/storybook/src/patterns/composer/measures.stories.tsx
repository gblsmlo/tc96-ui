import { Composer } from '@tc96/patterns'
import { expect, fn } from 'storybook/test'
import preview from '../../../.storybook/preview'
import { ComposerCanvas, longDraft } from './composer-fixtures'
import {
  ComposedComposer,
  type ComposerStoryArgs,
  composerArgs,
} from './composer-harness'

const meta = preview.type<{ args: ComposerStoryArgs }>().meta({
  args: { ...composerArgs, onAction: fn(), onSubmit: fn() },
  component: Composer,
  decorators: [ComposerCanvas],
  render: (args) => <ComposedComposer {...args} />,
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/Composer/Measures',
})

const box = (element: Element) => element.getBoundingClientRect()

export const LongDraftScrollsInsideTheComposer = meta.story({
  args: { defaultText: longDraft },
  play: async ({ canvas, canvasElement }) => {
    const composer = canvasElement.querySelector('form') as HTMLFormElement
    const input = canvas.getByRole('textbox', { name: 'Message' })
    const send = canvas.getByRole('button', { name: 'Send message' })

    await expect(box(input).height).toBeGreaterThan(box(composer).height)
    await expect(box(send).bottom).toBeLessThanOrEqual(box(composer).bottom)
  },
})

export const AdaptiveActionsGoUnderAWrappedDraft = meta.story({
  args: { defaultText: longDraft, layout: 'adaptive' },
  play: async ({ canvas, canvasElement }) => {
    const composer = canvasElement.querySelector('form') as HTMLFormElement
    const send = canvas.getByRole('button', { name: 'Send message' })
    const scrollArea = composer.querySelector(
      '[data-slot="composer-scroll-area"]',
    ) as HTMLElement

    await expect(box(send).top).toBeGreaterThanOrEqual(box(scrollArea).bottom)
  },
})
