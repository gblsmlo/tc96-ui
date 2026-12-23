import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  extendRecordDialog,
  RecordDialog,
  RecordDialogBarShell,
  RecordDialogForm,
  RecordDialogHeadline,
  RecordDialogInlineShell,
  RecordDialogRowShell,
  type RecordDialogSettlement,
  type RecordDialogSize,
  RecordGroupRow,
  useRecordDraft,
} from '@tc96/patterns'
import { enVocabularyLabels } from '@tc96/primitives/lib/vocabulary'
import { type FormEvent, useEffect, useState } from 'react'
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
import { projectRecordDialogSchema } from './project-record.ts'
import { recordDialogControlArgs } from './record-dialog-controls.ts'
import {
  InlinePropertiesDialog,
  ReadableDialog,
  RenameDocumentDialog,
  SchemaRecordDialog,
} from './record-dialog-layouts.tsx'
import {
  ComposedRecordDialog,
  type ComposedRecordDialogProps,
  DescriptionOverBodyFormation,
  InlinePropertiesFormation,
  type ProjectDraft,
  PropertyBarOverBodyFormation,
  RowPropertiesFormation,
} from './record-dialog-playground.tsx'
import {
  propertyLabels,
  statusLabels,
} from '../../vocabulary/pt-br/vocabulary.ts'

type BehaviorArgs = ComposedRecordDialogProps & {
  onCreateMoreChange: (checked: boolean) => void
  onOpenAsPage: () => void
  onOpenChange: (open: boolean) => void
  onSave: (values: Partial<ProjectDraft>) => void
  onSubmit: NonNullable<ComposedRecordDialogProps['onSubmit']>
  onTitleChange: (title: string) => void
  open: boolean
}

const page = (canvasElement: HTMLElement) =>
  within(canvasElement.ownerDocument.body)

const slotIn = (canvasElement: HTMLElement, selector: string) =>
  canvasElement.ownerDocument.querySelector<HTMLElement>(selector)

const findDialog = (canvasElement: HTMLElement) =>
  page(canvasElement).findByRole('dialog', { name: 'New project' })

const openChanges = (args: BehaviorArgs) =>
  mocked(args.onOpenChange).mock.calls.map(([next]) => next)

const settleWith = (
  args: BehaviorArgs,
  settle: (event: FormEvent<HTMLFormElement>) => RecordDialogSettlement,
) => {
  mocked(args.onOpenChange).mockClear()
  mocked(args.onSubmit).mockReset().mockImplementation(settle)
}

function deferred() {
  let resolve: (value: boolean) => void = () => undefined
  let reject: (reason: unknown) => void = () => undefined
  const promise = new Promise<boolean>((res, rej) => {
    resolve = res
    reject = rej
  })
  return { promise, reject, resolve }
}

const flush = () => new Promise((resolve) => setTimeout(resolve, 0))

const typeDraft = async (canvasElement: HTMLElement) => {
  const input =
    await page(canvasElement).findByLabelText<HTMLInputElement>('Project title')
  await userEvent.type(input, 'Draft title')
  return input
}

const descriptionField = (canvasElement: HTMLElement) =>
  page(canvasElement).getByRole<HTMLTextAreaElement>('textbox', {
    name: 'Description',
  })

const saveButton = (canvasElement: HTMLElement) =>
  page(canvasElement).getByRole<HTMLButtonElement>('button', {
    name: /Create project/,
  })

const formOf = (input: HTMLElement) => input.closest('form') as HTMLFormElement

const modEnter = (input: HTMLElement, key: 'metaKey' | 'ctrlKey') =>
  fireEvent.keyDown(input, { [key]: true, key: 'Enter' })

const SessionHarness = ({
  ending,
  onSave,
  ...props
}: BehaviorArgs & { ending: 'close' | 'unmount' }) => {
  const [open, setOpen] = useState(true)
  const [mounted, setMounted] = useState(true)

  return (
    <>
      <button onClick={() => setOpen(true)} type="button">
        Reopen
      </button>
      {mounted ? (
        <ComposedRecordDialog
          {...props}
          actions
          onOpenAsPage={() =>
            ending === 'unmount' ? setMounted(false) : setOpen(false)
          }
          open={open}
        />
      ) : null}
    </>
  )
}

const OpenerHarness = ({ onSave, ...props }: BehaviorArgs) => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button onClick={() => setOpen(true)} type="button">
        Open project dialog
      </button>
      <ComposedRecordDialog
        {...props}
        onOpenChange={(next) => {
          props.onOpenChange(next)
          setOpen(next)
        }}
        open={open}
      />
    </>
  )
}

const openFromOpener = async (canvasElement: HTMLElement) => {
  const opener = await page(canvasElement).findByRole('button', {
    name: 'Open project dialog',
  })
  await userEvent.click(opener)
  await findDialog(canvasElement)
  await waitFor(() =>
    expect(canvasElement.ownerDocument.activeElement).not.toBe(opener),
  )
  return opener
}

const leaveThroughOpenAsPage = (canvasElement: HTMLElement) =>
  userEvent.click(
    page(canvasElement).getByRole('button', { name: 'Open as page' }),
  )

const closeAndReopen = async (canvasElement: HTMLElement) => {
  await leaveThroughOpenAsPage(canvasElement)
  await waitFor(() =>
    expect(page(canvasElement).queryByRole('dialog')).toBeNull(),
  )
  await userEvent.click(
    within(canvasElement).getByRole('button', { name: 'Reopen' }),
  )
}

const DraftHarness = ({ onSave, ...props }: BehaviorArgs) => {
  const { latest, update } = useRecordDraft<Partial<ProjectDraft>>({})

  return (
    <ComposedRecordDialog
      {...props}
      onSubmit={() => {
        onSave(latest.current)
        return true
      }}
      onTitleChange={(title) => {
        props.onTitleChange?.(title)
        update({ title })
      }}
      submitOnModEnter
    >
      <RowPropertiesFormation onChange={update} />
    </ComposedRecordDialog>
  )
}

const expectedSize: Record<
  RecordDialogSize,
  { maxWidth: number; minHeight: string }
> = {
  default: { maxWidth: 672, minHeight: '0px' },
  large: { maxWidth: 896, minHeight: '0px' },
  small: { maxWidth: 448, minHeight: '0px' },
}

const expectSize = async (
  canvasElement: HTMLElement,
  size: RecordDialogSize,
) => {
  const { page: browser } = await import('vitest/browser')
  const { innerHeight, innerWidth } = window
  await browser.viewport(1280, 900)

  try {
    const dialog = await findDialog(canvasElement)
    const { maxWidth, minHeight } = expectedSize[size]

    await expect(dialog).toHaveAttribute('data-size', size)
    await expect(getComputedStyle(dialog).maxWidth).toBe(`${maxWidth}px`)
    await expect(getComputedStyle(dialog).minHeight).toBe(minHeight)
    await waitFor(() =>
      expect(dialog.getBoundingClientRect().width).toBe(maxWidth),
    )
  } finally {
    await browser.viewport(innerWidth, innerHeight)
  }
}

const meta = {
  args: {
    ...recordDialogControlArgs,
    onCreateMoreChange: fn(),
    onOpenAsPage: fn(),
    onOpenChange: fn(),
    onSave: fn(),
    onSubmit: fn(),
    onTitleChange: fn(),
    open: true,
  },
  render: ({ onSave, ...props }) => <ComposedRecordDialog {...props} />,
  component: RecordDialog,
  tags: ['!autodocs'],
  title: 'Patterns/RecordDialog/Behavior',
} satisfies Meta<BehaviorArgs>

export default meta

type Story = StoryObj<BehaviorArgs>

