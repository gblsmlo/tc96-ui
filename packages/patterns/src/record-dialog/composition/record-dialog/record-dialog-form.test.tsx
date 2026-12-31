import { afterEach, expect, mock, test } from 'bun:test'

await import('../../test/dom')

const { act, cleanup, fireEvent, render, screen } =
  await import('@testing-library/react')
const { defineRecordDialog, extendRecordDialog } = await import('../../core')
const { RecordDialogForm } = await import('./record-dialog-form')

type Props = Partial<Parameters<typeof RecordDialogForm>[0]>

afterEach(cleanup)

const texts = {
  cancel: 'Cancel',
  moreProperties: 'More properties',
  submit: 'Create',
  title: 'New document',
}

const schema = defineRecordDialog({
  defaults: ['reference'],
  headline: { title: { label: 'Title' } },
  key: 'document',
  properties: [
    { id: 'reference', kind: 'text', label: 'Reference' },
    { id: 'folder', kind: 'text', label: 'Folder' },
  ],
  texts,
})

const form = (props: Props = {}) => (
  <RecordDialogForm
    onCreate={() => undefined}
    onOpenChange={() => undefined}
    open
    schema={schema}
    {...props}
  />
)

const show = async (props?: Props) => {
  let view!: ReturnType<typeof render>
  await act(async () => {
    view = render(form(props))
  })
  return (next?: Props) =>
    act(async () => {
      view.rerender(form(next))
    })
}

const press = (name: string) =>
  act(async () => {
    fireEvent.click(screen.getByRole('button', { name }))
  })

const submit = () =>
  act(async () => {
    fireEvent.submit(
      document.querySelector('[data-slot="record-dialog-form"]') as Element,
    )
  })

const labels = () =>
  [...document.querySelectorAll('[data-slot="record-group-row"]')].map((row) =>
    ['Reference', 'Folder'].find((label) => row.textContent?.includes(label)),
  )

test('the first properties come from the schema, or from the stored choice', async () => {
  const update = await show({ layout: 'row' })
  expect(labels()).toEqual(['Reference'])

  await update({
    defaultVisible: ['folder', 'gone', 'reference'],
    layout: 'row',
  })
  expect(labels()).toEqual(['Folder', 'Reference'])
})

test('an empty property says what is missing, in the text of the schema', async () => {
  await show()
  expect(screen.getByRole('dialog').textContent).toContain('No reference')
  cleanup()

  await show({
    schema: extendRecordDialog(schema, {
      change: { texts: { emptyValue: 'Without {property}' } },
    }),
  })
  expect(screen.getByRole('dialog').textContent).toContain('Without reference')
})

test('an edit replaces the texts and starts with the values', async () => {
  const onCreate = mock()
  await show({
    defaultValues: { reference: 'LA-2041', title: 'Lease' },
    onCreate,
    texts: { submit: 'Save', title: 'Edit document' },
  })
  expect(screen.getByRole('dialog', { name: 'Edit document' })).toBeTruthy()
  expect(screen.getByRole('button', { name: 'Save' })).toBeTruthy()

  await submit()
  expect(onCreate.mock.calls).toEqual([
    [{ description: '', folder: null, reference: 'LA-2041', title: 'Lease' }],
  ])
})

test('the body receives the current values', async () => {
  await show({
    children: (values) => <output>{JSON.stringify(values)}</output>,
    defaultValues: { reference: 'LA-2041', title: 'Lease' },
  })

  expect(JSON.parse(screen.getByRole('status').textContent ?? '')).toEqual({
    description: '',
    folder: null,
    reference: 'LA-2041',
    title: 'Lease',
  })
})

test('it opens again with its first values', async () => {
  const update = await show()
  const title = () =>
    screen.getByRole<HTMLInputElement>('textbox', { name: 'Title' })
  await act(async () => {
    fireEvent.change(title(), { target: { value: 'Lease' } })
  })
  expect(title().value).toBe('Lease')

  await update({ open: false })
  await update()
  expect(title().value).toBe('')
})

const guarded = extendRecordDialog(schema, {
  change: {
    texts: {
      discardCancel: 'Keep editing',
      discardConfirm: 'Discard',
      discardTitle: 'Discard the document?',
    },
  },
})

test('it asks before closing only what changed', async () => {
  const onOpenChange = mock()
  await show({ onOpenChange, schema: guarded })
  await press('Cancel')
  expect(onOpenChange.mock.calls).toEqual([[false]])
  cleanup()

  await show({ dirty: true, onOpenChange, schema: guarded })
  await press('Cancel')
  expect(
    screen.getByRole('alertdialog', { name: 'Discard the document?' }),
  ).toBeTruthy()
  expect(onOpenChange).toHaveBeenCalledTimes(1)
})

