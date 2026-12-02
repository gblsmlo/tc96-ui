import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'
import {
  type BlockName,
  blockNames,
  blockSources,
  type PatternName,
  patternNames,
  patternSources,
} from '../packages/registry/src/manifest'
import { localImports, storyReference } from './story-reference'

const root = fileURLToPath(new URL('..', import.meta.url))
const uiSource = join(root, 'packages/ui/src')
const storiesRoot = join(root, 'apps/storybook/src')

export const assemblyRules = [
  'Controlled: data comes through props; no fetch, filter, sort or persistence.',
  'No CSS, tokens or theme; layout classes only, merged with cn.',
  'Status, priority and property icons, tones and labels from @tc96/ui/lib/vocabulary.',
  'Dates through @tc96/ui/helpers/date; never Intl.DateTimeFormat.',
  'Imports go down: blocks -> patterns -> ui -> utils.',
]

export const assemblyAcceptance = [
  'bun run typecheck',
  'bun run check:ui-registry && bun run boundaries:check && bun run overrides:check && bun run vocabulary:check && bun run dates:check',
]

const targetText = `Layout tc96-mono. Imports: @tc96/ui/<component>, @tc96/ui/patterns, @tc96/utils (cn).
<aliases read from the consumer's components.json when present>`

const helpText = `usage: bun run assembly:prompt <item>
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
             packages/ui/src.
  Parts      one row per node of composition.graph.json, with the import taken
             from the node's "from" and the required props of the component's
             first parameter type, with type and JSDoc.
  Composition one line per edge: Parent > Child (slot, cardinality); an edge
             with provider: true adds "(requires parent as provider)".
  Reference  the code "bun run story:source <reference>" prints, generated
             statically from the stories under the item's story folder, so no
             Storybook server is needed.
  Target     fixed text; reading the consumer's components.json is out of
             scope.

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

function escapeCell(text: string) {
  return text.replace(/\|/g, '\\|')
}

interface PropRow {
  name: string
  type: string
  description: string
}

function requiredProps(
  componentNode: ts.Node,
  index: Declarations,
): PropRow[] | undefined {
  const fn = ts.isFunctionDeclaration(componentNode)
    ? componentNode
    : findFunction(componentNode)
  const annotation = fn?.parameters[0]?.type
  if (!annotation) return fn ? [] : undefined
  const rows: PropRow[] = []
  collectMembers(annotation, index, rows, new Set())
  return rows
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

function collectMembers(
  type: ts.TypeNode | ts.Node,
  index: Declarations,
  rows: PropRow[],
  seen: Set<string>,
) {
  if (ts.isTypeLiteralNode(type)) {
    addMembers(type.members, type.getSourceFile(), rows)
  } else if (ts.isIntersectionTypeNode(type)) {
    for (const part of type.types) collectMembers(part, index, rows, seen)
  } else if (ts.isTypeReferenceNode(type) && ts.isIdentifier(type.typeName)) {
    followReference(type.typeName.text, index, rows, seen)
  }
}

function followReference(
  name: string,
  index: Declarations,
  rows: PropRow[],
  seen: Set<string>,
) {
  const declaration = index.types.get(name)
  if (!declaration || seen.has(name)) return
  seen.add(name)
  const { node, file } = declaration
  if (ts.isInterfaceDeclaration(node)) {
    addMembers(node.members, file, rows)
    for (const clause of node.heritageClauses ?? []) {
      for (const base of clause.types) {
        if (ts.isIdentifier(base.expression)) {
          followReference(base.expression.text, index, rows, seen)
        }
      }
    }
  } else if (ts.isTypeAliasDeclaration(node)) {
    collectMembers(node.type, index, rows, seen)
  }
}

function addMembers(
  members: ts.NodeArray<ts.TypeElement>,
  file: ts.SourceFile,
  rows: PropRow[],
) {
  for (const member of members) {
    if (!ts.isPropertySignature(member) || member.questionToken) continue
    const name = member.name.getText(file)
    if (rows.some((row) => row.name === name)) continue
    rows.push({
      name,
      type: member.type ? member.type.getText(file).replace(/\s+/g, ' ') : '',
      description: jsDocText(member),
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
      graphOf(join(uiSource, 'patterns', folder, 'composition.graph.json')) ??
      [],
  )

function decomposition(composition: Composition) {
  const patterns = patternGraphs()
  const lines: string[] = []
  for (const node of composition.nodes.slice(1)) {
    const graph = node.from.startsWith('@tc96/ui/blocks/')
      ? graphOf(
          join(
            uiSource,
            'blocks',
            node.from.slice('@tc96/ui/blocks/'.length),
            'composition.graph.json',
          ),
        )
      : node.from === '@tc96/ui/patterns'
        ? (patterns.find((graph) => graph.nodes[0]?.id === node.id) ??
          patterns.find((graph) =>
            graph.nodes.some((part) => part.id === node.id),
          ))
        : undefined
    if (!graph) continue
    const kind = node.from.startsWith('@tc96/ui/blocks/') ? 'block' : 'pattern'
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
    source: join(uiSource, layer, folder),
    stories: join(storiesRoot, layer, folder),
  }
}

export async function buildPrompt(item: PatternName | BlockName | string) {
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
  const wide = await indexDeclarations([uiSource])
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

  const parts = composition.nodes.map((node) => {
    const declaration = index.components.get(node.id)
    const props = declaration
      ? requiredProps(declaration.node, index)
      : undefined
    return `| \`${node.id}\` | \`import { ${node.id} } from '${node.from}'\` | ${renderProps(props)} |`
  })

  const edges = composition.edges.map(
    (edge) =>
      `- ${edge.parent} > ${edge.child} (${edge.slot}, ${edge.cardinality})${edge.provider ? ' (requires parent as provider)' : ''}`,
  )

  const head = [
    `# Assemble ${nameOf(item, composition)}`,
    '',
    '## Goal',
    goal,
    '',
    '## Target',
    targetText,
    '',
    '## Parts',
    '| Part | Import | Required props |',
    '| --- | --- | --- |',
    ...parts,
    '',
    '## Composition',
    ...edges,
    '',
    ...(isTemplate(item)
      ? ['## Decomposition', ...decomposition(composition), '']
      : []),
    '## Rules',
    ...assemblyRules.map((rule) => `- ${rule}`),
    '',
    '## Reference',
  ]
  const tail = ['', '## Acceptance', ...assemblyAcceptance]
  const rootFile =
    isTemplate(item) && root.from.startsWith('./')
      ? ['.tsx', '.ts']
          .map((extension) =>
            join(stories, `${root.from.slice(2)}${extension}`),
          )
          .find((candidate) => existsSync(candidate))
      : undefined
  const code = rootFile
    ? readFileSync(rootFile, 'utf8')
    : storyReference(
        stories,
        composition.reference,
        join(storiesRoot, isPattern(item) ? 'patterns' : 'blocks'),
      )
  if (code === undefined)
    throw new Error(
      `reference story ${composition.reference} not found under ${stories}`,
    )
  return {
    prompt: [...head, '```tsx', code.trimEnd(), '```', ...tail].join('\n'),
    localImports: localImports(code),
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
  const item = argv.find((arg) => !arg.startsWith('-'))
  if (!item || (!isPattern(item) && !isBlock(item) && !isTemplate(item))) {
    console.error(
      `unknown item: ${item ?? '(none)'}; use a name from patternNames or blockNames, or templates/<folder> for a template with a graph`,
    )
    process.exit(1)
  }
  const { prompt, localImports: local } = await buildPrompt(item)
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