export const PreventsNativeSubmitAndClosesOnTrue: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    settleWith(args, () => true)
    const input = await typeDraft(canvasElement)

    const notPrevented = fireEvent.submit(formOf(input))

    await expect(notPrevented).toBe(false)
    await waitFor(() => expect(openChanges(args)).toEqual([false]))
  },
}

export const StaysOpenOnFalse: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    settleWith(args, () => false)
    const input = await typeDraft(canvasElement)

    await userEvent.click(saveButton(canvasElement))

    await waitFor(() => expect(saveButton(canvasElement)).toBeEnabled())
    await expect(args.onSubmit).toHaveBeenCalledOnce()
    await expect(openChanges(args)).toEqual([])
    await expect(input).toHaveValue('Draft title')
  },
}

export const StaysOpenOnThrow: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    settleWith(args, () => {
      throw new Error('boom')
    })
    const input = await typeDraft(canvasElement)

    await userEvent.click(saveButton(canvasElement))

    await waitFor(() => expect(saveButton(canvasElement)).toBeEnabled())
    await expect(args.onSubmit).toHaveBeenCalledOnce()
    await expect(openChanges(args)).toEqual([])
    await expect(input).toHaveValue('Draft title')
  },
}

export const StaysOpenOnReject: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    settleWith(args, () => Promise.reject(new Error('boom')))
    const input = await typeDraft(canvasElement)

    await userEvent.click(saveButton(canvasElement))

    await waitFor(() => expect(saveButton(canvasElement)).toBeEnabled())
    await expect(args.onSubmit).toHaveBeenCalledOnce()
    await expect(openChanges(args)).toEqual([])
    await expect(input).toHaveValue('Draft title')
  },
}

export const KeepsFocusOnSubmitWhenThrowing: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    settleWith(args, () => {
      throw new Error('boom')
    })
    await typeDraft(canvasElement)
    const save = saveButton(canvasElement)
    save.focus()

    await userEvent.click(save)

    await waitFor(() => expect(save).toBeEnabled())
    await expect(args.onSubmit).toHaveBeenCalledOnce()
    await expect(save).toHaveFocus()
  },
}

export const ReturnsFocusToSubmitWhenRejecting: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    const pending = deferred()
    settleWith(args, () => {
      ;(canvasElement.ownerDocument.activeElement as HTMLElement).blur()
      return pending.promise
    })
    await typeDraft(canvasElement)
    const save = saveButton(canvasElement)
    save.focus()

    await userEvent.click(save)

    await page(canvasElement).findByRole('button', { name: 'Creating' })
    await expect(save).not.toHaveFocus()
    pending.reject(new Error('boom'))
    await waitFor(() => expect(save).toBeEnabled())
    await waitFor(() => expect(save).toHaveFocus())
  },
}

export const LocksDismissalWhilePending: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    const pending = deferred()
    settleWith(args, () => pending.promise)
    const input = await typeDraft(canvasElement)
    const screen = page(canvasElement)

    await userEvent.click(saveButton(canvasElement))

    const submitting = await screen.findByRole('button', { name: 'Creating' })
    await expect(submitting).toBeDisabled()
    await expect(screen.getByRole('dialog')).toHaveAttribute('data-pending', '')
    await expect(formOf(input)).toHaveAttribute('aria-busy', 'true')
    await expect(screen.getByRole('button', { name: 'Cancel' })).toBeDisabled()
    await expect(screen.getByRole('button', { name: 'Close' })).toBeDisabled()
    await userEvent.keyboard('{Escape}')
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    await expect(openChanges(args)).toEqual([])

    pending.resolve(true)
    await waitFor(() => expect(openChanges(args)).toEqual([false]))
  },
}

export const IgnoresSecondSubmitWhilePending: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    const pending = deferred()
    settleWith(args, () => pending.promise)
    const input = await typeDraft(canvasElement)

    fireEvent.submit(formOf(input))
    fireEvent.submit(formOf(input))

    await expect(args.onSubmit).toHaveBeenCalledTimes(1)
    pending.resolve(false)
    await waitFor(() => expect(saveButton(canvasElement)).toBeEnabled())
    await expect(args.onSubmit).toHaveBeenCalledTimes(1)
  },
}

export const ClosesThroughEscapeAndCancelWhenIdle: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    settleWith(args, () => true)
    await typeDraft(canvasElement)

    await userEvent.keyboard('{Escape}')
    await userEvent.click(
      page(canvasElement).getByRole('button', { name: 'Cancel' }),
    )

    await expect(openChanges(args)).toEqual([false, false])
    await expect(args.onSubmit).not.toHaveBeenCalled()
  },
}

export const ReturnsFocusToTheOpenerOnEscape: Story = {
  tags: ['!dev', '!autodocs'],
  render: (args) => <OpenerHarness {...args} open={false} />,
  play: async ({ args, canvasElement }) => {
    settleWith(args, () => true)
    const opener = await openFromOpener(canvasElement)

    await userEvent.keyboard('{Escape}')

    await waitFor(() => expect(opener).toHaveFocus())
  },
}

export const ReturnsFocusToTheOpenerOnCancel: Story = {
  tags: ['!dev', '!autodocs'],
  render: (args) => <OpenerHarness {...args} open={false} />,
  play: async ({ args, canvasElement }) => {
    settleWith(args, () => true)
    const opener = await openFromOpener(canvasElement)

    await userEvent.click(
      page(canvasElement).getByRole('button', { name: 'Cancel' }),
    )

    await waitFor(() => expect(opener).toHaveFocus())
  },
}

export const ReturnsFocusToTheOpenerAfterSubmit: Story = {
  tags: ['!dev', '!autodocs'],
  render: (args) => <OpenerHarness {...args} open={false} />,
  play: async ({ args, canvasElement }) => {
    settleWith(args, () => true)
    const opener = await openFromOpener(canvasElement)
    await typeDraft(canvasElement)

    await userEvent.click(saveButton(canvasElement))

    await waitFor(() => expect(opener).toHaveFocus())
  },
}

export const NoCloseAfterUnmount: Story = {
  tags: ['!dev', '!autodocs'],
  render: (args) => <SessionHarness {...args} ending="unmount" />,
  play: async ({ args, canvasElement }) => {
    const pending = deferred()
    settleWith(args, () => pending.promise)
    await typeDraft(canvasElement)

    await userEvent.click(saveButton(canvasElement))
    await page(canvasElement).findByRole('button', { name: 'Creating' })
    await leaveThroughOpenAsPage(canvasElement)
    pending.resolve(true)
    await flush()

    await expect(args.onSubmit).toHaveBeenCalledOnce()
    await expect(openChanges(args)).toEqual([])
  },
}

export const ReopenIsNotLockedAndIgnoresLateSettlement: Story = {
  tags: ['!dev', '!autodocs'],
  render: (args) => <SessionHarness {...args} ending="close" />,
  play: async ({ args, canvasElement }) => {
    const pending = deferred()
    settleWith(args, () => pending.promise)
    await typeDraft(canvasElement)

    await userEvent.click(saveButton(canvasElement))
    await page(canvasElement).findByRole('button', { name: 'Creating' })
    await closeAndReopen(canvasElement)

    const save = await page(canvasElement).findByRole('button', {
      name: 'Create project',
    })
    await expect(save).toBeEnabled()
    pending.resolve(true)
    await flush()

    await expect(args.onSubmit).toHaveBeenCalledOnce()
    await expect(openChanges(args)).toEqual([])
    await expect(
      page(canvasElement).getByRole('dialog', { name: 'New project' }),
    ).toBeTruthy()
  },
}

