import { existsSync, realpathSync } from 'node:fs'
import { readdir, readFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import ts from 'typescript'
import { blockSources, patternSources } from '../packages/registry/src/manifest'
import { isDirectoryEntry } from './files'

export interface CompositionViolation {
  pattern: string
  rule: string
  message: string
  parent?: string
  child?: string
  id?: string
}

export interface CompositionException {
  pattern: string
  rule: string
  reason: string
  parent?: string
  child?: string
  id?: string
}

interface CompositionNode {
  id: string
  from: string
}

interface CompositionEdge {
  parent: string
  child: string
  slot: string
  cardinality: 'one' | 'many'
  provider?: boolean
}

interface Composition {
  pattern: string
  nodes: CompositionNode[]
  edges: CompositionEdge[]
  reference: string
}

const patternsDirectory = 'packages/patterns/src'
const componentsDirectory = 'packages/primitives/src/components'
const storiesRoot = 'apps/storybook/src'
const storiesPatternsDirectory = 'apps/storybook/src/patterns'
const exceptionsPath = 'scripts/composition-exceptions.json'
const patternsAlias = '@tc96/patterns'
const aliasPrefix = '@tc96/primitives/'

export function withoutExceptions(
  found: readonly CompositionViolation[],
  exceptions: readonly CompositionException[],
) {
  return found.filter(
    (violation) =>
      !exceptions.some(
        (exception) =>
          exception.pattern === violation.pattern &&
          exception.rule === violation.rule &&
          (exception.parent === undefined ||
            exception.parent === violation.parent) &&
          (exception.child === undefined ||
            exception.child === violation.child) &&
          (exception.id === undefined || exception.id === violation.id),
      ),
  )
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const isString = (value: unknown): value is string =>
  typeof value === 'string' && value !== ''

export function findShapeProblems(pattern: string, value: unknown) {
  const problems: string[] = []
  if (!isRecord(value)) return ['composition.graph.json is not an object']
  if (value.pattern !== pattern)
    problems.push(
      `pattern must be "${pattern}", found ${String(value.pattern)}`,
    )
  if (!isString(value.reference)) problems.push('reference must be a string')
  if (!Array.isArray(value.nodes)) problems.push('nodes must be an array')
  else
    for (const [index, node] of value.nodes.entries())
      if (!isRecord(node) || !isString(node.id) || !isString(node.from))
        problems.push(`nodes[${index}] needs id and from`)
  if (!Array.isArray(value.edges)) problems.push('edges must be an array')
  else
    for (const [index, edge] of value.edges.entries()) {
      if (
        !isRecord(edge) ||
        !isString(edge.parent) ||
        !isString(edge.child) ||
        !isString(edge.slot) ||
        (edge.cardinality !== 'one' && edge.cardinality !== 'many') ||
        (edge.provider !== undefined && typeof edge.provider !== 'boolean')
      )
        problems.push(
          `edges[${index}] needs parent, child, slot, cardinality one|many and an optional boolean provider`,
        )
    }
  return problems
}

const startCase = (name: string) =>
  name
    .replace(/_/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
    .replace(/([A-Za-z])([0-9])/g, '$1 $2')
    .replace(/([0-9])([A-Za-z])/g, '$1 $2')

const sanitize = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

export function storyId(title: string, exportName: string) {
  const kind = title.split('/').map(sanitize).join('-')
  return `${kind}--${sanitize(startCase(exportName))}`
}

export function readStoryIds(file: string, source: string) {
  return readStoryEntries(file, source).map(({ id }) => id)
}

/** The id and export name of every story of a stories file, read statically. */
export function readStoryEntries(
  file: string,
  source: string,
): { id: string; exportName: string }[] {
  const sourceFile = ts.createSourceFile(
    file,
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  )
  const unwrap = (expression: ts.Expression): ts.Expression =>
    ts.isSatisfiesExpression(expression) ||
    ts.isAsExpression(expression) ||
    ts.isParenthesizedExpression(expression)
      ? unwrap(expression.expression)
      : expression
  const declarations = new Map<string, ts.Expression>()
  for (const statement of sourceFile.statements)
    if (ts.isVariableStatement(statement))
      for (const declaration of statement.declarationList.declarations)
        if (ts.isIdentifier(declaration.name) && declaration.initializer)
          declarations.set(declaration.name.text, declaration.initializer)

  let meta: ts.Expression | undefined
  for (const statement of sourceFile.statements)
    if (ts.isExportAssignment(statement) && !statement.isExportEquals)
      meta = statement.expression
  if (meta) meta = unwrap(meta)
  if (meta && ts.isIdentifier(meta) && declarations.has(meta.text))
    meta = unwrap(declarations.get(meta.text) as ts.Expression)
  if (!meta || !ts.isObjectLiteralExpression(meta)) return []
  const titleProperty = meta.properties.find(
    (property): property is ts.PropertyAssignment =>
      ts.isPropertyAssignment(property) &&
      ts.isIdentifier(property.name) &&
      property.name.text === 'title',
  )
  if (
    !titleProperty ||
    !(
      ts.isStringLiteral(titleProperty.initializer) ||
      ts.isNoSubstitutionTemplateLiteral(titleProperty.initializer)
    )
  )
    return []
  const title = titleProperty.initializer.text

  const ids: { id: string; exportName: string }[] = []
  for (const statement of sourceFile.statements) {
    if (
      ts.isVariableStatement(statement) &&
      ts
        .getModifiers(statement)
        ?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword)
    )
      for (const declaration of statement.declarationList.declarations)
        if (ts.isIdentifier(declaration.name))
          ids.push({
            id: storyId(title, declaration.name.text),
            exportName: declaration.name.text,
          })
    if (
      ts.isFunctionDeclaration(statement) &&
      statement.name &&
      ts
        .getModifiers(statement)
        ?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword) &&
      !ts
        .getModifiers(statement)
        ?.some((modifier) => modifier.kind === ts.SyntaxKind.DefaultKeyword)
    )
      ids.push({
        id: storyId(title, statement.name.text),
        exportName: statement.name.text,
      })
  }
  return ids
}

async function walk(
  directory: string,
  accept: (name: string) => boolean,
  seen = new Set<string>(),
) {
  if (!existsSync(directory)) return []
  let real: string
  try {
    real = realpathSync(directory)
  } catch {
    return []
  }
  if (seen.has(real)) return []
  seen.add(real)
  const found: string[] = []
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name)
    if (isDirectoryEntry(entry, path)) {
      if (entry.name !== 'node_modules')
        found.push(...(await walk(path, accept, seen)))
    } else if (accept(entry.name)) found.push(path)
  }
  return found
}

