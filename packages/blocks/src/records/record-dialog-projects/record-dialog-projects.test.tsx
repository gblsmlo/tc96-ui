import { afterEach, expect, mock, test } from 'bun:test'

await import('../../../test/dom')

const { cleanup, fireEvent, render, screen } =
  await import('@testing-library/react')

const { RecordDialogProjects2 } = await import('./record-dialog-projects-2')

afterEach(cleanup)

const dialog = {
  onOpenChange: () => undefined,
  open: true,
  timeZone: 'UTC',
  today: '2026-12-26',
}

const people = [{ label: 'Ana Souza', value: 'ana' }]

test('the date of the plan is not a new date', () => {
  const onCreate = mock()
  render(
    <RecordDialogProjects2
      {...dialog}
      currentOn="2027-01-25"
      defaultValues={{
        approverId: 'ana',
        targetOn: '2027-01-25',
        reason: 'The store asked for more',
      }}
      onCreate={onCreate}
      options={{ approverId: people }}
    />,
  )
  fireEvent.click(screen.getByRole('button', { name: /Ask for approval/ }))
  expect(
    screen.getByText('Choose a date other than the one of the plan.'),
  ).toBeTruthy()
  expect(onCreate).not.toHaveBeenCalled()
})

test('a new date says how much it moves and how often it moved', () => {
  render(
    <RecordDialogProjects2
      {...dialog}
      currentOn="2027-01-25"
      defaultValues={{ targetOn: '2027-02-08' }}
      moves={2}
      onCreate={mock()}
    />,
  )
  expect(screen.getByText('14 days later')).toBeTruthy()
  expect(screen.getByText('The date already moved 2 times')).toBeTruthy()
})
