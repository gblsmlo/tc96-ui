import { readFileSync } from 'node:fs'
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import {
  defaultPreset,
  presetCss,
  presets,
  presetsCss,
  resolvePreset,
} from '@tc96/themes'
import { build, type Rolldown } from 'tsdown'
import ts from 'typescript'
import { files } from './files'
import { barrelCollisions, starExports } from './ui-barrel'
import {
  blockChunks,
  bundledPackages,
  packageExports,
  uiDist,
  uiEntries,
  uiPackageRoot,
  webBarrelModules,
  webBarrelPath,
} from './ui-package'

const root = resolve('.')
const output = join(root, uiDist)
const exampleStyles = 'apps/example/packages/ui/src/styles.css'
// Only an app that imports a native entry needs these (ADR 0035, ADR 0036).
const nativePeers = [
  '@rn-primitives/checkbox',
  'expo-router',
  'react-native',
  'react-native-screens',
  'uniwind',
]
// Only an app that builds the e-mails of Blocks/Emails needs it (BLOCK-31).
const emailPeers = ['react-email']
const optionalPeers = [...nativePeers, ...emailPeers]
const peers = [
  'react',
  'react-dom',
  '@base-ui/react',
  '@thesvg/icons',
  ...optionalPeers,
]

// A bundled chunk loses the directives of the modules inside it, so a chunk
// that holds a client module is marked as client again for React Server
// Components.
const clientModules = new Map<string, boolean>()
const isClientModule = (id: string) => {
  if (!clientModules.has(id))
    clientModules.set(
      id,
      id.startsWith('/') &&
        /\.(tsx?|jsx?)$/.test(id) &&
        !id.includes('/node_modules/') &&
        /^\s*(['"])use client\1/.test(readFileSync(id, 'utf8')),
    )
  return clientModules.get(id)
}
const useClient: Rolldown.Plugin = {
  name: 'tc96-use-client',
  renderChunk(code, chunk) {
    if (chunk.fileName.endsWith('.d.ts')) return null
    if (!chunk.moduleIds.some(isClientModule)) return null
    return `'use client';\n${code.replace(/^\s*(['"])use client\1;?\n/, '')}`
  },
}

const listed = new Set(starExports(webBarrelPath))
const unlisted = webBarrelModules().filter((module) => !listed.has(module))
if (unlisted.length || listed.size !== webBarrelModules().length)
  throw new Error(
    `${webBarrelPath} must re-export exactly ${webBarrelModules().join(', ')}; missing ${unlisted.join(', ') || 'none'}.`,
  )
const collisions = barrelCollisions(webBarrelPath)
if (collisions.length)
  throw new Error(
    `${webBarrelPath} would drop names two modules export: ${collisions
      .map(({ name, modules }) => `${name} (${modules.join(', ')})`)
      .join('; ')}`,
  )

await rm(output, { recursive: true, force: true })
await build({
  config: false,
  cwd: root,
  entry: { ...uiEntries(), ...blockChunks() },
  outDir: output,
  format: 'esm',
  platform: 'neutral',
  target: 'es2022',
  tsconfig: 'tsconfig.json',
  dts: true,
  sourcemap: false,
  fixedExtension: false,
  clean: false,
  logLevel: 'warn',
  deps: { neverBundle: true, alwaysBundle: [/^@tc96\//], onlyBundle: false },
  inputOptions: {
    checks: { moduleLevelDirective: false, bundlerTimings: false },
  },
  outputOptions: {
    // Uniwind reads class names only from the folder of native/theme.css.
    chunkFileNames: ({ moduleIds }) =>
      moduleIds.some((id) => id.includes('/packages/native/'))
        ? 'native/chunks/[name]-[hash].js'
        : 'chunks/[name]-[hash].js',
  },
  plugins: [useClient],
})

const versions: Record<string, string> = {}
for (const name of bundledPackages) {
  const manifest = JSON.parse(
    await readFile(`packages/${name}/package.json`, 'utf8'),
  )
  for (const [dependency, version] of Object.entries({
    ...manifest.peerDependencies,
    ...manifest.dependencies,
  }) as [string, string][])
    if (!dependency.startsWith('@tc96/')) versions[dependency] = version
}
const packageOf = (specifier: string) =>
  specifier.startsWith('@')
    ? specifier.split('/').slice(0, 2).join('/')
    : specifier.split('/')[0]
const imported = new Set<string>()
for (const file of await files(output)) {
  if (!/\.(js|d\.ts)$/.test(file)) continue
  for (const { fileName } of ts.preProcessFile(await readFile(file, 'utf8'))
    .importedFiles)
    if (!fileName.startsWith('.')) imported.add(packageOf(fileName) ?? '')
}
const leaked = [...imported].filter((name) => name.startsWith('@tc96/'))
if (leaked.length)
  throw new Error(`dist/ui still imports ${leaked.join(', ')}; bundle them.`)
const missing = [...imported].filter((name) => !versions[name])
if (missing.length)
  throw new Error(
    `No version for ${missing.join(', ')} in packages/{${bundledPackages.join(',')}}/package.json`,
  )
const pick = (names: string[]) =>
  Object.fromEntries(names.sort().map((name) => [name, versions[name]]))

const source = JSON.parse(
  await readFile(`${uiPackageRoot}/package.json`, 'utf8'),
)
await writeFile(
  join(output, 'package.json'),
  `${JSON.stringify(
    {
      name: source.name,
      version: source.version,
      description: source.description,
      keywords: ['tc96', 'design-system', 'react', 'tailwind', 'base-ui'],
      type: 'module',
      license: source.license,
      repository: {
        type: 'git',
        url: 'git+https://github.com/gblsmlo/tc96-ui.git',
        directory: uiPackageRoot,
      },
      sideEffects: ['*.css'],
      exports: packageExports(),
      // Scoped packages start restricted on npm; @tc96/ui is public (ADR 0016).
      publishConfig: { access: 'public' },
      dependencies: pick([...imported].filter((name) => !peers.includes(name))),
      peerDependencies: {
        ...pick(peers.filter((name) => imported.has(name))),
        ...pick([...optionalPeers]),
      },
      peerDependenciesMeta: Object.fromEntries(
        optionalPeers.map((name) => [name, { optional: true }]),
      ),
    },
    null,
    2,
  )}\n`,
)

// Tailwind resolves --alpha() and the var(--color-*) the presets use, so the
// token CSS works in an app that does not run Tailwind.
const tailwind = (input: string, target: string) => {
  const result = Bun.spawnSync(
    [
      join(root, 'node_modules/.bin/tailwindcss'),
      '--input',
      input,
      '--output',
      target,
    ],
    { cwd: root, stderr: 'pipe' },
  )
  if (result.exitCode !== 0)
    throw new Error(`tailwindcss ${input}: ${result.stderr.toString()}`)
}
const stylesheet = await readFile(exampleStyles, 'utf8')
const wiring = stylesheet
  .split('\n')
  .filter((line) => !/^@(import|source) /.test(line))
  .join('\n')
  .trimStart()
const header = (what: string) =>
  `/* @tc96/ui ${source.version}: ${what}. Generated by \`bun run ui:build\`. */\n`
await mkdir(join(output, 'web'), { recursive: true })
await writeFile(
  join(output, 'web/theme.css'),
  `${header('Tailwind v4 theme, variants and base styles; import after tailwindcss and with tokens.css')}@source "./";\n@source "../chunks";\n\n${wiring}`,
)
const scratch = join(output, '.css')
await mkdir(scratch, { recursive: true })
await writeFile(
  join(scratch, 'tokens.css'),
  `@import "tailwindcss/theme.css" layer(theme);\n\n${presetsCss(presets, defaultPreset)}\n`,
)
tailwind(join(scratch, 'tokens.css'), join(output, 'tokens.css'))
await writeFile(
  join(output, 'web/styles.input.css'),
  `@import "tailwindcss";\n@import "./theme.css";\n@source not "../../../packages/native";\n@source not "../../../apps/storybook-native";\n\n${presetCss(resolvePreset(defaultPreset, defaultPreset), 'root')}\n`,
)
tailwind(join(output, 'web/styles.input.css'), join(output, 'web/styles.css'))
await rm(join(output, 'web/styles.input.css'))
await rm(scratch, { recursive: true })
for (const file of ['tokens.css', 'web/styles.css']) {
  const path = join(output, file)
  await writeFile(
    path,
    `${header(file === 'tokens.css' ? 'every preset as CSS variables, the default also on :root' : 'precompiled styles for apps without Tailwind')}${await readFile(path, 'utf8')}`,
  )
}

await writeFile(
  join(output, 'native/theme.css'),
  await readFile('packages/native/src/theme.css'),
)

await writeFile(join(output, 'LICENSE'), await readFile('LICENSE'))
await writeFile(
  join(output, 'README.md'),
  await readFile(`${uiPackageRoot}/README.md`),
)
console.log(
  `Built ${source.name}@${source.version} in ${uiDist}: ${Object.keys(uiEntries()).length} entries, ${imported.size} external packages.`,
)
