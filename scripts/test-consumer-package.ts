import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { json, run, saveReport } from './consumer'
import { uiDist } from './ui-package'

// INV-4 of ADR 0016: the packed @tc96/ui installs, typechecks and bundles in
// an app outside the monorepo, importing every kind of entry.
run(['bun', 'scripts/build-ui.ts'])
const tarballs = resolve('.test-output/tarballs')
await mkdir(tarballs, { recursive: true })
const tarball = join(
  tarballs,
  run(
    ['bun', 'pm', 'pack', '--quiet', '--destination', tarballs],
    resolve(uiDist),
    true,
  )
    .trim()
    .split('\n')
    .at(-1)
    ?.split('/')
    .at(-1) ?? '',
)
if (!existsSync(tarball)) throw new Error(`bun pm pack wrote no ${tarball}`)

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
const entries = Object.entries(published.exports).filter(
  ([, target]) => typeof target === 'object',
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
import { Button } from '@tc96/ui/web/primitives/button'
import { CheckboxCard } from '@tc96/ui/web/patterns/checkbox-card'
import { createRoot } from 'react-dom/client'

const preset = tokens[defaultPresetName]

function App() {
  return (
    <main style={{ background: preset?.light.background }}>
      <Button variant={buttonVariantNames[0]}>{formatAmount(1234.5)}</Button>
      <CheckboxCard title="Receive updates" description="Once a week" />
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
const styles = existsSync(join(root, 'dist/main.css'))
  ? await readFile(join(root, 'dist/main.css'), 'utf8')
  : ''
for (const [what, found] of [
  ['the checkbox card title', bundle.includes('Receive updates')],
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
}
await saveReport('consumer-package', report)
console.log(report)
