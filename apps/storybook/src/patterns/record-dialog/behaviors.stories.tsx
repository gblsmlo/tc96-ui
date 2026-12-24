import {
  RecordDialog,
  RecordDialogBarShell,
  RecordDialogForm,
  type RecordDialogFormProps,
  RecordDialogHeadline,
  RecordDialogInlineShell,
  type RecordDialogDefinition,
  type RecordDialogSettlement,
} from '@tc96/patterns'
import { enVocabularyLabels } from '@tc96/primitives/lib/vocabulary'
import type { FormEvent } from 'react'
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
import preview from '../../../.storybook/preview'
import { metaComponent } from '../../test-utils/meta-component'
import {
  propertyLabels,
  statusLabels,
} from '../../vocabulary/pt-br/vocabulary.ts'
import {
  ComposedRecordDialog,
  type ComposedRecordDialogProps,
  DescriptionOverBodyFormation,
  DraftHarness,
  discardRecordDialogSchema,
  emptyValueSchema,
  InlinePropertiesDialog,
  InlinePropertiesFormation,
  LateStoredChoiceDialog,
  OpenerHarness,
  type ProjectDraft,
  ProjectRowsDialog,
  PropertyBarOverBodyFormation,
  projectRecordDialogSchema,
  ReadableDialog,
  RenameDocumentDialog,
  recordDialogArgs,
  SessionHarness,
} from './record-dialog-fixtures'

type FormProps = RecordDialogFormProps<RecordDialogDefinition>

type BehaviorsArgs = ComposedRecordDialogProps & {
  onCreate: FormProps['onCreate']
  onCreateMoreChange: (checked: boolean) => void
  onOpenAsPage: () => void
  onOpenChange: (open: boolean) => void
  onSave: (values: Partial<ProjectDraft>) => void
  onSubmit: NonNullable<ComposedRecordDialogProps['onSubmit']>
  onTitleChange: (title: string) => void
  onVisibleChange: NonNullable<FormProps['onVisibleChange']>
}

const meta = preview.type<{ args: BehaviorsArgs }>().meta({
  args: {
    ...recordDialogArgs,
    onCreate: fn(),
    onCreateMoreChange: fn(),
    onOpenAsPage: fn(),
    onOpenChange: fn(),
    onSave: fn(),
    onSubmit: fn(),
    onTitleChange: fn(),
    onVisibleChange: fn(),
    open: true,
  },
  component: metaComponent<BehaviorsArgs>(RecordDialog),
  parameters: { docs: { story: { height: '640px', inline: false } } },
  render: ({
    onCreate: _onCreate,
    onSave: _onSave,
    onVisibleChange: _onVisibleChange,
    ...props
  }) => <ComposedRecordDialog {...props} />,
  tags: ['!autodocs'],
  title: 'Patterns/RecordDialog/Behaviors',
})

const page = (canvasElement: HTMLElement) =>
  within(canvasElement.ownerDocument.body)

const findDialog = (canvasElement: HTMLElement) =>
  page(canvasElement).findByRole('dialog', { name: 'New project' })

const slotIn = (canvasElement: HTMLElement, slot: string) => {
  const element = canvasElement.ownerDocument.querySelector<HTMLElement>(
    `[data-slot="${slot}"]`,
  )
  if (!element) throw new Error(`The dialog did not render its ${slot}.`)
  return element
}

const boxOf = (element: Element) => element.getBoundingClientRect()

const settledBoxOf = async (dialog: HTMLElement) => {
  await Promise.all(
    dialog
      .getAnimations({ subtree: true })
      .map((animation) => animation.finished),
  )
  return boxOf(dialog)
}

const openChanges = (args: BehaviorsArgs) =>
  mocked(args.onOpenChange).mock.calls.map(([next]) => next)

