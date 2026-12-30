import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { gzipSync } from 'node:zlib'
import { json, packUi, run, saveReport } from './consumer'
import { publishedBlocks, uiDist } from './ui-package'

// INV-4 of ADR 0016: the packed @tc96/ui installs, typechecks and bundles in
// an app outside the monorepo, importing every kind of entry.
const tarball = await packUi()

const published = JSON.parse(
  await readFile(join(uiDist, 'package.json'), 'utf8'),
)
const workspace = JSON.parse(await readFile('package.json', 'utf8'))
const devVersion = (name: string) => {
  const version = workspace.devDependencies[name]
  if (!version) throw new Error(`No ${name} in the root devDependencies`)
  return version
}
const optional = Object.keys(published.peerDependenciesMeta ?? {})
const root = join(tmpdir(), 'tc96-consumers', 'consumer-package')
await rm(root, { recursive: true, force: true })
await json(join(root, 'package.json'), {
  name: 'tc96-consumer-package',
  private: true,
  type: 'module',
  dependencies: {
    '@tc96/ui': `file:${tarball}`,
    ...Object.fromEntries(
      Object.entries(published.peerDependencies).filter(
        ([name]) => !optional.includes(name),
      ),
    ),
  },
  devDependencies: Object.fromEntries(
    ['typescript', '@types/react', '@types/react-dom'].map((name) => [
      name,
      devVersion(name),
    ]),
  ),
})
await json(join(root, 'tsconfig.json'), {
  compilerOptions: {
    target: 'ES2022',
    lib: ['ES2023', 'DOM', 'DOM.Iterable'],
    module: 'ESNext',
    moduleResolution: 'Bundler',
    jsx: 'react-jsx',
    strict: true,
    noEmit: true,
    types: [],
  },
  include: ['src'],
})
await mkdir(join(root, 'src'), { recursive: true })
await writeFile(join(root, 'src/css.d.ts'), "declare module '*.css'\n")
// A web app has no React Native; test-consumer-native.ts proves those entries.
const entries = Object.entries(published.exports).filter(
  ([subpath, target]) =>
    typeof target === 'object' && !subpath.startsWith('./native'),
)
await writeFile(
  join(root, 'src/entries.ts'),
  entries
    .map(([subpath], index) => {
      const specifier = `@tc96/ui${subpath.slice(1)}`
      return `export * as entry${index} from '${specifier}'`
    })
    .join('\n'),
)
await writeFile(
  join(root, 'src/main.tsx'),
  `import '@tc96/ui/web/styles.css'
import { buttonVariantNames, formatAmount } from '@tc96/ui/core'
import { defaultPresetName, tokens } from '@tc96/ui/tokens'
import { Button, CalendarView } from '@tc96/ui/web'
import { CheckboxCard } from '@tc96/ui/web/patterns/checkbox-card'
import { createRoot } from 'react-dom/client'

const preset = tokens[defaultPresetName]
const anchor = new Date(Date.UTC(2026, 0, 5))

function App() {
  return (
    <main style={{ background: preset?.light.background }}>
      <Button variant={buttonVariantNames[0]}>{formatAmount(1234.5)}</Button>
      <CheckboxCard title="Receive updates" description="Once a week" />
      <CalendarView
        anchor={anchor}
        collection={{
          getKey: (record: { id: string }) => record.id,
          getLabel: (record) => record.id,
          groupings: [],
          records: [{ id: 'Product launch' }],
        }}
        getRecordSchedule={() => ({ end: null, isAllDay: true, start: anchor })}
        mode="month"
        renderRecord={(record) => record.id}
        timeZone="UTC"
      />
    </main>
  )
}

const element = document.getElementById('root')
if (element) createRoot(element).render(<App />)
`,
)

run(['bun', 'install', '--no-save'], root)
// Library checking stays on so the package's own declarations are proven;
// errors inside third-party declarations (slate, jotai) are not ours.
const typecheck = spawnSync(
  join(root, 'node_modules/.bin/tsc'),
  ['--noEmit', '-p', root, '--pretty', 'false'],
  { cwd: root, encoding: 'utf8' },
)
const errors = typecheck.stdout
  .split('\n')
  .filter((line) => /^(src\/|node_modules\/@tc96\/ui\/).*error TS/.test(line))
if (errors.length || (typecheck.status !== 0 && !typecheck.stdout))
  throw new Error(
    `The consumer does not typecheck:\n${errors.join('\n') || typecheck.stderr}`,
  )
run(
  [
    'bun',
    'build',
    'src/main.tsx',
    '--outdir',
    'dist',
    '--target',
    'browser',
    '--minify',
  ],
  root,
)
const bundle = await readFile(join(root, 'dist/main.js'), 'utf8')

