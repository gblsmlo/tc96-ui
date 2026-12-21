import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { readdir, readFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'
import {
  type BlockName,
  blockNames,
  blockSources,
  defaultConfig,
  type PatternName,
  type PromptProp,
  type PromptSource,
  patternNames,
  patternSources,
} from '../packages/registry/src/manifest'
import {
  escapeCell,
  promptConfig,
  renderPrompt,
} from '../packages/registry/src/prompt'
import { localImports, storyReference } from './story-reference'

const root = fileURLToPath(new URL('..', import.meta.url))
const primitivesSource = join(root, 'packages/primitives/src')
const patternsSource = join(root, 'packages/patterns/src')
const blocksSource = join(root, 'packages/blocks/src')
const storiesRoot = join(root, 'apps/storybook/src')

const helpText = `usage: bun run assembly:prompt <item> [--cwd <consumer>]
       bun run assembly:prompt --all

Prints the assembly prompt of a pattern or a block (design.md section 5).
<item> is a name from patternNames or blockNames in
packages/registry/src/manifest.ts. --all builds every prompt, prints one line
per failure and a summary, and exits 1 when any prompt cannot be built.

Rules this script follows:
  Name       the id of the first node of the item's composition.graph.json.
  Goal       the first sentence of the JSDoc of that first node (the root of
             the graph: the pattern's main component, or the block itself);
             its declaration is found in the item folder first, then in
             packages/primitives/src and packages/blocks/src.
  Parts      one row per node of composition.graph.json, with the import taken
             from the node's "from" and the required props of the component's
             first parameter type, with type and JSDoc.
  Composition one line per edge: Parent > Child (slot, cardinality); an edge
             with provider: true adds "(requires parent as provider)".
  Reference  the code "bun run story:source <reference>" prints, generated
             statically from the stories under the item's story folder, so no
             Storybook server is needed.
  Target     the aliases and paths tc96 add would use: read from the
             components.json and tsconfig of --cwd <consumer>, or the tc96-mono
             defaults. Every import the prompt shows is rewritten to them, as
             the CLI rewrites the installed files (a block loses its category
             folder: blocks/application/auth -> blocks/auth).
  Install    blocks and patterns: tc96 init, the dry run, the add, and where
             the files land.
  Mount      blocks: the block is the only part a page mounts; every prop of
             its first parameter type, required first, with its role
             (handler, route, state, slot, labels).
  Inside     blocks: the other graph nodes, installed with the block and not
             imported by the page, with the graph edges.

Exit codes: 0 prompt complete; 1 error (unknown item, missing graph, missing
JSDoc for the Goal, missing reference story).`

interface CompositionNode {
  id: string
  from: string
}

interface CompositionEdge {
  parent: string
  child: string
  slot: string
  cardinality: string
  provider?: boolean
}

interface Composition {
  pattern: string
  nodes: CompositionNode[]
  edges: CompositionEdge[]
  reference: string
}

interface Declarations {
  components: Map<string, { node: ts.Node; file: ts.SourceFile }>
  types: Map<string, { node: ts.Node; file: ts.SourceFile }>
}

async function listSources(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true })
  const found = await Promise.all(
    entries.map(async (entry) => {
      const path = join(directory, entry.name)
      if (entry.isDirectory()) {
        return entry.name === 'node_modules' ? [] : listSources(path)
      }
      return /\.tsx?$/.test(entry.name) &&
        !/\.(test|stories)\.tsx?$/.test(entry.name) &&
        !entry.name.endsWith('.d.ts')
        ? [path]
        : []
    }),
  )
  return found.flat()
}

