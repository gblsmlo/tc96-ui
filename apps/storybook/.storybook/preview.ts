import addonA11y from '@storybook/addon-a11y'
import addonDocs from '@storybook/addon-docs'
import { definePreview } from '@storybook/react-vite'
import { setupWorker } from 'msw/browser'
import { mswLoader } from 'msw-storybook-addon/csf3'
import { GLOBALS_UPDATED, SET_GLOBALS } from 'storybook/internal/core-events'
import { addons } from 'storybook/preview-api'
import '../../example/packages/ui/src/styles.css'
import '@xyflow/react/dist/base.css'
import { applyThemePreset, themeOptions } from '@tc96/themes'
import { ThemedDocsContainer } from './docs-container.tsx'
import { DocsPage } from './docs-page.tsx'
import { withQueryClient } from './query-client.tsx'

type ThemeMode = 'system' | 'light' | 'dark'

const systemQuery = '(prefers-color-scheme: dark)'

let mode: ThemeMode = 'dark'
let listeningToSystem = false

const toThemeMode = (value: unknown): ThemeMode =>
  value === 'system' || value === 'light' ? value : 'dark'

const resolveTheme = (): 'light' | 'dark' => {
  if (mode !== 'system') return mode
  return window.matchMedia(systemQuery).matches ? 'dark' : 'light'
}

const applyTheme = () => {
  const theme = resolveTheme()
  const root = document.documentElement

  root.classList.toggle('dark', theme === 'dark')
  root.style.colorScheme = theme
  document.body.dataset.theme = theme
}

const applyPreset = (value: unknown) => {
  const option = themeOptions.find((item) => item.value === value)
  applyThemePreset(
    document.documentElement,
    option && { name: option.value, fontsHref: option.fontsHref },
  )
}

const listenToSystem = () => {
  if (listeningToSystem) return
  listeningToSystem = true
  window.matchMedia(systemQuery).addEventListener('change', () => {
    if (mode === 'system') applyTheme()
  })
}

const applyGlobals = (globals: Record<string, unknown>) => {
  mode = toThemeMode(globals.theme)
  listenToSystem()
  applyTheme()
  applyPreset(globals.themePreset)
}

// Docs pages render no story, so the decorator never applies the toolbar globals there.
for (const event of [SET_GLOBALS, GLOBALS_UPDATED])
  addons
    .getChannel()
    .on(event, ({ globals }: { globals: Record<string, unknown> }) =>
      applyGlobals(globals),
    )

const mockedNetwork = mswLoader(async () => {
  const worker = setupWorker()
  await worker.start({ onUnhandledFrame: 'bypass', quiet: true })
  return worker
})

export default definePreview({
  addons: [addonDocs(), addonA11y()],
  decorators: [
    (Story, context) => {
      applyGlobals(context.globals)

      return Story()
    },
    withQueryClient,
  ],
  loaders: [
    (context) => (context.tags.includes('msw') ? mockedNetwork(context) : {}),
  ],
  globalTypes: {
    themePreset: {
      description: 'Theme preset from the example theme',
      toolbar: {
        dynamicTitle: true,
        icon: 'paintbrush',
        items: themeOptions.map(({ value, title, source }) => ({
          value,
          title,
          right: source,
        })),
      },
    },
    theme: {
      description: 'Global color theme',
      toolbar: {
        dynamicTitle: true,
        icon: 'circlehollow',
        items: [
          { icon: 'browser', title: 'System', value: 'system' },
          { icon: 'sun', title: 'Light', value: 'light' },
          { icon: 'moon', title: 'Dark', value: 'dark' },
        ],
      },
    },
  },
  initialGlobals: {
    theme: 'dark',
    themePreset: 'twincan',
  },
  parameters: {
    a11y: {
      // Base UI focus guards are aria-hidden sentinels with tabindex=0 by design.
      context: { exclude: ['[data-base-ui-focus-guard]'] },
      test: 'error',
    },
    docs: {
      codePanel: true,
      container: ThemedDocsContainer,
      page: DocsPage,
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: 'centered',
  },
  tags: ['autodocs', 'test'],
})
