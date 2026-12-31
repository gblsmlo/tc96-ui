import { describe, expect, test } from 'bun:test'
import { JSDOM } from 'jsdom'
import { renderToString } from 'react-dom/server'
import { GalleryView, type GalleryViewProps } from './gallery-view'

interface Film {
  id: string
  title: string
}

const films: Film[] = [
  { id: 'f2', title: 'Stalker' },
  { id: 'f1', title: 'Alien' },
]

const drawGallery = (
  records: Film[],
  props?: Partial<GalleryViewProps<Film>>,
): HTMLElement => {
  const { document } = new JSDOM(
    renderToString(
      <GalleryView<Film>
        collection={{
          getKey: (film) => film.id,
          getLabel: (film) => film.title,
          groupings: [],
          records,
        }}
        renderRecord={(film) => <h2>{film.title}</h2>}
        {...props}
      />,
    ),
  ).window
  const gallery: HTMLElement | null = document.querySelector(
    '[data-slot="gallery-view"]',
  )
  if (!gallery) throw new Error('The gallery was not drawn.')
  return gallery
}

const titlesOf = (area: Element | null | undefined) =>
  [...(area?.querySelectorAll('h2') ?? [])].map((title) => title.textContent)

const statusNames = (gallery: HTMLElement) =>
  [...gallery.querySelectorAll('output')].map((status) =>
    status.getAttribute('aria-label'),
  )

describe('GalleryView', () => {
  test('draws the records in the order of the collection', () => {
    const gallery = drawGallery(films)

    expect(
      [...gallery.querySelectorAll('h2')].map((title) => title.textContent),
    ).toEqual(['Stalker', 'Alien'])
    expect(gallery.hasAttribute('aria-busy')).toBe(false)
  })

  test('pinned records leave the grid for an area above it, and the others keep their order', () => {
    const gallery = drawGallery([...films, { id: 'f3', title: 'Ran' }], {
      columns: 4,
      getRecordPinned: ({ id }) => id === 'f1',
    })
    const area = gallery.previousElementSibling

    expect(area?.getAttribute('data-slot')).toBe('gallery-pinned-area')
    expect(titlesOf(area)).toEqual(['Alien'])
    expect(titlesOf(gallery)).toEqual(['Stalker', 'Ran'])
    expect(area?.classList.contains('lg:grid-cols-4')).toBe(true)
  })

  test('a pinned record can have a renderer of its own, in the columns of the grid', () => {
    const gallery = drawGallery(films, {
      columns: 4,
      getRecordPinned: ({ id }) => id === 'f1',
      renderPinnedRecord: ({ title }) => <p>{title}</p>,
    })
    const area = gallery.previousElementSibling

    expect(area?.querySelector('p')?.textContent).toBe('Alien')
    expect(area?.classList.contains('lg:grid-cols-4')).toBe(true)
    expect(titlesOf(area)).toEqual([])
    expect(titlesOf(gallery)).toEqual(['Stalker'])
  })

  test('while loading it is busy and draws four named skeletons, no record', () => {
    const gallery = drawGallery(films, {
      loading: true,
      loadingLabel: 'Loading film',
    })

    expect(gallery.getAttribute('aria-busy')).toBe('true')
    expect(statusNames(gallery)).toEqual(Array(4).fill('Loading film'))
    expect(gallery.querySelectorAll('h2')).toHaveLength(0)
  })

  test('pageSize wins over loadingCount for the number of skeletons', () => {
    const gallery = drawGallery([], {
      loading: true,
      loadingCount: 2,
      pageSize: 6,
    })

    expect(statusNames(gallery)).toHaveLength(6)
  })

  test('four columns reserve a full page of twelve in three rows', () => {
    const rowsAtLarge = (columns: 3 | 4) =>
      [...drawGallery(films, { columns, pageSize: 12 }).classList].filter(
        (name) => name.startsWith('lg:grid-rows-'),
      )

    expect(rowsAtLarge(3)).toEqual([
      'lg:grid-rows-[repeat(4,minmax(13rem,auto))]',
    ])
    expect(rowsAtLarge(4)).toEqual([
      'lg:grid-rows-[repeat(3,minmax(13rem,auto))]',
    ])
  })

  test('an empty collection draws only the message', () => {
    const gallery = drawGallery([], { emptyMessage: 'No film yet.' })

    expect(gallery.textContent).toBe('No film yet.')
  })
})
