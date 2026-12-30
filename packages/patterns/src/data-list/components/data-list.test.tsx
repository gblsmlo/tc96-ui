import { describe, expect, test } from 'bun:test'
import { JSDOM } from 'jsdom'
import { renderToString } from 'react-dom/server'
import type { CollectionRecords } from '../../collection/types/collection'
import { DataListRow, DataListRowBody, DataListRowTitle } from './data-list-row'
import { DataList, type DataListProps } from './data-list'

interface Film {
  genre: string
  title: string
}

const films: Film[] = [
  { genre: 'drama', title: 'Stalker' },
  { genre: 'drama', title: 'Mirror' },
]

const collectionOf = (
  records: Film[],
  genres = ['drama', 'horror'],
): CollectionRecords<Film> => ({
  getKey: (film) => film.title,
  getLabel: (film) => film.title,
  groupings: [
    {
      getGroupId: (film) => film.genre,
      id: 'genre',
      label: 'Genre',
      options: genres.map((id) => ({ id, label: id })),
    },
  ],
  records,
})

const draw = (
  props?: Partial<DataListProps<Film>>,
  collection = collectionOf(films),
) => {
  const list: HTMLElement | null = new JSDOM(
    renderToString(
      <DataList<Film>
        collection={collection}
        emptyGroupLabel="No film here"
        emptyMessage="No film"
        grouping={null}
        loadingLabel="Loading film"
        renderRecord={(film) => (
          <DataListRow>
            <DataListRowBody>
              <DataListRowTitle>{film.title}</DataListRowTitle>
            </DataListRowBody>
          </DataListRow>
        )}
        {...props}
      />,
    ),
  ).window.document.querySelector('[data-slot="data-list"]')
  if (!list) throw new Error('The list was not drawn.')
  return list
}

const skeletonsIn = (list: HTMLElement) =>
  list.querySelectorAll('[aria-label="Loading film"]')

const buttonNames = (list: HTMLElement) =>
  [...list.querySelectorAll('button')].map((button) =>
    button.getAttribute('aria-label'),
  )

describe('DataList', () => {
  test('the title of a row is one level below the title of its group', () => {
    expect(draw().querySelectorAll('h2')).toHaveLength(2)
    expect(draw({ grouping: 'genre' }).querySelectorAll('h3')).toHaveLength(2)
  })

  test('without records it shows the message and no group', () => {
    const list = draw({}, collectionOf([]))

    expect(list.textContent).toContain('No film')
    expect(list.querySelectorAll('article')).toHaveLength(0)
    expect(list.querySelector('[data-slot="data-list-group"]')).toBeNull()
  })

  test('grouped with no option and no record it shows the message', () => {
    const list = draw({ grouping: 'genre' }, collectionOf([], []))

    expect(list.textContent).toContain('No film')
  })

  test('an empty group says so, and starts collapsed when asked to', () => {
    const open = draw({ grouping: 'genre' })
    const collapsed = draw({ collapseEmptyGroups: true, grouping: 'genre' })

    expect(open.textContent).toContain('No film here')
    expect(buttonNames(open)).toEqual(['Collapse drama', 'Collapse horror'])
    expect(buttonNames(collapsed)).toEqual(['Collapse drama', 'Expand horror'])
  })
})

describe('DataList while loading', () => {
  test('is busy and draws one named skeleton per expected record', () => {
    const list = draw({ loading: true, loadingCount: 3 })

    expect(list.getAttribute('aria-busy')).toBe('true')
    expect(skeletonsIn(list)).toHaveLength(3)
    expect(list.querySelectorAll('h2')).toHaveLength(0)
  })

  test('grouped with no option it draws the skeletons alone', () => {
    const list = draw(
      { grouping: 'genre', loading: true, loadingCount: 3 },
      collectionOf([], []),
    )

    expect(skeletonsIn(list)).toHaveLength(3)
  })

  test('keeps the empty groups open and disables their add button', () => {
    const list = draw(
      {
        collapseEmptyGroups: true,
        getGroupActions: () => ({ onRecordAdd: () => undefined }),
        grouping: 'genre',
        loading: true,
        loadingCount: 3,
      },
      collectionOf([]),
    )
    const add = [...list.querySelectorAll('button[aria-label^="Add item to"]')]

    expect(skeletonsIn(list)).toHaveLength(6)
    expect(list.textContent).not.toContain('No film here')
    expect(buttonNames(list).some((name) => name?.startsWith('Expand'))).toBe(
      false,
    )
    expect(add.map((button) => button.hasAttribute('disabled'))).toEqual([
      true,
      true,
    ])
  })

  test('the skeleton follows the anatomy of the row', () => {
    const [skeleton] = skeletonsIn(
      draw({
        loading: true,
        loadingAnatomy: { lines: 2, media: 'icon', pills: 1 },
      }),
    )

    expect(skeleton?.getAttribute('data-lines')).toBe('2')
    expect(skeleton?.getAttribute('data-media')).toBe('icon')
    expect(skeleton?.getAttribute('data-pills')).toBe('1')
  })
})
