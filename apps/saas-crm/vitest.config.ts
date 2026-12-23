import { playwright } from '@vitest/browser-playwright'
import { defineConfig, mergeConfig } from 'vitest/config'
import viteConfig from './vite.config.ts'

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      browser: {
        enabled: true,
        headless: true,
        instances: [{ browser: 'chromium' }],
        provider: playwright(),
        screenshotFailures: false,
        viewport: { height: 900, width: 1440 },
      },
      expect: { poll: { timeout: 5000 } },
      include: ['src/test/**/*.test.tsx'],
      maxWorkers: 2,
      setupFiles: ['src/test/setup.ts'],
    },
  }),
)
