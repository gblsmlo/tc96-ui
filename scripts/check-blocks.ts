import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join, relative, resolve, sep } from 'node:path'
import ts from 'typescript'
import { blockIndexes } from '../packages/registry/src/block-index'
import { blockSources } from '../packages/registry/src/manifest'
import { isDirectoryEntry } from './files'
import { storyIndex } from './story-reference'

/** The categories of the blocks: the folder and the word the sidebar shows. */
export const blockCategories = {
  application: 'Application',
  auth: 'Auth',
  emails: 'Emails',
  settings: 'Settings',
  records: 'Records',
  dashboards: 'Dashboards',
  summary: 'Summary',
  widgets: 'Widgets',
  data: 'Data',
  'ai-agents': 'AI & Agents',
  marketing: 'Marketing',
} as const

export const blockRules = {
  number: 'BLOCK-07',
  group: 'BLOCK-05',
  layout: 'BLOCK-27',
  state: 'BLOCK-27',
  component: 'BLOCK-09',
  props: 'BLOCK-09',
  definition: 'BLOCK-09',
  folder: 'BLOCK-24',
  'main-file': 'BLOCK-09',
  story: 'BLOCK-09',
  'story-file': 'BLOCK-24',
  category: 'BLOCK-25',
  graph: 'BLOCK-21',
  page: 'BLOCK-20',
  'use-case-prop': 'BLOCK-11',
  frame: 'BLOCK-23',
  'block-import': 'BLOCK-03',
  shared: 'BLOCK-19',
} as const

export type BlockRule = keyof typeof blockRules

export interface BlockFailure {
  block: string
  rule: BlockRule
  file: string
  message: string
}

export interface BlockException {
  blocks: string[]
  rule: BlockRule
  reason: string
  closedBy: string
}

export interface BlockCheckOptions {
  blocksRoot: string
  storiesRoot: string
  /** The folder of each registry item, relative to `blocksRoot`. */
  sources: Record<string, string>
}

export interface BlockReport {
  blocks: string[]
  failures: BlockFailure[]
}

const indexFiles = new Set(blockIndexes.map((index) => `${index}/index.ts`))
const indexPaths: ReadonlySet<string> = new Set(
  blockIndexes.flatMap((index) => [index, `${index}/index`]),
)

const layouts = new Set([
  'board',
  'card',
  'grid',
  'list',
  'table',
  'timeline',
  'stats',
  'summary',
])
const states = new Set(['empty', 'empty-state', 'error', 'loading', 'skeleton'])

const exceptionsPath = 'scripts/block-exceptions.json'

const pascal = (name: string) =>
  name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')

const kebab = (text: string) =>
  text
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')

/** The page of Data that shows each published record block, whose component keeps the folder and the name it was published with. */
const recordPages: Readonly<Record<string, string>> = {
  agent: 'agents',
  campaign: 'campaigns',
  contact: 'crm',
  contract: 'legal',
  document: 'documents',
  task: 'tasks',
}

/** Where the story of a block is, and its name. */
function storyOf(item: string, category: string, group: string) {
  const [, kind, subject = ''] =
    /^record-(dialog|single|preview)(?:-(.+))?$/.exec(group) ?? []
  if (!kind)
    return { category, folder: group, name: pascal(item), page: pageOf(group) }
  const entity =
    kind === 'preview' ? (item.endsWith('-1') ? 'tasks' : 'documents') : subject
  return {
    category: 'data',
    folder: kind === 'single' ? `single-${entity}` : `record-${kind}-${entity}`,
    name: pascal(item).replace(/^RecordSingle/, 'Single'),
    page: recordPages[entity] ?? entity,
  }
}

/** The page of a group in the sidebar: a settings screen, a dashboard, a summary, a widget and an e-mail show only their subject. */
const pageOf = (group: string) =>
  group.replace(
    /^settings-|-(?:dashboard|widget|email)$|(?<!^record)-summary$/,
    '',
  )

const parsed = new Map<string, ts.SourceFile>()

function parse(file: string) {
  const cached = parsed.get(file)
  if (cached) return cached
  const source = ts.createSourceFile(
    file,
    readFileSync(file, 'utf8'),
    ts.ScriptTarget.Latest,
    true,
    file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  )
  parsed.set(file, source)
  return source
}

function sourceFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name)
    if (isDirectoryEntry(entry, path)) return sourceFiles(path)
    return /\.tsx?$/.test(entry.name) &&
      !/\.(?:test|type-test)\.tsx?$/.test(entry.name)
      ? [path]
      : []
  })
}

function moduleFile(from: string, specifier: string) {
  const base = resolve(dirname(from), specifier)
  return [`${base}.ts`, `${base}.tsx`, join(base, 'index.ts')].find(existsSync)
}

function exportedNames(file: string, seen = new Set<string>()): Set<string> {
  const names = new Set<string>()
  if (seen.has(file)) return names
  seen.add(file)
  for (const statement of parse(file).statements) {
    if (ts.isExportDeclaration(statement)) {
      const { exportClause, moduleSpecifier } = statement
      if (exportClause && ts.isNamedExports(exportClause))
        for (const { name } of exportClause.elements) names.add(name.text)
      else if (
        !exportClause &&
        moduleSpecifier &&
        ts.isStringLiteral(moduleSpecifier)
      ) {
        const target = moduleFile(file, moduleSpecifier.text)
        if (target)
          for (const name of exportedNames(target, seen)) names.add(name)
      }
      continue
    }
    const exported =
      ts.canHaveModifiers(statement) &&
      ts
        .getModifiers(statement)
        ?.some(({ kind }) => kind === ts.SyntaxKind.ExportKeyword)
    if (!exported) continue
    if (ts.isVariableStatement(statement)) {
      for (const { name } of statement.declarationList.declarations)
        if (ts.isIdentifier(name)) names.add(name.text)
    } else if (
      (ts.isFunctionDeclaration(statement) ||
        ts.isInterfaceDeclaration(statement) ||
        ts.isTypeAliasDeclaration(statement)) &&
      statement.name
    )
      names.add(statement.name.text)
  }
  return names
}

function specifiersOf(file: string) {
  const specifiers: string[] = []
  const visit = (node: ts.Node) => {
    if (
      (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
      node.moduleSpecifier &&
      ts.isStringLiteral(node.moduleSpecifier)
    )
      specifiers.push(node.moduleSpecifier.text)
    else if (
      ts.isCallExpression(node) &&
      node.expression.kind === ts.SyntaxKind.ImportKeyword &&
      node.arguments[0] &&
      ts.isStringLiteral(node.arguments[0])
    )
      specifiers.push(node.arguments[0].text)
    ts.forEachChild(node, visit)
  }
  visit(parse(file))
  return specifiers
}

const frameModule =
  /^@tc96\/(?:patterns\/(?:app-shell|navbar)|primitives\/(?:sidebar|breadcrumb))(?:\/|$)/

function declaresProp(file: string, ...names: string[]) {
  let found = false
  const visit = (node: ts.Node, inProps: boolean) => {
    const props =
      inProps ||
      ((ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node)) &&
        node.name.text.endsWith('Props'))
    if (
      props &&
      ts.isPropertySignature(node) &&
      names.includes(node.name.getText())
    )
      found = true
    if (!found) ts.forEachChild(node, (child) => visit(child, props))
  }
  visit(parse(file), false)
  return found
}

/** The files of a block and the shared ones it reaches inside `blocksRoot`. */
function reachable(entry: string, blocksRoot: string) {
  const files = new Set([entry])
  for (const file of files)
    for (const specifier of specifiersOf(file)) {
      const target = specifier.startsWith('@tc96/blocks/')
        ? moduleFile(
            join(blocksRoot, 'index.ts'),
            `./${specifier.slice('@tc96/blocks/'.length)}`,
          )
        : specifier.startsWith('.')
          ? moduleFile(file, specifier)
          : undefined
      if (target) files.add(target)
    }
  return files
}

interface Graph {
  block?: string
  nodes?: { id?: string; from?: string }[]
  reference?: string
}