export const ReopenAfterFailedSubmitIsNotPending: Story = {
  tags: ['!dev', '!autodocs'],
  render: (args) => <SessionHarness {...args} ending="close" />,
  play: async ({ args, canvasElement }) => {
    settleWith(args, () => false)
    await typeDraft(canvasElement)

    await userEvent.click(saveButton(canvasElement))
    await waitFor(() => expect(saveButton(canvasElement)).toBeEnabled())
    await expect(args.onSubmit).toHaveBeenCalledOnce()
    await closeAndReopen(canvasElement)

    const save = await page(canvasElement).findByRole('button', {
      name: 'Create project',
    })
    await expect(save).toBeEnabled()
  },
}

export const SubmitDisabledBlocksTheSubmit: Story = {
  tags: ['!dev', '!autodocs'],
  args: { submitDisabled: true },
  play: async ({ args, canvasElement }) => {
    settleWith(args, () => true)
    await typeDraft(canvasElement)
    const save = saveButton(canvasElement)

    await expect(save).toBeDisabled()
    fireEvent.click(save)
    await expect(args.onSubmit).not.toHaveBeenCalled()
  },
}

export const ModEnterSubmitsWithMetaAndCtrl: Story = {
  tags: ['!dev', '!autodocs'],
  args: { submitOnModEnter: true },
  play: async ({ args, canvasElement }) => {
    settleWith(args, () => false)
    const input = await typeDraft(canvasElement)

    modEnter(input, 'metaKey')
    await waitFor(() => expect(args.onSubmit).toHaveBeenCalledTimes(1))
    await waitFor(() => expect(saveButton(canvasElement)).toBeEnabled())
    modEnter(input, 'ctrlKey')
    await waitFor(() => expect(args.onSubmit).toHaveBeenCalledTimes(2))
  },
}

export const ModEnterIgnoredWhenTurnedOff: Story = {
  args: { submitOnModEnter: false },
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    const pending = deferred()
    settleWith(args, () => pending.promise)
    const input = await typeDraft(canvasElement)

    modEnter(input, 'metaKey')
    await flush()

    await expect(args.onSubmit).not.toHaveBeenCalled()
  },
}

export const ModEnterIgnoredWhilePending: Story = {
  tags: ['!dev', '!autodocs'],
  args: { submitOnModEnter: true },
  play: async ({ args, canvasElement }) => {
    const pending = deferred()
    settleWith(args, () => pending.promise)
    const input = await typeDraft(canvasElement)

    modEnter(input, 'metaKey')
    await waitFor(() => expect(args.onSubmit).toHaveBeenCalledTimes(1))
    modEnter(input, 'ctrlKey')
    await expect(args.onSubmit).toHaveBeenCalledTimes(1)
    pending.resolve(false)
    await flush()
  },
}

export const ModEnterIgnoredWhileDisabled: Story = {
  tags: ['!dev', '!autodocs'],
  args: { submitDisabled: true, submitOnModEnter: true },
  play: async ({ args, canvasElement }) => {
    settleWith(args, () => true)
    const input = await typeDraft(canvasElement)

    modEnter(input, 'metaKey')
    await flush()

    await expect(args.onSubmit).not.toHaveBeenCalled()
  },
}

export const ModEnterShowsTheHintAndShortcut: Story = {
  tags: ['!dev', '!autodocs'],
  args: { submitOnModEnter: true },
  play: async ({ canvasElement }) => {
    await findDialog(canvasElement)
    const save = saveButton(canvasElement)

    await expect(save).toHaveAttribute(
      'aria-keyshortcuts',
      'Meta+Enter Control+Enter',
    )
    await expect(
      save.querySelector('[data-slot="record-dialog-submit-hint"]'),
    ).toHaveAttribute('aria-hidden', 'true')
    await expect(save).toHaveAccessibleName('Create project')
    const hint = save.querySelector('[data-slot="record-dialog-submit-hint"]')
    if (!hint) throw new Error('The key hint did not render.')
    const button = save.getBoundingClientRect()
    const box = hint.getBoundingClientRect()
    await expect(button.right - box.right).toBeCloseTo(box.top - button.top, 0)
  },
}

export const ModEnterIsOnByDefault: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onOpenChange, onSubmit }) => (
    <RecordDialog
      onOpenChange={onOpenChange}
      onSubmit={onSubmit}
      open
      submitLabel="Create project"
      title="New project"
    >
      <input aria-label="Project title" />
    </RecordDialog>
  ),
  play: async ({ args, canvasElement }) => {
    settleWith(args, () => true)
    const input = await typeDraft(canvasElement)
    const save = saveButton(canvasElement)

    await expect(save).toHaveAttribute(
      'aria-keyshortcuts',
      'Meta+Enter Control+Enter',
    )
    modEnter(input, 'ctrlKey')
    await waitFor(() => expect(args.onSubmit).toHaveBeenCalledTimes(1))
  },
}

export const TakesTheCloseButtonNameItIsGiven: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onOpenChange, onSubmit }) => (
    <RecordDialog
      closeLabel="Fechar"
      onOpenChange={onOpenChange}
      onSubmit={onSubmit}
      open
      submitLabel="Create project"
      title="New project"
    />
  ),
  play: async ({ args, canvasElement }) => {
    mocked(args.onOpenChange).mockClear()
    const dialog = within(await findDialog(canvasElement))
    await expect(dialog.queryByRole('button', { name: 'Close' })).toBeNull()
    await userEvent.click(dialog.getByRole('button', { name: 'Fechar' }))
    await expect(openChanges(args)).toEqual([false])
  },
}

export const TakesTheCloseButtonNameOfItsSchema: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onOpenChange }) => (
    <RecordDialogForm
      onCreate={() => undefined}
      onOpenChange={onOpenChange}
      open
      schema={projectRecordDialogSchema}
      texts={{ close: 'Fechar' }}
    />
  ),
  play: async ({ canvasElement }) => {
    const dialog = within(await page(canvasElement).findByRole('dialog'))
    await expect(
      dialog.getByRole('button', { name: 'Fechar' }),
    ).toBeInTheDocument()
    await expect(dialog.queryByRole('button', { name: 'Close' })).toBeNull()
  },
}

export const NoModEnterHintWhenTurnedOff: Story = {
  args: { submitOnModEnter: false },
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    await findDialog(canvasElement)
    const save = page(canvasElement).getByRole('button', {
      name: 'Create project',
    })

    await expect(save.getAttribute('aria-keyshortcuts')).toBeNull()
    await expect(save.querySelector('kbd')).toBeNull()
  },
}

export const KeepOpenOnSuccessResetsAndFocusesFirstField: Story = {
  tags: ['!dev', '!autodocs'],
  args: { keepOpenOnSuccess: true },
  play: async ({ args, canvasElement }) => {
    settleWith(args, () => true)
    await findDialog(canvasElement)
    const description = descriptionField(canvasElement)
    await userEvent.type(description, 'Draft description')

    await userEvent.click(saveButton(canvasElement))

    await waitFor(() => expect(description).toHaveValue(''))
    await expect(args.onSubmit).toHaveBeenCalledOnce()
    await expect(
      page(canvasElement).getByRole('textbox', { name: 'Project title' }),
    ).toHaveFocus()
    await expect(openChanges(args)).toEqual([])
  },
}

export const KeepOpenOnSuccessKeepsValuesOnFailure: Story = {
  tags: ['!dev', '!autodocs'],
  args: { keepOpenOnSuccess: true },
  play: async ({ args, canvasElement }) => {
    settleWith(args, () => false)
    await findDialog(canvasElement)
    const description = descriptionField(canvasElement)
    await userEvent.type(description, 'Draft description')

    await userEvent.click(saveButton(canvasElement))
    await waitFor(() => expect(saveButton(canvasElement)).toBeEnabled())

    await expect(args.onSubmit).toHaveBeenCalledOnce()
    await expect(description).toHaveValue('Draft description')
  },
}

