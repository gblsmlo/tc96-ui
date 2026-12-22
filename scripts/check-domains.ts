import { readdirSync, readFileSync, realpathSync, statSync } from 'node:fs'
import { basename, dirname, join, relative, resolve } from 'node:path'
import ts from 'typescript'
import {
  propertyIcons,
  viewSettingsIcons,
} from '../packages/primitives/src/lib/vocabulary'
import { isDirectoryEntry } from './files'

export const domainRules = [
  'separate-definition',
  'react-free-definition',
  'parts-ids',
  'declares-in-block',
  'mounts-collection',
  'accepts-definition',
] as const

export type DomainRule = (typeof domainRules)[number]

export interface DomainFailure {
  domain: string
  rule: DomainRule
  file: string
  line: number
  message: string
}

export interface DomainException {
  domain: string
  rule: DomainRule
  reason: string
}

export interface DomainCheckOptions {
  dataRoot: string
  uiRoot: string
  vocabularyIcons?: ReadonlySet<string>
}

export interface DomainReport {
  domains: string[]
  failures: DomainFailure[]
}

const dataRootPath = 'packages/blocks/src/data'
const uiRootPath = 'packages/primitives/src'
const exceptionsPath = 'scripts/domain-exceptions.json'

const declaredKeys = new Set([
  'actions',
  'columns',
  'filters',
  'groupings',
  'layouts',
  'sorts',
])

const layoutComponents = new Set([
  'CalendarMonthGrid',
  'CalendarTimeGrid',
  'CalendarView',
  'CollectionToolbar',
  'DataGrid',
  'DataTable',
  'GalleryView',
  'KanbanView',
  'ListView',
  'Table',
  'ViewSettings',
  'ViewSwitcher',
])

const renderingPackage =
  /^(?:react|react-dom|@base-ui-components\/react|@base-ui\/react|@phosphor-icons\/[^/]+|lucide-react)(?:\/|$)/

const defaultVocabularyIcons = new Set([
  ...Object.keys(propertyIcons),
  ...Object.keys(viewSettingsIcons),
])

const sources = new Map<string, ts.SourceFile>()

function parse(file: string) {
  const cached = sources.get(file)
  if (cached) return cached
  const source = ts.createSourceFile(
    file,
    readFileSync(file, 'utf8'),
    ts.ScriptTarget.Latest,
    true,
    file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  )
  sources.set(file, source)
  return source
}

function lineOf(node: ts.Node) {
  const source = node.getSourceFile()
  return source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1
}

function isFile(path: string) {
  try {
    return statSync(path).isFile()
  } catch {
    return false
  }
}

function walk(directory: string, seen = new Set<string>()): string[] {
  let real: string
  try {
    real = realpathSync(directory)
  } catch {
    return []
  }
  if (seen.has(real)) return []
  seen.add(real)
  return readdirSync(directory, { withFileTypes: true })
    .flatMap((entry) => {
      const path = join(directory, entry.name)
      return isDirectoryEntry(entry, path) ? walk(path, seen) : [path]
    })
    .sort()
}

function withExtension(base: string) {
  return [
    `${base}.ts`,
    `${base}.tsx`,
    join(base, 'index.ts'),
    join(base, 'index.tsx'),
    base,
  ].find(isFile)
}

function resolveModule(from: string, specifier: string, uiRoot: string) {
  if (specifier.startsWith('.'))
    return withExtension(resolve(dirname(from), specifier))
  if (specifier.startsWith('@tc96/primitives/')) {
    const rest = specifier.slice('@tc96/primitives/'.length)
    return (
      withExtension(join(uiRoot, 'components', rest)) ??
      withExtension(join(uiRoot, rest))
    )
  }
  return undefined
}

function unwrap(node: ts.Expression): ts.Expression {
  if (
    ts.isAsExpression(node) ||
    ts.isSatisfiesExpression(node) ||
    ts.isParenthesizedExpression(node) ||
    ts.isNonNullExpression(node)
  )
    return unwrap(node.expression)
  return node
}

function propertyName(name: ts.PropertyName | ts.BindingName | undefined) {
  if (!name) return undefined
  if (
    ts.isIdentifier(name) ||
    ts.isStringLiteral(name) ||
    ts.isNoSubstitutionTemplateLiteral(name)
  )
    return name.text
  return undefined
}

