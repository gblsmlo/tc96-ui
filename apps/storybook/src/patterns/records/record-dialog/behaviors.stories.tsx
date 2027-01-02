import { RecordDialog } from '@tc96/patterns'
import { expect, fn, mocked, screen, waitFor, within } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { metaComponent } from '../../../test-utils/meta-component'
import {
  guardedDocumentSchema,
  recordDialogParameters,
  steppedDocumentSchema,
} from './record-dialog-fixtures.tsx'
import {
  DocumentDialog,
  type DocumentDialogArgs,
  recordDialogArgs,
} from './record-dialog-harness.tsx'

const meta = preview.type<{ args: DocumentDialogArgs }>().meta({
  args: {
    ...recordDialogArgs,
    onCreate: fn(),
    onOpenChange: fn(),
    onVisibleChange: fn(),
  },
  component: metaComponent<DocumentDialogArgs>(RecordDialog),
  parameters: recordDialogParameters,
  render: (args) => <DocumentDialog {...args} />,
  tags: ['!autodocs'],
  title: 'Patterns/RecordDialog/Behaviors',
})

const openedDialog = async () => {
  const dialog = await screen.findByRole('dialog', { name: 'New document' })
  await waitFor(() => expect(dialog).toBeVisible())
  return within(dialog)
}

const isClosed = () =>
  waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())

type DialogQueries = Awaited<ReturnType<typeof openedDialog>>

const titleOf = (dialog: DialogQueries) =>
  dialog.getByRole('textbox', { name: 'Title' })

const submitOf = (dialog: DialogQueries) =>
  dialog.getByRole('button', { name: 'Create document' })

const heldSave = (args: DocumentDialogArgs) => {
  let resolve: () => void = () => undefined
  let reject: (reason: Error) => void = () => undefined
  mocked(args.onCreate).mockReturnValue(
    new Promise<void>((accept, refuse) => {
      resolve = accept
      reject = refuse
    }),
  )
  return {
    reject: (reason: Error) => reject(reason),
    resolve: () => resolve(),
  }
}

export const SubmitSendsTheValuesAndCloses = meta.story({
  play: async ({ args, userEvent }) => {
    const dialog = await openedDialog()
    await userEvent.type(titleOf(dialog), '  Lease agreement  ')
    await userEvent.click(dialog.getByRole('combobox', { name: /^Type/ }))
    await userEvent.click(
      await screen.findByRole('option', { name: 'Contract' }),
    )
    await userEvent.click(submitOf(dialog))
    await isClosed()
    await expect(args.onCreate).toHaveBeenCalledOnce()
    await expect(args.onCreate).toHaveBeenCalledWith(
      expect.objectContaining({
        ownerId: null,
        title: 'Lease agreement',
        type: 'contract',
      }),
    )
  },
})

export const ModEnterSubmitsTheTextStillBeingTyped = meta.story({
  args: { defaultValues: { reference: 'LA-20', title: 'Lease agreement' } },
  play: async ({ args, userEvent }) => {
    const dialog = await openedDialog()
    await userEvent.type(
      dialog.getByRole('textbox', { name: 'Reference' }),
      '41',
    )
    await userEvent.keyboard('{Control>}{Enter}{/Control}')
    await isClosed()
    await expect(args.onCreate).toHaveBeenCalledWith(
      expect.objectContaining({ reference: 'LA-2041' }),
    )
  },
})

export const PendingSaveLocksTheDialog = meta.story({
  play: async ({ args, userEvent }) => {
    const save = heldSave(args)
    const dialog = await openedDialog()
    await userEvent.type(titleOf(dialog), 'Lease agreement')
    await userEvent.click(submitOf(dialog))
    await expect(
      await dialog.findByRole('button', { name: 'Creating' }),
    ).toBeDisabled()
    await expect(dialog.getByRole('button', { name: 'Cancel' })).toBeDisabled()
    await userEvent.keyboard('{Escape}')
    await expect(args.onOpenChange).not.toHaveBeenCalled()
    save.resolve()
    await isClosed()
  },
})

export const FailedSaveKeepsTheValuesAndSaysWhy = meta.story({
  play: async ({ args, userEvent }) => {
    const save = heldSave(args)
    const dialog = await openedDialog()
    await userEvent.type(titleOf(dialog), 'Lease agreement')
    await userEvent.click(submitOf(dialog))
    save.reject(new Error('The connection dropped.'))
    await expect(await dialog.findByRole('alert')).toHaveTextContent(
      'The connection dropped.',
    )
    await expect(titleOf(dialog)).toHaveValue('Lease agreement')
    await waitFor(() => expect(submitOf(dialog)).toHaveFocus())
  },
})

export const EmptyRequiredTitleIsRefused = meta.story({
  play: async ({ args, userEvent }) => {
    const dialog = await openedDialog()
    await userEvent.click(submitOf(dialog))
    await expect(await dialog.findByRole('alert')).toHaveTextContent(
      'Give the document a title.',
    )
    await expect(args.onCreate).not.toHaveBeenCalled()
    await userEvent.type(titleOf(dialog), 'L')
    await waitFor(() => expect(dialog.queryByRole('alert')).toBeNull())
  },
})