async function indexDeclarations(directories: string[]): Promise<Declarations> {
  const index: Declarations = { components: new Map(), types: new Map() }
  for (const directory of directories) {
    for (const path of await listSources(directory)) {
      const file = ts.createSourceFile(
        path,
        await readFile(path, 'utf8'),
        ts.ScriptTarget.Latest,
        true,
        path.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
      )
      for (const statement of file.statements) {
        if (ts.isFunctionDeclaration(statement) && statement.name) {
          if (!index.components.has(statement.name.text)) {
            index.components.set(statement.name.text, { node: statement, file })
          }
        } else if (ts.isVariableStatement(statement)) {
          for (const declaration of statement.declarationList.declarations) {
            if (
              ts.isIdentifier(declaration.name) &&
              !index.components.has(declaration.name.text)
            ) {
              index.components.set(declaration.name.text, {
                node: statement,
                file,
              })
            }
          }
        } else if (
          (ts.isInterfaceDeclaration(statement) ||
            ts.isTypeAliasDeclaration(statement)) &&
          !index.types.has(statement.name.text)
        ) {
          index.types.set(statement.name.text, { node: statement, file })
        }
      }
    }
  }
  return index
}

function jsDocText(node: ts.Node) {
  const docs = (node as { jsDoc?: ts.JSDoc[] }).jsDoc ?? []
  const comment = docs.at(-1)?.comment
  const text =
    typeof comment === 'string'
      ? comment
      : (comment?.map((part) => part.text).join('') ?? '')
  return text.replace(/\s+/g, ' ').trim()
}

function firstSentence(text: string) {
  return text.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? text
}

type PropRow = PromptProp

function componentProps(
  componentNode: ts.Node,
  index: Declarations,
): PropRow[] | undefined {
  const fn = ts.isFunctionDeclaration(componentNode)
    ? componentNode
    : findFunction(componentNode)
  const annotation = fn?.parameters[0]?.type
  if (!annotation) return fn ? [] : undefined
  const rows: PropRow[] = []
  collectMembers(annotation, index, rows, new Set(), new Map())
  return rows
}

function requiredProps(componentNode: ts.Node, index: Declarations) {
  return componentProps(componentNode, index)?.filter((row) => row.required)
}

function findFunction(node: ts.Node) {
  let found: ts.FunctionLikeDeclaration | undefined
  const visit = (current: ts.Node) => {
    if (found) return
    if (ts.isArrowFunction(current) || ts.isFunctionExpression(current)) {
      found = current
      return
    }
    ts.forEachChild(current, visit)
  }
  visit(node)
  return found
}

type TypeArguments = Map<string, string>

function collectMembers(
  type: ts.TypeNode | ts.Node,
  index: Declarations,
  rows: PropRow[],
  seen: Set<string>,
  typeArguments: TypeArguments,
) {
  if (ts.isTypeLiteralNode(type)) {
    addMembers(type.members, type.getSourceFile(), rows, typeArguments)
  } else if (ts.isIntersectionTypeNode(type)) {
    for (const part of type.types)
      collectMembers(part, index, rows, seen, typeArguments)
  } else if (
    ts.isTypeReferenceNode(type) &&
    ts.isIdentifier(type.typeName) &&
    type.typeName.text === 'Readonly' &&
    type.typeArguments?.[0]
  ) {
    collectMembers(type.typeArguments[0], index, rows, seen, typeArguments)
  } else if (ts.isTypeReferenceNode(type) && ts.isIdentifier(type.typeName)) {
    followReference(
      type.typeName.text,
      type.typeArguments,
      index,
      rows,
      seen,
      typeArguments,
    )
  }
}

function followReference(
  name: string,
  argumentNodes: ts.NodeArray<ts.TypeNode> | undefined,
  index: Declarations,
  rows: PropRow[],
  seen: Set<string>,
  outer: TypeArguments,
) {
  const declaration = index.types.get(name)
  if (!declaration || seen.has(name)) return
  seen.add(name)
  const { node, file } = declaration
  const typeArguments: TypeArguments = new Map()
  ;(
    node as ts.InterfaceDeclaration | ts.TypeAliasDeclaration
  ).typeParameters?.forEach((parameter, position) => {
    const argument = argumentNodes?.[position]
    if (argument)
      typeArguments.set(
        parameter.name.text,
        substitute(argument.getText(), outer),
      )
  })
  if (ts.isInterfaceDeclaration(node)) {
    addMembers(node.members, file, rows, typeArguments)
    for (const clause of node.heritageClauses ?? []) {
      for (const base of clause.types) {
        if (ts.isIdentifier(base.expression)) {
          followReference(
            base.expression.text,
            base.typeArguments,
            index,
            rows,
            seen,
            typeArguments,
          )
        }
      }
    }
  } else if (ts.isTypeAliasDeclaration(node)) {
    collectMembers(node.type, index, rows, seen, typeArguments)
  }
}