const tagName = (element: ts.JsxOpeningLikeElement) => element.tagName.getText()

export interface JsxFacts {
  appears: Set<string>
  nested: Set<string>
  slotted: Set<string>
}

const elementsIn = (
  node: ts.Node,
  constants: ReadonlyMap<string, ts.Node> = new Map(),
) => {
  const names = new Set<string>()
  const seen = new Set<string>()
  const visit = (current: ts.Node) => {
    if (ts.isIdentifier(current) && !seen.has(current.text)) {
      const target = constants.get(current.text)
      if (target) {
        seen.add(current.text)
        visit(target)
      }
    }
    if (ts.isJsxSelfClosingElement(current)) names.add(tagName(current))
    else if (ts.isJsxElement(current))
      names.add(tagName(current.openingElement))
    ts.forEachChild(current, visit)
  }
  visit(node)
  return names
}

export function readJsxFacts(file: string, source: string): JsxFacts {
  const sourceFile = ts.createSourceFile(
    file,
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  )
  const facts: JsxFacts = {
    appears: new Set(),
    nested: new Set(),
    slotted: new Set(),
  }
  const visit = (node: ts.Node) => {
    if (ts.isJsxSelfClosingElement(node)) facts.appears.add(tagName(node))
    if (ts.isJsxElement(node)) {
      const parent = tagName(node.openingElement)
      facts.appears.add(parent)
      for (const child of node.children)
        for (const name of elementsIn(child))
          facts.nested.add(`${parent}>${name}`)
    }
    if (ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node)) {
      const opening = ts.isJsxElement(node) ? node.openingElement : node
      const parent = tagName(opening)
      for (const attribute of opening.attributes.properties)
        if (ts.isJsxAttribute(attribute) && attribute.initializer)
          for (const name of elementsIn(attribute.initializer))
            facts.slotted.add(`${parent}>${attribute.name.getText()}>${name}`)
    }
    ts.forEachChild(node, visit)
  }
  visit(sourceFile)
  const component = readMetaComponent(sourceFile)
  if (component) {
    const constants = new Map<string, ts.Node>()
    for (const statement of sourceFile.statements)
      if (ts.isVariableStatement(statement))
        for (const declaration of statement.declarationList.declarations)
          if (ts.isIdentifier(declaration.name) && declaration.initializer)
            constants.set(declaration.name.text, declaration.initializer)
    const collectArgs = (node: ts.Node) => {
      if (
        ts.isPropertyAssignment(node) &&
        node.name.getText() === 'args' &&
        ts.isObjectLiteralExpression(node.initializer)
      )
        for (const property of node.initializer.properties)
          if (
            ts.isPropertyAssignment(property) ||
            ts.isShorthandPropertyAssignment(property)
          )
            for (const name of elementsIn(
              ts.isPropertyAssignment(property)
                ? property.initializer
                : property.name,
              constants,
            ))
              facts.slotted.add(
                `${component}>${property.name.getText()}>${name}`,
              )
      ts.forEachChild(node, collectArgs)
    }
    collectArgs(sourceFile)
  }
  return facts
}