const settleWith = (
  args: BehaviorsArgs,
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

const findProjectDialog = (canvasElement: HTMLElement) =>
  page(canvasElement).findByRole('dialog', { name: /New project/ })

const projectTitle = (dialog: HTMLElement) =>
  within(dialog).getByRole('textbox', { name: 'Project title' })

const createProject = (dialog: HTMLElement) =>
  userEvent.click(
    within(dialog).getByRole('button', { name: /Create project/ }),
  )

const cancelProject = (dialog: HTMLElement) =>
  userEvent.click(
    within(dialog).getByRole('button', {
      name: enVocabularyLabels.collection.cancel,
    }),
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

export const ClosesWhenTheSaveIsAccepted = meta.story({
  play: async ({ args, canvasElement }) => {
    settleWith(args, () => true)
    const input = await typeDraft(canvasElement)

    const notPrevented = fireEvent.submit(formOf(input))

    await expect(notPrevented).toBe(false)
    await waitFor(() => expect(openChanges(args)).toEqual([false]))
    await expect(openChanges(args)).toEqual([false])
  },
})

export const StaysOpenWhenTheSaveIsRefused = meta.story({
  play: async ({ args, canvasElement }) => {
    settleWith(args, () => false)
    const input = await typeDraft(canvasElement)

    await userEvent.click(saveButton(canvasElement))

    await waitFor(() => expect(saveButton(canvasElement)).toBeEnabled())
    await expect(args.onSubmit).toHaveBeenCalledOnce()
    await expect(openChanges(args)).toEqual([])
    await expect(input).toHaveValue('Draft title')
  },
})

export const StaysOpenWhenTheSaveThrows = meta.story({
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
})

export const StaysOpenWhenTheSaveRejects = meta.story({
  play: async ({ args, canvasElement }) => {
    settleWith(args, () => Promise.reject(new Error('boom')))
    const input = await typeDraft(canvasElement)

    await userEvent.click(saveButton(canvasElement))

    await waitFor(() => expect(saveButton(canvasElement)).toBeEnabled())
    await expect(args.onSubmit).toHaveBeenCalledOnce()
    await expect(openChanges(args)).toEqual([])
    await expect(input).toHaveValue('Draft title')
  },
})

export const KeepsTheFocusOnSubmitWhenTheSaveThrows = meta.story({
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
})

export const ReturnsTheFocusToSubmitWhenTheSaveRejects = meta.story({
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
    await expect(save).toHaveFocus()
  },
})

export const LocksDismissalWhilePending = meta.story({
  play: async ({ args, canvasElement }) => {
    const pending = deferred()
    settleWith(args, () => pending.promise)
    await typeDraft(canvasElement)
    await userEvent.click(saveButton(canvasElement))

    const dialog = within(await findDialog(canvasElement))
    await expect(
      await dialog.findByRole('button', { name: 'Creating' }),
    ).toBeDisabled()
    await userEvent.keyboard('{Escape}')
    fireEvent.click(dialog.getByRole('button', { name: 'Cancel' }))
    fireEvent.click(dialog.getByRole('button', { name: 'Close' }))
    await expect(openChanges(args)).toEqual([])

    pending.resolve(true)
    await waitFor(() => expect(args.onOpenChange).toHaveBeenCalled())
    await expect(openChanges(args)).toEqual([false])
  },
})

export const IgnoresASecondSubmitWhilePending = meta.story({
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
})

export const ClosesOnEscapeAndOnCancel = meta.story({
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
})

export const ReturnsTheFocusToTheOpenerOnEscape = meta.story({
  render: (args) => <OpenerHarness {...args} open={false} />,
  play: async ({ args, canvasElement }) => {
    settleWith(args, () => true)
    const opener = await openFromOpener(canvasElement)

    await userEvent.keyboard('{Escape}')

    await waitFor(() => expect(opener).toHaveFocus())
    await expect(opener).toHaveFocus()
  },
})

export const ReturnsTheFocusToTheOpenerOnCancel = meta.story({
  render: (args) => <OpenerHarness {...args} open={false} />,
  play: async ({ args, canvasElement }) => {
    settleWith(args, () => true)
    const opener = await openFromOpener(canvasElement)

    await userEvent.click(
      page(canvasElement).getByRole('button', { name: 'Cancel' }),
    )

    await waitFor(() => expect(opener).toHaveFocus())
    await expect(opener).toHaveFocus()
  },
})

export const ReturnsTheFocusToTheOpenerAfterASave = meta.story({
  render: (args) => <OpenerHarness {...args} open={false} />,
  play: async ({ args, canvasElement }) => {
    settleWith(args, () => true)
    const opener = await openFromOpener(canvasElement)
    await typeDraft(canvasElement)

    await userEvent.click(saveButton(canvasElement))

    await waitFor(() => expect(opener).toHaveFocus())
    await expect(opener).toHaveFocus()
  },
})

export const DoesNotReportACloseAfterUnmounting = meta.story({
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
})

export const IgnoresALateSaveAfterReopening = meta.story({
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
})

export const ReopensReadyAfterARefusedSave = meta.story({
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
})

export const DisabledSubmitIsSkippedByTab = meta.story({
  args: { submitDisabled: true },
  play: async ({ canvasElement }) => {
    const dialog = within(await findDialog(canvasElement))
    const save = saveButton(canvasElement)
    await expect(save).toBeDisabled()
    const cancel = dialog.getByRole('button', { name: 'Cancel' })
    cancel.focus()
    await expect(cancel).toHaveFocus()
    await userEvent.tab()
    await expect(cancel).not.toHaveFocus()
    await expect(save).not.toHaveFocus()
  },
})

export const SubmitsOnMetaEnterAndOnControlEnter = meta.story({
  play: async ({ args, canvasElement }) => {
    settleWith(args, () => false)
    const input = await typeDraft(canvasElement)

    modEnter(input, 'metaKey')
    await waitFor(() => expect(args.onSubmit).toHaveBeenCalledTimes(1))
    await waitFor(() => expect(saveButton(canvasElement)).toBeEnabled())
    modEnter(input, 'ctrlKey')
    await waitFor(() => expect(args.onSubmit).toHaveBeenCalledTimes(2))
    await expect(args.onSubmit).toHaveBeenCalledTimes(2)
  },
})

export const ModEnterIsIgnoredWhenTurnedOff = meta.story({
  args: { submitOnModEnter: false },
  play: async ({ args, canvasElement }) => {
    const pending = deferred()
    settleWith(args, () => pending.promise)
    const input = await typeDraft(canvasElement)

    modEnter(input, 'metaKey')
    await flush()

    await expect(args.onSubmit).not.toHaveBeenCalled()
  },
})

export const ModEnterIsIgnoredWhilePending = meta.story({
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
})

export const ModEnterIsIgnoredWhileDisabled = meta.story({
  args: { submitDisabled: true },
  play: async ({ args, canvasElement }) => {
    settleWith(args, () => true)
    const input = await typeDraft(canvasElement)

    modEnter(input, 'metaKey')
    await flush()

    await expect(args.onSubmit).not.toHaveBeenCalled()
  },
})

export const AnnouncesTheSubmitShortcut = meta.story({
  play: async ({ canvasElement }) => {
    await findDialog(canvasElement)
    const save = saveButton(canvasElement)
    await expect(save).toHaveAccessibleName('Create project')
    await expect(save).toHaveAttribute(
      'aria-keyshortcuts',
      'Meta+Enter Control+Enter',
    )
  },
})

export const SubmitHintSitsEvenlyInTheButton = meta.story({
  play: async ({ canvasElement }) => {
    await settledBoxOf(await findDialog(canvasElement))
    const button = boxOf(saveButton(canvasElement))
    const hint = boxOf(slotIn(canvasElement, 'record-dialog-submit-hint'))
    await expect(button.right - hint.right).toBeCloseTo(
      hint.top - button.top,
      0,
    )
  },
})

export const TakesTheCloseButtonNameItIsGiven = meta.story({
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
})

export const TakesTheCloseButtonNameOfItsSchema = meta.story({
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
})

export const HidesTheSubmitShortcutWhenTurnedOff = meta.story({
  args: { submitOnModEnter: false },
  play: async ({ canvasElement }) => {
    await findDialog(canvasElement)
    const save = page(canvasElement).getByRole('button', {
      name: 'Create project',
    })

    await expect(save.getAttribute('aria-keyshortcuts')).toBeNull()
    await expect(save.querySelector('kbd')).toBeNull()
  },
})

export const AcceptedSaveThatStaysOpenClearsTheForm = meta.story({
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
})

export const RefusedSaveThatStaysOpenKeepsTheValues = meta.story({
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
})

export const ErrorIsAnAlertAboveTheSubmit = meta.story({
  args: { errorMessage: 'Could not save' },
  play: async ({ canvasElement }) => {
    await settledBoxOf(await findDialog(canvasElement))
    const alert = page(canvasElement).getByRole('alert')
    await expect(alert).toHaveTextContent('Could not save')
    await expect(boxOf(alert).bottom).toBeLessThanOrEqual(
      boxOf(saveButton(canvasElement)).top,
    )
  },
})

export const AncestorSitsBeforeTheTitle = meta.story({
  play: async ({ canvasElement }) => {
    const dialog = await findDialog(canvasElement)
    await settledBoxOf(dialog)
    const ancestor = boxOf(within(dialog).getByText('Projects'))
    const title = boxOf(
      within(dialog).getByRole('heading', { name: 'New project' }),
    )
    await expect(ancestor.right).toBeLessThanOrEqual(title.left)
  },
})

export const IsNamedByTheTitleOnly = meta.story({
  play: async ({ canvasElement }) => {
    const dialog = await findDialog(canvasElement)
    await expect(within(dialog).getByText('Projects')).toBeInTheDocument()
    await expect(dialog).toHaveAccessibleName('New project')
  },
})

export const TopActionsKeepTheirClick = meta.story({
  args: { topActions: true },
  play: async ({ args, canvasElement }) => {
    await findDialog(canvasElement)
    await leaveThroughOpenAsPage(canvasElement)
    await expect(args.onOpenAsPage).toHaveBeenCalledOnce()
  },
})

export const FooterStartSitsAboveTheButtonsOnAPhone = meta.story({
  args: { createMore: true },
  globals: { viewport: { isRotated: false, value: 'mobile2' } },
  play: async ({ canvasElement }) => {
    const dialog = await findDialog(canvasElement)
    await settledBoxOf(dialog)
    const start = within(dialog).getByRole('switch', { name: 'Create more' })
    await expect(boxOf(start).bottom).toBeLessThanOrEqual(
      boxOf(saveButton(canvasElement)).top,
    )
  },
})

export const SubmitsWithNoFields = meta.story({
  args: { headline: false },
  play: async ({ args, canvasElement }) => {
    settleWith(args, () => true)
    const dialog = await findDialog(canvasElement)
    await expect(within(dialog).queryByRole('textbox')).toBeNull()
    await userEvent.click(saveButton(canvasElement))
    await waitFor(() => expect(args.onOpenChange).toHaveBeenCalled())
    await expect(args.onSubmit).toHaveBeenCalledOnce()
    await expect(openChanges(args)).toEqual([false])
  },
})

export const TakesAtMost672PixelsByDefault = meta.story({
  play: async ({ canvasElement }) => {
    const { width } = await settledBoxOf(await findDialog(canvasElement))
    await expect(width).toBe(672)
  },
})

export const SmallTakesAtMost448Pixels = meta.story({
  args: { size: 'small' },
  play: async ({ canvasElement }) => {
    const { width } = await settledBoxOf(await findDialog(canvasElement))
    await expect(width).toBe(448)
  },
})

export const LargeTakesAtMost896Pixels = meta.story({
  args: { size: 'large' },
  play: async ({ canvasElement }) => {
    const { width } = await settledBoxOf(await findDialog(canvasElement))
    await expect(width).toBe(896)
  },
})

export const StretchedBodyPushesThePropertiesDown = meta.story({
  args: { stretchBody: true },
  render: ({
    onCreate: _onCreate,
    onSave: _onSave,
    onVisibleChange: _onVisibleChange,
    ...props
  }) => (
    <ComposedRecordDialog {...props}>
      <InlinePropertiesFormation />
    </ComposedRecordDialog>
  ),
  play: async ({ canvasElement }) => {
    const dialog = await findDialog(canvasElement)
    await settledBoxOf(dialog)
    const status = boxOf(
      within(dialog).getByRole('combobox', { name: /^Status/ }),
    )
    await expect(
      status.top - boxOf(projectTitle(dialog)).bottom,
    ).toBeGreaterThan(100)
    await expect(
      boxOf(slotIn(canvasElement, 'dialog-panel')).bottom - status.bottom,
    ).toBeLessThan(40)
  },
})

export const PropertiesSitUnderTheTitle = meta.story({
  args: { properties: true },
  play: async ({ canvasElement }) => {
    const dialog = await findDialog(canvasElement)
    await settledBoxOf(dialog)
    const title = within(dialog).getByRole('heading', { name: 'New project' })
    const status = within(dialog).getByRole('combobox', { name: /^Status/ })
    await expect(boxOf(status).top).toBeGreaterThanOrEqual(boxOf(title).bottom)
    await expect(boxOf(status).bottom).toBeLessThanOrEqual(
      boxOf(projectTitle(dialog)).top,
    )
  },
})

export const PropertiesSitUnderTheDescription = meta.story({
  args: { description: 'Fill in the project.', properties: true },
  play: async ({ canvasElement }) => {
    const dialog = await findDialog(canvasElement)
    await settledBoxOf(dialog)
    const status = within(dialog).getByRole('combobox', { name: /^Status/ })
    await expect(boxOf(status).top).toBeGreaterThanOrEqual(
      boxOf(within(dialog).getByText('Fill in the project.')).bottom,
    )
  },
})

export const DescriptionSitsOverTheBody = meta.story({
  args: {
    description: 'Fill in the project before it goes live.',
    headline: false,
  },
  render: ({
    onCreate: _onCreate,
    onSave: _onSave,
    onVisibleChange: _onVisibleChange,
    ...props
  }) => (
    <ComposedRecordDialog {...props}>
      <DescriptionOverBodyFormation />
    </ComposedRecordDialog>
  ),
  play: async ({ canvasElement }) => {
    const dialog = await findDialog(canvasElement)
    await settledBoxOf(dialog)
    const description = 'Fill in the project before it goes live.'
    await expect(dialog).toHaveAccessibleDescription(description)
    await expect(
      boxOf(within(dialog).getByRole('combobox', { name: /^Status/ })).top,
    ).toBeGreaterThanOrEqual(
      boxOf(within(dialog).getByText(description)).bottom,
    )
  },
})

export const ReadableBodyCentersTheForm = meta.story({
  args: { bodyWidth: 'readable', size: 'large', stretchBody: true },
  render: ({
    onCreate: _onCreate,
    onSave: _onSave,
    onVisibleChange: _onVisibleChange,
    ...props
  }) => (
    <ComposedRecordDialog {...props}>
      <PropertyBarOverBodyFormation />
    </ComposedRecordDialog>
  ),
  play: async ({ canvasElement }) => {
    await settledBoxOf(await findDialog(canvasElement))
    const panel = boxOf(slotIn(canvasElement, 'dialog-panel'))
    const form = boxOf(slotIn(canvasElement, 'record-dialog-form'))
    await expect(form.width).toBe(672)
    await expect(boxOf(slotIn(canvasElement, 'dialog-heading')).left).toBe(
      form.left,
    )
    await expect(form.left - panel.left).toBeCloseTo(
      panel.right - form.right,
      0,
    )
  },
})

export const BodyFillsThePanelByDefault = meta.story({
  args: { size: 'large' },
  play: async ({ canvasElement }) => {
    await settledBoxOf(await findDialog(canvasElement))
    await expect(
      boxOf(slotIn(canvasElement, 'record-dialog-form')).width,
    ).toBeGreaterThan(boxOf(slotIn(canvasElement, 'dialog-panel')).width - 64)
  },
})

export const FocusesTheTitleOnOpen = meta.story({
  play: async ({ canvasElement }) => {
    const dialog = within(await findDialog(canvasElement))

    await waitFor(() =>
      expect(
        dialog.getByRole('textbox', { name: 'Project title' }),
      ).toHaveFocus(),
    )
    await expect(
      dialog.getByRole('textbox', { name: 'Project title' }),
    ).toHaveFocus()
  },
})

export const ReportsTheTypedTitle = meta.story({
  play: async ({ args, canvasElement }) => {
    const dialog = within(await findDialog(canvasElement))
    const title = dialog.getByRole('textbox', { name: 'Project title' })

    await userEvent.type(title, 'Ship it')

    await expect(title).toHaveValue('Ship it')
    await expect(args.onTitleChange).toHaveBeenLastCalledWith('Ship it')
  },
})

export const ClickAtTheEndOfTheRowFocusesTheTitle = meta.story({
  play: async ({ canvasElement }) => {
    const dialog = await findDialog(canvasElement)
    await settledBoxOf(dialog)
    const title = projectTitle(dialog)
    await waitFor(() => expect(title).toHaveFocus())
    await userEvent.tab()
    await expect(title).not.toHaveFocus()

    const row = boxOf(slotIn(canvasElement, 'record-dialog-headline'))
    const box = boxOf(title)
    const target = canvasElement.ownerDocument.elementFromPoint(
      row.right - 4,
      box.top + box.height / 2,
    )
    await userEvent.click(target as Element)
    await expect(title).toHaveFocus()
  },
})

export const DescriptionGrowsWithItsLines = meta.story({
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
    await expect(description.getBoundingClientRect().height).toBeGreaterThan(
      oneLine,
    )
  },
})