function substitute(text: string, typeArguments: TypeArguments) {
  let result = text
  for (const [parameter, argument] of typeArguments)
    result = result.replace(new RegExp(`\\b${parameter}\\b`, 'g'), argument)
  return result
}

function addMembers(
  members: ts.NodeArray<ts.TypeElement>,
  file: ts.SourceFile,
  rows: PropRow[],
  typeArguments: TypeArguments,
) {
  for (const member of members) {
    if (!ts.isPropertySignature(member)) continue
    const name = member.name.getText(file)
    if (rows.some((row) => row.name === name)) continue
    rows.push({
      name,
      type: member.type
        ? substitute(
            member.type.getText(file).replace(/\s+/g, ' '),
            typeArguments,
          )
        : '',
      description: jsDocText(member),
      required: !member.questionToken,
    })
  }
}

function renderProps(rows: PropRow[] | undefined) {
  if (rows === undefined) return 'declaration not found'
  if (rows.length === 0) return 'none'
  return rows
    .map(
      (row) =>
        `\`${row.name}\`: \`${escapeCell(row.type)}\`${row.description ? ` ${escapeCell(row.description)}` : ''}`,
    )
    .join('<br>')
}

function nameOf(item: string, composition: Composition) {
  return (
    composition.nodes[0]?.id ??
    item
      .split('-')
      .map((word) => word[0]?.toUpperCase() + word.slice(1))
      .join('')
  )
}

const isPattern = (item: string): item is PatternName =>
  (patternNames as readonly string[]).includes(item)
const isBlock = (item: string): item is BlockName =>
  (blockNames as readonly string[]).includes(item)

const templatePrefix = 'templates/'
const templatesRoot = join(storiesRoot, 'templates')
const isTemplate = (item: string) =>
  item.startsWith(templatePrefix) &&
  existsSync(
    join(
      templatesRoot,
      item.slice(templatePrefix.length),
      'composition.graph.json',
    ),
  )

function templateNames(directory = templatesRoot): string[] {
  if (!existsSync(directory)) return []
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    if (!entry.isDirectory()) return []
    const path = join(directory, entry.name)
    const nested = templateNames(path)
    return existsSync(join(path, 'composition.graph.json'))
      ? [`${templatePrefix}${path.slice(templatesRoot.length + 1)}`, ...nested]
      : nested
  })
}

function graphOf(path: string): Composition | undefined {
  return existsSync(path)
    ? (JSON.parse(readFileSync(path, 'utf8')) as Composition)
    : undefined
}

const patternGraphs = () =>
  Object.values(patternSources).flatMap(
    (folder) =>
      graphOf(join(patternsSource, folder, 'composition.graph.json')) ?? [],
  )

function decomposition(composition: Composition) {
  const patterns = patternGraphs()
  const lines: string[] = []
  for (const node of composition.nodes.slice(1)) {
    const graph = node.from.startsWith('@tc96/blocks/')
      ? graphOf(
          join(
            blocksSource,
            node.from.slice('@tc96/blocks/'.length),
            'composition.graph.json',
          ),
        )
      : node.from === '@tc96/patterns'
        ? (patterns.find((graph) => graph.nodes[0]?.id === node.id) ??
          patterns.find((graph) =>
            graph.nodes.some((part) => part.id === node.id),
          ))
        : undefined
    if (!graph) continue
    const kind = node.from.startsWith('@tc96/blocks/') ? 'block' : 'pattern'
    lines.push(
      '',
      `### ${node.id} (${kind} ${(graph as { block?: string }).block ?? graph.pattern})`,
      ...(() => {
        const reachable = new Set([node.id])
        let grew = true
        while (grew) {
          grew = false
          for (const edge of graph.edges)
            if (reachable.has(edge.parent) && !reachable.has(edge.child)) {
              reachable.add(edge.child)
              grew = true
            }
        }
        const edges = graph.edges.filter((edge) => reachable.has(edge.parent))
        return edges.length
          ? edges.map(
              (edge) =>
                `- ${edge.parent} > ${edge.child} (${edge.slot}, ${edge.cardinality})`,
            )
          : ['- Mounted alone: its parts render inside it.']
      })(),
    )
  }
  return lines
}

