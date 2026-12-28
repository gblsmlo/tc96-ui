import { afterEach, expect, mock, test } from 'bun:test'
import type {
  RecordDialogLegal2Count,
  RecordDialogLegal2CountRequest,
  RecordDialogLegal2Props,
} from './record-dialog-legal-2'

await import('../../../test/dom')

const { cleanup, fireEvent, render, screen, waitFor } =
  await import('@testing-library/react')
const { useState } = await import('react')
const { RecordDialogLegal2 } = await import('./record-dialog-legal-2')

afterEach(cleanup)

const counted = (
  request: RecordDialogLegal2CountRequest,
): RecordDialogLegal2Count => ({
  dates: {
    countedDays: request.doubled ? 30 : 15,
    fatalDate: request.doubled ? '2026-07-14' : '2026-06-22',
    internalDate: request.doubled ? '2026-07-10' : '2026-06-18',
    internalOffsetDays: 2,
    publishedOn: '2026-06-01',
    regime: 'business',
    skipped: [
      { date: '2026-06-06', reason: 'Weekend' },
      { date: '2026-06-07', reason: 'Weekend' },
    ],
  },
  request,
  status: 'counted',
})

const base: RecordDialogLegal2Props = {
  currentUserId: 'ana',
  kinds: [
    { days: 15, id: 'answer', label: 'Answer', regime: 'business' },
    { days: 5, id: 'motion', label: 'Motion', regime: 'business' },
  ],
  lawsuits: [
    { id: 'a', number: '1000890-67.2024.8.26.0100', title: 'Ação Aurora' },
    { id: 'b', title: 'Borealis claim' },
  ],
  onCountRequest: () => undefined,
  onCreate: () => undefined,
  onOpenChange: () => undefined,
  open: true,
  owners: [{ fallback: 'AS', label: 'Ana Souza', value: 'ana' }],
  publications: [
    {
      availableOn: '2026-05-29',
      id: 'p',
      lawsuitId: 'a',
      title: 'Decision',
    },
  ],
  today: '2026-06-01',
}

function Dialog({
  answer = counted,
  ...props
}: Partial<RecordDialogLegal2Props> & {
  answer?: (
    request: RecordDialogLegal2CountRequest,
  ) => RecordDialogLegal2Count | undefined
}) {
  const [count, setCount] = useState<RecordDialogLegal2Count>()
  return (
    <RecordDialogLegal2
      {...base}
      {...props}
      count={count}
      onCountRequest={(request) => setCount(answer(request))}
    />
  )
}

const button = (name: RegExp | string) =>
  screen.getByRole<HTMLButtonElement>('button', { name })
const submit = () => button(/Create deadline/)
const type = (name: string, value: string) =>
  fireEvent.change(screen.getByRole('textbox', { name }), {
    target: { value },
  })

test('a publication brings its lawsuit and the date the count starts on', async () => {
  const onCreate = mock()
  render(<Dialog onCreate={onCreate} />)
  expect(button(/Continue/).disabled).toBe(true)
  fireEvent.click(screen.getByRole('radio', { name: /Decision/ }))
  fireEvent.click(button(/Continue/))
  await waitFor(() => submit())
  fireEvent.click(submit())

  await waitFor(() =>
    expect(onCreate).toHaveBeenCalledWith({
      count: {
        availableOn: '2026-05-29',
        custom: null,
        doubled: false,
        kindId: 'answer',
        lawsuitId: 'a',
      },
      doublingReason: null,
      lawsuitId: 'a',
      mode: 'counted',
      name: 'Answer',
      ownerId: 'ana',
      publicationId: 'p',
    }),
  )
})

test.each(['acao', '100089067', '1000890-67'])(
  'the search "%s" finds the lawsuit and takes its first result',
  (query) => {
    render(<Dialog />)
    fireEvent.change(screen.getByRole('searchbox'), {
      target: { value: query },
    })
    expect(screen.queryByRole('radio', { name: /Borealis/ })).toBeNull()
    expect(button(/Continue/).disabled).toBe(false)
  },
)

test('a doubled deadline is created only with its reason', async () => {
  const onCreate = mock()
  render(<Dialog lawsuitId="a" onCreate={onCreate} />)
  expect(submit().disabled).toBe(false)
  fireEvent.click(screen.getByRole('switch', { name: 'Doubled' }))
  expect(submit().disabled).toBe(true)
  type('Doubling reason', 'Public treasury')
  fireEvent.click(submit())

  await waitFor(() => expect(onCreate).toHaveBeenCalledTimes(1))
  expect(onCreate.mock.calls[0]?.[0]).toMatchObject({
    count: { doubled: true },
    doublingReason: 'Public treasury',
  })
})

test('an answer to an earlier request never creates a deadline', () => {
  render(
    <Dialog
      answer={(request) =>
        counted(request.doubled ? { ...request, doubled: false } : request)
      }
      lawsuitId="a"
    />,
  )
  fireEvent.click(screen.getByRole('switch', { name: 'Doubled' }))
  type('Doubling reason', 'Public treasury')
  expect(submit().disabled).toBe(true)
})

test('a refused count shows its message and leaves the dates by hand', () => {
  render(
    <Dialog
      answer={(request) => ({
        message: 'No rule for this court.',
        request,
        status: 'refused',
      })}
      lawsuitId="a"
    />,
  )
  expect(screen.getByText('No rule for this court.')).toBeTruthy()
  expect(submit().disabled).toBe(true)
  fireEvent.click(button('Enter the dates by hand'))
  expect(screen.getAllByText('Required')).toHaveLength(2)
})

test('a fatal date behind today says how late it is', () => {
  render(<Dialog lawsuitId="a" today="2026-07-02" />)
  expect(screen.getByText('Already past: 10 days overdue')).toBeTruthy()
})

test('a rejected creation keeps the dialog open with its message', async () => {
  const onOpenChange = mock()
  render(
    <Dialog
      lawsuitId="a"
      onCreate={() => Promise.reject(new Error('The lawsuit is closed.'))}
      onOpenChange={onOpenChange}
    />,
  )
  fireEvent.click(submit())
  await waitFor(() =>
    expect(screen.getByText('The lawsuit is closed.')).toBeTruthy(),
  )
  expect(onOpenChange).not.toHaveBeenCalled()
})
