import { afterEach, expect, mock, test } from 'bun:test'

await import('../../test/dom')

const { act, cleanup, fireEvent, render, screen } =
  await import('@testing-library/react')
const { RecordDialog } = await import('./record-dialog')
const { RecordDialogHeadline } = await import('./record-dialog-headline')

type Props = Partial<Parameters<typeof RecordDialog>[0]>

afterEach(cleanup)

const dialog = (props: Props = {}) => (
  <RecordDialog
    cancelLabel="Cancel"
    onOpenChange={() => undefined}
    onSubmit={() => true}
    open
    submitLabel="Create"
    submittingLabel="Creating"
    title="New document"
    titleAncestor="Documents"
    {...props}
  >
    <RecordDialogHeadline
      descriptionLabel="Description"
      onTitleChange={() => undefined}
      title="Lease"
      titleLabel="Title"
    />
  </RecordDialog>
)

const show = async (props?: Props) => {
  let view!: ReturnType<typeof render>
  await act(async () => {
    view = render(dialog(props))
  })
  return {
    ...view,
    update: (next?: Props) =>
      act(async () => {
        view.rerender(dialog(next))
      }),
  }
}

const submitForm = () =>
  act(async () => {
    const form = screen.getByRole('textbox', { name: 'Title' }).closest('form')
    fireEvent.submit(form as HTMLFormElement)
  })

const modEnter = (key: 'ctrlKey' | 'metaKey') =>
  act(async () => {
    fireEvent.keyDown(screen.getByRole('textbox', { name: 'Title' }), {
      [key]: true,
      key: 'Enter',
    })
  })

test('the dialog is named by its title only, and described', async () => {
  await show({ description: 'Fill in the document.' })

  const popup = screen.getByRole('dialog', { name: 'New document' })
  const description = document.getElementById(
    popup.getAttribute('aria-describedby') ?? '',
  )
  expect(description?.textContent).toBe('Fill in the document.')
  expect(popup.textContent).toContain('Documents')
})

test('the close button takes its name, and cancel needs one', async () => {
  await show({ cancelLabel: undefined })
  expect(screen.getByRole('button', { name: 'Close' })).toBeTruthy()
  expect(screen.queryByRole('button', { name: 'Cancel' })).toBeNull()
  cleanup()

  await show({ closeLabel: 'Leave' })
  expect(screen.getByRole('button', { name: 'Leave' })).toBeTruthy()
  expect(screen.queryByRole('button', { name: 'Close' })).toBeNull()
})

test('the shortcut is announced only while it works', async () => {
  const shortcut = () =>
    screen
      .getByRole('button', { name: 'Create' })
      .getAttribute('aria-keyshortcuts')
  const onSubmit = mock(() => false)
  await show({ onSubmit })
  expect(shortcut()).toBe('Meta+Enter Control+Enter')
  cleanup()

  await show({ onSubmit, submitOnModEnter: false })
  expect(shortcut()).toBeNull()
  await modEnter('metaKey')
  cleanup()

  await show({ onSubmit, submitDisabled: true })
  await modEnter('ctrlKey')
  expect(onSubmit).toHaveBeenCalledTimes(0)
})

test('both modifiers submit', async () => {
  const onSubmit = mock(() => false)
  await show({ onSubmit })
  await modEnter('metaKey')
  await modEnter('ctrlKey')

  expect(onSubmit).toHaveBeenCalledTimes(2)
})

test.each([
  ['false', () => false],
  [
    'a throw',
    () => {
      throw new Error('boom')
    },
  ],
  ['a rejection', () => Promise.reject(new Error('boom'))],
])('%s keeps the dialog open and ready', async (_name, onSubmit) => {
  const onOpenChange = mock()
  await show({ onOpenChange, onSubmit })
  await submitForm()

  expect(onOpenChange).toHaveBeenCalledTimes(0)
  expect(
    screen
      .getByRole<HTMLButtonElement>('button', { name: 'Create' })
      .hasAttribute('disabled'),
  ).toBe(false)
})

test('a second submit waits for the first', async () => {
  const save = Promise.withResolvers<boolean>()
  const onOpenChange = mock()
  const onSubmit = mock(() => save.promise)
  await show({ onOpenChange, onSubmit })
  await submitForm()
  await submitForm()
  expect(onSubmit).toHaveBeenCalledTimes(1)

  await act(async () => save.resolve(true))
  expect(onOpenChange.mock.calls).toEqual([[false]])
})

test('a save that settles late does not close the dialog opened again', async () => {
  const save = Promise.withResolvers<boolean>()
  const props = { onOpenChange: mock(), onSubmit: () => save.promise }
  const { update } = await show(props)
  await submitForm()
  await update({ ...props, open: false })
  await update(props)
  expect(
    screen.getByRole('button', { name: 'Create' }).hasAttribute('disabled'),
  ).toBe(false)

  await act(async () => save.resolve(true))
  expect(props.onOpenChange).toHaveBeenCalledTimes(0)
})

test('a save that settles after the unmount reports nothing', async () => {
  const save = Promise.withResolvers<boolean>()
  const onOpenChange = mock()
  const { unmount } = await show({ onOpenChange, onSubmit: () => save.promise })
  await submitForm()
  unmount()
  await act(async () => save.resolve(true))

  expect(onOpenChange).toHaveBeenCalledTimes(0)
})

test('the fields reach the form under fixed names', async () => {
  const sent: Record<string, unknown>[] = []
  await show({
    onSubmit: (event) => {
      sent.push(Object.fromEntries(new window.FormData(event.currentTarget)))
      return false
    },
  })
  await submitForm()

  expect(sent).toEqual([{ description: '', title: 'Lease' }])
})

test('the error is an alert', async () => {
  await show({ errorMessage: 'Could not save.' })

  expect(screen.getByRole('alert').textContent).toBe('Could not save.')
})