function locate(item: PatternName | BlockName | string) {
  if (isTemplate(item)) {
    const folder = item.slice(templatePrefix.length)
    return {
      folder,
      source: join(templatesRoot, folder),
      stories: join(templatesRoot, folder),
    }
  }
  const layer = isPattern(item) ? 'patterns' : 'blocks'
  const folder = isPattern(item)
    ? patternSources[item]
    : blockSources[item as BlockName]
  return {
    folder,
    source: join(layer === 'patterns' ? patternsSource : blocksSource, folder),
    stories: join(storiesRoot, layer, folder),
  }
}

interface PromptOptions {
  /** The consumer folder whose components.json and tsconfig give the aliases. */
  consumer?: string
}

function barrelExports(directory: string) {
  const path = join(directory, 'index.ts')
  if (!existsSync(path)) return new Set<string>()
  const file = ts.createSourceFile(
    path,
    readFileSync(path, 'utf8'),
    ts.ScriptTarget.Latest,
    true,
  )
  const names = new Set<string>()
  for (const statement of file.statements)
    if (
      ts.isExportDeclaration(statement) &&
      statement.exportClause &&
      ts.isNamedExports(statement.exportClause)
    )
      for (const element of statement.exportClause.elements)
        names.add(element.name.text)
  return names
}

const blockImport =
  /import\s+(type\s+)?\{([^}]*)\}\s+from\s+'@tc96\/ui\/blocks\/([^']+)'/g

function ownBlockImports(code: string, folder: string, exported: Set<string>) {
  return code.replace(blockImport, (whole, _type, names: string, from) => {
    if (from === folder) return whole
    const imported = names
      .split(',')
      .map((name) => name.replace(/\btype\b/, '').trim())
      .filter(Boolean)
    return imported.every((name) => exported.has(name))
      ? whole.replace(`'@tc96/blocks/${from}'`, `'@tc96/blocks/${folder}'`)
      : whole
  })
}

function referenceFixtures(code: string) {
  const file = ts.createSourceFile(
    'reference.tsx',
    code,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  )
  const names: string[] = []
  for (const statement of file.statements) {
    if (ts.isVariableStatement(statement))
      for (const declaration of statement.declarationList.declarations)
        if (ts.isIdentifier(declaration.name)) names.push(declaration.name.text)
    if (
      ts.isFunctionDeclaration(statement) &&
      statement.name &&
      !statement.modifiers?.some(
        (modifier) => modifier.kind === ts.SyntaxKind.DefaultKeyword,
      )
    )
      names.push(statement.name.text)
  }
  return names
}

const packageOf = (specifier: string) =>
  specifier.startsWith('@')
    ? specifier.split('/').slice(0, 2).join('/')
    : (specifier.split('/')[0] ?? specifier)

function bareImports(code: string) {
  return [
    ...new Set(
      [...code.matchAll(/from\s+'([^'.][^']*)'/g)].map((match) =>
        packageOf(match[1] ?? ''),
      ),
    ),
  ]
}

function fixtureOnlyPackages(code: string, sourceDirectories: string[]) {
  const sources = sourceDirectories
    .filter((directory) => existsSync(directory))
    .flatMap((directory) =>
      readdirSync(directory, { recursive: true, withFileTypes: true })
        .filter((entry) => entry.isFile() && /\.tsx?$/.test(entry.name))
        .map((entry) =>
          readFileSync(join(entry.parentPath, entry.name), 'utf8'),
        ),
    )
    .join('\n')
  return bareImports(code).filter(
    (name) =>
      !name.startsWith('@tc96/') &&
      !['react', 'react-dom'].includes(name) &&
      !sources.includes(`'${name}'`) &&
      !sources.includes(`'${name}/`),
  )
}

