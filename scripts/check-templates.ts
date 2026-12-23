import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { basename, dirname, join, relative, resolve } from 'node:path'
import ts from 'typescript'
import { blockSources } from '../packages/registry/src/manifest'
import type {
  PageGraph,
  TemplateGraph,
} from '../packages/registry/src/template-graph'

const guide = 'docs/TEMPLATES.md'

const docs = {
  answers: `${guide} § 5`,
  chain: `${guide} § 1`,
  graph: `${guide} § 4`,
  inside: `${guide} § 3`,
  name: `${guide} § What is it named?`,
  shell: `${guide} § 2`,
} as const

export interface TemplateFailure {
  file: string
  message: string
  doc: string
  fix: string
}

export interface TemplateCheckOptions {
  root: string
  /** The folder of each block, relative to `packages/blocks/src`. */
  sources: Record<string, string>
}

export interface TemplateReport {
  templates: string[]
  pages: number
  failures: TemplateFailure[]
}

interface Import {
  specifier: string
  /** The components imported as values: a PascalCase name with no `type`. */
  components: string[]
}

const questions = 8

const pascal = (name: string) =>
  name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')

function parse(file: string) {
  return ts.createSourceFile(
    file,
    readFileSync(file, 'utf8'),
    ts.ScriptTarget.Latest,
    true,
    file.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  )
}

function filesIn(folder: string): string[] {
  if (!existsSync(folder)) return []
  return readdirSync(folder, { withFileTypes: true })
    .flatMap((entry) => {
      const file = join(folder, entry.name)
      if (entry.isDirectory()) return filesIn(file)
      return /\.tsx?$/.test(entry.name) ? [file] : []
    })
    .sort()
}

function importsOf(file: string): Import[] {
  return parse(file).statements.flatMap((statement) => {
    if (
      !ts.isImportDeclaration(statement) ||
      !ts.isStringLiteral(statement.moduleSpecifier)
    )
      return []
    const clause = statement.importClause
    const bindings = clause?.namedBindings
    const names =
      clause && !clause.isTypeOnly && bindings && ts.isNamedImports(bindings)
        ? bindings.elements
            .filter((element) => !element.isTypeOnly)
            .map((element) => (element.propertyName ?? element.name).text)
        : []
    return [
      {
        components: names.filter((name) => /^[A-Z][a-z]/.test(name)),
        specifier: statement.moduleSpecifier.text,
      },
    ]
  })
}

function localFile(from: string, specifier: string) {
  if (!specifier.startsWith('.')) return undefined
  const base = resolve(dirname(from), specifier)
  return [base, `${base}.ts`, `${base}.tsx`].find(
    (file) => /\.tsx?$/.test(file) && existsSync(file),
  )
}

/** Whether `file`, or a local file it imports, mounts `AppShell`. */
function mountsAppShell(file: string, seen = new Set<string>()): boolean {
  if (seen.has(file)) return false
  seen.add(file)
  return importsOf(file).some(({ components, specifier }) => {
    if (components.includes('AppShell')) return true
    const next = localFile(file, specifier)
    return next !== undefined && mountsAppShell(next, seen)
  })
}

function routeId(file: string) {
  let id: string | undefined
  const visit = (node: ts.Node) => {
    if (
      ts.isCallExpression(node) &&
      ts.isIdentifier(node.expression) &&
      node.expression.text === 'createFileRoute' &&
      node.arguments[0] &&
      ts.isStringLiteral(node.arguments[0])
    )
      id = node.arguments[0].text
    ts.forEachChild(node, visit)
  }
  visit(parse(file))
  return id
}

interface PageRoute {
  file: string
  frame?: 'AppShell'
  route: string
}

/** The route of each page folder, read from the route files that import it. */
function routesOf(app: string) {
  const files = filesIn(join(app, 'src/routes')).map((file) => ({
    file,
    id: routeId(file),
  }))
  const frames = files.filter(
    ({ file, id }) =>
      id !== undefined && /\/_[^/]*$/.test(id) && mountsAppShell(file),
  )
  const routes = new Map<string, PageRoute>()
  for (const { file, id } of files) {
    if (id === undefined) continue
    for (const { specifier } of importsOf(file)) {
      const page = localFile(file, specifier)
      if (!page || !/^page-[^/]+\.tsx$/.test(basename(page))) continue
      routes.set(basename(dirname(page)), {
        file,
        frame: frames.some((layout) => id.startsWith(`${layout.id}/`))
          ? 'AppShell'
          : undefined,
        route: id.replace(/\/_[^/]+/g, '').replace(/(.)\/$/, '$1'),
      })
    }
  }
  return routes
}