export const DescriptionReachesTheSubmittedForm = meta.story({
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
})

export const ReportsTheCreateMoreChoice = meta.story({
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
})

export const CreateMoreKeepsTheDialogOpen = meta.story({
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
})

export const SavesAValueCommittedInTheSameEvent = meta.story({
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
    await expect(args.onOpenChange).toHaveBeenCalledWith(false)
  },
})

export const InlineShellSitsUnderTheHeadline = meta.story({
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
    const dialog = await findDialog(canvasElement)
    await settledBoxOf(dialog)
    await expect(
      boxOf(within(dialog).getByText('Todo')).top,
    ).toBeGreaterThanOrEqual(boxOf(projectTitle(dialog)).bottom)
  },
})

export const BarShellPutsTheBarOverTheBody = meta.story({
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
    await settledBoxOf(dialog)
    await expect(
      boxOf(within(dialog).getByText('Todo')).bottom,
    ).toBeLessThanOrEqual(
      boxOf(within(dialog).getByRole('textbox', { name: 'Project brief' })).top,
    )
  },
})

export const TitleReplacesTheTitleOfTheSchema = meta.story({
  render: () => <RenameDocumentDialog breadcrumb />,
  play: async ({ canvasElement }) => {
    const dialog = await page(canvasElement).findByRole('dialog')
    await expect(within(dialog).getByText('Documents')).toBeInTheDocument()
    await expect(dialog).toHaveAccessibleName('Service agreement.pdf')
  },
})