function registryItem(item: string) {
  const path = join(root, 'dist/registry', `${item}.json`)
  if (!existsSync(path)) return undefined
  return JSON.parse(readFileSync(path, 'utf8')) as {
    dependencies?: string[]
    registryDependencies?: string[]
  }
}

let uiIndex: Promise<Declarations> | undefined

/** What the prompt of one item says, before it is written for a consumer. */
export async function collectPrompt(
  item: PatternName | BlockName | string,
): Promise<PromptSource> {
  const { folder, source: patternDirectory, stories } = locate(item)
  const compositionPath = join(patternDirectory, 'composition.graph.json')
  if (!existsSync(compositionPath)) {
    throw new Error(`composition.graph.json not found: ${compositionPath}`)
  }
  const composition = JSON.parse(
    await readFile(compositionPath, 'utf8'),
  ) as Composition
  if (composition.nodes.length === 0) {
    throw new Error(`composition.graph.json has no nodes: ${folder}`)
  }

  const own = await indexDeclarations([patternDirectory])
  uiIndex ??= indexDeclarations([
    blocksSource,
    ...['components', 'hooks', 'lib'].map((folder) =>
      join(primitivesSource, folder),
    ),
  ])
  const wide = await uiIndex
  const index: Declarations = {
    components: new Map([...wide.components, ...own.components]),
    types: new Map([...wide.types, ...own.types]),
  }

  const root = composition.nodes[0] as CompositionNode
  const rootDeclaration = index.components.get(root.id)
  const goal = rootDeclaration
    ? firstSentence(jsDocText(rootDeclaration.node))
    : ''
  if (!goal) throw new Error(`${root.id} has no JSDoc to build the Goal from`)

  const template = isTemplate(item)
  const block = isBlock(item)

  const parts = composition.nodes.map((node) => {
    const declaration = index.components.get(node.id)
    const props = declaration
      ? requiredProps(declaration.node, index)
      : undefined
    return { id: node.id, from: node.from, props: renderProps(props) }
  })

  const edges = composition.edges.map(
    (edge) =>
      `- ${edge.parent} > ${edge.child} (${edge.slot}, ${edge.cardinality})${edge.provider ? ' (requires parent as provider)' : ''}`,
  )

  const rootFile =
    template && root.from.startsWith('./')
      ? ['.tsx', '.ts']
          .map((extension) =>
            join(stories, `${root.from.slice(2)}${extension}`),
          )
          .find((candidate) => existsSync(candidate))
      : undefined
  const story = rootFile
    ? readFileSync(rootFile, 'utf8')
    : storyReference(
        stories,
        composition.reference,
        join(storiesRoot, isPattern(item) ? 'patterns' : 'blocks'),
      )
  if (story === undefined)
    throw new Error(
      `reference story ${composition.reference} not found under ${stories}`,
    )
  const sharedDirectory = block
    ? join(blocksSource, folder, '..', 'shared')
    : undefined
  const code =
    block && !template
      ? ownBlockImports(story, folder, barrelExports(patternDirectory))
      : story

  const installed = template ? undefined : registryItem(item)
  const group = folder.split('/').slice(0, -1).join('/')
  const frame = composition.edges.find(
    (edge) => edge.parent === root.id && edge.child !== root.id,
  )?.child
  const siblings =
    block && frame
      ? blockNames.filter((name) => {
          const graph = graphOf(
            join(blocksSource, blockSources[name], 'composition.graph.json'),
          )
          return (
            blockSources[name].split('/').slice(0, -1).join('/') === group &&
            !!graph?.edges.some(
              (edge) =>
                edge.parent === graph.nodes[0]?.id && edge.child === frame,
            )
          )
        })
      : []
  const isSharedPart = (node: CompositionNode) =>
    node.from.startsWith('@tc96/blocks/')
  const sharedParts = composition.nodes
    .slice(1)
    .filter(isSharedPart)
    .map((node) => `\`${node.id}\``)
  const uiParts = composition.nodes
    .slice(1)
    .filter((node) => !isSharedPart(node))
    .map((node) => `\`${node.id}\``)

  const rendersPage =
    block &&
    [patternDirectory, sharedDirectory].some(
      (directory) =>
        !!directory &&
        existsSync(directory) &&
        readdirSync(directory).some(
          (file) =>
            file.endsWith('.tsx') &&
            !file.endsWith('.stories.tsx') &&
            composition.nodes.some((node) =>
              file.startsWith(
                node.id.replace(
                  /[A-Z]/g,
                  (c, i) => `${i ? '-' : ''}${c.toLowerCase()}`,
                ),
              ),
            ) &&
            readFileSync(join(directory, file), 'utf8').includes('<main'),
        ),
    )
  const rows =
    block && rootDeclaration
      ? (componentProps(rootDeclaration.node, index) ?? [])
      : []

  return {
    item,
    kind: template ? 'template' : block ? 'block' : 'pattern',
    name: nameOf(item, composition),
    goal,
    folder,
    root: { id: root.id, from: root.from },
    parts,
    edges,
    decomposition: template ? decomposition(composition) : [],
    rows,
    rendersPage,
    sharedParts,
    uiParts,
    hasShared: !!sharedDirectory && existsSync(sharedDirectory),
    ...(installed
      ? {
          installed: {
            dependencies: installed.dependencies ?? [],
            registryDependencies: installed.registryDependencies ?? [],
          },
        }
      : {}),
    siblings,
    ...(frame ? { frame } : {}),
    code,
    fixtures: template ? [] : referenceFixtures(code),
    fixturePackages: template
      ? []
      : fixtureOnlyPackages(
          code,
          [patternDirectory, sharedDirectory].filter(
            (directory): directory is string => !!directory,
          ),
        ),
  }
}