interface ImportBinding {
  imported: string
  specifier: string
  typeOnly: boolean
}

function importBindings(source: ts.SourceFile) {
  const bindings = new Map<string, ImportBinding>()
  for (const statement of source.statements) {
    if (
      !ts.isImportDeclaration(statement) ||
      !ts.isStringLiteral(statement.moduleSpecifier)
    )
      continue
    const clause = statement.importClause
    const specifier = statement.moduleSpecifier.text
    const named = clause?.namedBindings
    if (clause?.name)
      bindings.set(clause.name.text, {
        imported: 'default',
        specifier,
        typeOnly: clause.isTypeOnly,
      })
    if (named && ts.isNamedImports(named))
      for (const element of named.elements)
        bindings.set(element.name.text, {
          imported: (element.propertyName ?? element.name).text,
          specifier,
          typeOnly: clause.isTypeOnly || element.isTypeOnly,
        })
  }
  return bindings
}

function topLevelConst(source: ts.SourceFile, name: string) {
  for (const statement of source.statements)
    if (ts.isVariableStatement(statement))
      for (const declaration of statement.declarationList.declarations)
        if (
          ts.isIdentifier(declaration.name) &&
          declaration.name.text === name &&
          declaration.initializer
        )
          return declaration
  return undefined
}

interface Origin {
  file: string
  name: string
}

function originOf(
  file: string,
  name: string,
  uiRoot: string,
  depth = 0,
): Origin | undefined {
  const source = parse(file)
  if (topLevelConst(source, name)) return { file, name }
  const binding = importBindings(source).get(name)
  if (!binding || depth > 8) return undefined
  const target = resolveModule(file, binding.specifier, uiRoot)
  if (!target) return undefined
  return (
    originOf(target, binding.imported, uiRoot, depth + 1) ?? {
      file: target,
      name: binding.imported,
    }
  )
}

function constValue(origin: Origin | undefined) {
  if (!origin || !isFile(origin.file)) return undefined
  const declaration = topLevelConst(parse(origin.file), origin.name)
  return declaration?.initializer ? unwrap(declaration.initializer) : undefined
}

function objectOf(
  file: string,
  node: ts.Expression | undefined,
  uiRoot: string,
): ts.ObjectLiteralExpression | undefined {
  if (!node) return undefined
  const value = unwrap(node)
  if (ts.isObjectLiteralExpression(value)) return value
  if (ts.isIdentifier(value)) {
    const origin = originOf(file, value.text, uiRoot)
    const resolved = constValue(origin)
    return resolved && origin
      ? objectOf(origin.file, resolved, uiRoot)
      : undefined
  }
  return undefined
}

interface Entry {
  key: string
  node: ts.Node
  value: ts.Expression | undefined
  file: string
}

function entriesOf(
  file: string,
  node: ts.Expression | undefined,
  uiRoot: string,
  depth = 0,
): Entry[] | undefined {
  const object = objectOf(file, node, uiRoot)
  if (!object || depth > 8) return undefined
  const sourceFile = object.getSourceFile().fileName
  const entries: Entry[] = []
  for (const property of object.properties) {
    if (ts.isSpreadAssignment(property)) {
      const spread = entriesOf(
        sourceFile,
        property.expression,
        uiRoot,
        depth + 1,
      )
      if (!spread) return undefined
      entries.push(...spread)
      continue
    }
    const key = propertyName(property.name)
    if (key === undefined) return undefined
    entries.push({
      key,
      node: property,
      file: sourceFile,
      value: ts.isPropertyAssignment(property)
        ? property.initializer
        : ts.isShorthandPropertyAssignment(property)
          ? property.name
          : undefined,
    })
  }
  return entries
}

function entry(entries: Entry[] | undefined, key: string) {
  return entries?.findLast((item) => item.key === key)
}

function stringMember(
  file: string,
  node: ts.Expression | undefined,
  key: string,
  uiRoot: string,
) {
  const value = entry(entriesOf(file, node, uiRoot), key)?.value
  if (!value) return undefined
  const text = unwrap(value)
  return ts.isStringLiteral(text) || ts.isNoSubstitutionTemplateLiteral(text)
    ? text.text
    : undefined
}

