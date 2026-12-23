import { existsSync, globSync, readFileSync } from 'node:fs'
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join, relative, resolve } from 'node:path'
import { defaultPreset, presets, themeRegistryItem } from '@tc96/themes'
import { build } from 'esbuild'
import ts from 'typescript'
import { collectPrompt } from '../../../scripts/assembly-prompt'
import {
  patternEntries,
  primitiveEntries,
  webBarrelPath,
} from '../../../scripts/ui-package'
import {
  blockNames,
  blockSources,
  type CompositionGraph,
  defaultConfig,
  isPackageLayer,
  type PublishedItem,
  patternNames,
  patternSources,
  prepareItem,
  type RegistryItem,
  repoImportAlias,
  rewriteRepoImports,
  uiPackage,
  webEntry,
} from './manifest'
import type { PageGraph, TemplateGraph, TemplateItem } from './template-graph'

const root = resolve('.')
const output = join(root, 'dist/registry')
await rm(output, { recursive: true, force: true })
await mkdir(output, { recursive: true })
const configuration = ts.readConfigFile('tsconfig.json', ts.sys.readFile)
const parsed = ts.parseJsonConfigFileContent(configuration.config, ts.sys, root)
const versions: Record<string, string> = {}
for (const layer of ['primitives', 'patterns', 'blocks']) {
  const manifest = JSON.parse(
    await readFile(`packages/${layer}/package.json`, 'utf8'),
  )
  Object.assign(versions, manifest.peerDependencies, manifest.dependencies)
}
// ui components, hooks, lib and patterns ship in @tc96/ui: a block's import of
// them becomes an import of webEntry and a dependency on the package, never a
// file of the item. utils is the consumer's own cn.
const packageLayer = (specifier: string) => {
  const alias = repoImportAlias(specifier)?.alias
  return !!alias && isPackageLayer(alias)
}
const consumerOwned = (specifier: string) =>
  repoImportAlias(specifier)?.alias === 'utils'
const coreHelpers = resolve('packages/core/src/helpers')
const blocksRoot = resolve('packages/blocks/src')
function distributedPath(resolvedFile: string): string | undefined {
  const under = (root: string) => {
    const rel = relative(root, resolvedFile).replaceAll('\\', '/')
    if (!rel || rel.startsWith('..')) return undefined
    return rel
  }
  const helpers = under(coreHelpers)
  if (helpers) return `helpers/${helpers}`
  const coreFile = under(resolve('packages/core/src'))
  if (coreFile && !coreFile.includes('/')) return `core/${coreFile}`
  const blocks = under(blocksRoot)
  if (blocks) return `blocks/${blocks}`
  return undefined
}
function materialize(file: string): { file: string; content: string } {
  const content = readFileSync(file, 'utf8')
  const match = content.match(/^export \* from '(@tc96\/core\/[^']+)'\s*$/)
  if (!match) return { file, content }
  const resolved = ts.resolveModuleName(match[1], file, parsed.options, ts.sys)
    .resolvedModule?.resolvedFileName
  if (!resolved)
    throw new Error(`Unresolved local dependency ${file}: ${match[1]}`)
  return { file: resolved, content: readFileSync(resolved, 'utf8') }
}
const entries = blockNames.map((name) => ({
  name,
  entry: resolve(`packages/blocks/src/${blockSources[name]}/index.ts`),
}))
const items = new Map<string, RegistryItem>()
const blockFiles = new Set<string>()
for (const { name, entry } of entries) {
  const pending = [entry]
  const seen = new Set<string>()
  const external = new Set<string>()
  const sources: RegistryItem['files'] = []
  for (;;) {
    const file = pending.pop()
    if (!file) break
    if (seen.has(file)) continue
    const ship = materialize(file)
    if (ship.file !== file && seen.has(ship.file)) continue
    seen.add(file)
    seen.add(ship.file)
    const shipped = distributedPath(ship.file)
    if (!shipped)
      throw new Error(`Unresolved local dependency ${file}: ${ship.file}`)
    if (shipped.startsWith('blocks/')) blockFiles.add(ship.file)
    sources.push({
      path: shipped,
      type: 'registry:file',
      content: ship.content,
    })
    for (const { fileName: specifier } of ts.preProcessFile(ship.content)
      .importedFiles) {
      if (packageLayer(specifier)) {
        external.add(uiPackage)
        continue
      }
      if (consumerOwned(specifier)) continue
      if (specifier.startsWith('.') || specifier.startsWith('@tc96/')) {
        const result = ts.resolveModuleName(
          specifier,
          ship.file,
          parsed.options,
          ts.sys,
        ).resolvedModule
        if (!result || !distributedPath(result.resolvedFileName))
          throw new Error(`Unresolved local dependency ${file}: ${specifier}`)
        pending.push(result.resolvedFileName)
      } else {
        const name = specifier.startsWith('@')
          ? specifier.split('/').slice(0, 2).join('/')
          : specifier.split('/')[0]
        if (name && name !== 'react/jsx-runtime' && !name.startsWith('node:'))
          external.add(name)
      }
    }
  }
  items.set(name, {
    name,
    type: 'registry:block',
    files: sources.sort((a, b) => a.path.localeCompare(b.path)),
    // @tc96/ui goes unpinned: the consumer takes the version it already has,
    // or the latest, and the blocks follow the package's semver.
    dependencies: [...external].sort().map((name) => {
      if (name === uiPackage) return name
      const version = versions[name]
      if (!version) throw new Error(`Missing dependency version: ${name}`)
      return `${name}@${version}`
    }),
  })
}