export const IsDescribedByItsDescription = meta.story({
  render: () => <RenameDocumentDialog />,
  play: async ({ canvasElement }) => {
    await expect(
      await page(canvasElement).findByRole('dialog', {
        name: 'Rename document',
      }),
    ).toHaveAccessibleDescription('Choose the new name of the document.')
  },
})

export const EmptyPropertiesSayWhatIsMissing = meta.story({
  render: () => <InlinePropertiesDialog />,
  play: async ({ canvasElement }) => {
    const dialog = within(await findDialog(canvasElement))
    await expect(
      dialog.getByRole('combobox', { name: /^Status/ }),
    ).toHaveTextContent('No status')
    await expect(dialog.getByText('No lead')).toBeVisible()
  },
})

export const EmptyPropertiesTakeTheTextOfTheirSchema = meta.story({
  render: ({ onCreate, onVisibleChange }) => (
    <ProjectRowsDialog
      onCreate={onCreate}
      onVisibleChange={onVisibleChange}
      schema={emptyValueSchema}
    />
  ),
  play: async ({ canvasElement }) => {
    const dialog = await findProjectDialog(canvasElement)

    await expect(within(dialog).getAllByText(/^Sem /).length).toBeGreaterThan(0)
    await expect(within(dialog).queryByText(/^No /)).toBeNull()
  },
})

