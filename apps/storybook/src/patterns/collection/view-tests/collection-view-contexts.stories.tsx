import type { Meta, StoryObj } from '@storybook/react-vite'
import { ptBRVocabularyLabels } from '@tc96/ui/lib/vocabulary'
import {
  CollectionView,
  type CollectionViewCellProps,
  type CollectionViewProps,
  type CollectionViewStateOf,
  collectionViewType,
  defineCollectionParts,
  defineCollectionView,
  initialCollectionViewState,
} from '@tc96/ui/patterns'
import { RadioGroupPrimitive, RadioPrimitive } from '@tc96/ui/radio-group'
import {
  SegmentedControl,
  SegmentedControlItem,
} from '@tc96/ui/segmented-control'
import { useState } from 'react'
import { expect, fn, screen, userEvent, waitFor, within } from 'storybook/test'

interface Book {
  author: string
  genre: 'novel' | 'poetry'
  id: string
  title: string
}

interface Author {
  country: 'br' | 'pt'
  id: string
  name: string
}

const booksView = defineCollectionView({
  columns: [
    { grow: true, id: 'title', size: 280 },
    { id: 'author', size: 220 },
  ],
  filters: { genre: { options: ['novel', 'poetry'] } },
  key: 'library-books',
  labels: {
    columns: { author: 'Autor', title: 'Título' },
    filters: { genre: 'Gênero' },
    options: { genre: { novel: 'Romance', poetry: 'Poesia' } },
  },
  layouts: { datatable: true },
  record: { key: 'id', label: 'title', type: collectionViewType<Book>() },
})

const authorsView = defineCollectionView({
  columns: [
    { grow: true, id: 'name', size: 280 },
    { id: 'country', size: 160 },
  ],
  filters: { country: { options: ['br', 'pt'] } },
  key: 'library-authors',
  labels: {
    columns: { country: 'País', name: 'Nome' },
    filters: { country: 'País' },
    options: { country: { br: 'Brasil', pt: 'Portugal' } },
  },
  layouts: { datatable: true },
  record: { key: 'id', label: 'name', type: collectionViewType<Author>() },
})

const libraryViews = { authors: authorsView, books: booksView }

type BookCellProps = Pick<CollectionViewCellProps<typeof booksView>, 'record'>
type AuthorCellProps = Pick<
  CollectionViewCellProps<typeof authorsView>,
  'labels' | 'record'
>

const libraryParts = {
  authors: defineCollectionParts(authorsView, {
    cells: {
      country: ({ labels, record }: AuthorCellProps) =>
        labels.options.country[record.country],
      name: ({ record }: AuthorCellProps) => record.name,
    },
  }),
  books: defineCollectionParts(booksView, {
    cells: {
      author: ({ record }: BookCellProps) => record.author,
      title: ({ record }: BookCellProps) => record.title,
    },
  }),
}

type LibraryViews = typeof libraryViews
type LibraryContext = keyof LibraryViews

type LibraryProps = {
  [K in LibraryContext]: { context: K } & Omit<
    CollectionViewProps<LibraryViews[K]>,
    'definition' | 'parts'
  >
}[LibraryContext]

function Library(props: LibraryProps) {
  switch (props.context) {
    case 'authors':
      return (
        <CollectionView
          key="authors"
          {...props}
          definition={libraryViews.authors}
          parts={libraryParts.authors}
        />
      )
    case 'books':
      return (
        <CollectionView
          key="books"
          {...props}
          definition={libraryViews.books}
          parts={libraryParts.books}
        />
      )
  }
}

const books: Book[] = [
  {
    author: 'Machado de Assis',
    genre: 'novel',
    id: 'b1',
    title: 'Dom Casmurro',
  },
  { author: 'Fernando Pessoa', genre: 'poetry', id: 'b2', title: 'Mensagem' },
  {
    author: 'Graciliano Ramos',
    genre: 'novel',
    id: 'b3',
    title: 'Vidas Secas',
  },
]

const authors: Author[] = [
  { country: 'br', id: 'a1', name: 'Machado de Assis' },
  { country: 'pt', id: 'a2', name: 'Fernando Pessoa' },
  { country: 'br', id: 'a3', name: 'Graciliano Ramos' },
]

type LibraryScreen = {
  [K in LibraryContext]: {
    context: K
    state: CollectionViewStateOf<LibraryViews[K]>
  }
}[LibraryContext]

const firstScreens: {
  [K in LibraryContext]: Extract<LibraryScreen, { context: K }>
} = {
  authors: {
    context: 'authors',
    state: initialCollectionViewState(authorsView),
  },
  books: { context: 'books', state: initialCollectionViewState(booksView) },
}

const isLibraryContext = (value: unknown): value is LibraryContext =>
  value === 'authors' || value === 'books'