// Rewriting a block's import to webEntry keeps its names, so each name must be
// what the aggregate exports under it; a default, namespace or side-effect
// import has no named equivalent there.
const program = ts.createProgram(
  [...blockFiles, resolve(webBarrelPath)],
  parsed.options,
)
const checker = program.getTypeChecker()
const webSource = program.getSourceFile(resolve(webBarrelPath))
const webSymbol = webSource && checker.getSymbolAtLocation(webSource)
if (!webSymbol) throw new Error(`Cannot read the exports of ${webBarrelPath}`)
const webExports = new Map(
  checker.getExportsOfModule(webSymbol).map((symbol) => [symbol.name, symbol]),
)
const target = (symbol: ts.Symbol) =>
  symbol.flags & ts.SymbolFlags.Alias
    ? checker.getAliasedSymbol(symbol)
    : symbol
const unpublished: string[] = []
for (const file of [...blockFiles].sort()) {
  const source = program.getSourceFile(file)
  if (!source) throw new Error(`Cannot read ${file}`)
  const where = relative(root, file)
  for (const statement of source.statements) {
    if (
      !(
        ts.isImportDeclaration(statement) || ts.isExportDeclaration(statement)
      ) ||
      !statement.moduleSpecifier ||
      !ts.isStringLiteral(statement.moduleSpecifier) ||
      !packageLayer(statement.moduleSpecifier.text)
    )
      continue
    const specifier = statement.moduleSpecifier.text
    const elements = ts.isImportDeclaration(statement)
      ? statement.importClause?.namedBindings &&
        ts.isNamedImports(statement.importClause.namedBindings) &&
        !statement.importClause.name
        ? statement.importClause.namedBindings.elements
        : undefined
      : statement.exportClause && ts.isNamedExports(statement.exportClause)
        ? statement.exportClause.elements
        : undefined
    if (!elements) {
      unpublished.push(`${where}: ${specifier} is not imported by name`)
      continue
    }
    for (const element of elements) {
      const name = (element.propertyName ?? element.name).text
      const published = webExports.get(name)
      const local = ts.isImportSpecifier(element)
        ? checker.getSymbolAtLocation(element.name)
        : checker.getExportSpecifierLocalTargetSymbol(element)
      if (!published || !local || target(published) !== target(local))
        unpublished.push(`${where}: ${name} from ${specifier}`)
    }
  }
}
if (unpublished.length)
  throw new Error(
    `Blocks import names that ${webEntry} does not export; export them from their pattern barrel:\n${unpublished.join('\n')}`,
  )

