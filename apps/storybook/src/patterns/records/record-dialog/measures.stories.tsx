import { RecordDialog } from '@tc96/patterns'
import { expect, screen, userEvent, waitFor, within } from 'storybook/test'
import preview from '../../../../.storybook/preview'
import { metaComponent } from '../../../test-utils/meta-component'
import { recordDialogParameters } from './record-dialog-fixtures.tsx'
import {
  ComposedDocumentDialog,
  DocumentDialog,
  type DocumentDialogArgs,
  recordDialogArgs,
} from './record-dialog-harness.tsx'

const meta = preview.type<{ args: DocumentDialogArgs }>().meta({
  args: recordDialogArgs,
  component: metaComponent<DocumentDialogArgs>(RecordDialog),
  parameters: recordDialogParameters,
  render: (args) => <DocumentDialog {...args} />,
  tags: ['!autodocs', '!dev', '!manifest'],
  title: 'Patterns/RecordDialog/Measures',
})

const box = (element: Element) => element.getBoundingClientRect()

const settledDialog = async () => {
  const dialog = await screen.findByRole('dialog')
  await Promise.all(
    dialog
      .getAnimations({ subtree: true })
      .map((animation) => animation.finished),
  )
  return dialog
}

const slot = (dialog: HTMLElement, name: string) => {
  const element = dialog.querySelector(`[data-slot="${name}"]`)
  if (!element) throw new Error(`No ${name} in the dialog`)
  return element
}

const submitOf = (dialog: HTMLElement) => slot(dialog, 'record-dialog-submit')

export const SmallIs448PixelsWide = meta.story({
  args: { size: 'small' },
  play: async () => {
    await expect(box(await settledDialog()).width).toBe(448)
  },
})

export const DefaultIs672PixelsWide = meta.story({
  play: async () => {
    await expect(box(await settledDialog()).width).toBe(672)
  },
})

export const LargeIs896PixelsWide = meta.story({
  args: { size: 'large' },
  play: async () => {
    await expect(box(await settledDialog()).width).toBe(896)
  },
})

export const ValuesSitAtTheFootOfTheBody = meta.story({
  play: async () => {
    const dialog = await settledDialog()
    const type = box(within(dialog).getByRole('combobox', { name: /^Type/ }))
    const panel = box(slot(dialog, 'dialog-panel'))
    await expect(panel.bottom - type.bottom).toBeLessThan(40)
    await expect(
      type.top - box(slot(dialog, 'record-dialog-headline')).bottom,
    ).toBeGreaterThan(40)
  },
})

export const ReadableBodyIsAColumnUnderTheHeading = meta.story({
  render: () => <ComposedDocumentDialog bodyWidth="readable" size="large" />,
  play: async () => {
    const dialog = await settledDialog()
    const panel = box(slot(dialog, 'dialog-panel'))
    const form = box(slot(dialog, 'record-dialog-form'))
    await expect(form.width).toBe(672)
    await expect(box(slot(dialog, 'dialog-heading')).left).toBe(form.left)
    await expect(form.left - panel.left).toBeCloseTo(
      panel.right - form.right,
      0,
    )
  },
})

export const CreateMoreSitsOverTheButtonsOnAPhone = meta.story({
  globals: { viewport: { isRotated: false, value: 'mobile2' } },
  play: async () => {
    const dialog = await settledDialog()
    await expect(
      box(within(dialog).getByRole('switch')).bottom,
    ).toBeLessThanOrEqual(box(submitOf(dialog)).top)
  },
})

export const ShortcutHintHasTheSameSpaceOnThreeSides = meta.story({
  play: async () => {
    const dialog = await settledDialog()
    const button = box(submitOf(dialog))
    const hint = box(slot(dialog, 'record-dialog-submit-hint'))
    await expect(button.right - hint.right).toBeCloseTo(
      hint.top - button.top,
      0,
    )
  },
})

export const ErrorSitsOverTheButtons = meta.story({
  render: () => <ComposedDocumentDialog errorMessage="Could not save." />,
  play: async () => {
    const dialog = await settledDialog()
    await expect(
      box(within(dialog).getByRole('alert')).bottom,
    ).toBeLessThanOrEqual(box(submitOf(dialog)).top)
  },
})

export const DescriptionGrowsWithItsLines = meta.story({
  render: () => <ComposedDocumentDialog />,
  play: async () => {
    const dialog = await settledDialog()
    const description = within(dialog).getByRole('textbox', {
      name: 'Description',
    })
    const oneLine = box(description).height
    await expect(oneLine).toBeLessThan(40)
    await userEvent.type(description, 'Terms.{Enter}Renewal.')
    await waitFor(() =>
      expect(box(description).height).toBeGreaterThan(oneLine),
    )
  },
})
