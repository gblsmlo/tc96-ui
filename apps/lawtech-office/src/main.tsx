import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './app.tsx'
import { worker } from './mocks/browser.ts'
import { createAppRouter } from './router.tsx'
import './styles.css'

await worker.start({ onUnhandledFrame: 'bypass', quiet: true })

const root = document.getElementById('root')
if (!root) throw new Error('index.html has no #root')

createRoot(root).render(
  <StrictMode>
    <App router={createAppRouter()} />
  </StrictMode>,
)