function readMetaComponent(sourceFile: ts.SourceFile) {
  const unwrap = (expression: ts.Expression): ts.Expression =>
    ts.isSatisfiesExpression(expression) ||
    ts.isAsExpression(expression) ||
    ts.isParenthesizedExpression(expression)
      ? unwrap(expression.expression)
      : expression
  let meta: ts.Expression | undefined
  for (const statement of sourceFile.statements)
    if (ts.isExportAssignment(statement) && !statement.isExportEquals)
      meta = unwrap(statement.expression)
  if (meta && ts.isIdentifier(meta)) {
    const name = meta.text
    meta = undefined
    for (const statement of sourceFile.statements)
      if (ts.isVariableStatement(statement))
        for (const declaration of statement.declarationList.declarations)
          if (
            ts.isIdentifier(declaration.name) &&
            declaration.name.text === name &&
            declaration.initializer
          )
            meta = unwrap(declaration.initializer)
  }
  if (!meta || !ts.isObjectLiteralExpression(meta)) return undefined
  const property = meta.properties.find(
    (item): item is ts.PropertyAssignment =>
      ts.isPropertyAssignment(item) && item.name.getText() === 'component',
  )
  return property && ts.isIdentifier(property.initializer)
    ? property.initializer.text
    : undefined
}

export function mergeFacts(all: readonly JsxFacts[]): JsxFacts {
  const merged: JsxFacts = {
    appears: new Set(),
    nested: new Set(),
    slotted: new Set(),
  }
  for (const facts of all)
    for (const key of ['appears', 'nested', 'slotted'] as const)
      for (const value of facts[key]) merged[key].add(value)
  return merged
}

export type EdgeProof = 'proven' | 'weak' | 'missing'

export function proveEdge(edge: CompositionEdge, facts: JsxFacts): EdgeProof {
  if (facts.nested.has(`${edge.parent}>${edge.child}`)) return 'proven'
  if (facts.slotted.has(`${edge.parent}>${edge.slot}>${edge.child}`))
    return 'proven'
  if (facts.appears.has(edge.parent) && facts.appears.has(edge.child))
    return 'weak'
  return 'missing'
}