function calleeName(node: ts.CallExpression) {
  const callee = node.expression
  if (ts.isIdentifier(callee)) return callee.text
  if (ts.isPropertyAccessExpression(callee)) return callee.name.text
  return undefined
}

function visit(node: ts.Node, each: (node: ts.Node) => boolean | undefined) {
  if (each(node) === false) return
  ts.forEachChild(node, (child) => visit(child, each))
}

interface DefinitionInfo {
  file: string
  name: string
  columns: Map<string, ts.Node>
  icons: Map<string, ts.Node>
}

function definitionInfo(
  origin: Origin,
  uiRoot: string,
): DefinitionInfo | undefined {
  const value = constValue(origin)
  if (!value || !ts.isCallExpression(value)) return undefined
  const name = calleeName(value)
  if (name !== 'defineCollection') return undefined
  const body = value.arguments[0]
  const entries = entriesOf(origin.file, body, uiRoot)
  if (!entries) return undefined
  const columns = new Map<string, ts.Node>()
  const icons = new Map<string, ts.Node>()
  const columnList = entry(entries, 'columns')
  const list = columnList?.value ? unwrap(columnList.value) : undefined
  if (list && ts.isArrayLiteralExpression(list))
    for (const element of list.elements) {
      const id = stringMember(origin.file, element, 'id', uiRoot)
      if (id !== undefined) columns.set(id, element)
    }
  for (const group of ['filters', 'actions']) {
    const members = entriesOf(origin.file, entry(entries, group)?.value, uiRoot)
    for (const member of members ?? []) {
      const icon = stringMember(member.file, member.value, 'icon', uiRoot)
      if (icon !== undefined && !icons.has(icon)) icons.set(icon, member.node)
    }
  }
  return { file: origin.file, name: origin.name, columns, icons }
}

function expressionOrigin(
  file: string,
  node: ts.Expression,
  uiRoot: string,
): Origin | undefined {
  const value = unwrap(node)
  if (ts.isIdentifier(value)) return originOf(file, value.text, uiRoot)
  if (
    ts.isPropertyAccessExpression(value) ||
    (ts.isElementAccessExpression(value) &&
      ts.isStringLiteral(value.argumentExpression))
  ) {
    const key = ts.isPropertyAccessExpression(value)
      ? value.name.text
      : (value.argumentExpression as ts.StringLiteral).text
    const base = expressionOrigin(file, value.expression, uiRoot)
    if (!base) return undefined
    const member = entry(entriesOf(base.file, constValue(base), uiRoot), key)
    return member?.value
      ? expressionOrigin(member.file, member.value, uiRoot)
      : undefined
  }
  return undefined
}

function rootIdentifier(node: ts.Expression): ts.Identifier | undefined {
  const value = unwrap(node)
  if (ts.isIdentifier(value)) return value
  if (
    ts.isPropertyAccessExpression(value) ||
    ts.isElementAccessExpression(value)
  )
    return rootIdentifier(value.expression)
  return undefined
}

function isTestFile(file: string) {
  return /\.(?:test|type-test)\.tsx?$/.test(file) || file.endsWith('.d.ts')
}

export function isDefinitionFile(domainDirectory: string, file: string) {
  const path = relative(domainDirectory, file)
  return (
    file.endsWith('.ts') &&
    !isTestFile(file) &&
    (/-definition\.ts$/.test(path) || path.startsWith('contexts/'))
  )
}

function isViewsFile(file: string) {
  return /-views\.ts$/.test(file)
}

function renderingChain(
  file: string,
  uiRoot: string,
  seen: Map<string, string[] | null>,
): string[] | null {
  if (seen.has(file)) return seen.get(file) ?? null
  seen.set(file, null)
  const source = parse(file)
  for (const statement of source.statements) {
    const chain = statementChain(file, statement, uiRoot, seen)
    if (chain) {
      seen.set(file, chain)
      return chain
    }
  }
  return null
}

