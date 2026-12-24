import { afterEach, expect, mock, test } from 'bun:test'
import type { ReactElement } from 'react'

await import('../../test/dom')

const { act, cleanup, fireEvent, render, screen, within } =
  await import('@testing-library/react')
const { RecordPreview } = await import('./record-preview')

afterEach(cleanup)

const draw = (ui: ReactElement) => act(async () => render(ui))

const statusLabels = {
  errorDescription: 'Close the details and try again.',
  errorTitle: 'The task could not be loaded',
  notFoundTitle: 'Task not found',
  retry: 'Try again',
}

const base = {
  closeLabel: 'Close preview',
  onOpenChange: mock(),
  open: true,
  title: 'Task 42',
}

const full = {
  ...base,
  children: <p>Body</p>,
  expand: { label: 'Open as page', onClick: mock() },
  footer: <p>Footer</p>,
  more: {
    actions: [{ id: 'duplicate', label: 'Duplicate' }],
    label: 'More actions',
    onAction: mock(),
  },
  statusLabels,
}

const buttons = () =>
  within(screen.getByRole('dialog'))
    .getAllByRole('button')
    .map((button) => button.getAttribute('aria-label') ?? button.textContent)

test('the title names the dialog and the description describes it', async () => {
  await draw(<RecordPreview {...base} description="Sprint 12" />)
  const dialog = screen.getByRole('dialog', { name: 'Task 42' })

  expect(
    document.getElementById(dialog.getAttribute('aria-describedby') ?? '')
      ?.textContent,
  ).toBe('Sprint 12')
})

test('more, open and close come in this order', async () => {
  await draw(<RecordPreview {...full} />)

  expect(buttons()).toEqual(['More actions', 'Open as page', 'Close preview'])
})

test.each([
  ['nothing passed', base],
  ['a menu with no action', { ...base, more: { ...full.more, actions: [] } }],
])('with %s only close is left', async (_, props) => {
  await draw(<RecordPreview {...props} />)

  expect(buttons()).toEqual(['Close preview'])
})

test('a disabled action is not called', async () => {
  const onAction = mock()
  await draw(
    <RecordPreview
      {...base}
      more={{
        actions: [{ disabled: true, id: 'archive', label: 'Archive' }],
        label: 'More actions',
        onAction,
      }}
    />,
  )
  fireEvent.click(screen.getByRole('button', { name: 'More actions' }))
  const archive = await screen.findByRole('menuitem', { name: 'Archive' })
  fireEvent.click(archive)

  expect(archive.getAttribute('aria-disabled')).toBe('true')
  expect(onAction).not.toHaveBeenCalled()
})

test.each([
  ['error', 'The task could not be loaded'],
  ['not-found', 'Task not found'],
] as const)(
  'with status %s only the state and close are left',
  async (status, title) => {
    await draw(<RecordPreview {...full} status={status} />)

    expect(screen.getByText(title)).toBeTruthy()
    expect(buttons()).toEqual(['Close preview'])
    expect(screen.queryByText('Body')).toBeNull()
    expect(screen.queryByText('Footer')).toBeNull()
  },
)

test('an error offers a retry only with onRetry', async () => {
  await draw(<RecordPreview {...full} onRetry={mock()} status="error" />)

  expect(buttons()).toEqual(['Close preview', 'Try again'])
})
