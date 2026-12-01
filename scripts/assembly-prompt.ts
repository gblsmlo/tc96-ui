import { existsSync } from 'node:fs'
import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'
import {
  type PatternName,
  patternNames,
  patternSources,
} from '../packages/registry/src/manifest'

const root = fileURLToPath(new URL('..', import.meta.url))
const uiSource = join(root, 'packages/ui/src')
const patternsRoot = join(uiSource, 'patterns')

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

const helpText = `usage: bun run assembly:prompt <pattern-item> [--server <url>]

Prints the assembly prompt of a pattern (design.md section 5) to stdout.
<pattern-item> is a name from patternNames in packages/registry/src/manifest.ts.

Rules this script follows:
  Name       the id of the first node of the pattern's composition.graph.json.
  Goal       the first sentence of the JSDoc of that same first node (the main
             component, the root of the graph); the node's declaration is found
             in the pattern folder first, then in packages/ui/src.
  Parts      one row per node of composition.graph.json, with the import taken from
             the node's "from" and the props declared by the component's first
             parameter type (interface or type literal, "extends" followed
             inside packages/ui/src); only required props are listed, with
             type and JSDoc.
  Composition one line per edge: Parent > Child (slot, cardinality); an edge
             with provider: true adds "(requires parent as provider)".
  Reference  stdout of "bun run story:source <reference>", which needs the
             Storybook dev server at --server or STORYBOOK_URL
             (default http://localhost:6006).
  Target     fixed text; reading the consumer's components.json is out of
             scope for v1.

Exit codes: 0 prompt complete; 1 error (unknown item, missing graph, missing
story); 2 Storybook unreachable (the prompt is printed with a placeholder in
Reference).`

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

export async function buildPrompt(item: PatternName) {
  const folder = patternSources[item]
  const patternDirectory = join(patternsRoot, folder)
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
    '## Rules',
    ...assemblyRules.map((rule) => `- ${rule}`),
    '',
    '## Reference',
  ]
  const tail = ['', '## Acceptance', ...assemblyAcceptance]
  return { head, tail, reference: composition.reference }
}

async function readReference(storyId: string, server: string) {
  const reachable = await fetch(`${server}/index.json`)
    .then((response) => response.ok)
    .catch(() => false)
  if (!reachable) return undefined
  const process = Bun.spawn(['bun', 'scripts/story-source.ts', storyId], {
    cwd: root,
    env: { ...Bun.env, STORYBOOK_URL: server },
    stderr: 'pipe',
    stdout: 'pipe',
  })
  const [stdout, stderr, code] = await Promise.all([
    new Response(process.stdout).text(),
    new Response(process.stderr).text(),
    process.exited,
  ])
  if (code !== 0) throw new Error(`story:source ${storyId} failed: ${stderr}`)
  return stdout.trimEnd()
}

async function main(argv: string[]) {
  if (argv.includes('--help') || argv.includes('-h')) {
    console.log(helpText)
    return
  }
  const serverFlag = argv.indexOf('--server')
  const server = (
    serverFlag >= 0
      ? argv[serverFlag + 1]
      : (Bun.env.STORYBOOK_URL ?? 'http://localhost:6006')
  ) as string
  const item = argv.find(
    (arg, position) =>
      !arg.startsWith('--') && (serverFlag < 0 || position !== serverFlag + 1),
  )
  if (!item || !(patternNames as readonly string[]).includes(item)) {
    console.error(
      `unknown pattern item: ${item ?? '(none)'}\nvalid: ${patternNames.join(', ')}`,
    )
    process.exit(1)
  }

  const { head, tail, reference } = await buildPrompt(item as PatternName)
  const code = await readReference(reference, server)
  const section =
    code === undefined
      ? ['<!-- story:source unavailable: start bun run storybook -->']
      : ['```ts', code, '```']
  console.log([...head, ...section, ...tail].join('\n'))
  if (code === undefined) process.exit(2)
}

if (import.meta.main) {
  await main(process.argv.slice(2)).catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error)
    process.exit(1)
  })
}