function createExportReader(entries: readonly string[]) {
  const configFile = ts.readConfigFile('tsconfig.base.json', ts.sys.readFile)
  const parsed = ts.parseJsonConfigFileContent(
    configFile.config,
    ts.sys,
    resolve('.'),
  )
  const program = ts.createProgram({
    rootNames: entries.map((entry) => resolve(entry)),
    options: { ...parsed.options, noEmit: true },
  })
  const checker = program.getTypeChecker()
  const cache = new Map<string, Set<string> | undefined>()
  return (file: string) => {
    if (cache.has(file)) return cache.get(file)
    const sourceFile = program.getSourceFile(resolve(file))
    const symbol = sourceFile && checker.getSymbolAtLocation(sourceFile)
    const names = symbol
      ? new Set(checker.getExportsOfModule(symbol).map((item) => item.name))
      : undefined
    cache.set(file, names)
    return names
  }
}

export function resolveModule(directory: string, subpath: string) {
  const base = join(directory, subpath)
  return [
    `${base}.tsx`,
    `${base}.ts`,
    join(base, 'index.ts'),
    join(base, 'index.tsx'),
  ].find((candidate) => existsSync(candidate))
}

export async function checkComposition() {
  const violations: CompositionViolation[] = []
  const rootBarrel = join(patternsDirectory, 'index.ts')

  const storyFiles = await walk(storiesRoot, (name) =>
    name.endsWith('.stories.tsx'),
  )
  const storyIds = new Set<string>()
  for (const file of storyFiles)
    for (const id of readStoryIds(file, await readFile(file, 'utf8')))
      storyIds.add(id)

  const entries = [rootBarrel]
  const compositions: { pattern: string; value: unknown }[] = []
  for (const folder of Object.values(patternSources).sort()) {
    const path = join(patternsDirectory, folder, 'composition.graph.json')
    if (!existsSync(path)) {
      violations.push({
        pattern: folder,
        rule: 'coverage',
        message: `no composition.graph.json at ${join(patternsDirectory, folder)}`,
      })
      continue
    }
    compositions.push({
      pattern: folder,
      value: JSON.parse(await readFile(path, 'utf8')),
    })
    entries.push(join(patternsDirectory, folder, 'index.ts'))
  }
  const knownFolders = new Set<string>(Object.values(patternSources))
  for (const path of await walk(
    patternsDirectory,
    (name) => name === 'composition.graph.json',
  )) {
    const folder = path
      .slice(patternsDirectory.length + 1)
      .replace(/\/composition\.graph\.json$/, '')
    if (knownFolders.has(folder)) continue
    compositions.push({
      pattern: folder,
      value: JSON.parse(await readFile(path, 'utf8')),
    })
    entries.push(join(patternsDirectory, folder, 'index.ts'))
  }

  const componentModules = new Set<string>()
  for (const { value } of compositions)
    if (isRecord(value) && Array.isArray(value.nodes))
      for (const node of value.nodes)
        if (
          isRecord(node) &&
          typeof node.from === 'string' &&
          node.from.startsWith(aliasPrefix) &&
          node.from !== patternsAlias
        ) {
          const file = resolveModule(
            componentsDirectory,
            node.from.slice(aliasPrefix.length),
          )
          if (file) componentModules.add(file)
        }
  const exportsOf = createExportReader([
    ...entries.filter((entry) => existsSync(entry)),
    ...componentModules,
  ])

  for (const { pattern, value } of compositions) {
    const problems = findShapeProblems(pattern, value)
    for (const message of problems)
      violations.push({ pattern, rule: 'shape', message })
    if (problems.length) continue
    const composition = value as Composition

    const ownBarrel = join(patternsDirectory, pattern, 'index.ts')
    const ownExports = exportsOf(ownBarrel) ?? new Set<string>()
    const rootExports = exportsOf(rootBarrel) ?? new Set<string>()
    const declared = new Set<string>()
    for (const node of composition.nodes) {
      declared.add(node.id)
      if (node.from === patternsAlias) {
        if (!ownExports.has(node.id) && !rootExports.has(node.id))
          violations.push({
            pattern,
            rule: 'node',
            id: node.id,
            message: `${node.id} is not exported by ${ownBarrel} or ${rootBarrel}`,
          })
        continue
      }
      const file = node.from.startsWith(aliasPrefix)
        ? resolveModule(
            componentsDirectory,
            node.from.slice(aliasPrefix.length),
          )
        : undefined
      if (!file) {
        violations.push({
          pattern,
          rule: 'node',
          id: node.id,
          message: `${node.id} comes from ${node.from}, which is neither ${patternsAlias} nor a module under ${componentsDirectory}`,
        })
        continue
      }
      if (!exportsOf(file)?.has(node.id))
        violations.push({
          pattern,
          rule: 'node',
          id: node.id,
          message: `${node.id} is not exported by ${file}`,
        })
    }

    const storyFolder = join(storiesPatternsDirectory, pattern)
    const files = await walk(storyFolder, (name) => name.endsWith('.tsx'))
    const facts = mergeFacts(
      await Promise.all(
        files.map(async (file) =>
          readJsxFacts(file, await readFile(file, 'utf8')),
        ),
      ),
    )
    for (const edge of composition.edges) {
      const label = `${edge.parent} > ${edge.child} (${edge.slot})`
      const missingNode = [edge.parent, edge.child].find(
        (name) => !declared.has(name),
      )
      if (missingNode) {
        violations.push({
          pattern,
          rule: 'edge',
          parent: edge.parent,
          child: edge.child,
          message: `${label}: ${missingNode} is not a declared node`,
        })
        continue
      }
      const proof = proveEdge(edge, facts)
      const entry = {
        pattern,
        rule: 'edge',
        parent: edge.parent,
        child: edge.child,
      }
      if (proof === 'missing')
        violations.push({
          ...entry,
          message: `${label}: ${[edge.parent, edge.child].filter((name) => !facts.appears.has(name)).join(' and ')} never appears as JSX under ${storyFolder}`,
        })
      else if (proof === 'weak')
        violations.push({
          ...entry,
          message: `${label}: both appear under ${storyFolder} but no story nests them literally; write the assembly in a story instead of a helper`,
        })
    }

    if (!storyIds.has(composition.reference))
      violations.push({
        pattern,
        rule: 'reference',
        message: `reference ${composition.reference} is not a story id`,
      })
  }
  violations.push(...(await checkBlockCompositions(storyIds)))
  violations.push(...(await checkTemplateCompositions(storyIds)))
  return violations
}