export const FieldsSitInsideAForm: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const dialog = await findDialog(canvasElement)
    const form = dialog.querySelector('form')

    await expect(form).toHaveAttribute('data-slot', 'record-dialog-form')
    await expect(
      form?.contains(within(dialog).getByLabelText('Project title')),
    ).toBe(true)
    await expect(saveButton(canvasElement)).toHaveAttribute('type', 'submit')
  },
}

export const SubmitTiedToTheFormFromOutside: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const input = await page(canvasElement).findByLabelText('Project title')
    const form = formOf(input)
    const save = saveButton(canvasElement)

    await expect(save).toHaveAttribute('form', form.id)
    await expect(form.contains(save)).toBe(false)
  },
}

export const ErrorIsAnAlertAboveTheFooter: Story = {
  tags: ['!dev', '!autodocs'],
  args: { errorMessage: 'Could not save' },
  play: async ({ canvasElement }) => {
    await findDialog(canvasElement)
    const alert = page(canvasElement).getByRole('alert')

    await expect(alert.textContent).toBe('Could not save')
    await expect(
      alert.compareDocumentPosition(saveButton(canvasElement)) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
  },
}

export const HeaderTrailAncestorBeforeTitle: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    await findDialog(canvasElement)
    const trail = slotIn(canvasElement, '[data-slot="dialog-title-trail"]')

    await expect(trail?.textContent).toBe('ProjectsNew project')
    await expect(trail?.firstElementChild?.textContent).toBe('Projects')
    await expect(trail?.lastElementChild?.textContent).toBe('New project')
    await expect(trail?.querySelector('svg')).toHaveAttribute(
      'aria-hidden',
      'true',
    )
  },
}

export const NamedByTheTitleOnly: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    await expect(await findDialog(canvasElement)).toBeTruthy()
    await expect(
      page(canvasElement).queryByRole('dialog', { name: /Projects/ }),
    ).toBeNull()
    await expect(slotIn(canvasElement, 'nav')).toBeNull()
  },
}

export const OnlyTheTitleWithoutAncestor: Story = {
  tags: ['!dev', '!autodocs'],
  args: { titleAncestor: '' },
  play: async ({ canvasElement }) => {
    await expect(await findDialog(canvasElement)).toBeTruthy()
    await expect(
      slotIn(canvasElement, '[data-slot="dialog-title-trail"]'),
    ).toBeNull()
    await expect(
      slotIn(canvasElement, '[data-slot="dialog-header"] svg'),
    ).toBeNull()
  },
}

export const NoTopActionsByDefault: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    await findDialog(canvasElement)

    await expect(
      slotIn(canvasElement, '[data-slot="dialog-actions"]'),
    ).toBeNull()
  },
}

export const TopActionsWhenGiven: Story = {
  tags: ['!dev', '!autodocs'],
  args: { actions: true },
  play: async ({ args, canvasElement }) => {
    const dialog = await findDialog(canvasElement)
    const actions = slotIn(canvasElement, '[data-slot="dialog-actions"]')
    if (!actions) throw new Error('The actions row did not render.')

    await expect(dialog.contains(actions)).toBe(true)
    await userEvent.click(
      within(actions).getByRole('button', { name: 'Open as page' }),
    )
    await expect(args.onOpenAsPage).toHaveBeenCalledOnce()
  },
}

export const NoCancelWithoutCancelLabel: Story = {
  tags: ['!dev', '!autodocs'],
  args: { cancelLabel: '' },
  play: async ({ canvasElement }) => {
    await findDialog(canvasElement)

    await expect(
      page(canvasElement).queryByRole('button', { name: 'Cancel' }),
    ).toBeNull()
    await expect(saveButton(canvasElement)).toBeTruthy()
  },
}

export const FooterStartBeforeTheButtons: Story = {
  tags: ['!dev', '!autodocs'],
  args: { createMore: true },
  play: async ({ canvasElement }) => {
    await findDialog(canvasElement)
    const start = slotIn(canvasElement, '[data-slot="dialog-footer-start"]')

    await expect(start?.textContent).toBe('Create more')
    await expect(start?.parentElement).toHaveAttribute(
      'data-slot',
      'dialog-footer',
    )
    await expect(
      start?.compareDocumentPosition(saveButton(canvasElement)),
    ).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
  },
}

export const FooterStartSitsAboveTheButtonsOnPhones: Story = {
  tags: ['!dev', '!autodocs'],
  args: { createMore: true },
  play: async ({ canvasElement }) => {
    const { page: browser } = await import('vitest/browser')
    const { innerHeight, innerWidth } = window
    await browser.viewport(390, 800)

    try {
      await findDialog(canvasElement)
      const start = slotIn(canvasElement, '[data-slot="dialog-footer-start"]')
      if (!start) throw new Error('The footer start did not render.')

      await waitFor(() =>
        expect(start.getBoundingClientRect().bottom).toBeLessThanOrEqual(
          saveButton(canvasElement).getBoundingClientRect().top,
        ),
      )
    } finally {
      await browser.viewport(innerWidth, innerHeight)
    }
  },
}

export const NoPanelWithoutChildren: Story = {
  tags: ['!dev', '!autodocs'],
  args: { headline: false },
  play: async ({ args, canvasElement }) => {
    settleWith(args, () => true)
    await findDialog(canvasElement)

    await expect(slotIn(canvasElement, '[data-slot="dialog-panel"]')).toBeNull()
    await expect(
      slotIn(canvasElement, '[data-slot="dialog-header"]'),
    ).toBeTruthy()
    await expect(
      slotIn(canvasElement, '[data-slot="dialog-footer"]'),
    ).toBeTruthy()

    await userEvent.click(saveButton(canvasElement))

    await waitFor(() => expect(openChanges(args)).toEqual([false]))
    await expect(args.onSubmit).toHaveBeenCalledOnce()
  },
}

export const DefaultSizeCapsTheWidthAt672: Story = {
  tags: ['!dev', '!autodocs'],
  play: ({ canvasElement }) => expectSize(canvasElement, 'default'),
}

export const SmallSizeNarrowsThePopup: Story = {
  tags: ['!dev', '!autodocs'],
  args: { size: 'small' },
  play: ({ canvasElement }) => expectSize(canvasElement, 'small'),
}

export const LargeSizeWidensThePopup: Story = {
  tags: ['!dev', '!autodocs'],
  args: { size: 'large' },
  play: ({ canvasElement }) => expectSize(canvasElement, 'large'),
}

export const StretchBodyFillsThePopup: Story = {
  tags: ['!dev', '!autodocs'],
  args: { stretchBody: true },
  render: ({ onSave, ...props }) => (
    <ComposedRecordDialog {...props}>
      <InlinePropertiesFormation />
    </ComposedRecordDialog>
  ),
  play: async ({ canvasElement }) => {
    const dialog = await findDialog(canvasElement)
    const body = slotIn(canvasElement, '[data-slot="dialog-panel"]')
    if (!body) throw new Error('The body did not render.')
    const title = within(dialog).getByLabelText('Project title')
    const status = within(dialog).getByRole('combobox', { name: /^Status/ })

    await expect(body).toHaveAttribute('data-stretch')
    await expect(body.contains(title)).toBe(true)
    await expect(getComputedStyle(dialog).minHeight).toBe('384px')
    await expect(
      status.getBoundingClientRect().top - title.getBoundingClientRect().bottom,
    ).toBeGreaterThan(100)
    await expect(
      body.getBoundingClientRect().bottom -
        status.getBoundingClientRect().bottom,
    ).toBeLessThan(40)
  },
}

const propertyBarOf = async (canvasElement: HTMLElement) => {
  await findDialog(canvasElement)
  const bar = slotIn(canvasElement, '[data-slot="dialog-properties"]')
  if (!bar) throw new Error('The property bar did not render.')
  return bar
}

