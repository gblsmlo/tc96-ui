import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { type ReactNode, useState } from 'react'

const newVisit = (visit: number) => ({
  client: new QueryClient({ defaultOptions: { queries: { retry: false } } }),
  visit,
})

/** Mounts the screen again with nothing in memory, as a reload of the page does. */
export function Reloadable({ children }: Readonly<{ children: ReactNode }>) {
  const [{ client, visit }, setVisit] = useState(() => newVisit(0))
  return (
    <QueryClientProvider client={client}>
      <button
        onClick={() => setVisit((current) => newVisit(current.visit + 1))}
        type="button"
      >
        Recarregar a página
      </button>
      <div key={visit}>{children}</div>
    </QueryClientProvider>
  )
}
