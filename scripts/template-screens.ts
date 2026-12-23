import { mkdirSync } from 'node:fs'
import path from 'node:path'

interface Page {
  close: () => Promise<void>
  evaluate: (script: string) => Promise<unknown>
  goto: (url: string, options: { waitUntil: 'networkidle' }) => Promise<unknown>
  screenshot: (options: { path: string }) => Promise<unknown>
  waitForFunction: (script: string) => Promise<unknown>
}

interface Playwright {
  chromium: {
    launch: () => Promise<{
      close: () => Promise<void>
      newPage: (options: {
        colorScheme: 'dark' | 'light'
        viewport: { height: number; width: number }
      }) => Promise<Page>
    }>
  }
}

const args = process.argv.slice(2)
const runFlag = '--run='
const runFolder =
  args.find((arg) => arg.startsWith(runFlag))?.slice(runFlag.length) ??
  'templates-and-pages'
const [app, ...pages] = args.filter((arg) => !arg.startsWith(runFlag))
if (!app || pages.length === 0) {
  console.error(
    'Usage: bun scripts/template-screens.ts [--run=<folder of docs/runs>] <app> <page>=<path> [<page>=<path>...]',
  )
  process.exit(1)
}

const root = path.join(import.meta.dir, '..')
const appFolder = path.join(root, 'apps', app)
const screens = path.join(root, 'docs/runs', runFolder, 'screens', app)
const port = 6119
const origin = `http://localhost:${port}`

const run = (...viteArgs: string[]) =>
  Bun.spawn(['bunx', 'vite', ...viteArgs], {
    cwd: appFolder,
    stderr: 'inherit',
    stdout: 'ignore',
  })

if ((await run('build', '--logLevel', 'error').exited) !== 0) process.exit(1)

const server = run('preview', '--port', String(port), '--strictPort')
const { chromium } = (await import(
  Bun.resolveSync('playwright', appFolder)
)) as Playwright
const browser = await chromium.launch()

try {
  for (let attempt = 0; attempt < 50; attempt++) {
    const answer = await fetch(origin).catch(() => null)
    if (answer?.ok) break
    await Bun.sleep(100)
  }
  mkdirSync(screens, { recursive: true })
  for (const colorScheme of ['light', 'dark'] as const) {
    for (const entry of pages) {
      const [name, url] = entry.split('=')
      const page = await browser.newPage({
        colorScheme,
        viewport: { height: 900, width: 1440 },
      })
      await page.goto(`${origin}${url}`, { waitUntil: 'networkidle' })
      await page.waitForFunction(
        `document.querySelector('#root > *') && !document.querySelector('[aria-busy="true"]')`,
      )
      await page.evaluate('document.fonts.ready.then(() => true)')
      const file = path.join(screens, `${name}-${colorScheme}.png`)
      await page.screenshot({ path: file })
      await page.close()
      console.log(path.relative(root, file))
    }
  }
} finally {
  await browser.close()
  server.kill()
  await server.exited
}