// The web entry re-exports every primitive and pattern; with sideEffects
// limited to CSS, a bundler keeps only what the app imports from it.
const treeShaking = {
  'button-from-web': "export { Button } from '@tc96/ui/web'",
  'button-from-subpath':
    "export { Button } from '@tc96/ui/web/primitives/button'",
  'everything-from-web': "export * from '@tc96/ui/web'",
}
const sizes: Record<string, number> = {}
for (const [name, source] of Object.entries(treeShaking)) {
  await writeFile(join(root, `src/${name}.ts`), `${source}\n`)
  run(
    [
      'bun',
      'build',
      `src/${name}.ts`,
      '--outdir',
      'dist/tree-shaking',
      '--target',
      'browser',
      '--minify',
    ],
    root,
  )
  sizes[name] = (
    await readFile(join(root, `dist/tree-shaking/${name}.js`), 'utf8')
  ).length
}
const buttonFromWeb = sizes['button-from-web'] ?? 0
const buttonFromSubpath = sizes['button-from-subpath'] ?? 0
const everything = sizes['everything-from-web'] ?? 0
if (buttonFromWeb > buttonFromSubpath * 1.1 || buttonFromWeb * 20 > everything)
  throw new Error(
    `Importing Button from @tc96/ui/web does not tree-shake: ${JSON.stringify(sizes)}`,
  )

// Importing one block from an index leaves out the other blocks and the heavy
// libraries only they, or other patterns, use (BLOCK-30, ADR 0044). The limits
// are gzip KB without React, about 10% over what the block weighs.
const heavyPackages =
  /node_modules\/(platejs|@platejs\/[^/]+|slate[^/]*|yjs|y-protocols|@xyflow\/[^/]+)\//
const blockBundles: Record<string, { source: string; limit: number }> = {
  'login-block': {
    source: "export { Login6 } from '@tc96/ui/web/blocks/auth'",
    limit: 50,
  },
  'dialog-block': {
    source:
      "export { RecordDialogTasks1 } from '@tc96/ui/web/blocks/records/record-dialog'",
    limit: 400,
  },
  'chat-block': {
    source:
      "export { ChatInit6 } from '@tc96/ui/web/blocks/ai-agents/chat-init'",
    limit: 200,
  },
  'calendar-block': {
    source: "export { Calendar1 } from '@tc96/ui/web/blocks/data'",
    limit: 450,
  },
  'documents-block': {
    source: "export { Documents1 } from '@tc96/ui/web/blocks/data'",
    limit: 450,
  },
  'tasks-block': {
    source: "export { Tasks1 } from '@tc96/ui/web/blocks/data'",
    limit: 450,
  },
  'dashboard-block': {
    source:
      "export { FinanceDashboard1 } from '@tc96/ui/web/blocks/dashboards'",
    limit: 205,
  },
  'widget-block': {
    source: "export { CrmWidget8 } from '@tc96/ui/web/blocks/widgets'",
    limit: 130,
  },
  'legal-block': {
    source: "export { Legal1 } from '@tc96/ui/web/blocks/data'",
    limit: 450,
  },
  'finance-block': {
    source: "export { Finance1 } from '@tc96/ui/web/blocks/data'",
    limit: 450,
  },
  'crm-block': {
    source: "export { Crm1 } from '@tc96/ui/web/blocks/data'",
    limit: 420,
  },
  'page-block': {
    source:
      "export { RecordSingleLegal1 } from '@tc96/ui/web/blocks/records/record-single'",
    limit: 470,
  },
}
const blockSizes: Record<string, number> = {}
for (const [name, { limit, source }] of Object.entries(blockBundles)) {
  await writeFile(join(root, `src/${name}.ts`), `${source}\n`)
  run(
    [
      'bun',
      'build',
      `src/${name}.ts`,
      '--outdir',
      'dist/blocks',
      '--target',
      'browser',
      '--minify',
      '--production',
      '--external',
      'react',
      '--external',
      'react-dom',
      `--metafile=dist/blocks/${name}.json`,
    ],
    root,
  )
  const { outputs } = JSON.parse(
    await readFile(join(root, `dist/blocks/${name}.json`), 'utf8'),
  ) as {
    outputs: Record<
      string,
      { inputs: Record<string, { bytesInOutput: number }> }
    >
  }
  const heavy = Object.values(outputs)
    .flatMap(({ inputs }) => Object.entries(inputs))
    .filter(
      ([path, { bytesInOutput }]) => bytesInOutput && heavyPackages.test(path),
    )
    .map(([path]) => path)
  if (heavy.length)
    throw new Error(`${source} bundles ${heavy.slice(0, 3).join(', ')}`)
  const size = Math.round(
    gzipSync(await readFile(join(root, `dist/blocks/${name}.js`))).length /
      1024,
  )
  blockSizes[name] = size
  if (size > limit)
    throw new Error(`${source} weighs ${size} KB gzip, over ${limit} KB`)
}
const styles = existsSync(join(root, 'dist/main.css'))
  ? await readFile(join(root, 'dist/main.css'), 'utf8')
  : ''
for (const [what, found] of [
  ['the checkbox card title', bundle.includes('Receive updates')],
  ['the calendar view', bundle.includes('data-calendar-mode')],
  ['the button styles', styles.includes('bg-primary')],
  ['the default preset tokens', styles.includes('--primary:')],
] as const)
  if (!found) throw new Error(`The consumer bundle is missing ${what}`)

const report = {
  passed: true,
  version: published.version,
  entries: entries.length,
  tarball,
  consumer: root,
  bundle: { js: bundle.length, css: styles.length },
  treeShaking: sizes,
  blocks: { indexes: publishedBlocks.length, gzipKb: blockSizes },
}
await saveReport('consumer-package', report)
console.log(report)