function checkPage(
  options: TemplateCheckOptions,
  folder: string,
  graph: PageGraph,
  fail: (file: string, failure: Omit<TemplateFailure, 'file'>) => void,
) {
  const graphFile = join(folder, 'page.graph.json')
  const expected = pascal(basename(folder))
  if (graph.page !== expected || graph.nodes[0]?.id !== expected)
    fail(graphFile, {
      doc: docs.name,
      fix: `Set "page" and the id of the first node to ${expected}.`,
      message: `the page is ${graph.page} and its first node is ${graph.nodes[0]?.id}, but the folder is ${basename(folder)}`,
    })

  const parts = graph.nodes.slice(1)
  const ids = new Set(graph.nodes.map(({ id }) => id))
  const alternatives = new Set(
    graph.edges.flatMap((edge) =>
      edge.kind === 'alternative' ? [edge.to] : [],
    ),
  )
  const reached = new Set(
    graph.edges.map((edge) =>
      edge.kind === 'contains' ? edge.child : edge.to,
    ),
  )

  for (const edge of graph.edges) {
    const ends =
      edge.kind === 'contains'
        ? [edge.parent, edge.child]
        : [edge.from, edge.to]
    for (const end of ends)
      if (!ids.has(end))
        fail(graphFile, {
          doc: docs.graph,
          fix: `Add ${end} to "nodes" or remove the relation.`,
          message: `a "${edge.kind}" relation names ${end}, which is not a node`,
        })
  }
  for (const { id } of parts)
    if (!reached.has(id))
      fail(graphFile, {
        doc: docs.graph,
        fix: `Say how ${id} gets on the page: "contains", "opens" or "alternative".`,
        message: `no relation leads to ${id}`,
      })

  const imported = new Map<string, string>()
  for (const file of filesIn(folder)) {
    for (const { components, specifier } of importsOf(file)) {
      for (const name of components) imported.set(name, specifier)
      if (components.some((name) => name.startsWith('AppShell')))
        fail(file, {
          doc: docs.shell,
          fix: 'Move it to the layout route of the template.',
          message: 'a page mounts AppShell',
        })
      const local = localFile(file, specifier)
      if (
        local &&
        /^page-/.test(basename(dirname(local))) &&
        dirname(local) !== folder
      )
        fail(file, {
          doc: docs.chain,
          fix: 'Share the block, or move the common code out of both pages.',
          message: `a page imports another page, ${basename(dirname(local))}`,
        })
    }
  }

  for (const [name, specifier] of imported)
    if (
      specifier.startsWith('@tc96/blocks/') &&
      !parts.some(({ from, id }) => id === name && from === specifier)
    )
      fail(graphFile, {
        doc: docs.graph,
        fix: `Add the node { "id": "${name}", "from": "${specifier}" } and its relation.`,
        message: `the page imports ${name} and the graph does not name it`,
      })
  for (const { from, id } of parts) {
    if (!alternatives.has(id) && imported.get(id) !== from)
      fail(graphFile, {
        doc: docs.graph,
        fix: `Remove ${id} from the graph, or import it in the page.`,
        message: `the graph names ${id} from ${from} and the page does not import it`,
      })
    if (!from.startsWith('@tc96/blocks/')) continue
    const path = from.slice('@tc96/blocks/'.length)
    const item = basename(path)
    if (options.sources[item] !== path)
      fail(graphFile, {
        doc: docs.graph,
        fix: 'Use the import path of a block that `tc96 add` installs.',
        message: `${from} is not a block of the registry`,
      })
    else if (pascal(item) !== id)
      fail(graphFile, {
        doc: docs.graph,
        fix: `Use the id ${pascal(item)}.`,
        message: `${from} exports ${pascal(item)}, and the graph calls it ${id}`,
      })
  }
}

