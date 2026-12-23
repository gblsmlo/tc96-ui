import { QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from '@tanstack/react-router'
import type { AppRouter } from './router.tsx'
import { ThemeProvider } from './shell/theme.tsx'

export function App({ router }: Readonly<{ router: AppRouter }>) {
  return (
    <QueryClientProvider client={router.options.context.queryClient}>
      <ThemeProvider>
        <RouterProvider router={router} />
      </ThemeProvider>
    </QueryClientProvider>
  )
}