export const SchemaDefaultsAreTheVisibleProperties = meta.story({
  render: ({ onCreate, onVisibleChange }) => (
    <ProjectRowsDialog onCreate={onCreate} onVisibleChange={onVisibleChange} />
  ),
  play: async ({ canvasElement }) => {
    await openMoreProperties(await findProjectDialog(canvasElement))

    await expect(await checkedProperties()).toEqual(
      [propertyLabels.status, propertyLabels.priority, 'Lead'].sort(),
    )
  },
})

export const MenuAddsAProperty = meta.story({
  render: ({ onCreate, onVisibleChange }) => (
    <ProjectRowsDialog onCreate={onCreate} onVisibleChange={onVisibleChange} />
  ),
  play: async ({ args, canvasElement }) => {
    const dialog = await findProjectDialog(canvasElement)
    await openMoreProperties(dialog)
    await userEvent.click(
      await screen.findByRole('menuitemcheckbox', { name: 'Repositório' }),
    )

    await waitFor(() =>
      expect(args.onVisibleChange).toHaveBeenCalledWith([
        'status',
        'priority',
        'leadId',
        'repository',
      ]),
    )
    await expect(within(dialog).getByText('Repositório')).toBeVisible()
  },
})

export const MenuRemovesAProperty = meta.story({
  render: ({ onCreate, onVisibleChange }) => (
    <ProjectRowsDialog onCreate={onCreate} onVisibleChange={onVisibleChange} />
  ),
  play: async ({ args, canvasElement }) => {
    await openMoreProperties(await findProjectDialog(canvasElement))
    await userEvent.click(
      await screen.findByRole('menuitemcheckbox', {
        name: propertyLabels.priority,
      }),
    )

    await waitFor(() =>
      expect(args.onVisibleChange).toHaveBeenCalledWith(['status', 'leadId']),
    )
    await expect(args.onVisibleChange).toHaveBeenCalledWith([
      'status',
      'leadId',
    ])
  },
})

