import { existsSync, realpathSync } from 'node:fs'
import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import ts from 'typescript'
import {
  blockNames,
  blockSources,
  patternNames,
  patternSources,
} from '../packages/registry/src/manifest'
import { exportsSnapshotPath, packageExports, uiDist } from './ui-package'

// The public API is what a consumer imports from the patterns alias: each
// pattern barrel the registry installs, and the aggregate entry. Each block
// is imported from its own folder.
const modules: Record<string, string> = {
  ...Object.fromEntries(
    patternNames.map((name) => [
      name,
      `packages/patterns/src/${patternSources[name]}/index.ts`,
    ]),
  ),
  patterns: 'packages/patterns/src/index.ts',
  ...Object.fromEntries(
    blockNames.map((name) => [
      `block:${name}`,
      `packages/blocks/src/${blockSources[name]}/index.ts`,
    ]),
  ),
}
const configuration = ts.readConfigFile('tsconfig.json', ts.sys.readFile)
const parsed = ts.parseJsonConfigFileContent(
  configuration.config,
  ts.sys,
  process.cwd(),
)
const sourceProgram = ts.createProgram(parsed.fileNames, parsed.options)
const checker = sourceProgram.getTypeChecker()
const snapshot: Record<string, string[]> = {}
for (const [name, file] of Object.entries(modules)) {
  const path = resolve(file)
  const source =
    sourceProgram.getSourceFile(path) ??
    sourceProgram.getSourceFile(realpathSync(path))
  const symbol = source && checker.getSymbolAtLocation(source)
  if (!symbol) throw new Error(`No public module: ${file}`)
  const exported = checker
    .getExportsOfModule(symbol)
    .map((value) => value.name)
    .sort()
  snapshot[name] = exported
  for (const key of Object.keys(await import(resolve(file))))
    if (!exported.includes(key))
      throw new Error(`Unexpected runtime export ${name}/${key}`)
}
// The published @tc96/ui answers for its entries: removing one breaks every
// app that imports it, so the built exports must match the recorded list.
const uiManifestPath = `${uiDist}/package.json`
if (!existsSync(uiManifestPath))
  throw new Error(
    `${uiDist} is not built. Run \`bun run ui:build\` and run the command again.`,
  )
const uiExports = Object.keys(
  JSON.parse(await readFile(uiManifestPath, 'utf8')).exports,
).sort()
const sourceExports = Object.keys(packageExports()).sort()
if (uiExports.join() !== sourceExports.join())
  throw new Error(
    `${uiDist} comes from an older build: its exports differ from the source. Run \`bun run ui:build\` and run the command again.`,
  )
const baselinePath = 'docs/architecture/public-api-exports.json'
if (process.argv.includes('--record')) {
  await writeFile(baselinePath, `${JSON.stringify(snapshot, null, 2)}\n`)
  await writeFile(
    exportsSnapshotPath,
    `${JSON.stringify(uiExports, null, 2)}\n`,
  )
} else {
  const recorded: string[] = JSON.parse(
    await readFile(exportsSnapshotPath, 'utf8'),
  )
  const removed = recorded.filter((entry) => !uiExports.includes(entry))
  const added = uiExports.filter((entry) => !recorded.includes(entry))
  if (removed.length || added.length)
    throw new Error(
      `@tc96/ui exports differ from ${exportsSnapshotPath}: removed ${removed.join(', ') || 'none'}; added ${added.join(', ') || 'none'}. Record an intended change with \`bun run public-api:check --record\`.`,
    )
  const baseline: Record<string, string[]> = JSON.parse(
    await readFile(baselinePath, 'utf8'),
  )
  for (const [module, names] of Object.entries(baseline)) {
    if (!snapshot[module]) throw new Error(`Missing public module: ${module}`)
    for (const name of names)
      if (!snapshot[module].includes(name))
        throw new Error(`Missing export: ${module}/${name}`)
  }
}
console.log(
  `Verified public exports and runtime imports across ${Object.keys(modules).length} entries and ${uiExports.length} @tc96/ui exports.`,
)
