import { afterEach, expect, mock, test } from 'bun:test'
import { readFileSync } from 'node:fs'
import { propertyLabels, statusLabels } from '@tc96/primitives/lib/vocabulary'

await import('../../../test/dom')

const { cleanup, fireEvent, render, screen, within } =
  await import('@testing-library/react')

const { Modules1, modules1Definition } = await import('./modules-1')

afterEach(cleanup)

const api = {
  domain: 'api.example.com',
  endsOn: '2026-04-26',
  favorite: true,
  id: 'api',
  kind: 'Feature',
  name: 'API console',
  openable: true,
  owner: { id: 'ana', label: 'Ana Souza' },
  startsOn: '2026-04-12',
  status: 'in-progress',
  tasksDone: 29,
  tasksTotal: 32,
} as const

const docs = {
  ...api,
  favorite: false,
  id: 'docs',
  name: 'Docs portal',
  openable: false,
  tasksDone: 0,
  tasksTotal: 0,
}

const rowOf = async (name: string) => {
  const row = (await screen.findByText(name)).closest('tr')
  if (!row) throw new Error(`No row for ${name}`)
  return within(row)
}

test('the definition stays free of React', () => {
  for (const file of ['modules-1-definition', 'modules-options', 'types'])
    expect(
      readFileSync(new URL(`./modules-1/${file}.ts`, import.meta.url), 'utf8'),
    ).not.toMatch(/from ['"](react|@phosphor-icons\/react)['"]/)
  expect(modules1Definition.columns.map(({ id }) => id)).toEqual([
    'module',
    'progress',
    'window',
    'status',
  ])
})

test('the definition repeats the vocabulary labels it cannot import', () => {
  const { columns, options } = modules1Definition.labels
  const { backlog, done } = statusLabels

  expect<string>(columns.status).toBe(propertyLabels.status)
  expect(options.status).toMatchObject({
    backlog,
    done,
    'in-progress': statusLabels['in-progress'],
  })
})

test('a row shows the progress, the window in days and the favorite', async () => {
  render(<Modules1 records={[api, docs]} />)
  const row = await rowOf('API console')
  const plain = await rowOf('Docs portal')

  expect(row.getByText('91% ready')).toBeTruthy()
  expect(row.getByText('29/32 tasks')).toBeTruthy()
  expect(row.getByText('Apr 12 – 26')).toBeTruthy()
  expect(row.getByText('14-day window')).toBeTruthy()
  expect(row.getByText('Favorite')).toBeTruthy()
  expect(plain.getByText('0% ready')).toBeTruthy()
  expect(plain.queryByText('Favorite')).toBeNull()
})

test.each([
  [
    'API console',
    ['Open module', 'Remove from favorites', 'Duplicate', 'Archive'],
  ],
  ['Docs portal', ['Add to favorites', 'Duplicate', 'Archive']],
])('the menu of %s offers what applies to it', async (name, actions) => {
  render(<Modules1 records={[api, docs]} />)
  const row = await rowOf(name)
  fireEvent.click(row.getByRole('button', { name: `Actions for ${name}` }))
  const items = await screen.findAllByRole('menuitem')
  expect(items.map((item) => item.textContent)).toEqual(actions)
})

test('the search reports the text once confirmed, and is there only with a text', () => {
  const onAction = mock()
  const { rerender } = render(<Modules1 records={[api]} />)
  expect(screen.queryByRole('searchbox')).toBeNull()

  rerender(<Modules1 onAction={onAction} records={[api]} search="" />)
  const search = screen.getByRole<HTMLInputElement>('searchbox', {
    name: 'Search modules',
  })
  fireEvent.change(search, { target: { value: 'api' } })
  expect(onAction).not.toHaveBeenCalled()
  if (!search.form) throw new Error('The search field needs its form.')
  fireEvent.submit(search.form)
  expect(onAction).toHaveBeenCalledWith({
    event: 'search',
    payload: 'api',
    type: 'event',
  })
})