function isTypeOnlyStatement(statement: ts.Statement) {
  if (ts.isImportDeclaration(statement)) {
    const clause = statement.importClause
    if (!clause) return false
    if (clause.isTypeOnly) return true
    const named = clause.namedBindings
    return (
      !clause.name &&
      named !== undefined &&
      ts.isNamedImports(named) &&
      named.elements.length > 0 &&
      named.elements.every((element) => element.isTypeOnly)
    )
  }
  if (ts.isExportDeclaration(statement)) {
    if (statement.isTypeOnly) return true
    const clause = statement.exportClause
    return (
      clause !== undefined &&
      ts.isNamedExports(clause) &&
      clause.elements.length > 0 &&
      clause.elements.every((element) => element.isTypeOnly)
    )
  }
  return true
}

function statementChain(
  file: string,
  statement: ts.Statement,
  uiRoot: string,
  seen: Map<string, string[] | null>,
): string[] | null {
  if (
    !(ts.isImportDeclaration(statement) || ts.isExportDeclaration(statement)) ||
    !statement.moduleSpecifier ||
    !ts.isStringLiteral(statement.moduleSpecifier) ||
    isTypeOnlyStatement(statement)
  )
    return null
  const specifier = statement.moduleSpecifier.text
  if (renderingPackage.test(specifier)) return [specifier]
  const target = resolveModule(file, specifier, uiRoot)
  if (!target)
    return specifier.startsWith('@tc96/primitives')
      ? [`${specifier} (unresolved)`]
      : null
  if (target.endsWith('.tsx')) return [specifier]
  const below = renderingChain(target, uiRoot, seen)
  return below ? [specifier, ...below] : null
}

interface Domain {
  name: string
  directory: string
  files: string[]
}

class DomainScan {
  readonly failures: DomainFailure[] = []

  constructor(
    readonly domain: Domain,
    readonly options: Required<DomainCheckOptions>,
  ) {}

  show(file: string) {
    return relative(this.options.dataRoot, file)
  }

  fail(rule: DomainRule, file: string, line: number, message: string) {
    this.failures.push({
      domain: this.domain.name,
      rule,
      file: this.show(file),
      line,
      message,
    })
  }

  get definitionFiles() {
    return this.domain.files.filter((file) =>
      isDefinitionFile(this.domain.directory, file),
    )
  }

  get viewsFile() {
    return this.domain.files.find(isViewsFile)
  }

  get blockFiles() {
    return this.domain.files.filter(
      (file) =>
        !isDefinitionFile(this.domain.directory, file) && !isViewsFile(file),
    )
  }

  get mountFile() {
    return this.domain.files.find(
      (file) => basename(file) === `${this.domain.name}.tsx`,
    )
  }

  anchor() {
    return (
      this.mountFile ??
      this.domain.files[0] ??
      join(this.domain.directory, 'index.ts')
    )
  }

  contexts() {
    const views = this.viewsFile
    const contexts = new Map<
      string,
      {
        node: ts.Node
        origin: Origin | undefined
        value: ts.Expression | undefined
      }
    >()
    if (!views) return { views, map: undefined, contexts }
    const source = parse(views)
    for (const statement of source.statements) {
      if (!ts.isVariableStatement(statement)) continue
      for (const declaration of statement.declarationList.declarations) {
        if (!ts.isIdentifier(declaration.name) || !declaration.initializer)
          continue
        const entries = entriesOf(
          views,
          declaration.initializer,
          this.options.uiRoot,
        )
        if (!entries) continue
        for (const item of entries)
          contexts.set(item.key, {
            node: item.node,
            value: item.value,
            origin: item.value
              ? expressionOrigin(item.file, item.value, this.options.uiRoot)
              : undefined,
          })
        return { views, map: declaration.name.text, contexts }
      }
    }
    return { views, map: undefined, contexts }
  }

  separateDefinition() {
    const definitions = this.definitionFiles
    if (!definitions.length) {
      this.fail(
        'separate-definition',
        this.anchor(),
        1,
        `no definition file: declare the collection in ${this.domain.name}-definition.ts or ${this.domain.name}-<context>-definition.ts`,
      )
      return
    }
    const { contexts, views } = this.contexts()
    if (!views) return
    for (const [key, context] of contexts) {
      const origin = context.origin
      if (
        origin &&
        isDefinitionFile(this.domain.directory, origin.file) &&
        definitionInfo(origin, this.options.uiRoot)
      )
        continue
      this.fail(
        'separate-definition',
        views,
        lineOf(context.node),
        origin
          ? `context ${key} takes ${origin.name} from ${this.show(origin.file)}, not from a definition file`
          : `context ${key} has no definition of its own in a definition file`,
      )
    }
  }

