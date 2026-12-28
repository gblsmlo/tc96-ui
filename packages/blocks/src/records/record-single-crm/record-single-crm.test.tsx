import { afterEach, expect, mock, test } from 'bun:test'

await import('../../../test/dom')

const { cleanup, fireEvent, render, screen } =
  await import('@testing-library/react')

const { RecordSingleCrm2 } = await import('./record-single-crm-2')
const { RecordSingleCrm4 } = await import('./record-single-crm-4')

afterEach(cleanup)

const nextStep = 'No next step: create one'
const task = { id: 'call', title: 'Call Marta', tone: 'warning' } as const

test('an open opportunity with nothing that waits asks for its next step', () => {
  const onNextStepAdd = mock()
  const { rerender } = render(
    <RecordSingleCrm4 onNextStepAdd={onNextStepAdd} title="Annual plan" />,
  )
  fireEvent.click(screen.getByRole('button', { name: nextStep }))
  expect(onNextStepAdd).toHaveBeenCalledTimes(1)

  rerender(
    <RecordSingleCrm4
      attention={[task]}
      onNextStepAdd={onNextStepAdd}
      title="Annual plan"
    />,
  )
  expect(screen.getByText('Call Marta')).toBeTruthy()
  expect(screen.queryByText(nextStep)).toBeNull()

  rerender(
    <RecordSingleCrm4
      onNextStepAdd={onNextStepAdd}
      outcome="won"
      title="Annual plan"
    />,
  )
  expect(screen.queryByText(nextStep)).toBeNull()
})

test('only a lost opportunity shows its loss reason', () => {
  const { rerender } = render(<RecordSingleCrm4 title="Annual plan" />)
  expect(screen.queryByText('Loss reason')).toBeNull()

  rerender(<RecordSingleCrm4 outcome="lost" title="Annual plan" />)
  expect(screen.getByText('Loss reason')).toBeTruthy()
})

test('the summary comes before the activity in the body, and first in the sidebar', () => {
  const { container } = render(
    <RecordSingleCrm4 summary={<p>Progress</p>} title="Annual plan" />,
  )
  const [inBody, inSidebar] = screen.getAllByText('Progress')
  const body = container.querySelector('[data-slot="page-frame-content"]')
  const sidebar = container.querySelector('[data-slot="page-frame-sidebar"]')
  const activity = screen.getByRole('button', { name: /Activity/ })

  expect(body?.contains(inBody ?? null)).toBe(true)
  expect(
    (inBody?.compareDocumentPosition(activity) ?? 0) &
      Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy()
  expect(sidebar?.contains(inSidebar ?? null)).toBe(true)
})

test('the company relates its people before its opportunities', () => {
  render(
    <RecordSingleCrm2
      groups={{
        opportunities: [{ id: 'plan', title: 'Annual plan' }],
        people: [{ id: 'ana', title: 'Ana' }],
      }}
      title="Example Foods"
    />,
  )
  const [people, opportunities] = ['Ana', 'Annual plan'].map((name) =>
    screen.getByText(name),
  )

  expect(
    (people?.compareDocumentPosition(opportunities ?? document.body) ?? 0) &
      Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy()
})