const blocksDirectory = 'packages/blocks/src'
const blocksAlias = '@tc96/blocks/'
export const blockDomains = ['lawtech', 'fintech', 'saas', 'shared'] as const

export function findBlockShapeProblems(block: string, value: unknown) {
  if (!isRecord(value)) return ['composition.graph.json is not an object']
  const problems = findShapeProblems(block, {
    ...value,
    pattern: value.block,
  }).map((problem) => problem.replace(/^pattern must be/, 'block must be'))
  const domains = value.domains
  if (
    !Array.isArray(domains) ||
    !domains.length ||
    !domains.every((domain) =>
      blockDomains.includes(domain as (typeof blockDomains)[number]),
    )
  )
    problems.push(
      `domains must be a non-empty list of ${blockDomains.join(', ')}`,
    )
  else if (domains.includes('shared') && domains.length > 1)
    problems.push(
      'shared stands alone: list every domain the block serves, or shared',
    )
  return problems
}

function moduleOf(from: string, localDirectory?: string) {
  if (localDirectory && from.startsWith('./'))
    return resolveModule(localDirectory, from.slice(2))
  if (from === patternsAlias) return join(patternsDirectory, 'index.ts')
  if (from.startsWith(blocksAlias))
    return resolveModule(blocksDirectory, from.slice(blocksAlias.length))
  if (from.startsWith(aliasPrefix))
    return resolveModule(componentsDirectory, from.slice(aliasPrefix.length))
  return undefined
}

