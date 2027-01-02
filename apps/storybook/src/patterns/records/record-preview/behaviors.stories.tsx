import {
  RecordPreview,
  RecordPreviewContent,
  type RecordPreviewProps,
  RecordPreviewView,
} from '@tc96/patterns'
import { useState } from 'react'
import { expect, fn, mocked, screen, waitFor } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { recordPreviewDocs } from './record-preview-fixtures.tsx'
import { recordPreviewArgs } from './record-preview-harness.tsx'
import { previewValue, tabsPreviewSchema } from './record-preview-schemas.ts'

type BehaviorsArgs = RecordPreviewProps & {
  onAction?: (id: string) => void
  onExpand?: () => void
  onTab?: (id: string) => void
}

const meta = preview.type<{ args: BehaviorsArgs }>().meta({
  args: { ...recordPreviewArgs, onOpenChange: fn() },
  component: RecordPreview,
  parameters: recordPreviewDocs,
  tags: ['!autodocs'],
  title: 'Patterns/RecordPreview/Behaviors',
})

const openChanges = ({ onOpenChange }: BehaviorsArgs) =>
  mocked(onOpenChange).mock.calls.map(([open]) => open)

const dialogIsOpen = async () => {
  const dialog = await screen.findByRole('dialog')
  await waitFor(() => expect(dialog).toBeVisible())
  return dialog
}

export const EscapeAsksToClose = meta.story({
  play: async ({ args, userEvent }) => {
    await dialogIsOpen()
    await userEvent.keyboard('{Escape}')
    await expect(openChanges(args)).toEqual([false])
  },
})

export const CloseButtonAsksToClose = meta.story({
  play: async ({ args, userEvent }) => {
    await dialogIsOpen()
    await userEvent.click(screen.getByRole('button', { name: 'Close preview' }))
    await expect(openChanges(args)).toEqual([false])
  },
})

export const PressOutsideAsksToClose = meta.story({
  play: async ({ args, userEvent }) => {
    const dialog = await dialogIsOpen()
    const outside = dialog.parentElement
    if (!outside) throw new Error('the dialog has no viewport')
    await userEvent.click(outside)
    await expect(openChanges(args)).toEqual([false])
  },
})

export const RetryCallsItsHandler = meta.story({
  args: { onRetry: fn(), status: 'error' },
  play: async ({ args, userEvent }) => {
    await dialogIsOpen()
    await userEvent.click(screen.getByRole('button', { name: 'Try again' }))
    await expect(args.onRetry).toHaveBeenCalledOnce()
  },
})

export const PickingAnActionReportsItsId = meta.story({
  args: { onAction: fn() },
  play: async ({ args, userEvent }) => {
    await dialogIsOpen()
    await userEvent.click(screen.getByRole('button', { name: 'More actions' }))
    await userEvent.click(
      await screen.findByRole('menuitem', { name: 'Delete' }),
    )
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
    await expect(args.onAction).toHaveBeenCalledOnce()
    await expect(args.onAction).toHaveBeenCalledWith('delete')
  },
  render: ({ onAction, onExpand: _, ...args }) => (
    <RecordPreview
      {...args}
      more={{ ...recordPreviewArgs.more, onAction: (id) => onAction?.(id) }}
    />
  ),
})

export const OpenAsPageCallsItsHandler = meta.story({
  args: { onExpand: fn() },
  play: async ({ args, userEvent }) => {
    await dialogIsOpen()
    await userEvent.click(screen.getByRole('button', { name: 'Open as page' }))
    await expect(args.onExpand).toHaveBeenCalledOnce()
  },
  render: ({ onAction: _, onExpand, ...args }) => (
    <RecordPreview
      {...args}
      expand={{ label: 'Open as page', onClick: () => onExpand?.() }}
    />
  ),
})

export const OpenAsPageShowsItsNameOnFocus = meta.story({
  play: async ({ userEvent }) => {
    const dialog = await dialogIsOpen()
    await waitFor(() => expect(dialog).toHaveFocus())
    await userEvent.tab()
    await userEvent.tab()
    await expect(
      screen.getByRole('button', { name: 'Open as page' }),
    ).toHaveFocus()
    const name = await screen.findByText('Open as page')
    await waitFor(() => expect(name).toBeVisible())
  },
})

export const PickingATabSwapsTheGroups = meta.story({
  play: async ({ userEvent }) => {
    await dialogIsOpen()
    await userEvent.click(screen.getByRole('tab', { name: 'Files' }))
    await expect(
      await screen.findByRole('region', { name: /^Files/ }),
    ).toBeVisible()
    await waitFor(() =>
      expect(screen.queryByRole('region', { name: 'Details' })).toBeNull(),
    )
  },
  render: ({ onOpenChange, open, title }) => (
    <RecordPreviewView
      onOpenChange={onOpenChange}
      open={open}
      schema={tabsPreviewSchema}
      title={title}
      value={previewValue}
    />
  ),
})

export const PickingATabOfAFixedPanelSwapsTheGroups = meta.story({
  args: { onTab: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('tab', { name: 'Files' }))
    await expect(
      await canvas.findByRole('region', { name: /^Files/ }),
    ).toBeVisible()
    await waitFor(() =>
      expect(canvas.queryByRole('region', { name: 'Details' })).toBeNull(),
    )
    await expect(args.onTab).toHaveBeenCalledOnce()
    await expect(args.onTab).toHaveBeenCalledWith('files')
  },
  render: ({ onTab }) => (
    <RecordPreviewContent
      onTabChange={onTab}
      schema={tabsPreviewSchema}
      value={previewValue}
    />
  ),
})

function OpenedByATrigger({
  finalFocus,
  triggerLeaves = false,
}: Readonly<{
  finalFocus?: () => HTMLElement | null
  triggerLeaves?: boolean
}>) {
  const [open, setOpen] = useState(false)
  const [moved, setMoved] = useState(false)

  return (
    <>
      {moved ? null : (
        <button onClick={() => setOpen(true)} type="button">
          Card
        </button>
      )}
      <button id="column" type="button">
        Done column
      </button>
      <RecordPreview
        closeLabel="Close preview"
        finalFocus={finalFocus}
        onOpenChange={setOpen}
        open={open}
        title="Task 42"
      >
        {triggerLeaves ? (
          <button onClick={() => setMoved(true)} type="button">
            Move the card
          </button>
        ) : null}
      </RecordPreview>
    </>
  )
}

const dialogIsGone = () =>
  waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())

export const FocusGoesInAndBackToTheTrigger = meta.story({
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Card' })
    trigger.focus()
    await userEvent.keyboard('{Enter}')
    const dialog = await dialogIsOpen()
    await waitFor(() => expect(dialog).toHaveFocus())
    await userEvent.keyboard('{Escape}')
    await dialogIsGone()
    await waitFor(() => expect(trigger).toHaveFocus())
  },
  render: () => <OpenedByATrigger finalFocus={() => null} />,
})

export const FocusGoesToFinalFocusWhenTheTriggerLeaves = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Card' }))
    await dialogIsOpen()
    await userEvent.click(screen.getByRole('button', { name: 'Move the card' }))
    await userEvent.keyboard('{Escape}')
    await dialogIsGone()
    await waitFor(() =>
      expect(canvas.getByRole('button', { name: 'Done column' })).toHaveFocus(),
    )
  },
  render: () => (
    <OpenedByATrigger
      finalFocus={() => document.getElementById('column')}
      triggerLeaves
    />
  ),
})