for (const [name, item] of items)
  await writeFile(
    join(output, `${name}.json`),
    `${JSON.stringify(prepareItem(item, defaultConfig), null, 2)}\n`,
  )
// collectPrompt reads each block's npm dependencies back from dist/registry,
// so the prompts go in once every item is written.
const missingInPrompt: string[] = []
for (const name of blockNames) {
  const path = join(output, `${name}.json`)
  const item = JSON.parse(await readFile(path, 'utf8')) as RegistryItem
  const prompt = await collectPrompt(name)
  const code = rewriteRepoImports('reference.tsx', prompt.code, defaultConfig)
  for (const statement of ts.createSourceFile(
    'reference.tsx',
    code,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  ).statements)
    if (
      ts.isImportDeclaration(statement) &&
      ts.isStringLiteral(statement.moduleSpecifier) &&
      statement.moduleSpecifier.text === webEntry
    ) {
      const bindings = statement.importClause?.namedBindings
      for (const element of bindings && ts.isNamedImports(bindings)
        ? bindings.elements
        : [])
        if (!webExports.has((element.propertyName ?? element.name).text))
          missingInPrompt.push(
            `${name}: ${(element.propertyName ?? element.name).text}`,
          )
    }
  await writeFile(path, `${JSON.stringify({ ...item, prompt }, null, 2)}\n`)
}
if (missingInPrompt.length)
  throw new Error(
    `Block prompts import names that ${webEntry} does not export:\n${missingInPrompt.join('\n')}`,
  )

// tc96 add refuses the items of the layers @tc96/ui publishes; this list lets
// the refusal name the import that replaces each one.
const entryProgram = ts.createProgram(
  [
    ...Object.values(primitiveEntries()),
    ...Object.values(patternEntries()),
    ...patternNames.map(
      (name) => `packages/patterns/src/${patternSources[name]}/index.ts`,
    ),
  ]
    .filter((file) => existsSync(file))
    .map((file) => resolve(file)),
  parsed.options,
)
const entryChecker = entryProgram.getTypeChecker()
const exportedNames = (file: string) => {
  const source = entryProgram.getSourceFile(resolve(file))
  const symbol = source && entryChecker.getSymbolAtLocation(source)
  const resolveExport = (exported: ts.Symbol) =>
    exported.flags & ts.SymbolFlags.Alias
      ? entryChecker.getAliasedSymbol(exported)
      : exported
  return symbol
    ? entryChecker
        .getExportsOfModule(symbol)
        .filter(
          (exported) => resolveExport(exported).flags & ts.SymbolFlags.Value,
        )
        .map(({ name }) => name)
    : []
}
const pascal = (name: string) =>
  name.replace(/(^|-)([a-z])/g, (_, __, letter: string) => letter.toUpperCase())
