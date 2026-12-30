import { ActionBar } from '@tc96/patterns'
import type { ComponentType } from 'react'
import { expect, fn, waitFor } from 'storybook/test'
import {
  ActionBarCanvas,
  actionsWithoutSubmenu,
  mixedNotice,
  positionKey,
} from './action-bar-fixtures'
import {
  type ActionBarStoryArgs,
  actionBarArgs,
  ComposedActionBar,
  NarrowActionBar,
} from './action-bar-harness'
import preview from '../../../.storybook/preview'

const meta = preview.type<{ args: ActionBarStoryArgs }>().meta({
  args: {
    ...actionBarArgs,
    onAction: fn(),
    onClearSelection: fn(),
  },
  component: ActionBar as ComponentType<ActionBarStoryArgs>,
  decorators: [ActionBarCanvas],
  render: (args) => <ComposedActionBar {...args} />,
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/ActionBar/Measures',
})

export const LongNoticeWrapsWithoutWideningTheBar = meta.story({
  args: { actions: actionsWithoutSubmenu, notice: mixedNotice },
  render: (args) => <NarrowActionBar {...args} />,
  play: async ({ canvas }) => {
    const toolbar = canvas.getByRole('toolbar')
    const notice = canvas.getByRole('status')
    await expect(notice.getBoundingClientRect().width).toBeLessThanOrEqual(384)
    await expect(toolbar.getBoundingClientRect().width).toBeLessThanOrEqual(
      notice.getBoundingClientRect().width,
    )
  },
})

export const SavedPositionMovesTheNoticeWithTheBar = meta.story({
  args: { movable: true, notice: mixedNotice, storageKey: positionKey },
  beforeEach: () => {
    window.localStorage.setItem(positionKey, '{"x":-24,"y":-12}')
    return () => window.localStorage.removeItem(positionKey)
  },
  play: async ({ canvas }) => {
    const root = canvas.getByRole('toolbar').parentElement as HTMLElement
    await waitFor(() => expect(root.style.translate).toBe('-24px -12px'))
    await expect(root.contains(canvas.getByRole('status'))).toBe(true)
  },
})