export function checkBlocks({
  blocksRoot,
  sources,
  storiesRoot,
}: BlockCheckOptions): BlockReport {
  const failures: BlockFailure[] = []
  const stories = storyIndex(storiesRoot)
  const items = Object.entries(sources)
  const inside = (path: string, folder: string) =>
    path === folder || path.startsWith(`${folder}/`)
  const ownerOf = (path: string) =>
    items.find(([, folder]) => inside(path, folder))

  for (const [item, path] of items) {
    const folder = join(blocksRoot, path)
    const component = pascal(item)
    const fail = (rule: BlockRule, message: string, file = folder) =>
      failures.push({ block: item, rule, file, message })

    const [category = ''] = path.split('/')
    const group = item.replace(/-\d+$/, '')
    if (!/-[1-9]\d*$/.test(item)) fail('number', 'the name has no number')
    if (layouts.has(group))
      fail('layout', `"${group}" is a layout, not a subject`)
    if (states.has(group)) fail('state', `"${group}" is a state, not a subject`)
    if (path !== `${category}/${group}/${item}`)
      fail('folder', `the folder is not ${category}/${group}/${item}`)

    if (!existsSync(join(folder, `${item}.tsx`)))
      fail('main-file', `there is no ${item}.tsx in the folder`)

    const index = join(folder, 'index.ts')
    const names = existsSync(index) ? exportedNames(index) : new Set<string>()
    if (!names.has(component))
      fail('component', `the index does not export ${component}`, index)
    if (!names.has(`${component}Props`))
      fail('props', `the index does not export ${component}Props`, index)

    const camel = component.charAt(0).toLowerCase() + component.slice(1)
    for (const name of names)
      if (
        /^[a-z].*(?:Definition|Parts|Schemas?)$/.test(name) &&
        !name.startsWith(camel)
      )
        fail('definition', `${name} does not start with ${camel}`, index)

    const graphFile = join(folder, 'composition.graph.json')
    const graph: Graph = existsSync(graphFile)
      ? JSON.parse(readFileSync(graphFile, 'utf8'))
      : {}
    if (graph.block !== path) fail('graph', `"block" is not ${path}`, graphFile)
    if (
      !graph.nodes?.some(
        ({ from, id }) => id === component && from === `@tc96/blocks/${path}`,
      )
    )
      fail('graph', `no node is ${component} from its own folder`, graphFile)

    const story = graph.reference ? stories.get(graph.reference) : undefined
    if (!story)
      fail('story', `the graph names no story: ${graph.reference}`, graphFile)
    else {
      const expected = storyOf(item, category, group)
      if (story.name !== expected.name)
        fail('story', `the story shows "${story.name}"`, story.file)
      const [, label = '', word = '', page] = story.title.split('/')
      if (page !== undefined)
        fail('page', `the page "${story.title}" has a level more`, story.file)
      if (label !== Reflect.get(blockCategories, expected.category))
        fail('category', `the sidebar says "${label}"`, story.file)
      if (kebab(word) !== expected.page)
        fail(
          'group',
          `the page is "${expected.page}", the sidebar "${word}"`,
          story.file,
        )
      const file = `${expected.category}/${expected.folder}/${expected.folder}.stories.tsx`
      if (relative(storiesRoot, story.file).split(sep).join('/') !== file)
        fail('story-file', `the story file is not ${file}`, story.file)
    }

    for (const file of existsSync(folder) ? sourceFiles(folder) : [])
      if (declaresProp(file, 'context'))
        fail('use-case-prop', 'the props take a `context`', file)

    for (const file of existsSync(index) ? reachable(index, blocksRoot) : []) {
      const part = specifiersOf(file).find((name) => frameModule.test(name))
      if (part) fail('frame', `imports ${part}`, file)
      if (declaresProp(file, 'navbar', 'breadcrumbs'))
        fail('frame', 'the props take a part of the page frame', file)
    }
  }

  for (const file of sourceFiles(blocksRoot)) {
    const from = relative(blocksRoot, file).split(sep).join('/')
    if (indexFiles.has(from)) continue
    const owner = ownerOf(from)
    const block = owner?.[0] ?? dirname(from)
    for (const specifier of specifiersOf(file)) {
      const to = specifier.startsWith('@tc96/blocks/')
        ? specifier.slice('@tc96/blocks/'.length)
        : specifier.startsWith('.')
          ? relative(blocksRoot, resolve(dirname(file), specifier))
              .split(sep)
              .join('/')
          : undefined
      if (to === undefined) continue
      if (indexPaths.has(to))
        failures.push({
          block,
          rule: 'block-import',
          file,
          message: `imports the index ${to}`,
        })
      const target = ownerOf(to)
      if (target && target[0] !== owner?.[0])
        failures.push({
          block,
          rule: 'block-import',
          file,
          message: `imports the block ${target[0]}`,
        })
      const shared = /^(.*?)\/shared(?:\/|$)/.exec(to)?.[1]
      if (target || shared === undefined) continue
      if (!inside(from, shared))
        failures.push({
          block,
          rule: 'shared',
          file,
          message: `imports ${shared}/shared, which is not of its own group or category`,
        })
    }
  }

  return { blocks: items.map(([item]) => item), failures }
}

