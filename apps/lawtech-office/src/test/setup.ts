import { afterAll, afterEach, beforeAll } from 'vitest'
import { worker } from '../mocks/browser.ts'
import { resetStore } from '../mocks/store.ts'
import '../styles.css'
import { unmountApp } from './render-app.tsx'

const unhandled: string[] = []

beforeAll(() =>
  worker.start({
    onUnhandledFrame: async ({ frame }) => {
      const message = await frame.getUnhandledMessage()
      if (/\s\/api\//.test(message)) unhandled.push(message)
    },
    quiet: true,
  }),
)

afterEach(() => {
  unmountApp()
  worker.resetHandlers()
  resetStore()
  const messages = unhandled.splice(0)
  if (messages.length) throw new Error(messages.join('\n'))
})

afterAll(() => worker.stop())