export const PropertiesSitUnderTheTitle: Story = {
  tags: ['!dev', '!autodocs'],
  args: { properties: true },
  play: async ({ canvasElement }) => {
    const bar = await propertyBarOf(canvasElement)
    const header = slotIn(canvasElement, '[data-slot="dialog-header"]')

    const heading = slotIn(canvasElement, '[data-slot="dialog-heading"]')

    await expect(bar.parentElement).toBe(header)
    await expect(bar.previousElementSibling).toBe(heading)
    await expect(heading?.lastElementChild).toHaveAttribute(
      'data-slot',
      'dialog-title-trail',
    )
    await expect(
      bar.getBoundingClientRect().top -
        (heading?.getBoundingClientRect().bottom ?? 0),
    ).toBe(8)
    await expect(
      within(bar).getByRole('combobox', { name: /^Status/ }),
    ).toBeVisible()
  },
}

export const PropertiesSitUnderTheDescription: Story = {
  tags: ['!dev', '!autodocs'],
  args: { description: 'Fill in the project.', properties: true },
  play: async ({ canvasElement }) => {
    const bar = await propertyBarOf(canvasElement)
    const heading = slotIn(canvasElement, '[data-slot="dialog-heading"]')
    const description = heading?.lastElementChild

    await expect(bar.previousElementSibling).toBe(heading)
    await expect(description).toHaveAttribute('data-slot', 'dialog-description')
    await expect(description).toHaveTextContent('Fill in the project.')
  },
}

export const NoPropertiesByDefault: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    await findDialog(canvasElement)

    await expect(
      slotIn(canvasElement, '[data-slot="dialog-properties"]'),
    ).toBeNull()
  },
}

export const DescriptionOverBodyHasNoHeadline: Story = {
  tags: ['!dev', '!autodocs'],
  args: {
    description: 'Fill in the project before it goes live.',
    headline: false,
  },
  render: ({ onSave, ...props }) => (
    <ComposedRecordDialog {...props}>
      <DescriptionOverBodyFormation />
    </ComposedRecordDialog>
  ),
  play: async ({ canvasElement }) => {
    const dialog = within(await findDialog(canvasElement))
    const description = slotIn(
      canvasElement,
      '[data-slot="dialog-description"]',
    )
    const body = slotIn(canvasElement, '[data-slot="dialog-panel"]')
    if (!description || !body) throw new Error('The dialog did not render.')

    await expect(
      slotIn(canvasElement, '[data-slot="record-dialog-headline"]'),
    ).toBeNull()
    await expect(
      dialog.queryByRole('textbox', { name: 'Project title' }),
    ).toBeNull()
    await expect(
      dialog
        .getAllByRole('heading', { level: 2 })
        .map((heading) => heading.textContent),
    ).toEqual(['New project'])
    await expect(description).toHaveTextContent(
      'Fill in the project before it goes live.',
    )
    await expect(body.getBoundingClientRect().top).toBeGreaterThanOrEqual(
      description.getBoundingClientRect().bottom,
    )
    await expect(
      within(body).getByRole('combobox', { name: /^Status/ }),
    ).toBeVisible()
  },
}

export const ReadableBodyWidthCentersTheForm: Story = {
  tags: ['!dev', '!autodocs'],
  args: { bodyWidth: 'readable', size: 'large', stretchBody: true },
  render: ({ onSave, ...props }) => (
    <ComposedRecordDialog {...props}>
      <PropertyBarOverBodyFormation />
    </ComposedRecordDialog>
  ),
  play: async ({ canvasElement }) => {
    const { page: browser } = await import('vitest/browser')
    const { innerHeight, innerWidth } = window
    await browser.viewport(1280, 900)

    try {
      const dialog = await findDialog(canvasElement)
      const body = slotIn(canvasElement, '[data-slot="dialog-panel"]')
      const form = slotIn(canvasElement, '[data-slot="record-dialog-form"]')
      const heading = slotIn(canvasElement, '[data-slot="dialog-heading"]')
      if (!body || !form) throw new Error('The body did not render.')

      await expect(form).toHaveAttribute('data-body-width', 'readable')
      await expect(getComputedStyle(dialog).minHeight).toBe('544px')
      await waitFor(() => expect(form.getBoundingClientRect().width).toBe(672))
      await expect(heading?.getBoundingClientRect().left).toBe(
        form.getBoundingClientRect().left,
      )
      const panel = body.getBoundingClientRect()
      const column = form.getBoundingClientRect()
      await expect(column.left - panel.left).toBeCloseTo(
        panel.right - column.right,
        0,
      )
      await expect(
        page(canvasElement).getByRole('textbox', { name: 'Project brief' }),
      ).toBeVisible()
    } finally {
      await browser.viewport(innerWidth, innerHeight)
    }
  },
}

export const BodyFillsThePanelWidthByDefault: Story = {
  tags: ['!dev', '!autodocs'],
  args: { size: 'large' },
  play: async ({ canvasElement }) => {
    await findDialog(canvasElement)
    const form = slotIn(canvasElement, '[data-slot="record-dialog-form"]')
    const body = slotIn(canvasElement, '[data-slot="dialog-panel"]')
    if (!body || !form) throw new Error('The body did not render.')

    await expect(form).toHaveAttribute('data-body-width', 'fill')
    await expect(getComputedStyle(form).maxWidth).toBe('none')
    await expect(form.getBoundingClientRect().width).toBeGreaterThan(
      body.getBoundingClientRect().width - 64,
    )
  },
}

export const NoStretchByDefault: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const dialog = await findDialog(canvasElement)

    await expect(
      slotIn(canvasElement, '[data-slot="dialog-panel"]')?.hasAttribute(
        'data-stretch',
      ),
    ).toBe(false)
    await expect(getComputedStyle(dialog).minHeight).toBe('0px')
  },
}

export const HeadlineLabelsBothFields: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const dialog = within(await findDialog(canvasElement))
    const title = dialog.getByRole('textbox', { name: 'Project title' })
    const description = dialog.getByRole('textbox', { name: 'Description' })

    await expect(title).toHaveAttribute('name', 'title')
    await expect(description.tagName).toBe('TEXTAREA')
    await expect(description).toHaveAttribute('name', 'description')
    await expect(
      dialog.getByText('Project title', { selector: 'label' }),
    ).toHaveClass('sr-only')
  },
}

export const HeadlineAutofocusesTheTitle: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const dialog = within(await findDialog(canvasElement))

    await waitFor(() =>
      expect(
        dialog.getByRole('textbox', { name: 'Project title' }),
      ).toHaveFocus(),
    )
  },
}

export const HeadlineTitleIsControlled: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    const dialog = within(await findDialog(canvasElement))
    const title = dialog.getByRole('textbox', { name: 'Project title' })

    await userEvent.type(title, 'Ship it')

    await expect(title).toHaveValue('Ship it')
    await expect(args.onTitleChange).toHaveBeenLastCalledWith('Ship it')
  },
}

export const HeadlineTitleSpansTheRow: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    const dialog = within(await findDialog(canvasElement))
    const title = dialog.getByRole('textbox', { name: 'Project title' })
    const headline = slotIn(
      canvasElement,
      '[data-slot="record-dialog-headline"]',
    )
    if (!headline) throw new Error('The headline did not render.')

    await waitFor(() => expect(title).toHaveFocus())
    await expect(title.getBoundingClientRect().width).toBe(
      headline.getBoundingClientRect().width,
    )
    await userEvent.tab()
    await expect(title).not.toHaveFocus()
    const box = title.getBoundingClientRect()
    await userEvent.pointer({
      coords: { clientX: box.right - 4, clientY: box.top + box.height / 2 },
      keys: '[MouseLeft]',
      target: title,
    })
    await expect(title).toHaveFocus()
  },
}

