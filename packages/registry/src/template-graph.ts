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

/** Resolves `templates/<template>` or `templates/<template>/<page>`. */
export function selectTemplate(
  _name: string,
  _templates: readonly TemplateItem[],
): TemplateSelection {
  throw new Error('not implemented')
}

/** The assembly guide: structure, pages, relations and what the consumer owns. */
export function renderTemplateGuide(_selection: TemplateSelection): string {
  throw new Error('not implemented')
}
