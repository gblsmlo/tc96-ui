/** A block, pattern or primitive a page mounts. */
export interface TemplateNode {
  id: string
  from: string
}

/** A part drawn inside another. Compared with the imports of the page. */
export interface ContainsEdge {
  kind: 'contains'
  parent: string
  child: string
}

/** A gesture in one part that opens another. */
export interface OpensEdge {
  kind: 'opens'
  from: string
  to: string
  /** The callback or action of `from` that opens `to`, such as `onAction:open`. */
  on: string
}

/** A block that can take the place of another on this page. */
export interface AlternativeEdge {
  kind: 'alternative'
  from: string
  to: string
  /** When a person would choose `to`. */
  when: string
}

export type PageEdge = AlternativeEdge | ContainsEdge | OpensEdge

/** `page.graph.json`: the content of one page. The first node is the page. */
export interface PageGraph {
  page: string
  goal: string
  nodes: TemplateNode[]
  edges: PageEdge[]
}

export interface TemplatePage {
  /** The name the CLI takes after the template, such as `tasks`. */
  name: string
  route: string
  /** The app frame around the page; absent when the page has none. */
  frame?: 'AppShell'
  /** Path of the page's `page.graph.json`, relative to the template. */
  graph: string
}

export interface NavigatesEdge {
  kind: 'navigates'
  from: string
  to: string
  on: string
}

/** `template.graph.json`: the structure that holds the pages. */
export interface TemplateGraph {
  template: string
  goal: string
  pages: TemplatePage[]
  edges: NavigatesEdge[]
}

/** The registry item of a template: no file to write, only what the CLI reads. */
export interface TemplateItem {
  name: string
  type: 'tc96:template'
  graph: TemplateGraph
  pages: Record<string, PageGraph>
}

export interface TemplateSelection {
  template: TemplateItem
  /** The page names to assemble: every page, or the one in `templates/<template>/<page>`. */
  pages: string[]
  /** The registry items of the blocks those pages mount, without alternatives. */
  blocks: string[]
}

export const templatePrefix = 'templates/'

const blocksScope = '@tc96/blocks/'

/** The registry item of a block import, or undefined for a part of `@tc96/ui`. */
function blockItem({ from }: TemplateNode) {
  return from.startsWith(blocksScope) ? from.split('/').at(-1) : undefined
}

function pageOf(template: TemplateItem, name: string) {
  const page = template.pages[name]
  if (!page) throw new Error(`${template.name} has no graph for ${name}`)
  return page
}

/** Resolves `templates/<template>` or `templates/<template>/<page>`. */
export function selectTemplate(
  name: string,
  templates: readonly TemplateItem[],
): TemplateSelection {
  const [templateName, pageName] = name.slice(templatePrefix.length).split('/')
  const template = templates.find(
    (item) => item.name === `${templatePrefix}${templateName}`,
  )
  if (!template)
    throw new Error(
      `Unknown template: ${name}. Templates: ${templates.map((item) => item.name).join(', ') || 'none in this build'}.`,
    )
  const known = template.graph.pages.map((page) => page.name)
  if (pageName !== undefined && !known.includes(pageName))
    throw new Error(
      `Unknown page: ${name}. Pages of ${template.name}: ${known.join(', ')}.`,
    )
  const pages = pageName === undefined ? known : [pageName]
  const blocks = pages.flatMap((page) => {
    const { edges, nodes } = pageOf(template, page)
    const alternatives = new Set(
      edges.flatMap((edge) => (edge.kind === 'alternative' ? [edge.to] : [])),
    )
    return nodes
      .filter(({ id }) => !alternatives.has(id))
      .flatMap((node) => blockItem(node) ?? [])
  })
  return { blocks: [...new Set(blocks)], pages, template }
}

function pageSection(page: TemplatePage, graph: PageGraph) {
  const nodes = new Map(graph.nodes.map((node) => [node.id, node]))
  const importOf = (id: string) => {
    const node = nodes.get(id)
    return node ? `\`import { ${id} } from '${node.from}'\`` : `\`${id}\``
  }
  const lines = graph.edges.map((edge) => {
    if (edge.kind === 'contains')
      return `- \`${edge.parent}\` contains \`${edge.child}\`: ${importOf(edge.child)}`
    if (edge.kind === 'opens')
      return `- \`${edge.from}\` opens \`${edge.to}\` on \`${edge.on}\`: ${importOf(edge.to)}`
    const item = nodes.get(edge.to)?.from.split('/').at(-1)
    return `- \`${edge.to}\` can take the place of \`${edge.from}\`. ${edge.when} Install it with \`tc96 add ${item}\`.`
  })
  return [
    `### ${graph.page}`,
    graph.goal,
    '',
    `- Route: \`${page.route}\`, ${page.frame ? `inside \`${page.frame}\`` : 'with no app frame'}`,
    ...lines,
    '',
  ]
}

/** The assembly guide: structure, pages, relations and what the consumer owns. */
export function renderTemplateGuide(selection: TemplateSelection): string {
  const { blocks, pages, template } = selection
  const { graph } = template
  const chosen = graph.pages.filter(({ name }) => pages.includes(name))
  const framed = chosen.filter(({ frame }) => frame)
  const componentOf = (name: string) => pageOf(template, name).page
  const navigation = graph.edges.filter(
    ({ from, to }) => pages.includes(from) || pages.includes(to),
  )

  return [
    `# Assemble ${template.name}${pages.length === 1 ? `, page ${pages[0]}` : ''}`,
    '',
    graph.goal,
    '',
    '## Structure',
    ...(framed.length
      ? [
          `- Mount \`AppShell\` from \`@tc96/ui/web\` once, in the layout route around ${framed.map(({ route }) => `\`${route}\``).join(', ')}. The pages do not know it.`,
          '- Read the active item of the menu and the breadcrumb from the route.',
        ]
      : ['- No page here has an app frame.']),
    '',
    '## Pages',
    '',
    ...chosen.flatMap((page) => pageSection(page, pageOf(template, page.name))),
    ...(navigation.length
      ? [
          '## Navigation',
          ...navigation.map(
            ({ from, on, to }) =>
              `- \`${componentOf(from)}\` leads to \`${componentOf(to)}\` on \`${on}\`.`,
          ),
          '',
        ]
      : []),
    '## What you write',
    '- The page files and the routes, in the app that owns them. `tc96 add` wrote only blocks.',
    '- The data: each page reads and writes it, and passes it to the block through props.',
    '- The state of each relation above: what is open, and for which record.',
    '',
    '## Next',
    `Props and wiring of each block: \`tc96 add ${blocks.join(' ')} --prompt\`.`,
  ].join('\n')
}

/** The guide with each import written as `tc96 add` writes it for the consumer. */
export function renderConsumerGuide(
  selection: TemplateSelection,
  rewrite: (specifier: string) => string,
): string {
  const { template } = selection
  const pages = Object.fromEntries(
    Object.entries(template.pages).map(([name, page]) => [
      name,
      {
        ...page,
        nodes: page.nodes.map((node) => ({
          ...node,
          from: rewrite(node.from),
        })),
      },
    ]),
  )
  return renderTemplateGuide({ ...selection, template: { ...template, pages } })
}