export async function buildPrompt(
  item: PatternName | BlockName | string,
  options: PromptOptions = {},
) {
  const source = await collectPrompt(item)
  const { config, source: aliasSource } =
    source.kind === 'template'
      ? { config: defaultConfig, source: 'tc96-mono defaults' }
      : await promptConfig(options.consumer, source.kind === 'block')
  return {
    prompt: renderPrompt(source, config, aliasSource),
    localImports: localImports(source.code),
  }
}

async function main(argv: string[]) {
  if (argv.includes('--help') || argv.includes('-h')) {
    console.log(helpText)
    return
  }
  if (argv.includes('--all')) {
    const items = [...patternNames, ...blockNames, ...templateNames()]
    let failed = 0
    for (const item of items)
      await buildPrompt(item).catch((error: unknown) => {
        failed += 1
        console.error(
          `${item}: ${error instanceof Error ? error.message : error}`,
        )
      })
    console.log(
      failed
        ? `${failed} of ${items.length} prompt(s) failed`
        : `assembly prompts: ${items.length} ok`,
    )
    if (failed) process.exit(1)
    return
  }
  const cwdIndex = argv.indexOf('--cwd')
  const consumer = cwdIndex === -1 ? undefined : argv[cwdIndex + 1]
  if (cwdIndex !== -1 && !consumer) {
    console.error('missing value for --cwd')
    process.exit(1)
  }
  const item = argv.find(
    (arg, position) =>
      !arg.startsWith('-') && !(cwdIndex !== -1 && position === cwdIndex + 1),
  )
  if (!item || (!isPattern(item) && !isBlock(item) && !isTemplate(item))) {
    console.error(
      `unknown item: ${item ?? '(none)'}; use a name from patternNames or blockNames, or templates/<folder> for a template with a graph`,
    )
    process.exit(1)
  }
  const { prompt, localImports: local } = await buildPrompt(item, {
    consumer: consumer ? resolve(consumer) : undefined,
  })
  console.log(prompt)
  if (local.length)
    console.error(
      `warning: the reference still imports local files: ${local.join(', ')}`,
    )
}

if (import.meta.main) {
  await main(process.argv.slice(2)).catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error)
    process.exit(1)
  })
}