export const HeadlineWithoutDescription: Story = {
  tags: ['!dev', '!autodocs'],
  args: { headlineDescription: false },
  play: async ({ canvasElement }) => {
    const dialog = within(await findDialog(canvasElement))

    await expect(dialog.getAllByRole('textbox')).toHaveLength(1)
  },
}

export const HeadlineDescriptionStartsAtOneLine: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ canvasElement }) => {
    await findDialog(canvasElement)
    const description = descriptionField(canvasElement)
    const oneLine = description.getBoundingClientRect().height

    await expect(oneLine).toBeLessThan(40)

    await userEvent.type(description, 'Goal.{Enter}Scope.')

    await waitFor(() =>
      expect(description.getBoundingClientRect().height).toBeGreaterThan(
        oneLine,
      ),
    )
  },
}

export const HeadlineDescriptionReachesTheForm: Story = {
  tags: ['!dev', '!autodocs'],
  play: async ({ args, canvasElement }) => {
    const descriptions: string[] = []
    settleWith(args, (event) => {
      descriptions.push(
        String(new FormData(event.currentTarget).get('description')),
      )
      return true
    })
    await findDialog(canvasElement)

    await userEvent.type(
      descriptionField(canvasElement),
      'Referred by Renata Costa.',
    )
    await userEvent.click(saveButton(canvasElement))

    await waitFor(() => expect(args.onSubmit).toHaveBeenCalledOnce())
    await expect(descriptions).toEqual(['Referred by Renata Costa.'])
  },
}

export const CreateMoreToggles: Story = {
  tags: ['!dev', '!autodocs'],
  args: { createMore: true },
  play: async ({ args, canvasElement }) => {
    const dialog = within(await findDialog(canvasElement))
    const toggle = dialog.getByRole('switch', { name: 'Create more' })

    await expect(toggle).not.toBeChecked()
    await userEvent.click(dialog.getByText('Create more'))
    await expect(toggle).toBeChecked()
    await expect(args.onCreateMoreChange).toHaveBeenLastCalledWith(true)
    await userEvent.click(toggle)
    await expect(toggle).not.toBeChecked()
    await expect(args.onCreateMoreChange).toHaveBeenLastCalledWith(false)
  },
}

export const CreateMoreKeepsTheDialogOpen: Story = {
  tags: ['!dev', '!autodocs'],
  args: { createMore: true },
  play: async ({ args, canvasElement }) => {
    settleWith(args, () => true)
    const dialog = within(await findDialog(canvasElement))
    const title = dialog.getByRole('textbox', { name: 'Project title' })
    const description = descriptionField(canvasElement)

    await userEvent.click(dialog.getByRole('switch', { name: 'Create more' }))
    await expect(args.onCreateMoreChange).toHaveBeenLastCalledWith(true)
    await userEvent.type(title, 'First')
    await userEvent.type(description, 'The first project.')
    await userEvent.click(saveButton(canvasElement))

    await waitFor(() => expect(title).toHaveFocus())
    await expect(args.onSubmit).toHaveBeenCalledOnce()
    await expect(description).toHaveValue('')
    await expect(args.onOpenChange).not.toHaveBeenCalledWith(false)
  },
}

export const RecordDraftReadsACommitInTheSameEvent: Story = {
  tags: ['!dev', '!autodocs'],
  render: (args) => <DraftHarness {...args} />,
  play: async ({ args, canvasElement }) => {
    const dialog = within(await findDialog(canvasElement))

    await userEvent.type(
      dialog.getByRole('textbox', { name: 'Project title' }),
      'Quick sync',
    )
    await userEvent.type(
      dialog.getByRole('textbox', { name: 'Repository' }),
      'tc96/parttens',
    )
    await userEvent.keyboard('{Control>}{Enter}{/Control}')

    await waitFor(() =>
      expect(args.onSave).toHaveBeenCalledWith({
        repository: 'tc96/parttens',
        title: 'Quick sync',
      }),
    )
    await expect(args.onSave).toHaveBeenCalledOnce()
    await waitFor(() => expect(args.onOpenChange).toHaveBeenCalledWith(false))
  },
}

const slotsInForm = (canvasElement: HTMLElement) =>
  [
    ...(slotIn(
      canvasElement,
      '[data-slot="record-dialog-form"]',
    )?.querySelectorAll('[data-slot]') ?? []),
  ].map((element) => element.getAttribute('data-slot'))

export const InlineShellSitsUnderTheHeadline: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onOpenChange, onSubmit }) => (
    <RecordDialog
      onOpenChange={onOpenChange}
      onSubmit={onSubmit}
      open
      submitLabel="Create project"
      title="New project"
    >
      <RecordDialogHeadline
        onTitleChange={() => undefined}
        title=""
        titleLabel="Project title"
      />
      <RecordDialogInlineShell>
        <span>Todo</span>
      </RecordDialogInlineShell>
    </RecordDialog>
  ),
  play: async ({ canvasElement }) => {
    await findDialog(canvasElement)
    const slots = slotsInForm(canvasElement)

    await expect(slots.indexOf('record-dialog-headline')).toBeLessThan(
      slots.indexOf('record-dialog-inline-shell'),
    )
  },
}

export const RowShellListsOneRowPerProperty: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onOpenChange, onSubmit }) => (
    <RecordDialog
      onOpenChange={onOpenChange}
      onSubmit={onSubmit}
      open
      submitLabel="Create project"
      title="New project"
    >
      <RecordDialogRowShell>
        <RecordGroupRow label="Status">Todo</RecordGroupRow>
        <RecordGroupRow label="Lead">Ana Souza</RecordGroupRow>
      </RecordDialogRowShell>
    </RecordDialog>
  ),
  play: async ({ canvasElement }) => {
    await findDialog(canvasElement)
    const shell = slotIn(canvasElement, '[data-slot="record-dialog-row-shell"]')

    await expect(
      shell?.querySelectorAll('[data-slot="record-group-row"]'),
    ).toHaveLength(2)
  },
}

export const BarShellPutsTheBarOverTheBody: Story = {
  tags: ['!dev', '!autodocs'],
  render: ({ onOpenChange, onSubmit }) => (
    <RecordDialog
      onOpenChange={onOpenChange}
      onSubmit={onSubmit}
      open
      submitLabel="Create project"
      title="New project"
    >
      <RecordDialogBarShell bar={<span>Todo</span>}>
        <textarea aria-label="Project brief" />
      </RecordDialogBarShell>
    </RecordDialog>
  ),
  play: async ({ canvasElement }) => {
    const dialog = await findDialog(canvasElement)
    const bar = within(dialog).getByText('Todo')
    const brief = within(dialog).getByRole('textbox', { name: 'Project brief' })

    await expect(
      bar.compareDocumentPosition(brief) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
  },
}

export const RenameShowsTheEntityPathAndTheCurrentName: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <RenameDocumentDialog breadcrumb />,
  play: async ({ canvasElement }) => {
    const dialog = await page(canvasElement).findByRole('dialog', {
      name: 'Service agreement.pdf',
    })
    const trail = slotIn(canvasElement, '[data-slot="dialog-title-trail"]')

    await expect(trail).toHaveTextContent('DocumentsService agreement.pdf')
    await expect(dialog).toHaveAccessibleDescription(
      'Choose the new name of the document.',
    )
    await expect(
      within(dialog).getByRole('textbox', { name: 'Name' }),
    ).toHaveValue('Service agreement.pdf')
  },
}

export const TitleAndDescriptionWithoutBreadcrumb: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <RenameDocumentDialog />,
  play: async ({ canvasElement }) => {
    const dialog = await page(canvasElement).findByRole('dialog', {
      name: 'Rename document',
    })

    await expect(dialog).toHaveAccessibleDescription(
      'Choose the new name of the document.',
    )
    await expect(
      slotIn(canvasElement, '[data-slot="dialog-title-trail"]'),
    ).toBeNull()
  },
}