export const StoredChoiceSkipsUnknownIds = meta.story({
  render: ({ onCreate, onVisibleChange }) => (
    <ProjectRowsDialog
      onCreate={onCreate}
      onVisibleChange={onVisibleChange}
      defaultVisible={['targetAt', 'unknown', 'status']}
    />
  ),
  play: async ({ canvasElement }) => {
    await openMoreProperties(await findProjectDialog(canvasElement))

    await expect(await checkedProperties()).toEqual(
      [propertyLabels.dueDate, propertyLabels.status].sort(),
    )
  },
})

export const StoredChoiceAppliesAfterOpening = meta.story({
  render: () => <LateStoredChoiceDialog />,
  play: async ({ canvasElement }) => {
    await openMoreProperties(await findProjectDialog(canvasElement))
    const stored = [propertyLabels.dueDate, propertyLabels.status].sort()
    await waitFor(async () => expect(await checkedProperties()).toEqual(stored))
    await expect(await checkedProperties()).toEqual(stored)
  },
})

export const CreateReceivesTheTrimmedTitleAndThePickedValues = meta.story({
  render: ({ onCreate, onVisibleChange }) => (
    <ProjectRowsDialog onCreate={onCreate} onVisibleChange={onVisibleChange} />
  ),
  play: async ({ args, canvasElement }) => {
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
      expect(args.onCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          description: '',
          leadId: null,
          status: 'done',
          title: 'Kickoff',
        }),
      ),
    )
    await waitFor(() => expect(dialog).not.toBeInTheDocument())
    await expect(dialog).not.toBeInTheDocument()
  },
})

