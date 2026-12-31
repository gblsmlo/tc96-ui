import { readFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import ts from 'typescript'
import { run, saveReport } from './consumer'
import { uiDist } from './ui-package'

// The published artifacts: the CLI, with the registry inside it, and the
// design system package. `bun scripts/pack-check.ts [cli] [ui]`.
const requested = process.argv.slice(2)
const artifacts = requested.length ? requested : ['cli']
const required: Record<string, string[]> = {
  cli: ['cli.js', 'README.md', 'LICENSE', 'package.json'],
  ui: [
    'README.md',
    'LICENSE',
    'package.json',
    'tokens.css',
    'web/styles.css',
    'web/theme.css',
    'native/theme.css',
  ],
}
const forbidden: Record<string, RegExp> = {
  cli: /filter-builder|node_modules|\.test\./,
  // Only built output ships: no sources, tests, stories or workspace files.
  ui: /node_modules|\.test\.|\.stories\.|(?<!\.d)\.tsx?$|^(packages|src)\/|composition\.graph\.json|AGENTS\.md|\.map$/,
}

async function checkUi(root: string, names: string[]) {
  const manifest = JSON.parse(await readFile(`${root}/package.json`, 'utf8'))
  if ('.' in manifest.exports)
    throw new Error('@tc96/ui must have no root entry')
  if (!manifest.sideEffects?.includes('*.css'))
    throw new Error('@tc96/ui must declare its CSS as side effects')
  for (const name of [
    '@rn-primitives/checkbox',
    'expo-router',
    'react-email',
    'react-native',
    'react-native-screens',
    'uniwind',
  ])
    if (!manifest.peerDependenciesMeta?.[name]?.optional)
      throw new Error(`${name} must be an optional peer of @tc96/ui`)
  for (const target of Object.values(manifest.exports).flatMap((value) =>
    typeof value === 'string' ? [value] : Object.values(value as object),
  ))
    if (!names.includes(String(target).replace(/^\.\//, '')))
      throw new Error(`@tc96/ui exports ${target}, which the tarball lacks`)
  // INV-1 and INV-2 on the bundle: what an entry loads, shared chunks included.
  const importsOf = async (entry: string) => {
    const seen = new Set<string>()
    const packages = new Set<string>()
    const visit = async (file: string) => {
      if (seen.has(file)) return
      seen.add(file)
      for (const { fileName } of ts.preProcessFile(
        await readFile(join(root, file), 'utf8'),
      ).importedFiles)
        if (fileName.startsWith('.')) await visit(join(file, '..', fileName))
        else packages.add(fileName)
    }
    await visit(entry)
    return [...packages]
  }
  const fromCore = await importsOf('core/index.js')
  if (fromCore.length)
    throw new Error(`@tc96/ui/core imports ${fromCore.join(', ')}`)
  const fromNative = (await importsOf('native/index.js')).filter((name) =>
    /^(react-dom|@base-ui\/react|expo-router|react-native-screens)(\/|$)/.test(
      name,
    ),
  )
  if (fromNative.length)
    throw new Error(`@tc96/ui/native imports ${fromNative.join(', ')}`)
}

const reports = []
for (const artifact of artifacts) {
  const root = resolve(artifact === 'ui' ? uiDist : `dist/${artifact}`)
  const result = JSON.parse(
    run(['npm', 'pack', '--dry-run', '--json'], root, true),
  )[0]
  const names: string[] = result.files.map(
    (file: { path: string }) => file.path,
  )
  const unexpected = names.filter((name) => forbidden[artifact]?.test(name))
  if (unexpected.length)
    throw new Error(
      `Unexpected package content in ${artifact}: ${unexpected.join(', ')}`,
    )
  for (const file of required[artifact] ?? [])
    if (!names.includes(file)) throw new Error(`${artifact} is missing ${file}`)
  const manifest = JSON.parse(await readFile(`${root}/package.json`, 'utf8'))
  if (
    [
      ...Object.keys(manifest.dependencies ?? {}),
      ...Object.keys(manifest.peerDependencies ?? {}),
    ].some((name) => name.startsWith('@tc96/'))
  )
    throw new Error('Published dependency points to a private workspace')
  if (artifact === 'ui') await checkUi(root, names)
  reports.push({
    artifact,
    name: manifest.name,
    version: manifest.version,
    files: names.length,
    size: result.size,
    unpackedSize: result.unpackedSize,
  })
}
await saveReport(
  requested.length ? `pack-check-${artifacts.join('-')}` : 'pack-check',
  reports,
)
console.log(reports)
