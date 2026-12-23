import { createMemoryHistory } from '@tanstack/react-router'
import { createRoot, type Root } from 'react-dom/client'
import { App } from '../app.tsx'
import { createAppRouter } from '../router.tsx'

let mounted: { container: HTMLElement; root: Root } | undefined

/** Opens the app at `path`, with a history and a cache of its own. */
export function renderApp(path: string) {
  const history = createMemoryHistory({ initialEntries: [path] })
  const router = createAppRouter(history)
  const container = document.createElement('div')
  document.body.append(container)
  const root = createRoot(container)
  root.render(<App router={router} />)
  mounted = { container, root }
  return { history, router }
}

export function unmountApp() {
  mounted?.root.unmount()
  mounted?.container.remove()
  mounted = undefined
}