interface ContextPickerProps {
  context: LibraryContext
  onContextChange: (context: LibraryContext) => void
}

function ContextPicker({ context, onContextChange }: ContextPickerProps) {
  return (
    <SegmentedControl
      aria-label="Biblioteca"
      render={
        <RadioGroupPrimitive
          onValueChange={(value) => {
            if (isLibraryContext(value)) onContextChange(value)
          }}
          value={context}
        />
      }
    >
      <SegmentedControlItem render={<RadioPrimitive.Root value="books" />}>
        Livros
      </SegmentedControlItem>
      <SegmentedControlItem render={<RadioPrimitive.Root value="authors" />}>
        Autores
      </SegmentedControlItem>
    </SegmentedControl>
  )
}

interface LibraryPageProps {
  onScreenChange?: (next: LibraryScreen) => void
}

function LibraryPage({ onScreenChange }: LibraryPageProps) {
  const [screen, setScreen] = useState<LibraryScreen>(firstScreens.books)
  const change = (next: LibraryScreen) => {
    onScreenChange?.(next)
    setScreen(next)
  }
  return (
    <div className="flex flex-col gap-4">
      <ContextPicker
        context={screen.context}
        onContextChange={(context) => change(firstScreens[context])}
      />
      {screen.context === 'books' ? (
        <Library
          context="books"
          onStateChange={(state) => change({ context: 'books', state })}
          records={books}
          state={screen.state}
        />
      ) : (
        <Library
          context="authors"
          onStateChange={(state) => change({ context: 'authors', state })}
          records={authors}
          state={screen.state}
        />
      )}
    </div>
  )
}

function UncontrolledLibraryPage() {
  const [context, setContext] = useState<LibraryContext>('books')
  return (
    <div className="flex flex-col gap-4">
      <ContextPicker context={context} onContextChange={setContext} />
      {context === 'books' ? (
        <Library context="books" records={books} />
      ) : (
        <Library context="authors" records={authors} />
      )}
    </div>
  )
}

const meta = {
  parameters: { layout: 'padded' },
  tags: ['!dev', '!autodocs'],
  title: 'Patterns/Collection/Tests/Contexts',
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => <LibraryPage />,
}

const onScreenChange = fn()

const labels = ptBRVocabularyLabels

const startsWith = (text: string) =>
  new RegExp(`^${text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`)

const headersOf = (container: HTMLElement) =>
  within(within(container).getByRole('table'))
    .getAllByRole('columnheader')
    .map((header) => header.textContent)

const openDisplay = async (container: HTMLElement) => {
  await userEvent.click(
    within(container).getByRole('button', {
      name: startsWith(labels.viewSettings.display),
    }),
  )
  return within(await screen.findByRole('menu'))
}

export const ContextSwitch: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <LibraryPage onScreenChange={onScreenChange} />,
  play: async ({ canvasElement }) => {
    onScreenChange.mockClear()
    const { columns: bookColumns, filters: bookFilters } = booksView.labels
    const { columns, filters, options } = authorsView.labels
    await expect(headersOf(canvasElement)).toEqual([
      bookColumns.title,
      bookColumns.author,
    ])

    await userEvent.click(
      within(canvasElement).getByRole('radio', { name: 'Autores' }),
    )
    await waitFor(() =>
      expect(headersOf(canvasElement)).toEqual([columns.name, columns.country]),
    )
    await expect(onScreenChange).toHaveBeenCalledTimes(1)
    await expect(onScreenChange).toHaveBeenCalledWith({
      context: 'authors',
      state: initialCollectionViewState(authorsView),
    })

    const menu = await openDisplay(canvasElement)
    await expect(
      menu.queryByRole('menuitem', { name: startsWith(bookFilters.genre) }),
    ).toBeNull()
    await userEvent.click(
      menu.getByRole('menuitem', { name: startsWith(filters.country) }),
    )
    await userEvent.click(
      await screen.findByRole('menuitemradio', {
        name: startsWith(options.country.pt),
      }),
    )
    await expect(onScreenChange).toHaveBeenCalledTimes(2)
    await expect(onScreenChange).toHaveBeenLastCalledWith({
      context: 'authors',
      state: expect.objectContaining({ filters: { country: 'pt' } }),
    })
    await userEvent.keyboard('{Escape}')
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByRole('menu')).toBeNull())
  },
}

export const UncontrolledContextSwitch: Story = {
  tags: ['!dev', '!autodocs'],
  render: () => <UncontrolledLibraryPage />,
  play: async ({ canvasElement }) => {
    const { columns } = authorsView.labels
    await userEvent.click(
      within(canvasElement).getByRole('radio', { name: 'Autores' }),
    )
    await waitFor(() =>
      expect(headersOf(canvasElement)).toEqual([columns.name, columns.country]),
    )
  },
}