// A block's own code is the assembly the consumer copies, so its edges are
// proven against its source folder; the first node is the block itself, and
// an edge from it is proven when the child is rendered anywhere in the block.
export async function checkBlockCompositions(storyIds: ReadonlySet<string>) {
  const violations: CompositionViolation[] = []
  const graphs: { block: string; value: unknown }[] = []
  for (const block of Object.values(blockSources).sort()) {
    const path = join(blocksDirectory, block, 'composition.graph.json')
    if (!existsSync(path)) {
      violations.push({
        pattern: block,
        rule: 'coverage',
        message: `no composition.graph.json at ${join(blocksDirectory, block)}`,
      })
      continue
    }
    graphs.push({ block, value: JSON.parse(await readFile(path, 'utf8')) })
  }
  const modules = new Set<string>()
  for (const { value } of graphs)
    if (isRecord(value) && Array.isArray(value.nodes))
      for (const node of value.nodes)
        if (isRecord(node) && typeof node.from === 'string') {
          const file = moduleOf(node.from)
          if (file) modules.add(file)
        }
  const exportsOf = createExportReader([...modules])

  for (const { block, value } of graphs) {
    const problems = findBlockShapeProblems(block, value)
    for (const message of problems)
      violations.push({ pattern: block, rule: 'shape', message })
    if (problems.length) continue
    const graph = value as Omit<Composition, 'pattern'>
    const declared = new Set<string>()
    for (const node of graph.nodes) {
      declared.add(node.id)
      const file = moduleOf(node.from)
      if (!file || !exportsOf(file)?.has(node.id))
        violations.push({
          pattern: block,
          rule: 'node',
          id: node.id,
          message: file
            ? `${node.id} is not exported by ${file}`
            : `${node.id} comes from ${node.from}, which resolves to no module under packages/blocks/src or packages/primitives/src/components`,
        })
    }
    const [root] = graph.nodes
    if (root && !root.from.startsWith(blocksAlias))
      violations.push({
        pattern: block,
        rule: 'shape',
        message: `the first node must be the block itself, from ${blocksAlias}...; found ${root.id} from ${root.from}`,
      })

    const source = join(blocksDirectory, block)
    const files = await walk(source, (name) => name.endsWith('.tsx'))
    const facts = mergeFacts(
      await Promise.all(
        files.map(async (file) =>
          readJsxFacts(file, await readFile(file, 'utf8')),
        ),
      ),
    )
    for (const edge of graph.edges) {
      const label = `${edge.parent} > ${edge.child} (${edge.slot})`
      const missingNode = [edge.parent, edge.child].find(
        (name) => !declared.has(name),
      )
      const entry = {
        pattern: block,
        rule: 'edge',
        parent: edge.parent,
        child: edge.child,
      }
      if (missingNode) {
        violations.push({
          ...entry,
          message: `${label}: ${missingNode} is not a declared node`,
        })
        continue
      }
      if (edge.parent === root?.id) {
        if (!facts.appears.has(edge.child))
          violations.push({
            ...entry,
            message: `${label}: ${edge.child} is never rendered under ${source}`,
          })
        continue
      }
      const proof = proveEdge(edge, facts)
      if (proof !== 'proven')
        violations.push({
          ...entry,
          message:
            proof === 'missing'
              ? `${label}: ${[edge.parent, edge.child].filter((name) => !facts.appears.has(name)).join(' and ')} never appears as JSX under ${source}`
              : `${label}: both appear under ${source} but the block never nests them literally`,
        })
    }
    if (!storyIds.has(graph.reference))
      violations.push({
        pattern: block,
        rule: 'reference',
        message: `reference ${graph.reference} is not a story id`,
      })
  }
  return violations
}

const templatesDirectory = 'apps/storybook/src/templates'

export function findTemplateShapeProblems(template: string, value: unknown) {
  if (!isRecord(value)) return ['composition.graph.json is not an object']
  return findBlockShapeProblems(template, {
    ...value,
    block: value.template,
  }).map((problem) => problem.replace(/^block must be/, 'template must be'))
}