function checkTemplate(
  options: TemplateCheckOptions,
  name: string,
  fail: (file: string, failure: Omit<TemplateFailure, 'file'>) => void,
) {
  const app = join(options.root, 'apps', name)
  const graphFile = join(app, 'template.graph.json')
  const folders = readdirSync(join(app, 'src/pages'))
    .filter((folder) => folder.startsWith('page-'))
    .sort()
  if (!existsSync(graphFile)) {
    fail(graphFile, {
      doc: docs.graph,
      fix: 'Write it, with one entry per page.',
      message: 'the template has no graph',
    })
    return folders.length
  }

  const graph = JSON.parse(readFileSync(graphFile, 'utf8')) as TemplateGraph
  if (graph.template !== name)
    fail(graphFile, {
      doc: docs.name,
      fix: `Set "template" to ${name}.`,
      message: `the template is ${graph.template}, but the folder is ${name}`,
    })

  const routes = routesOf(app)
  for (const folder of folders) {
    const page = folder.replace('page-', '')
    const path = `src/pages/${folder}`
    const entry = graph.pages.find((candidate) => candidate.name === page)
    const route = routes.get(folder)
    if (!entry) {
      fail(graphFile, {
        doc: docs.graph,
        fix: `Add the page ${page} to "pages".`,
        message: `${path} is not in the graph`,
      })
      continue
    }
    if (!route)
      fail(join(app, path), {
        doc: docs.inside,
        fix: 'Mount the page in a route file, or delete it.',
        message: 'no route mounts the page',
      })
    else {
      if (entry.route !== route.route)
        fail(graphFile, {
          doc: docs.graph,
          fix: `Set the route of ${page} to ${route.route}.`,
          message: `the graph puts ${page} at ${entry.route}, and the route is ${route.route}`,
        })
      if (entry.frame !== route.frame)
        fail(graphFile, {
          doc: docs.shell,
          fix: route.frame
            ? `Add "frame": "AppShell" to ${page}.`
            : `Remove "frame" from ${page}.`,
          message: `the graph gives ${page} the frame ${entry.frame ?? 'none'}, and its route has ${route.frame ?? 'none'}`,
        })
    }
    const pageGraph = join(app, path, 'page.graph.json')
    if (entry.graph !== `${path}/page.graph.json` || !existsSync(pageGraph)) {
      fail(graphFile, {
        doc: docs.graph,
        fix: `Write ${path}/page.graph.json and name it in "graph".`,
        message: `the graph of ${page} is not at ${path}/page.graph.json`,
      })
      continue
    }
    checkPage(
      options,
      join(app, path),
      JSON.parse(readFileSync(pageGraph, 'utf8')) as PageGraph,
      fail,
    )
  }

  const known = new Set(folders.map((folder) => folder.replace('page-', '')))
  for (const { name: page } of graph.pages)
    if (!known.has(page))
      fail(graphFile, {
        doc: docs.graph,
        fix: `Remove ${page} from "pages", or add src/pages/page-${page}.`,
        message: `the graph names the page ${page}, which does not exist`,
      })
  for (const { from, to } of graph.edges)
    for (const end of [from, to])
      if (!known.has(end))
        fail(graphFile, {
          doc: docs.graph,
          fix: `Use the name of a page of "pages".`,
          message: `a "navigates" relation names ${end}, which is not a page`,
        })
  return folders.length
}

function storyTitles(file: string) {
  const titles: string[] = []
  const visit = (node: ts.Node) => {
    if (
      ts.isPropertyAssignment(node) &&
      node.name.getText() === 'title' &&
      ts.isStringLiteralLike(node.initializer)
    )
      titles.push(node.initializer.text)
    ts.forEachChild(node, visit)
  }
  visit(parse(file))
  return titles
}

function checkStorybook(
  root: string,
  fail: (file: string, failure: Omit<TemplateFailure, 'file'>) => void,
) {
  const stories = join(root, 'apps/storybook/src')
  const folder = join(stories, 'templates')
  if (existsSync(folder))
    fail(folder, {
      doc: docs.chain,
      fix: 'Delete it: a whole screen belongs to a template app.',
      message: 'Storybook holds templates',
    })
  for (const file of filesIn(stories)) {
    if (!file.endsWith('.stories.tsx')) continue
    for (const title of storyTitles(file))
      if (title.startsWith('Templates/'))
        fail(file, {
          doc: docs.chain,
          fix: 'Move the screen to a template app, or title the story by its layer.',
          message: `the story is titled ${title}`,
        })
  }
}

export function checkTemplates({
  root,
  sources,
}: TemplateCheckOptions): TemplateReport {
  const options = { root: resolve(root), sources }
  const failures: TemplateFailure[] = []
  const fail = (file: string, failure: Omit<TemplateFailure, 'file'>) =>
    failures.push({ file: relative(options.root, file), ...failure })

  const headings =
    readFileSync(join(options.root, guide), 'utf8').match(/^### /gm)?.length ??
    0
  if (headings !== questions)
    fail(join(options.root, guide), {
      doc: docs.answers,
      fix: `Keep one ### heading for each of the ${questions} questions of #955.`,
      message: `the guide answers ${headings} questions`,
    })

  checkStorybook(options.root, fail)

  const templates = readdirSync(join(options.root, 'apps'))
    .filter((app) => existsSync(join(options.root, 'apps', app, 'src/pages')))
    .sort()
  const pages = templates
    .map((template) => checkTemplate(options, template, fail))
    .reduce((total, count) => total + count, 0)
  return { failures, pages, templates }
}

export function formatReport({ failures, pages, templates }: TemplateReport) {
  if (!failures.length)
    return `templates: ok (${templates.length} templates, ${pages} pages)`
  return [
    `templates: ${failures.length} failures`,
    ...failures.map(
      ({ doc, file, fix, message }) =>
        `\n${file}: ${message}\n  doc: ${doc}\n  fix: ${fix}`,
    ),
  ].join('\n')
}

if (import.meta.main) {
  const report = checkTemplates({ root: '.', sources: blockSources })
  if (report.failures.length) {
    console.error(formatReport(report))
    process.exit(1)
  }
  console.log(formatReport(report))
}