export interface ExceptionList {
  exceptions: BlockException[]
  problems: string[]
}

const isText = (value: unknown): value is string =>
  typeof value === 'string' && value.trim() !== ''

export function readExceptions(text: string): ExceptionList {
  let list: unknown
  try {
    list = JSON.parse(text)
  } catch (error) {
    return {
      exceptions: [],
      problems: [`invalid JSON (${(error as Error).message})`],
    }
  }
  if (!Array.isArray(list))
    return { exceptions: [], problems: ['must be an array of entries'] }
  const exceptions: BlockException[] = []
  const problems: string[] = []
  const seen = new Set<string>()
  list.forEach((value: unknown, index) => {
    const { blocks, closedBy, reason, rule } = (value ?? {}) as Partial<
      Record<string, unknown>
    >
    const reject = (message: string) =>
      problems.push(`entry ${index + 1} (${rule ?? '?'}): ${message}`)
    if (!isText(rule) || !Object.hasOwn(blockRules, rule))
      return reject(
        `unknown rule (rules: ${Object.keys(blockRules).join(', ')})`,
      )
    if (!Array.isArray(blocks) || !blocks.length || !blocks.every(isText))
      return reject('needs "blocks", a list of names')
    if (!isText(reason)) return reject('needs a "reason"')
    if (!isText(closedBy) || !/^(?:phase [2-6]|#\d+)$/.test(closedBy))
      return reject('needs "closedBy", "phase <n>" of the plan or "#<issue>"')
    for (const block of blocks) {
      const key = `${rule} ${block}`
      if (seen.has(key)) reject(`${block} is already in the list`)
      seen.add(key)
    }
    exceptions.push({ blocks, closedBy, reason, rule: rule as BlockRule })
  })
  return { exceptions, problems }
}

export function formatReport(
  { blocks, failures }: BlockReport,
  { exceptions, problems }: ExceptionList,
) {
  const excused = new Set(
    exceptions.flatMap(({ blocks: names, rule }) =>
      names.map((name) => `${rule} ${name}`),
    ),
  )
  const failing = new Set(failures.map(({ block, rule }) => `${rule} ${block}`))
  const open = failures.filter(
    ({ block, rule }) => !excused.has(`${rule} ${block}`),
  )
  const stale = [...excused].filter((key) => !failing.has(key))
  const lines = [
    ...open.map(
      ({ block, file, message, rule }) =>
        `${block}: ${blockRules[rule]} (${rule}) ${message}\n  ${relative('.', file)}`,
    ),
    ...problems.map((problem) => `${exceptionsPath}: ${problem}`),
    ...stale.map(
      (key) =>
        `${exceptionsPath}: "${key}" passes now, remove it from the list`,
    ),
  ]
  const ok = lines.length === 0
  lines.push(
    ok
      ? `blocks: ok (${blocks.length} blocks, ${excused.size} exceptions)`
      : `\n${open.length} failure(s), ${problems.length + stale.length} exception problem(s). Rules: docs/foundations/blocks.md`,
  )
  return { ok, text: lines.join('\n') }
}

if (import.meta.main) {
  const report = checkBlocks({
    blocksRoot: 'packages/blocks/src',
    sources: blockSources,
    storiesRoot: 'apps/storybook/src/blocks',
  })
  if (process.argv.includes('--json')) {
    const byRule: Record<string, string[]> = {}
    for (const { block, rule } of report.failures)
      byRule[rule] = [...new Set([...(byRule[rule] ?? []), block])]
    console.log(JSON.stringify(byRule, null, 1))
  } else {
    const { ok, text } = formatReport(
      report,
      readExceptions(readFileSync(exceptionsPath, 'utf8')),
    )
    if (ok) console.log(text)
    else {
      console.error(text)
      process.exit(1)
    }
  }
}
