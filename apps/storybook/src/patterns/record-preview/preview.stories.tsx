import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '@tc96/primitives/button'
import {
  RecordGroup,
  RecordGroupRow,
  RecordPreview,
  RecordPreviewBody,
  RecordPreviewCover,
  RecordPreviewDecisions,
  RecordPreviewFrame,
  type RecordPreviewProps,
  RecordPreviewRegister,
  type RecordPreviewStatusLabels,
  RecordPreviewView,
} from '@tc96/patterns'
import { type ComponentProps, useState } from 'react'
import {
  expect,
  fireEvent,
  fn,
  mocked,
  screen,
  userEvent,
  waitFor,
  within,
} from 'storybook/test'
import { recordPreviewControlArgs } from './record-preview-controls.ts'
import { ComposedRecordPreview } from './record-preview-layouts.tsx'
import { ComposedRecordPreviewParts } from './record-preview-parts.tsx'
import {
  groupsPreviewSchema,
  previewValue,
  tabsPreviewSchema,
} from './record-preview-schema-ui.ts'

const statusLabels: Omit<RecordPreviewStatusLabels, 'loading'> = {
  errorDescription: 'Close the details and try again.',
  errorTitle: 'The task could not be loaded',
  notFoundDescription: 'It may have been deleted or moved to another page.',
  notFoundTitle: 'Task not found',
  retry: 'Try again',
}

const page = (canvasElement: HTMLElement) =>
  within(canvasElement.ownerDocument.body)

const expectOnlyTheState = async (dialog: HTMLElement) => {
  await expect(
    within(dialog).queryByRole('button', { name: 'More actions' }),
  ).toBeNull()
  await expect(
    within(dialog).queryByRole('button', { name: 'Open as page' }),
  ).toBeNull()
  await expect(
    within(dialog).queryByRole('button', { name: 'Restore' }),
  ).toBeNull()
  await expect(within(dialog).queryByText('Body')).toBeNull()
  await expect(
    within(dialog).getByRole('button', { name: 'Close preview' }),
  ).toBeVisible()
}

const variantsDefaults = {
  args: {
    children: <p>Body</p>,
    closeLabel: 'Close preview',
    expand: { label: 'Open as page', onClick: fn() },
    footer: <Button>Restore</Button>,
    more: {
      actions: [{ id: 'duplicate', label: 'Duplicate' }],
      label: 'More actions',
      onAction: fn(),
    },
    onOpenChange: fn(),
    onRetry: fn(),
    open: true,
    statusLabels,
    title: 'Task 42',
  },
  render: (args) => <RecordPreview {...args} />,
} satisfies PreviewStory

const lines = Array.from({ length: 24 }, (_, index) => index + 1)

const longBody = (
  <div className="flex flex-col gap-2">
    {lines.map((line) => (
      <p className="text-sm" key={line}>
        Line {line} of the record body. The panel scrolls while the header and
        the footer stay in place.
      </p>
    ))}
  </div>
)

const longTitle =
  'Rework the onboarding flow so that the sign-up, the e-mail check and the first project share one continuous path'

const openAsPage = { label: 'Open as page', onClick: () => undefined }

const slotIn = (canvasElement: HTMLElement, slot: string) =>
  canvasElement.ownerDocument.querySelector<HTMLElement>(
    `[data-slot="${slot}"]`,
  )

const openChanges = (args: RecordPreviewProps) =>
  mocked(args.onOpenChange).mock.calls.map(([next]) => next)

interface FocusReturnProps {
  finalFocus?: () => HTMLElement | null
  movesCard?: boolean
}

function FocusReturn({ finalFocus, movesCard = false }: FocusReturnProps) {
  const [open, setOpen] = useState(false)
  const [triggerShown, setTriggerShown] = useState(true)

  return (
    <div className="flex items-center gap-2">
      {triggerShown ? (
        <button onClick={() => setOpen(true)} type="button">
          Trigger
        </button>
      ) : null}
      <button data-moved-card type="button">
        Moved card
      </button>
      <button data-kanban-column-option="done" type="button">
        Done
      </button>
      <RecordPreview
        closeLabel="Close preview"
        finalFocus={finalFocus}
        onOpenChange={setOpen}
        open={open}
        title="Task 42"
      >
        {movesCard ? (
          <button onClick={() => setTriggerShown(false)} type="button">
            Move card
          </button>
        ) : null}
      </RecordPreview>
    </div>
  )
}