export const SchemaPropertiesAreBadgesAndEmptyShowsNo: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <InlinePropertiesDialog />,
  play: async ({ canvasElement }) => {
    const dialog = await findDialog(canvasElement)
    const status = within(dialog).getByRole('combobox', { name: /^Status/ })

    await expect(status).toHaveAttribute('data-variant', 'badge')
    await expect(status).toHaveTextContent('No status')
    await expect(status.querySelector('svg')).not.toBeNull()
    await expect(within(dialog).getByText('No lead')).toBeVisible()
  },
}

const emptyValueSchema = extendRecordDialog(projectRecordDialogSchema, {
  change: { texts: { emptyValue: 'Sem {property}' } },
})

export const EmptyPropertyTakesTheTextOfItsSchema: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ProjectRowsDialog schema={emptyValueSchema} />,
  play: async ({ canvasElement }) => {
    const dialog = await findProjectDialog(canvasElement)

    await expect(within(dialog).getAllByText(/^Sem /).length).toBeGreaterThan(0)
    await expect(within(dialog).queryByText(/^No /)).toBeNull()
  },
}

const schemaOnCreate = fn()
const schemaOnVisibleChange = fn()

const resetSchemaSpies = () => {
  schemaOnCreate.mockReset()
  schemaOnVisibleChange.mockReset()
}

const findProjectDialog = (canvasElement: HTMLElement) =>
  within(canvasElement.ownerDocument.body).findByRole('dialog', {
    name: /New project/,
  })

const projectTitle = (dialog: HTMLElement) =>
  within(dialog).getByRole('textbox', { name: 'Project title' })

const createProject = (dialog: HTMLElement) =>
  userEvent.click(
    within(dialog).getByRole('button', { name: /Create project/ }),
  )

const openMoreProperties = (dialog: HTMLElement) =>
  userEvent.click(
    within(dialog).getByRole('button', { name: 'More properties' }),
  )

const checkedProperties = async () =>
  (await screen.findAllByRole('menuitemcheckbox'))
    .filter((item) => item.getAttribute('aria-checked') === 'true')
    .map((item) => item.textContent ?? '')
    .sort()

const ProjectRowsDialog = (
  props: Partial<Parameters<typeof SchemaRecordDialog>[0]>,
) => (
  <SchemaRecordDialog
    layout="row"
    onCreate={schemaOnCreate}
    onVisibleChange={schemaOnVisibleChange}
    schema={projectRecordDialogSchema}
    {...props}
  />
)

export const SchemaDefaultsAreTheVisibleProperties: Story = {
  tags: ['!dev', '!autodocs'],
  beforeEach: resetSchemaSpies,
  render: () => <ProjectRowsDialog />,
  play: async ({ canvasElement }) => {
    await openMoreProperties(await findProjectDialog(canvasElement))

    await expect(await checkedProperties()).toEqual(
      [propertyLabels.status, propertyLabels.priority, 'Lead'].sort(),
    )
  },
}

export const MenuAddsAProperty: Story = {
  tags: ['!dev', '!autodocs'],
  beforeEach: resetSchemaSpies,
  render: () => <ProjectRowsDialog />,
  play: async ({ canvasElement }) => {
    const dialog = await findProjectDialog(canvasElement)
    await openMoreProperties(dialog)
    await userEvent.click(
      await screen.findByRole('menuitemcheckbox', { name: 'Repositório' }),
    )

    await waitFor(() =>
      expect(schemaOnVisibleChange).toHaveBeenCalledWith([
        'status',
        'priority',
        'leadId',
        'repository',
      ]),
    )
    await expect(within(dialog).getByText('Repositório')).toBeVisible()
  },
}

export const MenuRemovesAProperty: Story = {
  tags: ['!dev', '!autodocs'],
  beforeEach: resetSchemaSpies,
  render: () => <ProjectRowsDialog />,
  play: async ({ canvasElement }) => {
    await openMoreProperties(await findProjectDialog(canvasElement))
    await userEvent.click(
      await screen.findByRole('menuitemcheckbox', {
        name: propertyLabels.priority,
      }),
    )

    await waitFor(() =>
      expect(schemaOnVisibleChange).toHaveBeenCalledWith(['status', 'leadId']),
    )
  },
}

export const StoredChoiceSkipsUnknownIds: Story = {
  tags: ['!dev', '!autodocs'],
  beforeEach: resetSchemaSpies,
  render: () => (
    <ProjectRowsDialog defaultVisible={['targetAt', 'unknown', 'status']} />
  ),
  play: async ({ canvasElement }) => {
    await openMoreProperties(await findProjectDialog(canvasElement))

    await expect(await checkedProperties()).toEqual(
      [propertyLabels.dueDate, propertyLabels.status].sort(),
    )
  },
}

export const StoredChoiceThatArrivesAfterOpening: Story = {
  tags: ['!dev', '!autodocs'],
  beforeEach: resetSchemaSpies,
  render: function StoredChoiceLater() {
    const [stored, setStored] = useState<readonly string[]>()
    useEffect(() => setStored(['targetAt', 'status']), [])
    return <ProjectRowsDialog defaultVisible={stored} />
  },
  play: async ({ canvasElement }) => {
    await openMoreProperties(await findProjectDialog(canvasElement))

    await waitFor(async () =>
      expect(await checkedProperties()).toEqual(
        [propertyLabels.dueDate, propertyLabels.status].sort(),
      ),
    )
  },
}

export const CreateGetsTheTrimmedTitleAndThePickedValues: Story = {
  tags: ['!dev', '!autodocs'],
  beforeEach: resetSchemaSpies,
  render: () => <ProjectRowsDialog />,
  play: async ({ canvasElement }) => {
    const dialog = await findProjectDialog(canvasElement)
    await userEvent.type(projectTitle(dialog), '  Kickoff  ')
    await userEvent.click(
      within(dialog).getByRole('combobox', {
        name: new RegExp(`^${propertyLabels.status}`),
      }),
    )
    await userEvent.click(
      await screen.findByRole('option', { name: statusLabels.done }),
    )
    await createProject(dialog)

    await waitFor(() =>
      expect(schemaOnCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          description: '',
          leadId: null,
          status: 'done',
          title: 'Kickoff',
        }),
      ),
    )
    await waitFor(() => expect(dialog).not.toBeInTheDocument())
  },
}

export const RequiredTitleShowsTheSchemaMessage: Story = {
  tags: ['!dev', '!autodocs'],
  beforeEach: resetSchemaSpies,
  render: () => <ProjectRowsDialog />,
  play: async ({ canvasElement }) => {
    const dialog = await findProjectDialog(canvasElement)
    await createProject(dialog)

    await expect(await within(dialog).findByRole('alert')).toHaveTextContent(
      'Give the project a title.',
    )
    await expect(schemaOnCreate).not.toHaveBeenCalled()
    await userEvent.type(projectTitle(dialog), 'A')
    await waitFor(() => expect(within(dialog).queryByRole('alert')).toBeNull())
  },
}

export const DefaultValuesReachTheCreate: Story = {
  tags: ['!dev', '!autodocs'],
  beforeEach: resetSchemaSpies,
  render: () => (
    <ProjectRowsDialog
      defaultValues={{ description: 'Scope and owners.', title: 'Kickoff' }}
    />
  ),
  play: async ({ canvasElement }) => {
    const dialog = await findProjectDialog(canvasElement)
    await expect(
      within(dialog).getByRole('textbox', { name: 'Description' }),
    ).toHaveValue('Scope and owners.')
    await createProject(dialog)

    await waitFor(() =>
      expect(schemaOnCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          description: 'Scope and owners.',
          title: 'Kickoff',
        }),
      ),
    )
  },
}