// A template is a whole page that only lives in Storybook; its graph names
// the blocks and patterns the page mounts, so the chain page > blocks >
// patterns > ui is read by following each node's own graph. The first node is
// the template component, imported from a file of its folder ("./...").
export async function checkTemplateCompositions(storyIds: ReadonlySet<string>) {
  const violations: CompositionViolation[] = []
  const graphs: { template: string; folder: string; value: unknown }[] = []
  for (const path of await walk(
    templatesDirectory,
    (name) => name === 'composition.graph.json',
  )) {
    const folder = path.slice(0, -'/composition.graph.json'.length)
    graphs.push({
      template: folder.slice(templatesDirectory.length + 1),
      folder,
      value: JSON.parse(await readFile(path, 'utf8')),
    })
  }
  const modules = new Set<string>()
  for (const { folder, value } of graphs)
    if (isRecord(value) && Array.isArray(value.nodes))
      for (const node of value.nodes)
        if (isRecord(node) && typeof node.from === 'string') {
          const file = moduleOf(node.from, folder)
          if (file) modules.add(file)
        }
  const exportsOf = createExportReader([...modules])

  for (const { template, folder, value } of graphs) {
    const problems = findTemplateShapeProblems(template, value)
    for (const message of problems)
      violations.push({
        pattern: `templates/${template}`,
        rule: 'shape',
        message,
      })
    if (problems.length) continue
    const graph = value as Omit<Composition, 'pattern'>
    const declared = new Set<string>()
    for (const node of graph.nodes) {
      declared.add(node.id)
      const file = moduleOf(node.from, folder)
      if (!file || !exportsOf(file)?.has(node.id))
        violations.push({
          pattern: `templates/${template}`,
          rule: 'node',
          id: node.id,
          message: file
            ? `${node.id} is not exported by ${file}`
            : `${node.id} comes from ${node.from}, which resolves to no module`,
        })
    }
    const [root] = graph.nodes
    if (root && !root.from.startsWith('./'))
      violations.push({
        pattern: `templates/${template}`,
        rule: 'shape',
        message: `the first node must be the template itself, from a file of its folder ("./..."); found ${root.id} from ${root.from}`,
      })
    const files = (await walk(folder, (name) => name.endsWith('.tsx'))).filter(
      (file) => !file.endsWith('.stories.tsx'),
    )
    const facts = mergeFacts(
      await Promise.all(
        files.map(async (file) =>
          readJsxFacts(file, await readFile(file, 'utf8')),
        ),
      ),
    )
    for (const edge of graph.edges) {
      const label = `${edge.parent} > ${edge.child} (${edge.slot})`
      const entry = {
        pattern: `templates/${template}`,
        rule: 'edge',
        parent: edge.parent,
        child: edge.child,
      }
      const missingNode = [edge.parent, edge.child].find(
        (name) => !declared.has(name),
      )
      if (missingNode) {
        violations.push({
          ...entry,
          message: `${label}: ${missingNode} is not a declared node`,
        })
        continue
      }
      if (edge.parent === root?.id) {
        if (!facts.appears.has(edge.child))
          violations.push({
            ...entry,
            message: `${label}: ${edge.child} is never rendered under ${folder}`,
          })
        continue
      }
      const proof = proveEdge(edge, facts)
      if (proof !== 'proven')
        violations.push({
          ...entry,
          message:
            proof === 'missing'
              ? `${label}: ${[edge.parent, edge.child].filter((name) => !facts.appears.has(name)).join(' and ')} never appears as JSX under ${folder}`
              : `${label}: both appear under ${folder} but the template never nests them literally`,
        })
    }
    if (!storyIds.has(graph.reference))
      violations.push({
        pattern: `templates/${template}`,
        rule: 'reference',
        message: `reference ${graph.reference} is not a story id`,
      })
  }
  return violations
}

if (import.meta.main) {
  const exceptions = JSON.parse(
    await readFile(exceptionsPath, 'utf8'),
  ) as CompositionException[]
  const only = process.argv.slice(2).filter((arg) => !arg.startsWith('-'))
  const found = withoutExceptions(await checkComposition(), exceptions).filter(
    ({ pattern }) =>
      !only.length || only.some((prefix) => pattern.startsWith(prefix)),
  )
  for (const { pattern, rule, message } of found)
    console.error(`${pattern} [${rule}] ${message}`)
  if (found.length) {
    console.error(`\n${found.length} composition violation(s)`)
    process.exit(1)
  }
  console.log('composition: ok')
}