const openFromTrigger = async (canvasElement: HTMLElement) => {
  const trigger = within(canvasElement).getByRole('button', {
    name: 'Trigger',
  })
  await userEvent.click(trigger)
  await page(canvasElement).findByRole('dialog', { name: 'Task 42' })
  return trigger
}

const closeWithEscape = async (canvasElement: HTMLElement) => {
  await userEvent.keyboard('{Escape}')
  await waitFor(() =>
    expect(page(canvasElement).queryByRole('dialog')).toBeNull(),
  )
}

const behaviorDefaults = {
  args: {
    children: <p>Body</p>,
    closeLabel: 'Close preview',
    onOpenChange: fn(),
    open: true,
    title: 'Task 42',
  },
  render: (args) => <RecordPreview {...args} />,
} satisfies PreviewStory

const onAction = fn()

const onExpand = fn()

const tooltipPopup = (canvasElement: HTMLElement) =>
  canvasElement.ownerDocument.querySelector('[data-slot="tooltip-popup"]')

const openDialog = (canvasElement: HTMLElement) =>
  page(canvasElement).findByRole('dialog', { name: 'Task 42' })

const actionDefaults = {
  args: {
    children: <p>Body</p>,
    closeLabel: 'Close preview',
    expand: { label: 'Open as page', onClick: onExpand },
    more: {
      actions: [
        { id: 'duplicate', label: 'Duplicate' },
        { disabled: true, id: 'archive', label: 'Archive' },
      ],
      label: 'More actions',
      onAction,
    },
    onOpenChange: fn(),
    open: true,
    title: 'Task 42',
  },
  render: (args) => <RecordPreview {...args} />,
} satisfies PreviewStory

const bodyOf = (canvasElement: HTMLElement) =>
  canvasElement.querySelector(
    '[data-slot="record-preview-body"]',
  ) as HTMLElement