export const SchemaCreateMoreClearsTheTitleAndStaysOpen: Story = {
  tags: ['!dev', '!autodocs'],
  beforeEach: resetSchemaSpies,
  render: () => <ProjectRowsDialog />,
  play: async ({ canvasElement }) => {
    const dialog = await findProjectDialog(canvasElement)
    await userEvent.click(
      within(dialog).getByRole('switch', { name: 'Create more' }),
    )
    await userEvent.type(projectTitle(dialog), 'First project')
    await createProject(dialog)

    await waitFor(() =>
      expect(schemaOnCreate).toHaveBeenCalledWith(
        expect.objectContaining({ title: 'First project' }),
      ),
    )
    await waitFor(() => expect(projectTitle(dialog)).toHaveValue(''))
    await expect(dialog).toBeInTheDocument()
  },
}

export const RejectedCreateKeepsTheValuesAndShowsItsMessage: Story = {
  tags: ['!dev', '!autodocs'],
  beforeEach: () => {
    resetSchemaSpies()
    schemaOnCreate.mockRejectedValue(new Error('Sem conexão.'))
  },
  render: () => <ProjectRowsDialog />,
  play: async ({ canvasElement }) => {
    const dialog = await findProjectDialog(canvasElement)
    await userEvent.type(projectTitle(dialog), 'Kickoff')
    await createProject(dialog)

    await expect(await within(dialog).findByRole('alert')).toHaveTextContent(
      'Sem conexão.',
    )
    await expect(projectTitle(dialog)).toHaveValue('Kickoff')
  },
}

export const RowValuesCarryTheIconNotTheLabel: Story = {
  tags: ['!dev', '!autodocs'],
  beforeEach: resetSchemaSpies,
  render: () => <ProjectRowsDialog />,
  play: async ({ canvasElement }) => {
    const dialog = await findProjectDialog(canvasElement)
    for (const label of [
      propertyLabels.status,
      propertyLabels.priority,
      'Lead',
    ]) {
      const row = within(dialog)
        .getByText(label)
        .closest<HTMLElement>('[data-slot="record-group-row"]')
      await expect(row).not.toBeNull()
      await expect(
        row?.querySelector('[data-slot="record-group-row-label"] svg'),
      ).toBeNull()
      await expect(
        row?.querySelector('[data-slot="record-group-row-value"] svg'),
      ).not.toBeNull()
    }
  },
}

export const InlineValuesSitUnderTheBody: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <ReadableDialog />,
  play: async ({ canvasElement }) => {
    const dialog = await findProjectDialog(canvasElement)
    const brief = within(dialog).getByRole('textbox', { name: 'Project brief' })
    const status = within(dialog).getByRole('combobox', {
      name: new RegExp(`^${propertyLabels.status}`),
    })

    await expect(
      brief.compareDocumentPosition(status) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy()
    await expect(status).toHaveAttribute('data-variant', 'badge')
    await expect(
      slotIn(canvasElement, '[data-slot="dialog-footer"]'),
    ).not.toContainElement(status)
  },
}

export const TextsReplaceTheSchemaTextsForAnEdit: Story = {
  tags: ['!dev', '!autodocs'],
  beforeEach: resetSchemaSpies,
  render: () => (
    <ProjectRowsDialog
      defaultValues={{ status: 'done', title: 'Kickoff' }}
      texts={{ submit: 'Save', title: 'Edit project' }}
    />
  ),
  play: async ({ canvasElement }) => {
    const dialog = await within(canvasElement.ownerDocument.body).findByRole(
      'dialog',
      { name: /Edit project/ },
    )
    await expect(projectTitle(dialog)).toHaveValue('Kickoff')
    await userEvent.click(within(dialog).getByRole('button', { name: /^Save/ }))

    await waitFor(() =>
      expect(schemaOnCreate).toHaveBeenCalledWith(
        expect.objectContaining({ status: 'done', title: 'Kickoff' }),
      ),
    )
  },
}

export const AFilledTextCanBeChanged: Story = {
  tags: ['!dev', '!autodocs'],
  beforeEach: resetSchemaSpies,
  render: () => (
    <ProjectRowsDialog
      defaultValues={{ repository: 'lemind/web', title: 'Kickoff' }}
      defaultVisible={['repository']}
    />
  ),
  play: async ({ canvasElement }) => {
    const dialog = await findProjectDialog(canvasElement)
    const repository = within(dialog).getByRole('textbox', {
      name: 'Repositório',
    })
    await expect(repository).toHaveValue('lemind/web')
    await userEvent.clear(repository)
    await userEvent.type(repository, 'lemind/api')
    await userEvent.tab()
    await userEvent.click(
      within(dialog).getByRole('button', { name: /^Create project/ }),
    )

    await waitFor(() =>
      expect(schemaOnCreate).toHaveBeenCalledWith(
        expect.objectContaining({ repository: 'lemind/api' }),
      ),
    )
  },
}

export const TheCalendarFollowsTheLocale: Story = {
  tags: ['!dev', '!autodocs'],
  beforeEach: resetSchemaSpies,
  render: () => (
    <ProjectRowsDialog
      defaultValues={{ startAt: '2026-06-19T12:00:00.000Z' }}
      defaultVisible={['startAt']}
      locale="pt-BR"
    />
  ),
  play: async ({ canvasElement }) => {
    const dialog = await findProjectDialog(canvasElement)
    await userEvent.click(
      within(dialog).getByRole('button', { name: /19 de jun/ }),
    )
    const month = await screen.findByRole('grid', { name: /junho 2026/i })
    await waitFor(() => expect(month).toBeVisible())
  },
}

const discardRecordDialogSchema = extendRecordDialog(
  projectRecordDialogSchema,
  {
    change: {
      texts: {
        discardCancel: 'Keep editing',
        discardConfirm: 'Discard',
        discardDescription: 'What you wrote will be lost.',
        discardTitle: 'Discard the project?',
      },
    },
  },
)

const cancelProject = (dialog: HTMLElement) =>
  userEvent.click(
    within(dialog).getByRole('button', {
      name: enVocabularyLabels.collection.cancel,
    }),
  )

export const AsksBeforeDiscardingAChange: Story = {
  tags: ['!dev', '!autodocs'],
  beforeEach: resetSchemaSpies,
  render: () => <ProjectRowsDialog schema={discardRecordDialogSchema} />,
  play: async ({ canvasElement }) => {
    const dialog = await findProjectDialog(canvasElement)
    await userEvent.type(projectTitle(dialog), 'Kickoff')
    await cancelProject(dialog)

    const confirm = await screen.findByRole('alertdialog', {
      name: 'Discard the project?',
    })
    await userEvent.click(
      within(confirm).getByRole('button', { name: 'Keep editing' }),
    )
    await waitFor(() =>
      expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument(),
    )
    await expect(projectTitle(dialog)).toHaveValue('Kickoff')

    await cancelProject(dialog)
    await userEvent.click(
      within(
        await screen.findByRole('alertdialog', {
          name: 'Discard the project?',
        }),
      ).getByRole('button', { name: 'Discard' }),
    )
    await waitFor(() =>
      expect(
        screen.queryByRole('dialog', { name: 'New project' }),
      ).not.toBeInTheDocument(),
    )
    await expect(schemaOnCreate).not.toHaveBeenCalled()
  },
}

export const ClosesWithoutAskingWhenUntouched: Story = {
  tags: ['!dev', '!autodocs'],
  beforeEach: resetSchemaSpies,
  render: () => <ProjectRowsDialog schema={discardRecordDialogSchema} />,
  play: async ({ canvasElement }) => {
    await cancelProject(await findProjectDialog(canvasElement))

    await waitFor(() =>
      expect(
        screen.queryByRole('dialog', { name: 'New project' }),
      ).not.toBeInTheDocument(),
    )
    await expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
  },
}