test('a money title is typed freely and sent in cents', async () => {
  const onCreate = mock()
  await show({
    locale: 'en-US',
    onCreate,
    schema: defineRecordDialog({
      defaults: [],
      headline: {
        title: {
          currency: 'USD',
          id: 'amountCents',
          kind: 'money',
          label: 'Amount',
          required: true,
        },
      },
      key: 'payment',
      properties: [],
      texts: { ...texts, titleRequired: 'Type an amount.' },
    }),
  })
  const amount = screen.getByRole<HTMLInputElement>('textbox', {
    name: 'Amount',
  })
  await submit()
  expect(screen.getByRole('alert').textContent).toBe('Type an amount.')

  await act(async () => {
    fireEvent.change(amount, { target: { value: '1250.5' } })
  })
  expect(amount.value).toBe('1250.5')
  await act(async () => {
    fireEvent.blur(amount)
  })
  expect(amount.value).toBe('$1,250.50')

  await submit()
  expect(onCreate.mock.calls).toEqual([[{ amountCents: 125050 }]])
})

const stepped = defineRecordDialog({
  defaults: [],
  groups: [
    { id: 'identity', label: 'Identity', properties: ['reference'] },
    { id: 'review', label: 'Review', properties: [] },
  ],
  key: 'stepped',
  properties: [{ id: 'reference', kind: 'text', label: 'Reference' }],
  texts: {
    next: 'Next',
    previous: 'Previous',
    stepCount: '{current} of {total}',
    submit: 'Create',
    title: 'New document',
  },
})

test('the body and the submit wait for the last step', async () => {
  const onCreate = mock()
  await show({ children: <p>Summary</p>, onCreate, schema: stepped })
  const text = () => screen.getByRole('dialog').textContent
  expect(text()).toContain('1 of 2')
  expect(text()).not.toContain('Summary')
  expect(screen.queryByRole('button', { name: 'Previous' })).toBeNull()

  await submit()
  expect(onCreate).toHaveBeenCalledTimes(0)
  expect(text()).toContain('2 of 2')
  expect(text()).toContain('Summary')

  await submit()
  expect(onCreate).toHaveBeenCalledTimes(1)
})

test('a rule across properties holds the step and names its row', async () => {
  const onCreate = mock()
  await show({
    onCreate,
    schema: stepped,
    validate: ({ reference }) =>
      reference ? null : { reference: 'Pick a reference.' },
  })
  expect(screen.queryByRole('alert')).toBeNull()

  await submit()
  expect(screen.getByRole('alert').textContent).toBe('Pick a reference.')
  expect(screen.getByRole('dialog').textContent).toContain('1 of 2')
})

