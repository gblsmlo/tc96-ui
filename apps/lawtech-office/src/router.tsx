import { QueryClient } from '@tanstack/react-query'
import { createRouter, type RouterHistory } from '@tanstack/react-router'
import { routeTree } from './routeTree.gen.ts'

export function createAppRouter(history?: RouterHistory) {
  return createRouter({
    context: {
      queryClient: new QueryClient({
        defaultOptions: { queries: { retry: false, staleTime: 30_000 } },
      }),
    },
    defaultPreload: 'intent',
    defaultPreloadStaleTime: 0,
    history,
    routeTree,
  })
}

export type AppRouter = ReturnType<typeof createAppRouter>

declare module '@tanstack/react-router' {
  interface Register {
    router: AppRouter
  }

  interface StaticDataRouteOption {
    /** Name of the page: the last item of the breadcrumb and the title of the tab. */
    title?: string
    /** The page above this one in the breadcrumb. */
    parent?: { href: string; label: string }
    /** `fill` for a page that scrolls inside itself; `scroll` when the shell scrolls the page. */
    body?: 'fill' | 'scroll'
  }
}