  reactFreeDefinition() {
    const seen = new Map<string, string[] | null>()
    const files = [...this.definitionFiles]
    if (this.viewsFile) files.push(this.viewsFile)
    for (const file of files)
      for (const statement of parse(file).statements) {
        if (files.includes(this.importTarget(file, statement) ?? '')) continue
        const chain = statementChain(file, statement, this.options.uiRoot, seen)
        if (chain)
          this.fail(
            'react-free-definition',
            file,
            lineOf(statement),
            `imports rendering code: ${chain.join(' -> ')}`,
          )
      }
  }

  importTarget(file: string, statement: ts.Statement) {
    return (ts.isImportDeclaration(statement) ||
      ts.isExportDeclaration(statement)) &&
      statement.moduleSpecifier &&
      ts.isStringLiteral(statement.moduleSpecifier)
      ? resolveModule(file, statement.moduleSpecifier.text, this.options.uiRoot)
      : undefined
  }

  definitionsByContext() {
    const { contexts, views } = this.contexts()
    const found = new Map<string, DefinitionInfo>()
    if (views) {
      for (const [key, context] of contexts) {
        const info = context.origin
          ? definitionInfo(context.origin, this.options.uiRoot)
          : undefined
        if (info) found.set(key, info)
      }
      return found
    }
    for (const file of this.definitionFiles)
      for (const statement of parse(file).statements)
        if (ts.isVariableStatement(statement))
          for (const declaration of statement.declarationList.declarations)
            if (ts.isIdentifier(declaration.name)) {
              const info = definitionInfo(
                { file, name: declaration.name.text },
                this.options.uiRoot,
              )
              if (info) found.set(declaration.name.text, info)
            }
    return found
  }

  partsIds() {
    const { uiRoot, vocabularyIcons } = this.options
    const definitions = [...this.definitionsByContext().values()]
    const same = (a: Origin, b: DefinitionInfo) =>
      resolve(a.file) === resolve(b.file) && a.name === b.name
    for (const file of this.blockFiles)
      visit(parse(file), (node) => {
        if (
          !ts.isCallExpression(node) ||
          calleeName(node) !== 'defineCollectionParts'
        )
          return
        const [target, partsNode] = node.arguments
        const origin = target
          ? expressionOrigin(file, target, uiRoot)
          : undefined
        const definition = origin
          ? definitions.find((info) => same(origin, info))
          : undefined
        if (!definition || !partsNode) return
        const parts = entriesOf(file, partsNode, uiRoot)
        const cellsEntry = entry(parts, 'cells')
        const cells = entriesOf(file, cellsEntry?.value, uiRoot)
        const where = `${this.show(definition.file)} (${definition.name})`
        if (cells && cellsEntry) {
          const cellKeys = new Set(cells.map((cell) => cell.key))
          for (const cell of cells)
            if (!definition.columns.has(cell.key))
              this.fail(
                'parts-ids',
                cell.file,
                lineOf(cell.node),
                `cell ${cell.key} has no column in ${where}`,
              )
          for (const [id] of definition.columns)
            if (!cellKeys.has(id))
              this.fail(
                'parts-ids',
                cellsEntry.file,
                lineOf(cellsEntry.node),
                `column ${id} of ${where} has no cell`,
              )
        }
        const iconsEntry = entry(parts, 'icons')
        const icons = iconsEntry
          ? entriesOf(file, iconsEntry.value, uiRoot)
          : []
        if (icons) {
          const iconKeys = new Set(icons.map((icon) => icon.key))
          for (const [id, declared] of definition.icons)
            if (!iconKeys.has(id) && !vocabularyIcons.has(id))
              this.fail(
                'parts-ids',
                iconsEntry?.file ?? file,
                lineOf(iconsEntry?.node ?? node),
                `icon ${id} of ${where}:${lineOf(declared)} has no part in icons and is not a vocabulary icon`,
              )
        }
      })
    this.contextKeys()
  }