export const RequiredTitleShowsTheSchemaMessage = meta.story({
  render: ({ onCreate, onVisibleChange }) => (
    <ProjectRowsDialog onCreate={onCreate} onVisibleChange={onVisibleChange} />
  ),
  play: async ({ args, canvasElement }) => {
    const dialog = await findProjectDialog(canvasElement)
    await createProject(dialog)

    await expect(await within(dialog).findByRole('alert')).toHaveTextContent(
      'Give the project a title.',
    )
    await expect(args.onCreate).not.toHaveBeenCalled()
    await userEvent.type(projectTitle(dialog), 'A')
    await waitFor(() => expect(within(dialog).queryByRole('alert')).toBeNull())
    await expect(within(dialog).queryByRole('alert')).toBeNull()
  },
})

export const CreateReceivesTheDefaultValues = meta.story({
  render: ({ onCreate, onVisibleChange }) => (
    <ProjectRowsDialog
      onCreate={onCreate}
      onVisibleChange={onVisibleChange}
      defaultValues={{ description: 'Scope and owners.', title: 'Kickoff' }}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const dialog = await findProjectDialog(canvasElement)
    await expect(
      within(dialog).getByRole('textbox', { name: 'Description' }),
    ).toHaveValue('Scope and owners.')
    await createProject(dialog)

    await waitFor(() =>
      expect(args.onCreate).toHaveBeenCalledWith(
        expect.objectContaining({
          description: 'Scope and owners.',
          title: 'Kickoff',
        }),
      ),
    )
    await expect(args.onCreate).toHaveBeenCalledWith(
      expect.objectContaining({
        description: 'Scope and owners.',
        title: 'Kickoff',
      }),
    )
  },
})

export const SchemaCreateMoreClearsTheTitleAndStaysOpen = meta.story({
  render: ({ onCreate, onVisibleChange }) => (
    <ProjectRowsDialog onCreate={onCreate} onVisibleChange={onVisibleChange} />
  ),
  play: async ({ args, canvasElement }) => {
    const dialog = await findProjectDialog(canvasElement)
    await userEvent.click(
      within(dialog).getByRole('switch', { name: 'Create more' }),
    )
    await userEvent.type(projectTitle(dialog), 'First project')
    await createProject(dialog)

    await waitFor(() =>
      expect(args.onCreate).toHaveBeenCalledWith(
        expect.objectContaining({ title: 'First project' }),
      ),
    )
    await waitFor(() => expect(projectTitle(dialog)).toHaveValue(''))
    await expect(dialog).toBeInTheDocument()
  },
})

export const RejectedCreateKeepsTheValuesAndShowsItsMessage = meta.story({
  render: ({ onCreate }) => <ProjectRowsDialog onCreate={onCreate} />,
  play: async ({ args, canvasElement }) => {
    mocked(args.onCreate).mockRejectedValue(new Error('Sem conexão.'))
    const dialog = await findProjectDialog(canvasElement)
    await userEvent.type(projectTitle(dialog), 'Kickoff')
    await createProject(dialog)
    await expect(await within(dialog).findByRole('alert')).toHaveTextContent(
      'Sem conexão.',
    )
    await expect(projectTitle(dialog)).toHaveValue('Kickoff')
  },
})