export const EscapeClosesAndReturnsTheFocus = meta.story({
  args: { defaultOpen: false },
  play: async ({ canvas, userEvent }) => {
    const opener = canvas.getByRole('button', { name: 'New document' })
    await userEvent.click(opener)
    const dialog = await openedDialog()
    await waitFor(() => expect(titleOf(dialog)).toHaveFocus())
    await userEvent.keyboard('{Escape}')
    await isClosed()
    await waitFor(() => expect(opener).toHaveFocus())
  },
})

export const CreateMoreClearsTheFieldsAndStaysOpen = meta.story({
  play: async ({ args, userEvent }) => {
    const dialog = await openedDialog()
    const description = dialog.getByRole('textbox', { name: 'Description' })
    await userEvent.click(dialog.getByRole('switch', { name: 'Create more' }))
    await userEvent.type(titleOf(dialog), 'Lease agreement')
    await userEvent.type(description, 'Two years.')
    await userEvent.click(submitOf(dialog))
    await waitFor(() => expect(titleOf(dialog)).toHaveValue(''))
    await expect(description).toHaveValue('')
    await waitFor(() => expect(titleOf(dialog)).toHaveFocus())
    await expect(args.onCreate).toHaveBeenCalledOnce()
    await expect(args.onOpenChange).not.toHaveBeenCalled()
  },
})

export const MenuAddsAndRemovesProperties = meta.story({
  args: { layout: 'row' },
  play: async ({ args, userEvent }) => {
    const dialog = await openedDialog()
    await expect(dialog.queryByText('Signed on')).toBeNull()
    await userEvent.click(
      dialog.getByRole('button', { name: 'More properties' }),
    )
    const added = await screen.findByRole('menuitemcheckbox', {
      name: 'Signed on',
    })
    await waitFor(() => expect(added).toBeVisible())
    await userEvent.click(added)
    await expect(dialog.getByText('Signed on')).toBeInTheDocument()
    await userEvent.click(
      screen.getByRole('menuitemcheckbox', { name: 'Owner' }),
    )
    await expect(dialog.queryByText('Owner')).toBeNull()
    await expect(args.onVisibleChange).toHaveBeenLastCalledWith([
      'type',
      'reference',
      'signedAt',
    ])
  },
})

export const KeepEditingReturnsToTheTypedValues = meta.story({
  args: { schema: guardedDocumentSchema },
  play: async ({ args, userEvent }) => {
    const dialog = await openedDialog()
    await userEvent.type(titleOf(dialog), 'Lease agreement')
    await userEvent.click(dialog.getByRole('button', { name: 'Cancel' }))
    const question = await screen.findByRole('alertdialog', {
      name: 'Discard the document?',
    })
    await waitFor(() => expect(question).toBeVisible())
    await userEvent.click(
      within(question).getByRole('button', { name: 'Keep editing' }),
    )
    await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull())
    await expect(titleOf(dialog)).toHaveValue('Lease agreement')
    await expect(args.onOpenChange).not.toHaveBeenCalled()
  },
})

export const DiscardClosesWithoutCreating = meta.story({
  args: { schema: guardedDocumentSchema },
  play: async ({ args, userEvent }) => {
    const dialog = await openedDialog()
    await userEvent.type(titleOf(dialog), 'Lease agreement')
    await userEvent.click(dialog.getByRole('button', { name: 'Cancel' }))
    const question = await screen.findByRole('alertdialog')
    await waitFor(() => expect(question).toBeVisible())
    await userEvent.click(
      within(question).getByRole('button', { name: 'Discard' }),
    )
    await isClosed()
    await expect(args.onCreate).not.toHaveBeenCalled()
  },
})

export const RequiredValueHoldsTheStep = meta.story({
  args: { schema: steppedDocumentSchema },
  play: async ({ userEvent }) => {
    const dialog = await openedDialog()
    await userEvent.click(dialog.getByRole('button', { name: 'Next' }))
    await expect(await dialog.findByRole('alert')).toHaveTextContent(
      'Fill in the reference.',
    )
    await expect(dialog.getByText('1 of 2')).toBeVisible()
    await userEvent.click(dialog.getByRole('button', { name: 'Sem reference' }))
    await userEvent.type(
      await screen.findByRole('textbox', { name: 'Reference' }),
      'LA-2041{Enter}',
    )
    await waitFor(() => expect(dialog.queryByRole('alert')).toBeNull())
    await userEvent.click(dialog.getByRole('button', { name: 'Next' }))
    await expect(await dialog.findByText('2 of 2')).toBeVisible()
    await userEvent.click(dialog.getByRole('button', { name: 'Previous' }))
    await expect(
      dialog.getByRole('textbox', { name: 'Reference' }),
    ).toHaveValue('LA-2041')
  },
})