  contextKeys() {
    const { contexts, map, views } = this.contexts()
    if (!views || !map) return
    for (const file of this.blockFiles) {
      const source = parse(file)
      for (const statement of source.statements) {
        if (
          !ts.isVariableStatement(statement) ||
          !statement.modifiers?.some(
            (modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword,
          )
        )
          continue
        for (const declaration of statement.declarationList.declarations) {
          if (
            !ts.isIdentifier(declaration.name) ||
            !declaration.name.text.endsWith('Parts') ||
            !declaration.initializer ||
            !ts.isObjectLiteralExpression(unwrap(declaration.initializer))
          )
            continue
          const parts = entriesOf(
            file,
            declaration.initializer,
            this.options.uiRoot,
          )
          if (!parts) continue
          const partKeys = new Set(parts.map((part) => part.key))
          for (const part of parts)
            if (!contexts.has(part.key))
              this.fail(
                'parts-ids',
                part.file,
                lineOf(part.node),
                `context ${part.key} of ${declaration.name.text} is not a context of ${map}`,
              )
          for (const [key, context] of contexts)
            if (!partKeys.has(key))
              this.fail(
                'parts-ids',
                views,
                lineOf(context.node),
                `context ${key} of ${map} has no parts in ${declaration.name.text}`,
              )
        }
      }
    }
  }

  isDefinitionReference(file: string, node: ts.Expression) {
    const root = rootIdentifier(node)
    if (!root) return false
    if (/definition|views?$/i.test(root.text)) return true
    const origin = originOf(file, root.text, this.options.uiRoot)
    return (
      origin !== undefined &&
      (isDefinitionFile(this.domain.directory, origin.file) ||
        isViewsFile(origin.file))
    )
  }

  declaresInBlock() {
    for (const file of this.blockFiles)
      visit(parse(file), (node) => {
        if (ts.isCallExpression(node)) {
          const name = calleeName(node)
          if (name === 'defineCollection' || name === 'extendCollection') {
            this.fail(
              'declares-in-block',
              file,
              lineOf(node),
              `${name} is called in a block file; declare the collection in a definition file`,
            )
            return false
          }
        }
        if (!ts.isObjectLiteralExpression(node)) return
        const keys = node.properties.filter((property) =>
          declaredKeys.has(propertyName(property.name) ?? ''),
        )
        if (!keys.length) return
        const overDefinition = node.properties.some(
          (property) =>
            ts.isSpreadAssignment(property) &&
            this.isDefinitionReference(file, property.expression),
        )
        const handWritten = node.properties.some(
          (property) => propertyName(property.name) === 'record',
        )
        if (!overDefinition && !handWritten) return
        for (const key of keys)
          this.fail(
            'declares-in-block',
            file,
            lineOf(key),
            `${propertyName(key.name)} is declared in a block file over the definition; declare it in a definition file`,
          )
      })
  }

  collectionBindings(file: string) {
    const names = new Set<string>()
    for (const [local, binding] of importBindings(parse(file)))
      if (
        !binding.typeOnly &&
        binding.imported === 'Collection' &&
        binding.specifier.includes('collection')
      )
        names.add(local)
    return names
  }

  mountsCollection() {
    let mounted = false
    for (const file of this.domain.files) {
      if (!file.endsWith('.tsx')) continue
      const source = parse(file)
      const imports = importBindings(source)
      const collection = this.collectionBindings(file)
      visit(source, (node) => {
        if (!ts.isJsxOpeningElement(node) && !ts.isJsxSelfClosingElement(node))
          return
        if (!ts.isIdentifier(node.tagName)) return
        const tag = node.tagName.text
        if (collection.has(tag)) mounted = true
        const binding = imports.get(tag)
        if (
          binding &&
          !binding.typeOnly &&
          /^@tc96\/(?:patterns|primitives)\//.test(binding.specifier) &&
          layoutComponents.has(binding.imported)
        )
          this.fail(
            'mounts-collection',
            file,
            lineOf(node),
            `mounts ${binding.imported} from ${binding.specifier} directly; the layouts and the toolbar come from Collection`,
          )
      })
    }
    if (!mounted)
      this.fail(
        'mounts-collection',
        this.anchor(),
        1,
        'Collection is never mounted',
      )
  }

  acceptsDefinition() {
    const mount = this.mountFile
    if (!mount) {
      this.fail(
        'accepts-definition',
        this.anchor(),
        1,
        `no ${this.domain.name}.tsx mounts the collection with a definition from the consumer`,
      )
      return
    }
    const source = parse(mount)
    const collection = this.collectionBindings(mount)
    for (const statement of source.statements) {
      const functions = ts.isFunctionDeclaration(statement)
        ? [statement]
        : ts.isVariableStatement(statement)
          ? statement.declarationList.declarations
              .map((declaration) =>
                declaration.initializer
                  ? unwrap(declaration.initializer)
                  : undefined,
              )
              .filter(
                (value): value is ts.ArrowFunction | ts.FunctionExpression =>
                  value !== undefined &&
                  (ts.isArrowFunction(value) || ts.isFunctionExpression(value)),
              )
          : []
      for (const fn of functions) this.checkMount(mount, fn, collection)
    }
  }

  checkMount(
    file: string,
    fn: ts.FunctionLikeDeclaration,
    collection: ReadonlySet<string>,
  ) {
    let mounts: ts.Node | undefined
    visit(fn, (node) => {
      if (
        (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) &&
        ts.isIdentifier(node.tagName) &&
        collection.has(node.tagName.text)
      )
        mounts ??= node
    })
    if (!mounts) return
    const name =
      fn.name && ts.isIdentifier(fn.name) ? fn.name.text : 'the block'
    const locals = new Set<string>()
    const bindingNodes = new Set<ts.Node>()
    let readsProps = false
    visit(fn, (node) => {
      if (
        ts.isBindingElement(node) &&
        ts.isObjectBindingPattern(node.parent) &&
        propertyName(node.propertyName ?? node.name) === 'definition' &&
        ts.isIdentifier(node.name)
      ) {
        locals.add(node.name.text)
        bindingNodes.add(node.name)
      }
      if (
        ts.isPropertyAccessExpression(node) &&
        node.name.text === 'definition' &&
        ts.isIdentifier(node.expression) &&
        node.expression.text === 'props'
      )
        readsProps = true
    })
    if (!locals.size && !readsProps) {
      this.fail(
        'accepts-definition',
        file,
        lineOf(mounts),
        `${name} does not take a definition from its props`,
      )
      return
    }
    if (readsProps) return
    let handed = false
    visit(fn, (node) => {
      if (
        ts.isIdentifier(node) &&
        locals.has(node.text) &&
        !bindingNodes.has(node) &&
        isValueReference(node)
      )
        handed = true
    })
    if (!handed)
      this.fail(
        'accepts-definition',
        file,
        lineOf(mounts),
        `${name} takes a definition from its props but never hands it to Collection`,
      )
  }

  run() {
    this.separateDefinition()
    this.reactFreeDefinition()
    this.partsIds()
    this.declaresInBlock()
    this.mountsCollection()
    this.acceptsDefinition()
    return this.failures
  }
}

function isValueReference(node: ts.Identifier) {
  const parent = node.parent
  if (
    (ts.isPropertyAccessExpression(parent) && parent.name === node) ||
    (ts.isPropertyAssignment(parent) && parent.name === node) ||
    (ts.isBindingElement(parent) && parent.propertyName === node) ||
    ts.isPropertySignature(parent) ||
    ts.isTypeReferenceNode(parent) ||
    ts.isJsxAttribute(parent) ||
    ts.isQualifiedName(parent)
  )
    return false
  return true
}

const foldersOf = (directory: string) =>
  readdirSync(directory, { withFileTypes: true })
    .filter((item) => isDirectoryEntry(item, join(directory, item.name)))
    .map((item) => item.name)
    .sort()

/** Each folder of the data root, or each numbered block inside it together with the `shared` folder of the entity. */
export function findDomains(dataRoot: string): Domain[] {
  return foldersOf(dataRoot)
    .filter((entity) => entity !== 'shared')
    .flatMap((entity) => {
      const folder = join(dataRoot, entity)
      const blocks = foldersOf(folder).filter(
        (name) =>
          name.startsWith(`${entity}-`) &&
          /^\d+$/.test(name.slice(entity.length + 1)),
      )
      const domain = (name: string, directory: string, roots: string[]) => ({
        name,
        directory,
        files: roots
          .flatMap((root) => walk(root))
          .filter((file) => /\.tsx?$/.test(file) && !isTestFile(file)),
      })
      return blocks.length
        ? blocks.map((name) =>
            domain(name, join(folder, name), [
              join(folder, name),
              join(folder, 'shared'),
            ]),
          )
        : [domain(entity, folder, [folder])]
    })
}

export function checkDomains(options: DomainCheckOptions): DomainReport {
  sources.clear()
  const resolved = {
    ...options,
    dataRoot: resolve(options.dataRoot),
    uiRoot: resolve(options.uiRoot),
    vocabularyIcons: options.vocabularyIcons ?? defaultVocabularyIcons,
  }
  const domains = findDomains(resolved.dataRoot)
  return {
    domains: domains.map(({ name }) => name),
    failures: domains.flatMap((domain) =>
      new DomainScan(domain, resolved).run(),
    ),
  }
}

export interface ExceptionList {
  exceptions: DomainException[]
  problems: string[]
}

export function readExceptions(
  text: string,
  file = exceptionsPath,
): ExceptionList {
  let parsed: unknown
  try {
    parsed = JSON.parse(text)
  } catch (error) {
    return {
      exceptions: [],
      problems: [`${file}: invalid JSON (${(error as Error).message})`],
    }
  }
  if (!Array.isArray(parsed))
    return {
      exceptions: [],
      problems: [`${file}: must be an array of entries`],
    }
  const exceptions: DomainException[] = []
  const problems: string[] = []
  parsed.forEach((item: unknown, index) => {
    const entry = (item ?? {}) as Partial<Record<string, unknown>>
    const domain = typeof entry.domain === 'string' ? entry.domain : undefined
    const rule = typeof entry.rule === 'string' ? entry.rule : undefined
    const label = `${file} entry ${index + 1} (${domain ?? '?'}, ${rule ?? '?'})`
    if (!domain || !rule) {
      problems.push(`${label}: rejected, needs "domain" and "rule"`)
      return
    }
    if (!domainRules.includes(rule as DomainRule)) {
      problems.push(
        `${label}: rejected, unknown rule "${rule}" (rules: ${domainRules.join(', ')})`,
      )
      return
    }
    if (typeof entry.reason !== 'string' || !entry.reason.trim()) {
      problems.push(`${label}: rejected, an exception needs a reason`)
      return
    }
    if (
      exceptions.some(
        (exception) => exception.domain === domain && exception.rule === rule,
      )
    ) {
      problems.push(`${label}: rejected, duplicate of an earlier entry`)
      return
    }
    exceptions.push({ domain, rule: rule as DomainRule, reason: entry.reason })
  })
  return { exceptions, problems }
}

export function formatReport(
  report: DomainReport,
  { exceptions, problems }: ExceptionList,
) {
  const lines: string[] = []
  let failed = 0
  for (const domain of report.domains) {
    const own = report.failures.filter((failure) => failure.domain === domain)
    const excused = exceptions.filter(
      (exception) =>
        exception.domain === domain &&
        own.some((failure) => failure.rule === exception.rule),
    )
    const open = own.filter(
      (failure) =>
        !excused.some((exception) => exception.rule === failure.rule),
    )
    if (open.length) {
      failed++
      for (const failure of open)
        lines.push(
          `${domain}: ${failure.rule} ${failure.file}:${failure.line} ${failure.message}`,
        )
    } else if (excused.length)
      lines.push(
        `${domain}: pass by exception (${excused.map((exception) => `${exception.rule}: ${exception.reason}`).join('; ')})`,
      )
    else lines.push(`${domain}: pass`)
  }
  lines.push(...problems)
  const ok = failed === 0 && problems.length === 0
  lines.push(
    `\n${report.domains.length} domain(s), ${report.domains.length - failed} pass, ${failed} fail${problems.length ? `, ${problems.length} exception problem(s) in ${exceptionsPath}` : ''}`,
  )
  return { ok, text: lines.join('\n') }
}

if (import.meta.main) {
  let text = '[]'
  try {
    text = readFileSync(exceptionsPath, 'utf8')
  } catch {}
  const report = checkDomains({ dataRoot: dataRootPath, uiRoot: uiRootPath })
  const { ok, text: output } = formatReport(report, readExceptions(text))
  if (ok) console.log(output)
  else {
    console.error(output)
    process.exit(1)
  }
}