const example = (preferred: string, file: string) => {
  if (webExports.has(preferred)) return preferred
  const found = exportedNames(file).find((name) => webExports.has(name))
  if (!found) throw new Error(`${file} exports nothing ${webEntry} re-exports`)
  return found
}
const uiPublished: PublishedItem[] = Object.entries(primitiveEntries()).map(
  ([entry, source]) => {
    const name = entry.replace(/^web\/primitives\//, '')
    return {
      name,
      layer: 'ui',
      subpath: `${uiPackage}/${entry}`,
      example: example(pascal(name.split('/').at(-1) ?? name), source),
    }
  },
)
const patternBarrels = patternEntries()
const graphRoot = (folder: string) => {
  const path = `packages/patterns/src/${folder}/composition.graph.json`
  return existsSync(path)
    ? (JSON.parse(readFileSync(path, 'utf8')) as CompositionGraph).nodes[0]?.id
    : undefined
}
const patternPublished: PublishedItem[] = [
  ...patternNames.map((name) => [name, name] as const),
  ['view', 'collection'] as const,
].map(([name, owner]) => {
  const folder = patternSources[owner]
  const barrel = patternBarrels[`web/patterns/${folder}`]
  const source = barrel ?? `packages/patterns/src/${folder}/index.ts`
  return {
    name,
    layer: 'patterns',
    subpath: `${uiPackage}/web/patterns${barrel ? `/${folder}` : ''}`,
    example: example(graphRoot(folder) ?? pascal(name), source),
  }
})
const published = {
  package: uiPackage,
  entry: webEntry,
  items: [...uiPublished, ...patternPublished].sort((a, b) =>
    a.name.localeCompare(b.name),
  ),
}
const clash = published.items.find(
  (item, index) => published.items[index + 1]?.name === item.name,
)
if (clash) throw new Error(`${clash.name} is both a ui item and a pattern`)
await writeFile(
  join(output, 'published.json'),
  `${JSON.stringify(published, null, 2)}\n`,
)
const cliOutput = resolve('dist/cli')
await rm(join(cliOutput, 'registry'), { recursive: true, force: true })
await mkdir(join(cliOutput, 'registry'), { recursive: true })
for (const name of [...blockNames, 'published'])
  await writeFile(
    join(cliOutput, `registry/${name}.json`),
    await readFile(join(output, `${name}.json`)),
  )
const templates = globSync('apps/*/template.graph.json').map(
  (path): TemplateItem => {
    const graph = JSON.parse(readFileSync(path, 'utf8')) as TemplateGraph
    return {
      graph,
      name: `templates/${graph.template}`,
      pages: Object.fromEntries(
        graph.pages.map((page) => [
          page.name,
          JSON.parse(
            readFileSync(join(dirname(path), page.graph), 'utf8'),
          ) as PageGraph,
        ]),
      ),
      type: 'tc96:template',
    }
  },
)
await mkdir(join(cliOutput, 'registry/templates'), { recursive: true })
for (const item of templates)
  await writeFile(
    join(cliOutput, `registry/${item.name}.json`),
    `${JSON.stringify(item, null, 2)}\n`,
  )
await rm(join(cliOutput, 'registry/themes'), { recursive: true, force: true })
await mkdir(join(cliOutput, 'registry/themes'), { recursive: true })
for (const preset of presets)
  await writeFile(
    join(cliOutput, `registry/themes/${preset.name}.json`),
    `${JSON.stringify(themeRegistryItem(preset, defaultPreset), null, 2)}\n`,
  )
if (ts.sys.fileExists('packages/registry/src/cli.ts')) {
  await build({
    entryPoints: ['packages/registry/src/cli.ts'],
    bundle: true,
    packages: 'external',
    platform: 'node',
    format: 'esm',
    target: 'node22',
    outfile: join(cliOutput, 'cli.js'),
    banner: { js: '#!/usr/bin/env node' },
  })
}
await writeFile(
  join(cliOutput, 'package.json'),
  `${JSON.stringify(
    {
      name: '@tc96/cli',
      version: '0.34.0',
      description:
        'Installs the tc96 blocks and themes as source into a tc96 monorepo; ui components and patterns come from @tc96/ui.',
      keywords: ['tc96', 'coss', 'react', 'patterns', 'registry', 'cli'],
      type: 'module',
      license: 'MIT',
      repository: {
        type: 'git',
        url: 'git+https://github.com/gblsmlo/tc96-ui.git',
      },
      engines: { node: '>=22' },
      bin: { tc96: 'cli.js' },
      // Pacote com escopo nasce restrito no npm; o CLI e publico.
      publishConfig: { access: 'public' },
      files: ['cli.js', 'registry', 'README.md', 'LICENSE'],
      dependencies: { typescript: '6.0.3' },
    },
    null,
    2,
  )}\n`,
)
await writeFile(join(cliOutput, 'LICENSE'), await readFile('LICENSE'))
// O repositorio e privado: o README publicado para antes de Development, que
// descreve os scripts do monorepo e aponta para documentos e issues internos.
const readme = await readFile('README.md', 'utf8')
const publicEnd = readme.indexOf('\n## Development')
if (publicEnd === -1) throw new Error('README.md lost its Development section')
await writeFile(
  join(cliOutput, 'README.md'),
  `${readme.slice(0, publicEnd).trimEnd()}\n`,
)
console.log(
  `Generated ${entries.length} block registry items, ${templates.length} templates, ${published.items.length} items published in ${uiPackage} and the Node CLI artifact.`,
)
