import { afterEach, expect, mock, test } from 'bun:test'
import type { ReactElement } from 'react'

await import('../../test/dom')

const { cleanup, fireEvent, render, screen, within } =
  await import('@testing-library/react')
const { TagsProperty } = await import('./tags-property')

afterEach(cleanup)

const draw = (element: ReactElement) => within(render(element).container)

const ignore = () => undefined
const tags = {
  ariaLabel: 'Tags',
  options: [
    { label: 'Documents', value: 'documents' },
    { label: 'Follow-up', value: 'return' },
  ],
  placeholder: 'Add a tag',
  value: ['documents', 'return'],
}

test('names the row and marks its slot, variant and display', () => {
  const row = draw(
    <TagsProperty {...tags} display="count" readOnly variant="plain" />,
  ).getByRole('group', { name: 'Tags' })

  expect({ ...row.dataset }).toEqual({
    display: 'count',
    slot: 'tags-property',
    variant: 'plain',
  })
})

test('read only keeps the tags and drops the controls', () => {
  const view = draw(<TagsProperty {...tags} onValueChange={ignore} readOnly />)

  expect(view.getByRole('group').textContent).toBe('DocumentsFollow-up')
  expect(view.queryByRole('button')).toBeNull()
})

test('the add button writes its label only while there is no tag', () => {
  const addButton = (value: string[]) => {
    const button = draw(
      <TagsProperty
        {...tags}
        labels={{ add: 'Add tag' }}
        onValueChange={ignore}
        value={value}
      />,
    ).getByRole('button', { name: 'Add tag' })
    const drawn = [button.textContent, button.dataset.empty]
    cleanup()
    return drawn
  }

  expect(addButton([])).toEqual(['Add tag', 'true'])
  expect(addButton(['documents'])).toEqual(['', undefined])
})

test('read only without a tag shows the placeholder', () => {
  expect(
    draw(<TagsProperty {...tags} value={[]} />).getByText('Add a tag'),
  ).toBeDefined()
})

test('the count writes the number with the label of the consumer', () => {
  const count = (total: number) => `${total} labels`
  const view = draw(
    <TagsProperty
      {...tags}
      display="count"
      labels={{ count }}
      onValueChange={ignore}
    />,
  )
  expect(view.getByRole('button', { name: 'Tags: 2 labels' })).toBeDefined()
  cleanup()

  const readOnly = draw(
    <TagsProperty {...tags} display="count" labels={{ count }} />,
  )
  expect(readOnly.getByText('2 labels')).toBeDefined()
  expect(readOnly.queryByRole('button')).toBeNull()
})

test('disabled blocks adding and removing', () => {
  const view = draw(
    <TagsProperty
      {...tags}
      disabled
      labels={{ add: 'Add tag', remove: 'Remove' }}
      onValueChange={ignore}
    />,
  )

  expect(
    view.getByRole('button', { name: 'Add tag' }).hasAttribute('disabled'),
  ).toBe(true)
  expect(
    view
      .getByRole('button', { name: 'Remove Documents' })
      .getAttribute('aria-disabled'),
  ).toBe('true')
})

const audience = {
  ariaLabel: 'Visibility',
  display: 'summary',
  options: [
    {
      exclusive: true,
      icon: () => <svg data-testid="private" />,
      label: 'Private',
      value: 'private',
    },
    { label: 'Owner', value: 'owner' },
    { label: 'Team', value: 'team' },
  ],
  placeholder: 'No visibility',
} as const

const EyeIcon = () => <svg data-testid="eye" />

test.each([
  [['owner', 'team'], 'Owner, Team', 'eye'],
  [['owner'], 'Owner', 'eye'],
  [['private'], 'Private', 'private'],
  [[], 'No visibility', 'eye'],
])('the summary of %j writes %s with one icon', (value, text, icon) => {
  const view = draw(
    <TagsProperty
      {...audience}
      icon={EyeIcon}
      onValueChange={ignore}
      value={value}
    />,
  )

  expect(
    view.getByRole('button', { name: `Visibility: ${text}` }).textContent,
  ).toBe(text)
  expect(view.getByTestId(icon)).toBeDefined()
})

test.each([
  [
    'an exclusive choice replaces the others',
    ['owner', 'team'],
    'Private',
    [['private']],
  ],
  ['the last choice stays with allowEmpty off', ['owner'], 'Owner', []],
])('%s', async (_, value, pick, changes) => {
  const onValueChange = mock((_next: readonly string[]) => undefined)
  render(
    <TagsProperty
      {...audience}
      allowEmpty={false}
      onValueChange={onValueChange}
      value={value}
    />,
  )

  fireEvent.click(screen.getByRole('button', { name: /^Visibility/ }))
  fireEvent.click(await screen.findByRole('option', { name: pick }))

  expect(onValueChange.mock.calls.map(([next]) => next)).toEqual(changes)
})