const cover = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90"><rect width="160" height="90" fill="#8b9bb4"/></svg>',
)}`

const meta = {
  component: RecordPreview,
  parameters: { docs: { story: { height: '640px', inline: false } } },
  subcomponents: {
    RecordPreviewBody,
    RecordPreviewCover,
    RecordPreviewDecisions,
    RecordPreviewFrame,
    RecordPreviewRegister,
    RecordPreviewView,
  },
  title: 'Patterns/RecordPreview',
} satisfies Meta<typeof RecordPreview>

export default meta

type Story = StoryObj

type PreviewStory = StoryObj<typeof meta>

type ControlsStory = StoryObj<ComponentProps<typeof ComposedRecordPreview>>

export const Default: ControlsStory = {
  args: recordPreviewControlArgs,
  render: (args) => <ComposedRecordPreview {...args} />,
}

export const WithGroup: Story = {
  render: () => (
    <RecordPreview
      closeLabel="Close preview"
      description="Sprint 12"
      onOpenChange={() => undefined}
      open
      title="Implement onboarding"
    >
      <RecordPreviewBody>
        <RecordGroup collapsible={false} title="Details">
          <RecordGroupRow label="Status">In progress</RecordGroupRow>
          <RecordGroupRow label="Owner">Ana Lima</RecordGroupRow>
        </RecordGroup>
        <RecordGroup count={2} title="Notes">
          <RecordGroupRow label="Kickoff">Scheduled</RecordGroupRow>
        </RecordGroup>
      </RecordPreviewBody>
    </RecordPreview>
  ),
  play: async ({ canvasElement }) => {
    const dialog = await within(canvasElement.ownerDocument.body).findByRole(
      'dialog',
      { name: 'Implement onboarding' },
    )

    await expect(
      within(dialog).getByRole('region', { name: 'Details' }),
    ).toBeVisible()
    await expect(
      within(dialog).getByRole('region', { name: /Notes/ }),
    ).toBeVisible()
  },
}

export const Groups: Story = {
  render: () => (
    <RecordPreviewView
      onOpenChange={() => undefined}
      open
      schema={groupsPreviewSchema}
      slots={{
        notice: (
          <p className="text-muted-foreground text-sm">
            Waiting for the client to sign the brief.
          </p>
        ),
      }}
      title="Implement onboarding"
      value={previewValue}
    />
  ),
}

export const Tabs: Story = {
  render: () => (
    <RecordPreviewView
      onOpenChange={() => undefined}
      open
      schema={tabsPreviewSchema}
      title="Implement onboarding"
      value={previewValue}
    />
  ),
}

export const ViewRendersSlotsAndCardGroups: Story = {
  ...Groups,
  play: async ({ canvasElement }) => {
    const dialog = await page(canvasElement).findByRole('dialog', {
      name: 'Implement onboarding',
    })
    const body = within(dialog)

    await expect(
      body.getByText('Waiting for the client to sign the brief.'),
    ).toBeVisible()
    await expect(
      [...dialog.querySelectorAll('[data-slot="record-group"]')].map((group) =>
        group.getAttribute('data-variant'),
      ),
    ).toEqual(['card', 'card', 'card'])
    await expect(body.getByRole('region', { name: /^Files/ })).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

export const ViewTabsShowOneCategoryAtATime: Story = {
  ...Tabs,
  play: async ({ canvasElement }) => {
    const dialog = await page(canvasElement).findByRole('dialog', {
      name: 'Implement onboarding',
    })
    const body = within(dialog)

    await expect(body.getByRole('tablist', { name: 'Sections' })).toBeVisible()
    await expect(body.getByRole('region', { name: 'Details' })).toBeVisible()
    await expect(body.queryByRole('region', { name: /^Files/ })).toBeNull()
    await userEvent.click(body.getByRole('tab', { name: 'Files' }))
    await expect(body.getByRole('region', { name: /^Files/ })).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

export const FrameWithParts: Story = {
  render: () => (
    <RecordPreviewFrame
      closeLabel="Close preview"
      description="Sprint 12"
      footer={
        <RecordPreviewDecisions label="Decide on the record">
          <Button size="sm" variant="outline">
            Confirm
          </Button>
          <Button size="sm" variant="ghost">
            Reject
          </Button>
        </RecordPreviewDecisions>
      }
      onOpenChange={() => undefined}
      open
      title="Implement onboarding"
    >
      <RecordPreviewBody>
        <RecordPreviewCover alt="Cover of the record" fallback="No cover" />
        <RecordGroup collapsible={false} title="Details">
          <RecordGroupRow label="Status">In progress</RecordGroupRow>
        </RecordGroup>
        <RecordPreviewRegister
          copyLabel="Copy ID"
          id={{ label: 'ID', value: 'rec_01HZX9' }}
          locale="en"
          title="Record"
        />
      </RecordPreviewBody>
    </RecordPreviewFrame>
  ),
  play: async ({ canvasElement }) => {
    const dialog = await within(canvasElement.ownerDocument.body).findByRole(
      'dialog',
      { name: 'Implement onboarding' },
    )

    await expect(
      within(dialog).getByRole('group', { name: 'Decide on the record' }),
    ).toBeVisible()
    await expect(
      within(dialog).getByRole('region', { name: 'Details' }),
    ).toBeVisible()
    await expect(
      within(dialog).getByRole('region', { name: 'Record' }),
    ).toBeVisible()
  },
}

export const TitleOnly: Story = {
  render: () => (
    <ComposedRecordPreview
      {...recordPreviewControlArgs}
      description=""
      expand={false}
      more={false}
    />
  ),
}

export const WithBody: Story = {
  render: () => <ComposedRecordPreview {...recordPreviewControlArgs} body />,
}

export const WithFooter: Story = {
  render: () => <ComposedRecordPreview {...recordPreviewControlArgs} footer />,
}

export const LongContent: Story = {
  render: () => (
    <ComposedRecordPreview {...recordPreviewControlArgs} footer longContent />
  ),
}

export const Frame: Story = {
  render: () => <ComposedRecordPreviewParts part="frame" />,
}

export const Cover: Story = {
  render: () => <ComposedRecordPreviewParts part="cover" />,
}

export const Register: Story = {
  render: () => <ComposedRecordPreviewParts part="register" />,
}

export const Decisions: Story = {
  render: () => <ComposedRecordPreviewParts part="decisions" />,
}

export const LongTitle: Story = {
  render: () => (
    <ComposedRecordPreview
      {...recordPreviewControlArgs}
      title="Rework the onboarding flow so that the sign-up, the e-mail check and the first project share one continuous path"
    />
  ),
}

export const ErrorRetry: PreviewStory = {
  ...variantsDefaults,
  play: async ({ args, canvasElement }) => {
    const dialog = await page(canvasElement).findByRole('dialog', {
      name: 'Task 42',
    })
    const alert = within(dialog).getByRole('alert')

    await expect(
      within(alert).getByText('The task could not be loaded'),
    ).toBeVisible()
    await expect(
      within(alert).getByText('Close the details and try again.'),
    ).toBeVisible()
    await expectOnlyTheState(dialog)

    await userEvent.click(
      within(alert).getByRole('button', { name: 'Try again' }),
    )
    await expect(args.onRetry).toHaveBeenCalledTimes(1)
  },
  args: { ...variantsDefaults.args, status: 'error' },
}

export const NotFound: PreviewStory = {
  ...variantsDefaults,
  play: async ({ canvasElement }) => {
    const dialog = await page(canvasElement).findByRole('dialog', {
      name: 'Task 42',
    })

    await expect(within(dialog).getByText('Task not found')).toBeVisible()
    await expect(
      within(dialog).getByText(
        'It may have been deleted or moved to another page.',
      ),
    ).toBeVisible()
    await expect(
      within(dialog).queryByRole('button', { name: 'Try again' }),
    ).toBeNull()
    await expectOnlyTheState(dialog)
  },
  args: { ...variantsDefaults.args, status: 'not-found' },
}

export const NamedByTitleWithOneCloseButton: PreviewStory = {
  ...behaviorDefaults,
  play: async ({ canvasElement }) => {
    const dialog = await page(canvasElement).findByRole('dialog', {
      name: 'Task 42',
    })
    const closes = dialog.querySelectorAll('[data-slot="sheet-close"]')

    await expect(closes).toHaveLength(1)
    await expect(closes[0]).toHaveAttribute('aria-label', 'Close preview')
    await expect(
      page(canvasElement).queryByRole('button', { name: 'Close' }),
    ).toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}

export const DescriptionAndActionsBeforeClose: PreviewStory = {
  ...behaviorDefaults,
  play: async ({ canvasElement }) => {
    const dialog = await page(canvasElement).findByRole('dialog', {
      name: 'Task 42',
    })
    const slot = slotIn(canvasElement, 'record-preview-header-actions')
    const close = within(dialog).getByRole('button', { name: 'Close preview' })

    await expect(within(dialog).getByText('Sprint 12')).toBeTruthy()
    await expect(
      slot?.contains(within(dialog).getByRole('button', { name: 'Open page' })),
    ).toBe(true)
    await expect(slot?.parentElement).toBe(close.parentElement)
    await expect(
      (slot?.compareDocumentPosition(close) ?? 0) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
  },
  args: {
    ...behaviorDefaults.args,
    description: 'Sprint 12',
    expand: { label: 'Open page', onClick: () => undefined },
  },
  tags: ['!dev', '!autodocs'],
}

export const NoActionsSlotWithoutActions: PreviewStory = {
  ...behaviorDefaults,
  play: async ({ canvasElement }) => {
    await page(canvasElement).findByRole('dialog', { name: 'Task 42' })

    await expect(
      slotIn(canvasElement, 'record-preview-header-actions'),
    ).toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}

export const NoFooterWithoutFooter: PreviewStory = {
  ...behaviorDefaults,
  play: async ({ canvasElement }) => {
    await page(canvasElement).findByRole('dialog', { name: 'Task 42' })

    await expect(slotIn(canvasElement, 'sheet-footer')).toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}

export const FooterOutsideTheScrollingPanel: PreviewStory = {
  ...behaviorDefaults,
  play: async ({ canvasElement }) => {
    await page(canvasElement).findByRole('dialog', { name: 'Task 42' })
    const footer = slotIn(canvasElement, 'sheet-footer')
    const panel = slotIn(canvasElement, 'sheet-panel')

    await expect(footer?.textContent).toBe('Restore')
    await expect(
      panel?.closest('[data-slot="scroll-area-viewport"]'),
    ).not.toBeNull()
    await expect(panel?.contains(footer ?? null)).toBe(false)
    await expect(
      footer?.closest('[data-slot="scroll-area-viewport"]'),
    ).toBeNull()
  },
  args: {
    ...behaviorDefaults.args,
    footer: <button type="button">Restore</button>,
  },
  tags: ['!dev', '!autodocs'],
}

export const FooterStaysAtTheBottomWithLongContent: PreviewStory = {
  ...behaviorDefaults,
  play: async ({ canvasElement }) => {
    const dialog = await page(canvasElement).findByRole('dialog', {
      name: 'Task 42',
    })
    const footer = slotIn(canvasElement, 'sheet-footer')

    await waitFor(() => expect(footer).toBeVisible())
    await expect(footer?.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      dialog.getBoundingClientRect().bottom + 1,
    )
  },
  args: {
    ...behaviorDefaults.args,
    children: longBody,
    footer: <button type="button">Restore</button>,
  },
  tags: ['!dev', '!autodocs'],
}

export const EscapeRequestsClosing: PreviewStory = {
  ...behaviorDefaults,
  play: async ({ args, canvasElement }) => {
    mocked(args.onOpenChange).mockClear()
    await page(canvasElement).findByRole('dialog', { name: 'Task 42' })

    await userEvent.keyboard('{Escape}')

    await waitFor(() => expect(openChanges(args)).toEqual([false]))
  },
  tags: ['!dev', '!autodocs'],
}

export const CloseButtonRequestsClosing: PreviewStory = {
  ...behaviorDefaults,
  play: async ({ args, canvasElement }) => {
    mocked(args.onOpenChange).mockClear()

    await userEvent.click(
      await page(canvasElement).findByRole('button', { name: 'Close preview' }),
    )

    await waitFor(() => expect(openChanges(args)).toEqual([false]))
  },
  tags: ['!dev', '!autodocs'],
}

export const OutsidePressRequestsClosing: PreviewStory = {
  ...behaviorDefaults,
  play: async ({ args, canvasElement }) => {
    mocked(args.onOpenChange).mockClear()
    await page(canvasElement).findByRole('dialog', { name: 'Task 42' })
    const viewport = slotIn(canvasElement, 'sheet-viewport')
    if (!viewport) throw new Error('sheet viewport not rendered')

    await userEvent.click(viewport)

    await waitFor(() => expect(openChanges(args)).toEqual([false]))
  },
  tags: ['!dev', '!autodocs'],
}

export const InitialFocusOnThePopup: PreviewStory = {
  ...behaviorDefaults,
  play: async ({ canvasElement }) => {
    const dialog = await page(canvasElement).findByRole('dialog', {
      name: 'Task 42',
    })

    await expect(dialog).toHaveAttribute('tabindex', '-1')
    await waitFor(() => expect(dialog).toHaveFocus())
  },
  tags: ['!dev', '!autodocs'],
}

export const EscapeReturnsFocusToTheTriggerAfterKeyboardOpen: PreviewStory = {
  ...behaviorDefaults,
  render: () => <FocusReturn />,
  play: async ({ canvasElement }) => {
    const trigger = within(canvasElement).getByRole('button', {
      name: 'Trigger',
    })
    trigger.focus()
    await userEvent.keyboard('{Enter}')
    const dialog = await page(canvasElement).findByRole('dialog', {
      name: 'Task 42',
    })
    await waitFor(() => expect(dialog).toHaveFocus())

    await closeWithEscape(canvasElement)

    await waitFor(() => expect(trigger).toHaveFocus())
  },
  tags: ['!dev', '!autodocs'],
}

export const LongTitleWrapsInsteadOfTruncating: PreviewStory = {
  ...behaviorDefaults,
  play: async ({ canvasElement }) => {
    await page(canvasElement).findByRole('dialog', {
      name: /^Rework the onboarding flow/,
    })
    const title = slotIn(canvasElement, 'sheet-title')

    await expect(title?.getBoundingClientRect().height).toBeGreaterThan(40)
    await expect(title?.scrollWidth).toBeLessThanOrEqual(
      title?.clientWidth ?? 0,
    )
    await expect(getComputedStyle(title as HTMLElement).textOverflow).not.toBe(
      'ellipsis',
    )
  },
  args: {
    ...behaviorDefaults.args,
    description: 'Sprint 12',
    expand: openAsPage,
    title: longTitle,
  },
  tags: ['!dev', '!autodocs'],
}

export const CloseButtonStaysInsideWithLongTitle: PreviewStory = {
  ...behaviorDefaults,
  play: async ({ canvasElement }) => {
    const dialog = await page(canvasElement).findByRole('dialog', {
      name: /^Rework the onboarding flow/,
    })
    const close = within(dialog).getByRole('button', { name: 'Close preview' })
    const popup = dialog.getBoundingClientRect()
    const box = close.getBoundingClientRect()

    await waitFor(() => expect(close).toBeVisible())
    await expect(box.right).toBeLessThanOrEqual(popup.right)
    await expect(box.top).toBeGreaterThanOrEqual(popup.top)
  },
  args: {
    ...behaviorDefaults.args,
    description: 'Sprint 12',
    expand: openAsPage,
    title: longTitle,
  },
  tags: ['!dev', '!autodocs'],
}

export const ClassNameGoesToThePopup: PreviewStory = {
  ...behaviorDefaults,
  play: async ({ canvasElement }) => {
    await page(canvasElement).findByRole('dialog', { name: 'Task 42' })

    await expect(
      slotIn(canvasElement, 'sheet-popup')?.classList.contains('proof-class'),
    ).toBe(true)
  },
  args: { ...behaviorDefaults.args, className: 'proof-class' },
  tags: ['!dev', '!autodocs'],
}

export const FinalFocusMovesToTheReturnedElement: PreviewStory = {
  ...behaviorDefaults,
  render: () => (
    <FocusReturn
      finalFocus={() =>
        document.querySelector<HTMLElement>('[data-moved-card]')
      }
    />
  ),
  play: async ({ canvasElement }) => {
    await openFromTrigger(canvasElement)
    await closeWithEscape(canvasElement)

    await waitFor(() =>
      expect(canvasElement.querySelector('[data-moved-card]')).toHaveFocus(),
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const FinalFocusNullKeepsTheTrigger: PreviewStory = {
  ...behaviorDefaults,
  render: () => <FocusReturn finalFocus={() => null} />,
  play: async ({ canvasElement }) => {
    const trigger = await openFromTrigger(canvasElement)
    await closeWithEscape(canvasElement)

    await waitFor(() => expect(trigger).toHaveFocus())
  },
  tags: ['!dev', '!autodocs'],
}

export const FinalFocusFallsBackToTheColumnOption: PreviewStory = {
  ...behaviorDefaults,
  render: () => (
    <FocusReturn
      finalFocus={() =>
        document.querySelector<HTMLElement>('[data-record-id="42"]') ??
        document.querySelector<HTMLElement>(
          '[data-kanban-column-option="done"]',
        )
      }
      movesCard
    />
  ),
  play: async ({ canvasElement }) => {
    await openFromTrigger(canvasElement)
    await userEvent.click(
      page(canvasElement).getByRole('button', { name: 'Move card' }),
    )
    await expect(within(canvasElement).queryByText('Trigger')).toBeNull()
    await closeWithEscape(canvasElement)

    await waitFor(() =>
      expect(
        canvasElement.querySelector('[data-kanban-column-option="done"]'),
      ).toHaveFocus(),
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const ActionsOrder: PreviewStory = {
  ...actionDefaults,
  play: async ({ canvasElement }) => {
    const dialog = await openDialog(canvasElement)
    const buttons = ['More actions', 'Open as page', 'Close preview'].map(
      (name) => within(dialog).getByRole('button', { name }),
    )

    for (const button of buttons) {
      await expect(button.textContent).toBe('')
      await expect(button.querySelector('svg')).not.toBeNull()
    }
    await expect(
      buttons[0].compareDocumentPosition(buttons[1]) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
    await expect(
      buttons[1].compareDocumentPosition(buttons[2]) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
  },
  tags: ['!dev', '!autodocs'],
}

export const MoreSelect: PreviewStory = {
  ...actionDefaults,
  play: async ({ canvasElement }) => {
    onAction.mockClear()
    const dialog = await openDialog(canvasElement)

    await userEvent.click(
      within(dialog).getByRole('button', { name: 'More actions' }),
    )
    await userEvent.click(
      await page(canvasElement).findByRole('menuitem', { name: 'Duplicate' }),
    )

    await expect(onAction).toHaveBeenCalledOnce()
    await expect(onAction).toHaveBeenCalledWith('duplicate')
  },
  tags: ['!dev', '!autodocs'],
}

export const MoreDisabled: PreviewStory = {
  ...actionDefaults,
  play: async ({ canvasElement }) => {
    onAction.mockClear()
    const dialog = await openDialog(canvasElement)

    await userEvent.click(
      within(dialog).getByRole('button', { name: 'More actions' }),
    )
    const archive = await page(canvasElement).findByRole('menuitem', {
      name: 'Archive',
    })
    fireEvent.click(archive)

    await expect(archive).toHaveAttribute('aria-disabled', 'true')
    await expect(onAction).not.toHaveBeenCalled()
  },
  tags: ['!dev', '!autodocs'],
}

export const MoreDestructiveLast: PreviewStory = {
  ...actionDefaults,
  args: {
    ...actionDefaults.args,
    more: {
      actions: [
        { id: 'duplicate', label: 'Duplicate' },
        { id: 'delete', label: 'Delete', variant: 'destructive' },
      ],
      label: 'More actions',
      onAction,
    },
  },
  play: async ({ canvasElement }) => {
    onAction.mockClear()
    const dialog = await openDialog(canvasElement)

    await userEvent.click(
      within(dialog).getByRole('button', { name: 'More actions' }),
    )
    const items = await page(canvasElement).findAllByRole('menuitem')

    await expect(items.map((item) => item.textContent)).toEqual([
      'Duplicate',
      'Delete',
    ])
    await expect(items[0]).toHaveAttribute('data-variant', 'default')
    await expect(items[1]).toHaveAttribute('data-variant', 'destructive')
    await userEvent.click(items[1])
    await expect(onAction).toHaveBeenCalledWith('delete')
  },
  tags: ['!dev', '!autodocs'],
}

export const MoreEmpty: PreviewStory = {
  ...actionDefaults,
  play: async ({ canvasElement }) => {
    const dialog = await openDialog(canvasElement)

    await expect(
      within(dialog).queryByRole('button', { name: 'More actions' }),
    ).toBeNull()
    await expect(
      within(dialog).getByRole('button', { name: 'Open as page' }),
    ).toBeVisible()
  },
  args: {
    ...actionDefaults.args,
    more: { actions: [], label: 'More actions', onAction },
  },
  tags: ['!dev', '!autodocs'],
}

export const OpenClick: PreviewStory = {
  ...actionDefaults,
  play: async ({ canvasElement }) => {
    onExpand.mockClear()
    const dialog = await openDialog(canvasElement)

    await userEvent.click(
      within(dialog).getByRole('button', { name: 'Open as page' }),
    )

    await expect(onExpand).toHaveBeenCalledOnce()
  },
  tags: ['!dev', '!autodocs'],
}

export const OpenTooltip: PreviewStory = {
  ...actionDefaults,
  play: async ({ canvasElement }) => {
    const dialog = await openDialog(canvasElement)
    const open = within(dialog).getByRole('button', { name: 'Open as page' })

    await waitFor(() => expect(dialog).toHaveFocus())
    await userEvent.tab()
    await userEvent.tab()
    await expect(open).toHaveFocus()
    await waitFor(
      () =>
        expect(tooltipPopup(canvasElement)?.textContent).toBe('Open as page'),
      { timeout: 5000 },
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const BodyStacksChildrenInAColumn: Story = {
  render: () => (
    <RecordPreviewBody>
      <p>First</p>
      <p>Second</p>
    </RecordPreviewBody>
  ),
  play: async ({ canvasElement }) => {
    const body = bodyOf(canvasElement)
    const style = getComputedStyle(body)

    await expect(style.display).toBe('flex')
    await expect(style.flexDirection).toBe('column')
    await expect(style.rowGap).toBe('16px')
    await expect([...body.children].map((child) => child.textContent)).toEqual([
      'First',
      'Second',
    ])
  },
  tags: ['!dev', '!autodocs'],
}

export const BodyMergesClassName: Story = {
  render: () => <RecordPreviewBody className="extra">Body</RecordPreviewBody>,
  play: async ({ canvasElement }) => {
    const body = bodyOf(canvasElement)

    await expect(body.classList.contains('extra')).toBe(true)
    await expect(getComputedStyle(body).display).toBe('flex')
  },
  tags: ['!dev', '!autodocs'],
}

export const FrameNotFound: Story = {
  render: () => <ComposedRecordPreviewParts hasRecord={false} part="frame" />,
  play: async () => {
    const dialog = await screen.findByRole('dialog', { name: 'Record' })

    await expect(within(dialog).getByText('Record not found')).toBeVisible()
    await expect(
      within(dialog).queryByRole('button', { name: 'Open as page' }),
    ).toBeNull()
    await expect(
      within(dialog).getByRole('button', { name: 'Close preview' }),
    ).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

export const FrameExpand: Story = {
  render: () => <ComposedRecordPreviewParts part="frame" />,
  play: async () => {
    const dialog = await screen.findByRole('dialog', {
      name: 'Implement onboarding',
    })

    await expect(
      within(dialog).getByRole('button', { name: 'Open as page' }),
    ).toBeVisible()
    await expect(within(dialog).queryByText('Record not found')).toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}

export const FrameLoading: Story = {
  render: () => (
    <ComposedRecordPreviewParts
      hasRecord={false}
      part="frame"
      status="loading"
    />
  ),
  play: async () => {
    const dialog = await screen.findByRole('dialog', { name: 'Record' })
    const busy = within(dialog).getByRole('status', {
      name: 'Loading the record',
    })

    await expect(busy).toHaveAttribute('aria-busy', 'true')
    await expect(busy.closest('[data-slot="record-group"]')).not.toBeNull()
    await expect(
      within(dialog).queryByRole('button', { name: 'More actions' }),
    ).toBeNull()
    await expect(
      within(dialog).queryByRole('button', { name: 'Open as page' }),
    ).toBeNull()
    await expect(
      within(dialog).getByRole('button', { name: 'Close preview' }),
    ).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

export const CoverImage: Story = {
  render: () => <ComposedRecordPreviewParts cover={cover} part="cover" />,
  play: async () => {
    const dialog = await screen.findByRole('dialog', {
      name: 'Implement onboarding',
    })
    const image = within(dialog).getByRole('img', {
      name: 'Cover of the record',
    })

    await expect(image).toBeVisible()
    await expect(image.parentElement).toHaveAttribute(
      'data-slot',
      'record-preview-cover',
    )
  },
  tags: ['!dev', '!autodocs'],
}

export const CoverFallback: Story = {
  render: () => <ComposedRecordPreviewParts part="cover" />,
  play: async () => {
    const dialog = await screen.findByRole('dialog', {
      name: 'Implement onboarding',
    })

    await expect(
      within(dialog).queryByRole('img', { name: 'Cover of the record' }),
    ).toBeNull()
    await expect(
      dialog.querySelector('[data-slot="record-preview-cover"]'),
    ).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

export const RegisterRows: Story = {
  render: () => (
    <RecordPreviewRegister
      copyLabel="Copy ID"
      id={{ label: 'ID', value: 'rec_01HZX9' }}
      locale="en-US"
      title="Record"
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByText('ID')).toBeVisible()
    await expect(canvas.getByText('rec_01HZX9')).toBeVisible()
    await expect(canvas.getByRole('button', { name: 'Copy ID' })).toBeVisible()
    await expect(canvas.queryByText('Created')).toBeNull()
    await expect(canvas.queryByText('Updated')).toBeNull()
    await expect(canvas.queryByText('Created by')).toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}

export const RegisterNotCollapsible: Story = {
  render: () => (
    <RecordPreviewRegister
      collapsible={false}
      copyLabel="Copy ID"
      id={{ label: 'ID', value: 'rec_01HZX9' }}
      locale="en-US"
      title="Record"
    />
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    await expect(canvas.getByText('rec_01HZX9')).toBeVisible()
    await expect(canvas.queryByRole('button', { name: 'Record' })).toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}

export const DecisionsName: Story = {
  render: () => (
    <RecordPreviewDecisions label="Decide on the record">
      <button type="button">Confirm</button>
      <button type="button">Reject</button>
    </RecordPreviewDecisions>
  ),
  play: async ({ canvasElement }) => {
    const group = within(canvasElement).getByRole('group', {
      name: 'Decide on the record',
    })

    await expect(group).toHaveAttribute('data-slot', 'record-preview-decisions')
    await expect(
      within(group).getByRole('button', { name: 'Confirm' }),
    ).toBeVisible()
    await expect(
      within(group).getByRole('button', { name: 'Reject' }),
    ).toBeVisible()
  },
  tags: ['!dev', '!autodocs'],
}

export const DecisionsFooter: Story = {
  render: () => <ComposedRecordPreviewParts part="decisions" />,
  play: async () => {
    const dialog = await screen.findByRole('dialog', {
      name: 'Implement onboarding',
    })
    const group = within(dialog).getByRole('group', {
      name: 'Decide on the record',
    })

    await expect(group.closest('[data-slot="sheet-footer"]')).not.toBeNull()
    await expect(group.closest('[data-slot="sheet-panel"]')).toBeNull()
  },
  tags: ['!dev', '!autodocs'],
}
