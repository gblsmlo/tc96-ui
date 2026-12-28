import type { StoryContext } from '@storybook/react-vite'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { delay, http, HttpResponse } from 'msw'
import type { ComponentType } from 'react'
import { waitFor } from 'storybook/test'

const pathOf = (widget: string) => `/api/crm/widgets/${widget}`

const latency = 400

/** A story whose widget reads `data` from the mocked server, which keeps what the widget changes until a reload. */
export const crmWidgetStory = (widget: string, data: object) => ({
  // axe runs after this hook: without the wait it reads the skeleton, not the widget.
  afterEach: ({ canvasElement }: Pick<StoryContext, 'canvasElement'>) =>
    waitFor(() => {
      if (canvasElement.querySelector('[aria-busy="true"]'))
        throw new Error('The widget is still loading')
    }),
  beforeEach: ({ msw }: Pick<StoryContext, 'msw'>) => {
    let stored = data
    const answer = async () => {
      await delay(latency)
      return HttpResponse.json(stored)
    }
    msw.use(
      http.get(pathOf(widget), answer),
      http.patch(pathOf(widget), async ({ request }) => {
        stored = { ...stored, ...((await request.json()) as object) }
        return answer()
      }),
    )
  },
  tags: ['msw'],
})

interface LoadProps {
  readonly error?: boolean
  readonly onRetry?: () => void
  readonly pending?: boolean
}

export interface StoredCrmWidgetProps<P extends object> {
  readonly args: P
  readonly block: ComponentType<P>
  /** What the browser adds to the answer: icons, dates and commands do not travel as JSON. */
  readonly complete?: (
    data: Partial<P>,
    save: (change: Partial<P>) => void,
  ) => Partial<P>
  /** What the widget takes until the answer arrives. */
  readonly empty: Partial<P>
  readonly widget: string
}

/** A widget over its endpoint. */
export function StoredCrmWidget<P extends object>({
  args,
  block: Block,
  complete,
  empty,
  widget,
}: StoredCrmWidgetProps<P>) {
  const path = pathOf(widget)
  const client = useQueryClient()
  const { data, isError, isPending, refetch } = useQuery({
    queryFn: async (): Promise<Partial<P>> => {
      const response = await fetch(path)
      if (!response.ok) throw new Error(`${path}: ${response.status}`)
      return response.json()
    },
    queryKey: [path],
    refetchOnWindowFocus: false,
  })
  const save = async (change: Partial<P>) => {
    const response = await fetch(path, {
      body: JSON.stringify(change),
      headers: { 'Content-Type': 'application/json' },
      method: 'PATCH',
    })
    client.setQueryData([path], await response.json())
  }
  const { error, onRetry, pending } = args as LoadProps
  const props = {
    ...empty,
    ...args,
    ...data,
    ...(data && complete?.(data, (change) => void save(change))),
    error: error || isError,
    onRetry: () => {
      onRetry?.()
      void refetch()
    },
    pending: pending || isPending,
  } as unknown as P

  return <Block {...props} />
}