export const InlineValuesSitUnderTheBody = meta.story({
  render: () => <ReadableDialog />,
  play: async ({ canvasElement }) => {
    const dialog = await findProjectDialog(canvasElement)
    await settledBoxOf(dialog)
    const brief = within(dialog).getByRole('textbox', { name: 'Project brief' })
    const status = within(dialog).getByRole('combobox', {
      name: new RegExp(`^${propertyLabels.status}`),
    })
    await expect(boxOf(status).top).toBeGreaterThanOrEqual(boxOf(brief).bottom)
    await expect(boxOf(status).bottom).toBeLessThanOrEqual(
      boxOf(saveButton(canvasElement)).top,
    )
  },
})

export const TextsReplaceTheSchemaTextsForAnEdit = meta.story({
  render: ({ onCreate, onVisibleChange }) => (
    <ProjectRowsDialog
      onCreate={onCreate}
      onVisibleChange={onVisibleChange}
      defaultValues={{ status: 'done', title: 'Kickoff' }}
      texts={{ submit: 'Save', title: 'Edit project' }}
    />
  ),
  play: async ({ args, canvasElement }) => {
    const dialog = await within(canvasElement.ownerDocument.body).findByRole(
      'dialog',
      { name: /Edit project/ },
    )
    await expect(projectTitle(dialog)).toHaveValue('Kickoff')
    await userEvent.click(within(dialog).getByRole('button', { name: /^Save/ }))

    await waitFor(() =>
      expect(args.onCreate).toHaveBeenCalledWith(
        expect.objectContaining({ status: 'done', title: 'Kickoff' }),
      ),
    )
    await expect(args.onCreate).toHaveBeenCalledWith(
      expect.objectContaining({ status: 'done', title: 'Kickoff' }),
    )
  },
})

export const FilledTextCanBeChanged = meta.story({
  render: ({ onCreate, onVisibleChange }) => (
    <ProjectRowsDialog
      onCreate={onCreate}
      onVisibleChange={onVisibleChange}
      defaultValues={{ repository: 'lemind/web', title: 'Kickoff' }}
      defaultVisible={['repository']}
    />
  ),
  play: async ({ args, canvasElement }) => {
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
      expect(args.onCreate).toHaveBeenCalledWith(
        expect.objectContaining({ repository: 'lemind/api' }),
      ),
    )
    await expect(args.onCreate).toHaveBeenCalledWith(
      expect.objectContaining({ repository: 'lemind/api' }),
    )
  },
})

export const CalendarFollowsTheLocale = meta.story({
  render: ({ onCreate, onVisibleChange }) => (
    <ProjectRowsDialog
      onCreate={onCreate}
      onVisibleChange={onVisibleChange}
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
    await expect(month).toBeVisible()
  },
})

export const KeepEditingReturnsToTheTypedValues = meta.story({
  render: ({ onCreate }) => (
    <ProjectRowsDialog onCreate={onCreate} schema={discardRecordDialogSchema} />
  ),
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
    await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull())
    await expect(projectTitle(dialog)).toHaveValue('Kickoff')
  },
})

export const DiscardClosesWithoutCreating = meta.story({
  render: ({ onCreate }) => (
    <ProjectRowsDialog onCreate={onCreate} schema={discardRecordDialogSchema} />
  ),
  play: async ({ args, canvasElement }) => {
    const dialog = await findProjectDialog(canvasElement)
    await userEvent.type(projectTitle(dialog), 'Kickoff')
    await cancelProject(dialog)
    const confirm = await screen.findByRole('alertdialog', {
      name: 'Discard the project?',
    })
    await userEvent.click(
      within(confirm).getByRole('button', { name: 'Discard' }),
    )
    await waitFor(() => expect(dialog).not.toBeInTheDocument())
    await expect(args.onCreate).not.toHaveBeenCalled()
  },
})

export const ClosesWithoutAskingWhenUntouched = meta.story({
  render: ({ onCreate, onVisibleChange }) => (
    <ProjectRowsDialog
      onCreate={onCreate}
      onVisibleChange={onVisibleChange}
      schema={discardRecordDialogSchema}
    />
  ),
  play: async ({ canvasElement }) => {
    await cancelProject(await findProjectDialog(canvasElement))

    await waitFor(() =>
      expect(
        screen.queryByRole('dialog', { name: 'New project' }),
      ).not.toBeInTheDocument(),
    )
    await expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
  },
})