test('the start of the footer comes before the create-more switch', async () => {
  await show({
    footerStart: <button type="button">Back</button>,
    schema: {
      ...schema,
      createMore: true,
      texts: { ...texts, createMore: 'Create more' },
    },
  })
  const back = screen.getByRole('button', { name: 'Back' })

  expect(
    back.compareDocumentPosition(
      screen.getByRole('switch', { name: 'Create more' }),
    ) & Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy()
})

test('new starting values fill the fields and keep the current step', async () => {
  const rerender = await show({
    children: ({ reference }) => <p>{String(reference)}</p>,
    schema: stepped,
  })
  await submit()
  const text = () => screen.getByRole('dialog').textContent
  expect(text()).toContain('2 of 2')

  await rerender({
    children: ({ reference }) => <p>{String(reference)}</p>,
    defaultValues: { reference: 'LA-2041' },
    schema: stepped,
  })
  expect(text()).toContain('2 of 2')
  expect(text()).toContain('LA-2041')
})

const headlined = { ...stepped, headline: { title: { label: 'Title' } } }

test('each change by the user gives the values, on a step before the last', async () => {
  const onValuesChange = mock()
  const rerender = await show({ onValuesChange, schema: headlined })
  await act(async () => {
    fireEvent.change(screen.getByRole('textbox', { name: 'Title' }), {
      target: { value: 'Lease' },
    })
  })
  expect(screen.getByRole('dialog').textContent).toContain('1 of 2')
  expect(onValuesChange).toHaveBeenLastCalledWith({
    description: '',
    reference: null,
    title: 'Lease',
  })

  await rerender({
    defaultValues: { title: 'Lease 2' },
    onValuesChange,
    schema: headlined,
  })
  expect(onValuesChange).toHaveBeenCalledTimes(1)
})

const sectioned = defineRecordDialog({
  defaults: ['reference', 'folder'],
  headline: { title: { label: 'Title' } },
  key: 'sectioned',
  properties: [
    { id: 'reference', kind: 'text', label: 'Reference' },
    { id: 'folder', kind: 'text', label: 'Folder' },
  ],
  sections: [
    { id: 'main', label: 'Main', properties: ['reference', 'number'] },
    { id: 'place', label: 'Place', properties: ['warning', 'folder'] },
  ],
  slots: [{ id: 'number', label: 'Number' }, { id: 'warning' }],
  texts,
})

test('sections show together, with their slots in place', async () => {
  await show({
    schema: sectioned,
    slots: { number: <input aria-label="Number" /> },
  })

  expect(
    screen
      .getAllByRole('heading', { level: 2 })
      .map(({ textContent }) => textContent),
  ).toEqual(['New document', 'Main', 'Place'])
  expect(screen.queryByRole('textbox', { name: 'Number' })).not.toBeNull()
  expect(document.querySelector('[data-slot="record-dialog-slot"]')).toBeNull()
})

const typeTitle = (value: string) =>
  act(async () => {
    fireEvent.change(screen.getByRole('textbox', { name: 'Title' }), {
      target: { value },
    })
  })

const titleText = () =>
  (screen.getByRole('textbox', { name: 'Title' }) as HTMLInputElement).value

test('values from the app fill their fields and keep what was typed', async () => {
  const onValuesChange = mock()
  const onCreate = mock()
  const props = { onCreate, onValuesChange, schema: sectioned }
  const rerender = await show(props)
  await typeTitle('Lease ')
  expect(onValuesChange.mock.calls.at(-1)?.[0].title).toBe('Lease ')

  await rerender({ ...props, values: { title: 'Lease ' } })
  expect(titleText()).toBe('Lease ')

  await rerender({
    ...props,
    values: { reference: 'LA-2041', title: 'Lease ' },
  })
  expect(screen.queryByDisplayValue('LA-2041')).not.toBeNull()
  expect(onValuesChange).toHaveBeenCalledTimes(1)

  await submit()
  expect(onCreate.mock.calls[0]?.[0]).toMatchObject({
    reference: 'LA-2041',
    title: 'Lease',
  })
})

test('the form is read-only while it saves', async () => {
  let fail!: (error: Error) => void
  await show({
    defaultValues: { reference: 'LA-2041', title: 'Lease' },
    onCreate: () =>
      new Promise<void>((_, reject) => {
        fail = reject
      }),
  })
  const editable = () =>
    screen
      .queryAllByRole<HTMLInputElement>('textbox')
      .filter(({ disabled, readOnly }) => !disabled && !readOnly).length
  const before = editable()
  await submit()
  expect(before).toBeGreaterThan(0)
  expect(editable()).toBe(0)

  await act(async () => fail(new Error('Refused')))
  expect(editable()).toBe(before)
})

test('the notice comes before the headline and the ancestors before the title', async () => {
  await show({
    notice: <p>Nothing to import</p>,
    titleAncestor: ['Documents', 'Leases'],
  })
  const text = screen.getByRole('dialog').textContent ?? ''

  expect(text).toContain('DocumentsLeasesNew document')
  expect(
    screen
      .getByText('Nothing to import')
      .compareDocumentPosition(screen.getByRole('textbox', { name: 'Title' })) &
      Node.DOCUMENT_POSITION_FOLLOWING,
  ).toBeTruthy()
})

test('Mod+Enter submits while the focus is on the submit button', async () => {
  const onCreate = mock()
  await show({ defaultValues: { title: 'Lease' }, onCreate })
  await act(async () => {
    fireEvent.keyDown(screen.getByRole('button', { name: /^Create/ }), {
      key: 'Enter',
      metaKey: true,
    })
  })

  expect(onCreate).toHaveBeenCalledTimes(1)
})

test('an option created in the list is picked', async () => {
  const onCreate = mock()
  const onCreateOption = mock((search: string) => search.toLowerCase())
  await show({
    displayLabels: { select: { create: 'New company' } },
    onCreate,
    onCreateOption: { company: onCreateOption },
    schema: defineRecordDialog({
      defaults: ['company'],
      key: 'contact',
      properties: [
        { id: 'company', kind: 'select', label: 'Company', searchable: true },
      ],
      texts,
    }),
  })
  fireEvent.click(screen.getByRole('combobox', { name: 'Company' }))
  fireEvent.change(await screen.findByRole('combobox', { name: 'Search' }), {
    target: { value: 'Globex' },
  })
  await press('New company')
  await submit()

  expect(onCreateOption.mock.calls).toEqual([['Globex']])
  expect(onCreate.mock.calls).toEqual([[{ company: 'globex' }]])
})

test('an error the schema does not word shows a sentence, not its code', async () => {
  const required = defineRecordDialog({
    ...schema,
    headline: undefined,
    properties: [
      { id: 'reference', kind: 'text', label: 'Reference', required: true },
    ],
  })
  await show({ layout: 'row', schema: required })
  await submit()
  expect(screen.getByRole('alert').textContent).toBe('Fill in this field.')
})
